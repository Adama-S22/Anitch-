#!/usr/bin/env python3
"""Génère les voix des extraits d'Anitché et les range dans voices/ (fichiers MP3).

  --engine opensource : tout le catalogue d'un coup, avec des modèles gratuits
                        (Kokoro pour l'anglais, Piper pour le français).
  --engine gemini     : quelques extraits par jour avec Gemini TTS (clé GEMINI_API_KEY),
                        une seule requête par extrait, découpée phrase par phrase.

voices/index.json : { "<id d'extrait>": { "os": [fichiers…], "gm": [fichiers…] } }
L'appli lit d'abord "gm" (Gemini), sinon "os" (open source).
"""
import argparse, base64, hashlib, json, os, subprocess, sys, tempfile, time, wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
VOICES = ROOT / "voices"
MANIFEST = VOICES / "manifest.json"
INDEX = VOICES / "index.json"
MODELS = ROOT / ".voice-models"

# Voix open source équivalentes aux voix Gemini (même genre, timbres différents)
KOKORO_EN = {"Orus": "am_michael", "Charon": "am_onyx", "Puck": "am_puck", "Fenrir": "am_fenrir",
             "Kore": "af_heart", "Aoede": "af_bella", "Leda": "af_nicole", "Zephyr": "af_sarah"}
PIPER_FR = {"Orus": ("fr_FR-tom-medium", None), "Charon": ("fr_FR-upmc-medium", 1), "Puck": ("fr_FR-upmc-medium", 1),
            "Fenrir": ("fr_FR-tom-medium", None), "Kore": ("fr_FR-siwis-medium", None), "Aoede": ("fr_FR-upmc-medium", 0),
            "Leda": ("fr_FR-siwis-medium", None), "Zephyr": ("fr_FR-upmc-medium", 0)}
PIPER_FALLBACK = {"male": ("fr_FR-tom-medium", None), "female": ("fr_FR-siwis-medium", None)}
FEMALE = {"Kore", "Aoede", "Leda", "Zephyr"}


def line_file(engine, lang, voice, text):
    h = hashlib.sha1(f"{engine}|{lang}|{voice}|{text}".encode("utf-8")).hexdigest()[:16]
    return f"{engine}/{h}.mp3"


def load_json(path, default):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return default


def to_mp3(wav_path, mp3_path):
    mp3_path.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav_path), "-ac", "1", "-ar", "24000",
                    "-b:a", "48k", str(mp3_path)], check=True)


def write_wav(path, pcm16, rate):
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate)
        w.writeframes(pcm16.astype("<i2").tobytes())


# ---------------------------------------------------------------- open source
_kokoro = None
_piper = {}


def kokoro_say(text, voice, out_wav):
    global _kokoro
    if _kokoro is None:
        from kokoro import KPipeline
        _kokoro = KPipeline(lang_code="a")  # anglais américain
    chunks = []
    for _, _, audio in _kokoro(text, voice=voice, speed=1.0):
        a = audio.numpy() if hasattr(audio, "numpy") else np.asarray(audio)
        chunks.append(a)
    audio = np.concatenate(chunks) if chunks else np.zeros(2400, dtype=np.float32)
    write_wav(out_wav, np.clip(audio * 32767, -32768, 32767), 24000)


def piper_model(name):
    path = MODELS / f"{name}.onnx"
    return path if path.exists() else None


def piper_say(text, gemini_voice, out_wav):
    name, speaker = PIPER_FR.get(gemini_voice, PIPER_FALLBACK["female" if gemini_voice in FEMALE else "male"])
    model = piper_model(name)
    if model is None:  # modèle absent : voix de repli du même genre
        name, speaker = PIPER_FALLBACK["female" if gemini_voice in FEMALE else "male"]
        model = piper_model(name)
    cmd = [sys.executable, "-m", "piper", "--model", str(model), "--output_file", str(out_wav)]
    if speaker is not None:
        cmd += ["--speaker", str(speaker)]
    subprocess.run(cmd, input=text.encode("utf-8"), check=True, capture_output=True)


def run_opensource(manifest, index):
    done = 0
    for sc in manifest["scripts"]:
        files = [line_file("os", sc["lang"], l["voice"], l["t"]) for l in sc["lines"]]
        entry = index.setdefault(sc["id"], {})
        if entry.get("os") == files and all((VOICES / f).exists() for f in files):
            continue
        with tempfile.TemporaryDirectory() as tmp:
            for l, f in zip(sc["lines"], files):
                target = VOICES / f
                if target.exists():
                    continue
                wav = Path(tmp) / "line.wav"
                if sc["lang"] == "en":
                    kokoro_say(l["t"], KOKORO_EN.get(l["voice"], "af_heart"), wav)
                else:
                    piper_say(l["t"], l["voice"], wav)
                to_mp3(wav, target)
        entry["os"] = files
        done += 1
        print(f"[open source] {sc['id']} ({len(files)} phrases)", flush=True)
        if done % 20 == 0:
            save_index(index)
    return done


# ---------------------------------------------------------------- Gemini
API = "https://generativelanguage.googleapis.com/v1beta"


class QuotaError(Exception):
    pass


def http_json(url, body=None, timeout=120):
    import urllib.request, urllib.error
    data = json.dumps(body).encode("utf-8") if body is not None else None
    req = urllib.request.Request(url, data=data, headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return json.loads(r.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        detail = e.read().decode("utf-8", "replace")[:400]
        if e.code == 429:
            raise QuotaError(detail)
        raise RuntimeError(f"HTTP {e.code}: {detail}")


def pick_tts_model(key):
    data = http_json(f"{API}/models?pageSize=200&key={key}", timeout=30)
    names = [m["name"].split("/", 1)[1] for m in data.get("models", [])
             if "generateContent" in m.get("supportedGenerationMethods", []) and "tts" in m["name"]]
    names = [n for n in names if "flash" in n or "pro" in n]
    if not names:
        raise RuntimeError("Aucun modèle TTS disponible pour cette clé")

    def score(n):
        import re
        v = re.match(r"gemini-(\d+(?:\.\d+)?)", n)
        return ("lite" in n, "pro" in n, -(float(v.group(1)) if v else 0))
    return sorted(names, key=score)[0]


def split_pcm(samples, rate, texts):
    """Découpe aux silences les plus proches des frontières attendues (même logique que l'appli)."""
    frame = int(rate * 0.02)
    n = len(samples) // frame
    energy = np.abs(samples[: n * frame].astype(np.float32)).reshape(n, frame).mean(axis=1)
    thr = max(150.0, energy.max() * 0.04)
    quiet = energy < thr
    sil, start = [], None
    for f in range(n + 1):
        q = f < n and quiet[f]
        if q and start is None:
            start = f
        if not q and start is not None:
            if f - start >= 9:
                sil.append((start, f))
            start = None
    inner = [(a, b) for a, b in sil if a > 2 and b < n - 2]
    chars = [max(1, len(t)) for t in texts]
    total = sum(chars)
    first = int(np.argmax(~quiet)) if (~quiet).any() else 0
    last = n - 1 - int(np.argmax((~quiet)[::-1])) if (~quiet).any() else n - 1
    span = max(1, last - first)
    cuts, acc, prev = [], 0, first
    for k in range(len(texts) - 1):
        acc += chars[k]
        expected = first + span * acc / total
        best, best_score = None, float("inf")
        for a, b in inner:
            mid = (a + b) / 2
            if mid <= prev + 10:
                continue
            s = abs(mid - expected) - (b - a) * 3
            if s < best_score:
                best, best_score = (a, b), s
        cut = round((best[0] + best[1]) / 2) if best and abs((best[0] + best[1]) / 2 - expected) < span * 0.35 else round(expected)
        cuts.append(cut); prev = cut
    bounds = [0] + cuts + [n]
    return [samples[bounds[i] * frame: bounds[i + 1] * frame] for i in range(len(texts))]


FORMAT = {}  # format de requête qui marche, par type (multi / single)


# ---------------------------------------------------------------- alignement (Whisper)
# Gemini enregistre une séquence d'un seul bloc. Pour la découper phrase par phrase sans décalage,
# on fait reconnaître les mots (avec leurs horaires) par Whisper, puis on coupe entre le dernier mot
# d'une phrase et le premier de la suivante. Si l'alignement n'est pas sûr, la voix Gemini n'est pas gardée.
_whisper = None


def whisper_model():
    global _whisper
    if _whisper is None:
        from faster_whisper import WhisperModel
        _whisper = WhisperModel(os.environ.get("WHISPER_MODEL", "small"), device="cpu", compute_type="int8")
    return _whisper


def norm_word(w):
    import unicodedata, re
    w = unicodedata.normalize("NFD", w.lower())
    w = "".join(c for c in w if unicodedata.category(c) != "Mn").replace("’", "'")
    return re.sub(r"[^a-z0-9']", "", w)


def text_words(t):
    return [x for x in (norm_word(w) for w in t.split()) if x]


def align_pcm(samples, rate, texts, lang):
    """Renvoie (morceaux, rapport) ou (None, raison) si l'alignement n'est pas fiable."""
    import difflib
    with tempfile.TemporaryDirectory() as tmp:
        wav = Path(tmp) / "full.wav"
        write_wav(wav, samples, rate)
        segs, _ = whisper_model().transcribe(str(wav), language=lang, word_timestamps=True, beam_size=5,
                                             condition_on_previous_text=False, vad_filter=False)
        asr = [(norm_word(w.word), w.start, w.end) for sg in segs for w in (sg.words or []) if norm_word(w.word)]
    ref, owner = [], []
    for i, t in enumerate(texts):
        for w in text_words(t):
            ref.append(w); owner.append(i)
    if not asr or not ref:
        return None, "aucun mot reconnu"
    sm = difflib.SequenceMatcher(a=ref, b=[a[0] for a in asr], autojunk=False)
    match = {}
    for blk in sm.get_matching_blocks():
        for k in range(blk.size):
            match[blk.a + k] = blk.b + k
    ratio = len(match) / len(ref)
    # Mots reconnus par phrase : premier et dernier mot apparié
    per = []
    for i in range(len(texts)):
        idx = [j for j in range(len(ref)) if owner[j] == i and j in match]
        n = sum(1 for j in range(len(ref)) if owner[j] == i)
        per.append((idx, n))
    weak = [i for i, (idx, n) in enumerate(per) if n and len(idx) / n < (0.34 if n <= 3 else 0.5)]
    if ratio < 0.7 or len(weak) > max(1, len(texts) // 8):
        return None, f"alignement incertain ({round(ratio * 100)} % des mots, phrases douteuses : {weak[:5]})"
    total = len(samples) / rate
    cuts = []
    for i in range(len(texts) - 1):
        # fin du dernier mot apparié de la phrase i (ou d'avant), début du 1er mot apparié de i+1 (ou d'après)
        end = next((asr[match[j]][2] for j in range(len(ref) - 1, -1, -1) if owner[j] <= i and j in match), None)
        start = next((asr[match[j]][1] for j in range(len(ref)) if owner[j] >= i + 1 and j in match), None)
        if end is None or start is None or start < end - 0.05:
            return None, f"frontière impossible entre les phrases {i + 1} et {i + 2}"
        cuts.append((end + start) / 2)
    if any(b <= a + 0.25 for a, b in zip([0] + cuts, cuts + [total])):
        return None, "phrase trop courte après découpe"
    # Ajuste chaque coupe sur le point le plus silencieux à ±120 ms
    frame = int(rate * 0.01)
    def quietest(t):
        c = int(t * rate)
        lo, hi = max(0, c - int(0.12 * rate)), min(len(samples), c + int(0.12 * rate))
        best, bi = None, c
        for x in range(lo, max(lo + 1, hi - frame), frame):
            e = float(np.abs(samples[x:x + frame].astype(np.float32)).mean())
            if best is None or e < best:
                best, bi = e, x + frame // 2
        return bi
    bounds = [0] + [quietest(c) for c in cuts] + [len(samples)]
    pieces = [samples[bounds[i]:bounds[i + 1]] for i in range(len(texts))]
    return pieces, f"{round(ratio * 100)} % des mots alignés"


def read_audio(path, rate=24000):
    out = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(path), "-f", "s16le", "-ac", "1", "-ar", str(rate), "-"],
                         check=True, capture_output=True).stdout
    return np.frombuffer(out, dtype="<i2")


def realign(manifest, index):
    """Redécoupe les voix Gemini déjà rangées (découpées aux silences) avec Whisper."""
    scripts = {s["id"]: s for s in manifest["scripts"]}
    ok = ko = 0
    for sid, entry in index.items():
        sc = scripts.get(sid)
        if not sc or not entry.get("gm") or entry.get("gmOk"):
            continue
        files = entry["gm"]
        if not all((VOICES / f).exists() for f in files) or len(files) != len(sc["lines"]):
            entry.pop("gm", None); ko += 1; continue
        full = np.concatenate([read_audio(VOICES / f) for f in files])
        pieces, info = align_pcm(full, 24000, [l["t"] for l in sc["lines"]], sc["lang"]) if len(files) > 1 else ([full], "1 phrase")
        if pieces is None:
            print(f"[realign] {sid} : voix Gemini retirée ({info})", flush=True)
            entry.pop("gm", None); ko += 1
        else:
            new = [line_file("gm2", sc["lang"], l["voice"], l["t"]) for l in sc["lines"]]
            save_pieces(pieces, 24000, new)
            entry["gm"] = new; entry["gmOk"] = True; ok += 1
            print(f"[realign] {sid} : OK ({info})", flush=True)
        save_index(index)
    print(f"Redécoupe : {ok} extraits alignés, {ko} retirés (ils gardent la voix open source).")
    return ok


def save_pieces(pieces, rate, files):
    with tempfile.TemporaryDirectory() as tmp:
        for pc, f in zip(pieces, files):
            wav = Path(tmp) / "line.wav"
            write_wav(wav, pc, rate)
            to_mp3(wav, VOICES / f)


def tts_bodies(sc):
    speakers = list(dict.fromkeys(l["s"] for l in sc["lines"] if l["s"]))
    multi = len(speakers) == 2
    alias = {s: f"Speaker{i + 1}" for i, s in enumerate(speakers)}
    lang = "en-US" if sc["lang"] == "en" else "fr-FR"
    gen = lambda cfg: {"responseModalities": ["AUDIO"], "speechConfig": cfg}
    transcript = "\n".join((f"{alias.get(l['s'], 'Speaker1')}: {l['t']}" if multi else l["t"]) for l in sc["lines"])
    if multi:
        voice_of = {l["s"]: l["voice"] for l in sc["lines"] if l["s"]}
        msv = {"speakerVoiceConfigs": [{"speaker": alias[s], "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice_of[s]}}}
                                       for s in speakers]}
        return "multi", {
            "new": {"contents": [{"role": "user", "parts": [{"text": l["t"], "speech_metadata": {"speaker": alias.get(l["s"], "Speaker1")}}
                                                            for l in sc["lines"]]}],
                    "generationConfig": gen({"multiSpeakerVoiceConfig": msv})},
            "old": {"contents": [{"parts": [{"text": transcript}]}],
                    "generationConfig": gen({"languageCode": lang, "multiSpeakerVoiceConfig": msv})}}
    v = sc["lines"][0]["voice"]
    return "single", {
        "new": {"contents": [{"role": "user", "parts": [{"text": transcript}]}], "generationConfig": gen({"voiceConfig": {"voice": v}})},
        "old": {"contents": [{"parts": [{"text": transcript}]}],
                "generationConfig": gen({"languageCode": lang, "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": v}}})}}


def decode_audio(part):
    mime = part["inlineData"].get("mimeType", "")
    rate = int(mime.split("rate=")[1].split(";")[0]) if "rate=" in mime else 24000
    raw = base64.b64decode(part["inlineData"]["data"])
    if raw[:4] == b"RIFF" and raw[8:12] == b"WAVE":  # Gemini 3.8 renvoie un WAV complet
        import io
        with wave.open(io.BytesIO(raw)) as w:
            rate = w.getframerate()
            raw = w.readframes(w.getnframes())
    return np.frombuffer(raw, dtype="<i2"), rate


def gemini_script(key, model, sc):
    kind, bodies = tts_bodies(sc)
    order = [FORMAT[kind]] if kind in FORMAT else ["new", "old"]
    err = None
    for f in order:
        try:
            res = http_json(f"{API}/models/{model}:generateContent?key={key}", bodies[f])
            FORMAT[kind] = f
            break
        except RuntimeError as e:  # 400 : format refusé, on essaie l'autre
            err = e
            time.sleep(21)
    else:
        raise err
    part = next(p for p in res["candidates"][0]["content"]["parts"] if p.get("inlineData"))
    pcm, rate = decode_audio(part)
    if len(sc["lines"]) == 1:
        return [pcm], rate, "1 phrase"
    pieces, info = align_pcm(pcm, rate, [l["t"] for l in sc["lines"]], sc["lang"])
    return pieces, rate, info


def run_gemini(manifest, index, max_scripts):
    key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not key:
        print("GEMINI_API_KEY absent : ajoute-le dans Settings → Secrets and variables → Actions.")
        return 0
    model = pick_tts_model(key)
    print(f"Modèle TTS : {model}", flush=True)
    done = failures = 0
    for sc in manifest["scripts"]:
        if done >= max_scripts:
            break
        speakers = {l["s"] for l in sc["lines"] if l["s"]}
        if len(speakers) > 2:
            continue
        files = [line_file("gm2", sc["lang"], l["voice"], l["t"]) for l in sc["lines"]]
        entry = index.setdefault(sc["id"], {})
        if entry.get("gm") or entry.get("gmTried") == files[0]:
            continue  # déjà fait, ou déjà tenté sans alignement fiable
        if done:
            time.sleep(21)  # limite gratuite : ~3 requêtes par minute
        try:
            pieces, rate, info = gemini_script(key, model, sc)
        except QuotaError as e:
            print(f"Quota atteint, on reprendra demain. ({e})")
            break
        except RuntimeError as e:
            print(f"[gemini] {sc['id']} refusé : {str(e)[:300]}")
            failures += 1
            if failures >= 2:
                break
            continue
        done += 1
        if pieces is None:
            entry["gmTried"] = files[0]
            print(f"[gemini] {sc['id']} : non gardé ({info})", flush=True)
            save_index(index)
            continue
        save_pieces(pieces, rate, files)
        entry["gm"] = files; entry["gmOk"] = True
        print(f"[gemini] {sc['id']} ({len(files)} phrases, {info})", flush=True)
        save_index(index)
    return done


def save_index(index):
    INDEX.write_text(json.dumps(index, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")


def prune_files(index):
    used = {f for v in index.values() for k in ("os", "gm") for f in v.get(k, [])}
    removed = 0
    for sub in ("os", "gm", "gm2"):
        for f in (VOICES / sub).glob("*.mp3") if (VOICES / sub).exists() else []:
            if f"{sub}/{f.name}" not in used:
                f.unlink(); removed += 1
    if removed:
        print(f"{removed} fichier(s) audio inutilisé(s) supprimé(s)")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", choices=["opensource", "gemini", "realign"], required=True)
    ap.add_argument("--max", type=int, default=9)
    args = ap.parse_args()
    manifest = load_json(MANIFEST, {"scripts": []})
    index = load_json(INDEX, {})
    # On retire les extraits qui n'existent plus
    ids = {s["id"] for s in manifest["scripts"]}
    index = {k: v for k, v in index.items() if k in ids}
    n = (run_opensource(manifest, index) if args.engine == "opensource"
         else realign(manifest, index) if args.engine == "realign" else run_gemini(manifest, index, args.max))
    save_index(index)
    prune_files(index)
    gm = sum(1 for v in index.values() if v.get("gm"))
    os_ = sum(1 for v in index.values() if v.get("os"))
    print(f"Terminé : {n} extrait(s) générés. Total : Gemini {gm}/{len(ids)}, open source {os_}/{len(ids)}.")


if __name__ == "__main__":
    main()

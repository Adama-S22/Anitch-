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
    return (split_pcm(pcm, rate, [l["t"] for l in sc["lines"]]) if len(sc["lines"]) > 1 else [pcm]), rate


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
        files = [line_file("gm", sc["lang"], l["voice"], l["t"]) for l in sc["lines"]]
        entry = index.setdefault(sc["id"], {})
        if entry.get("gm") == files and all((VOICES / f).exists() for f in files):
            continue
        if done:
            time.sleep(21)  # limite gratuite : ~3 requêtes par minute
        try:
            pieces, rate = gemini_script(key, model, sc)
        except QuotaError as e:
            print(f"Quota atteint, on reprendra demain. ({e})")
            break
        except RuntimeError as e:
            print(f"[gemini] {sc['id']} refusé : {str(e)[:300]}")
            failures += 1
            if failures >= 2:
                break
            continue
        with tempfile.TemporaryDirectory() as tmp:
            for pc, f in zip(pieces, files):
                wav = Path(tmp) / "line.wav"
                write_wav(wav, pc, rate)
                to_mp3(wav, VOICES / f)
        entry["gm"] = files
        done += 1
        print(f"[gemini] {sc['id']} ({len(files)} phrases)", flush=True)
        save_index(index)
    return done


def save_index(index):
    INDEX.write_text(json.dumps(index, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")


def prune_files(index):
    used = {f for v in index.values() for k in ("os", "gm") for f in v.get(k, [])}
    removed = 0
    for sub in ("os", "gm"):
        for f in (VOICES / sub).glob("*.mp3") if (VOICES / sub).exists() else []:
            if f"{sub}/{f.name}" not in used:
                f.unlink(); removed += 1
    if removed:
        print(f"{removed} fichier(s) audio inutilisé(s) supprimé(s)")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", choices=["opensource", "gemini"], required=True)
    ap.add_argument("--max", type=int, default=9)
    args = ap.parse_args()
    manifest = load_json(MANIFEST, {"scripts": []})
    index = load_json(INDEX, {})
    # On retire les extraits qui n'existent plus
    ids = {s["id"] for s in manifest["scripts"]}
    index = {k: v for k, v in index.items() if k in ids}
    n = run_opensource(manifest, index) if args.engine == "opensource" else run_gemini(manifest, index, args.max)
    save_index(index)
    prune_files(index)
    gm = sum(1 for v in index.values() if v.get("gm"))
    os_ = sum(1 for v in index.values() if v.get("os"))
    print(f"Terminé : {n} extrait(s) générés. Total : Gemini {gm}/{len(ids)}, open source {os_}/{len(ids)}.")


if __name__ == "__main__":
    main()

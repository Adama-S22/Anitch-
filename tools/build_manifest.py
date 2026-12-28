#!/usr/bin/env python3
"""Régénère voices/manifest.json depuis l'appli (à lancer après un changement de contenu).
Usage : python3 tools/build_manifest.py  (sert le dossier en local et lit le catalogue avec Playwright)."""
import json, subprocess, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
TYPE_ORDER = ['Scène', 'Conversation', 'Monologue', 'Récit', 'Présentation', 'Discours', 'Classique', 'Échauffement']

srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8791'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page()
        pg.goto('http://localhost:8791/'); pg.wait_for_timeout(1500)
        scripts = pg.evaluate("""() => ALL_SHADOWING_SCRIPTS.map(sc => {
            const lang = langOf(sc);
            const pl = { topicKey: 'shadowing::' + sc.id, type: sc.type, lang: sc.lang, lines: sc.lines };
            return { id: sc.id, lang, type: sc.type, dialogue: isDialogue(sc),
                     lines: sc.lines.map(l => ({ t: l.t, s: l.s || '', voice: voiceForLine(pl, l) })) };
        })""")
        b.close()
finally:
    srv.terminate()

# Ordre de génération Gemini : séquences longues d'abord (une requête = beaucoup de phrases), anglais d'abord
def key(s):
    t = TYPE_ORDER.index(s['type']) if s['type'] in TYPE_ORDER else 99
    return (0 if s['id'].startswith(('l-', 'q-')) else 1, 0 if s['lang'] == 'en' else 1, t, s['id'])
scripts.sort(key=key)
(ROOT / 'voices' / 'manifest.json').write_text(json.dumps({'version': 1, 'scripts': scripts}, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print(len(scripts), 'séquences,', sum(len(s['lines']) for s in scripts), 'phrases')

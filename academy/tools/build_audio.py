"""Generate Swedish MP3 audio for every Academy string (same voice as the classic site).

Run from the repo root:  python academy/tools/build_audio.py
Requires: pip install edge-tts, and Node.js (to read the JS data files).
"""
import asyncio
import hashlib
import json
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
VOICE = "sv-SE-SofieNeural"
OUT_DIR = ROOT / "assets" / "audio" / "academy"
MANIFEST_JS = ROOT / "academy" / "audio_manifest.js"
CLASSIC_MANIFEST = ROOT / "assets" / "audio" / "generated_manifest.json"
CONCURRENCY = 2


def speakable() -> list[str]:
    with tempfile.TemporaryDirectory() as tmp:
        out = Path(tmp) / "speakable.json"
        subprocess.run(["node", str(ROOT / "academy" / "tools" / "dump_speakable.js"), str(out)], check=True)
        return json.loads(out.read_text(encoding="utf-8"))


def filename_for(text: str) -> str:
    return "sa_" + hashlib.sha1(text.encode("utf-8")).hexdigest()[:12] + ".mp3"


async def main() -> None:
    import edge_tts

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    classic = json.loads(CLASSIC_MANIFEST.read_text(encoding="utf-8")) if CLASSIC_MANIFEST.exists() else {}
    texts = speakable()
    manifest: dict[str, str] = {}
    todo: list[tuple[str, Path]] = []
    for text in texts:
        if text in classic and (ROOT / classic[text]).exists():
            continue  # the page falls back to the classic manifest
        name = filename_for(text)
        manifest[text] = f"assets/audio/academy/{name}"
        path = OUT_DIR / name
        if not (path.exists() and path.stat().st_size > 0):
            todo.append((text, path))

    print(f"{len(texts)} strings, {len(manifest)} academy clips, {len(todo)} to generate", flush=True)
    sem = asyncio.Semaphore(CONCURRENCY)
    done = 0
    failed: list[str] = []

    async def one(text: str, path: Path) -> None:
        nonlocal done
        async with sem:
            for attempt in range(4):
                tmp = path.with_suffix(".part")
                try:
                    await edge_tts.Communicate(text, VOICE, rate="-8%").save(str(tmp))
                    tmp.replace(path)
                    break
                except Exception as exc:  # network hiccups / rate limits: retry with backoff
                    tmp.unlink(missing_ok=True)
                    if attempt == 3:
                        failed.append(text)
                        print("FAILED", text, type(exc).__name__, flush=True)
                    await asyncio.sleep(4 * (attempt + 1))
            done += 1
            if done % 100 == 0:
                print(f"{done}/{len(todo)}", flush=True)

    await asyncio.gather(*(one(t, p) for t, p in todo))
    for text in failed:
        manifest.pop(text, None)
    MANIFEST_JS.write_text("window.SA_AUDIO = " + json.dumps(manifest, ensure_ascii=False, indent=0) + ";\n", encoding="utf-8")
    print(f"Wrote {MANIFEST_JS.name}: {len(manifest)} entries, {len(failed)} failed", flush=True)


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))

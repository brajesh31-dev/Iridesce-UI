"""Test all shadcn file installs in a temporary consumer."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
from threading import Thread

root = Path(__file__).resolve().parents[1]
ids = tuple(i["name"] for i in json.loads((root / "registry.json").read_text())["items"])


def dump(path, data):
    path.write_text(json.dumps(data))


with TemporaryDirectory(prefix="iridesce-registry-") as directory:
    base = Path(directory)
    built, app = base / "registry", base / "app"
    subprocess.run(["node", "tools/registry.mjs", str(built)], cwd=root, check=True)
    app.mkdir()
    dump(app / "package.json", {
        "name": "iridesce-registry-fixture", "version": "0.0.0",
        "private": True, "type": "module",
        "dependencies": {"react": "19.1.1"}, "devDependencies": {"vite": "7.1.7"},
    })
    dump(app / "tsconfig.json", {"compilerOptions": {"baseUrl": ".", "paths": {"@/*": ["./src/*"]}}})
    dump(app / "components.json", {
        "$schema": "https://ui.shadcn.com/schema.json", "style": "new-york", "rsc": False, "tsx": True,
        "tailwind": {"config": "", "css": "src/index.css", "baseColor": "neutral", "cssVariables": True, "prefix": ""},
        "aliases": {"components": "@/components", "utils": "@/lib/utils", "ui": "@/components/ui", "lib": "@/lib", "hooks": "@/hooks"},
        "iconLibrary": "lucide",
    })
    (app / "src").mkdir()
    (app / "src/index.css").write_text("/* fixture */\n")
    (app / "public").mkdir()
    sentinel = app / "public/sentinel.txt"
    sentinel.write_text("unchanged\n")
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(built))) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            origin = f"http://127.0.0.1:{server.server_port}"
            subprocess.run(["npx", "--yes", "shadcn@4.24.1", "add",
                            *(f"{origin}/{name}.json" for name in ids),
                            "--yes", "--overwrite"], cwd=app, check=True)
        finally:
            server.shutdown()
            thread.join()
    target = app / "public/iridesce-ui"
    for name in ids:
        assert (target / f"{name}.js").read_bytes().rstrip(b"\n") == (root / name / f"{name}.js").read_bytes().rstrip(b"\n"), name
    assert (target / "LICENSE").read_bytes().rstrip(b"\n") == (root / "LICENSE").read_bytes().rstrip(b"\n")
    assert sentinel.read_text() == "unchanged\n"
print(f"PASS all {len(ids)} shadcn files and their license")

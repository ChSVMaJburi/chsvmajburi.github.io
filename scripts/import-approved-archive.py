"""Import only the pre-approved, checksum-pinned archive."""
import hashlib
import json
from pathlib import Path
from zipfile import ZipFile

archive = Path("aminov-public-archive.zip")
expected = "405bc6618661d010bec0dd4f0091df9da4a6f82ffeb7c07b51f998687fd986c9"
if hashlib.sha256(archive.read_bytes()).hexdigest() != expected:
    raise SystemExit("Archive checksum mismatch: use the exact approved ZIP.")
catalog = Path("data/achievements.json")
records = json.loads(catalog.read_text(encoding="utf-8"))
by_id = {d["id"]: d for d in records}
with ZipFile(archive) as z:
    names = [i.filename for i in z.infolist() if i.filename != "UPLOAD-README.txt"]
    if len(names) != 21 or len(set(names)) != 21:
        raise SystemExit("Unexpected archive contents")
    for name in names:
        parts = name.split("/")
        if len(parts) != 4 or parts[:2] != ["assets", "documents"] or parts[2] not in by_id or parts[3] != "v1.pdf":
            raise SystemExit("Unexpected file: " + name)
        data = z.read(name)
        if not data.startswith(b"%PDF-"):
            raise SystemExit("Invalid PDF: " + name)
        target = Path(name)
        if target.exists() and target.read_bytes() != data:
            raise SystemExit("Refusing to overwrite an existing version: " + name)
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
        slug = parts[2]
        url = "/" + name
        by_id[slug]["file"] = url
        page = Path("archive") / slug / "index.html"
        html = page.read_text(encoding="utf-8")
        old = '<p class="muted">Публичная копия документа пока не размещена.</p>'
        replacement = f'<p class="muted">Личный архив · публичная копия, версия 1. Персональные реквизиты могут быть скрыты.</p><div class="actions"><a class="primary" href="{url}">Открыть PDF</a><a class="secondary" href="{url}" download="{slug}.pdf">Скачать PDF</a></div><div class="document-preview"><iframe src="{url}" loading="lazy" title="Предпросмотр документа"></iframe></div><p><a href="/copyright/">Условия использования архива</a></p>'
        if old in html:
            page.write_text(html.replace(old, replacement, 1), encoding="utf-8")
        elif url not in html:
            raise SystemExit("Page template changed: " + str(page))
catalog.write_text(json.dumps(records, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
index = Path("archive/index.html")
html = index.read_text(encoding="utf-8")
html = html.replace("Сканы личного архива будут доступны после согласования публичных копий.", "Доступны 21 публичная копия документа и ссылки на внешние источники.")
index.write_text(html, encoding="utf-8")
print("Imported 21 approved public PDF copies.")

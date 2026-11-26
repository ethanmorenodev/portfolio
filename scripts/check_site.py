#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Validación estática del portfolio, sin dependencias externas.

Comprueba:
  * referencias locales (src/href/data-src) existen en el repositorio;
  * enlaces internos (#id) apuntan a un id presente;
  * los IDs que consulta script.js existen en el DOM;
  * metadatos esenciales de SEO y redes sociales.
"""
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HTML = ROOT / "index.html"
SCRIPT = ROOT / "script.js"


class Collector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.refs = []
        self.anchors = []
        self.meta = {}

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            self.ids.add(a["id"])
        for key in ("src", "href", "data-src"):
            if key in a:
                value = a[key].split("?", 1)[0]
                if value.startswith("#"):
                    self.anchors.append(value[1:])
                elif value and not re.match(r"^[a-z]+:", value):
                    self.refs.append(value)
        if tag == "meta":
            key = a.get("property") or a.get("name")
            if key:
                self.meta[key] = a.get("content", "")


def main():
    html = HTML.read_text(encoding="utf-8")
    c = Collector()
    c.feed(html)
    errors = []

    for ref in sorted(set(c.refs)):
        target = (ROOT / ref).resolve()
        if not target.is_file():
            errors.append(f"recurso no encontrado: {ref}")

    for anchor in sorted(set(c.anchors)):
        if anchor not in c.ids:
            errors.append(f"ancla rota: #{anchor}")

    script = SCRIPT.read_text(encoding="utf-8")
    for id_ in sorted(set(re.findall(r"getElementById\('([^']+)'\)|\$\('#([^']+)'\)", script))):
        name = id_[0] or id_[1]
        # Ignora selectores compuestos como '#form button': no son IDs.
        if not re.fullmatch(r"[A-Za-z][A-Za-z0-9_-]*", name):
            continue
        if name not in c.ids:
            errors.append(f"ID usado por script.js ausente en el DOM: #{name}")

    required_meta = ("description", "og:title", "og:description", "og:image", "og:url", "twitter:card")
    for key in required_meta:
        if not c.meta.get(key):
            errors.append(f"metadato ausente: {key}")

    if errors:
        print("Fallo la validación del sitio:")
        for e in errors:
            print("  -", e)
        return 1

    print(f"OK: {len(set(c.refs))} recursos, {len(set(c.anchors))} anclas, "
          f"{len(c.ids)} IDs y metadatos verificados.")
    return 0


if __name__ == "__main__":
    sys.exit(main())

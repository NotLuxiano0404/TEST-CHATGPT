#!/usr/bin/env python3
"""Auditor local del repositorio TEST-CHATGPT.

Uso:
    python tools/audit_repository.py
    python tools/audit_repository.py --root /ruta/al/repositorio

Solo utiliza la biblioteca estándar de Python. No modifica archivos.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from typing import Any


class IdeaParser(HTMLParser):
    """Extrae tarjetas del laboratorio sin depender de BeautifulSoup."""

    def __init__(self) -> None:
        super().__init__()
        self.in_card = False
        self.in_number = False
        self.in_title = False
        self.current: dict[str, str] = {}
        self.cards: list[dict[str, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr = dict(attrs)
        classes = (attr.get("class") or "").split()
        if tag == "article" and "idea-card" in classes:
            self.in_card = True
            self.current = {"number": "", "title": "", "save": "no"}
        elif self.in_card and tag == "span" and "idea-number" in classes:
            self.in_number = True
        elif self.in_card and tag == "h3":
            self.in_title = True
        elif self.in_card and tag == "button" and "idea-save" in classes:
            self.current["save"] = "yes"

    def handle_endtag(self, tag: str) -> None:
        if tag == "span" and self.in_number:
            self.in_number = False
        elif tag == "h3" and self.in_title:
            self.in_title = False
        elif tag == "article" and self.in_card:
            self.cards.append(self.current)
            self.current = {}
            self.in_card = False

    def handle_data(self, data: str) -> None:
        if self.in_number:
            self.current["number"] += data.strip()
        if self.in_title:
            self.current["title"] += data.strip()


class Audit:
    def __init__(self, root: Path) -> None:
        self.root = root
        self.failures: list[str] = []
        self.passes: list[str] = []

    def check(self, condition: bool, success: str, failure: str) -> None:
        (self.passes if condition else self.failures).append(success if condition else failure)

    def read(self, relative: str) -> str:
        path = self.root / relative
        if not path.is_file():
            self.failures.append(f"falta el archivo: {relative}")
            return ""
        return path.read_text(encoding="utf-8")

    def json_file(self, relative: str) -> dict[str, Any]:
        try:
            value = json.loads(self.read(relative))
            if not isinstance(value, dict):
                raise ValueError("la raíz JSON no es un objeto")
            return value
        except (json.JSONDecodeError, ValueError) as error:
            self.failures.append(f"JSON inválido en {relative}: {error}")
            return {}

    def run(self) -> int:
        html = self.read("index.html")
        parser = IdeaParser()
        parser.feed(html)
        numbers = [int(card["number"]) for card in parser.cards if card["number"].isdigit()]
        titles = [card["title"].strip().casefold() for card in parser.cards]
        self.check(len(parser.cards) == 200, f"200 tarjetas detectadas ({len(parser.cards)}).",
                   f"se esperaban 200 tarjetas; se encontraron {len(parser.cards)}.")
        self.check(sorted(numbers) == list(range(1, 201)),
                   "numeración completa del 001 al 200.",
                   "la numeración de ideas tiene huecos o duplicados.")
        self.check(len(titles) == len(set(titles)),
                   "todos los títulos de ideas son únicos.",
                   "hay títulos repetidos en el laboratorio.")
        self.check(all(card["save"] == "yes" for card in parser.cards),
                   "todas las tarjetas incluyen botón para guardar.",
                   "una o más tarjetas no tienen botón para guardar.")

        inventory = self.json_file("data/features.json")
        features = inventory.get("features", [])
        identifiers = [item.get("id") for item in features if isinstance(item, dict)]
        self.check(len(features) == 20, f"20 funcionalidades en el inventario ({len(features)}).",
                   f"el inventario debería contener 20 funcionalidades; contiene {len(features)}.")
        self.check(len(identifiers) == len(set(identifiers)),
                   "identificadores de funcionalidades únicos.",
                   "hay identificadores de funcionalidades duplicados.")

        glossary = self.json_file("data/glossary.json")
        terms = glossary.get("terms", [])
        self.check(bool(terms), f"glosario disponible ({len(terms)} términos).",
                   "el glosario está vacío o no se pudo leer.")

        module = self.read("assets/js/feature-pack-02.js")
        for name in ("tasks", "books", "themes", "history", "marks",
                     "timer", "random", "glossary", "dashboard", "backup"):
            self.check(f"add('{name}'" in module,
                       f"módulo JavaScript presente: {name}.",
                       f"no se encontró el módulo JavaScript: {name}.")

        self.check("assets/js/feature-pack-02.js" in html,
                   "el segundo módulo JavaScript está conectado al HTML.",
                   "el HTML no carga el segundo módulo JavaScript.")
        self.check("assets/css/feature-pack-02.css" in html,
                   "la hoja de estilos del segundo paquete está conectada.",
                   "el HTML no carga la hoja de estilos del segundo paquete.")

        service_worker = self.read("service-worker.js")
        for asset in ("feature-pack-02.js", "feature-pack-02.css", "glossary.json"):
            self.check(asset in service_worker,
                       f"recurso incluido en la caché offline: {asset}.",
                       f"falta en la caché offline: {asset}.")

        print("\nTEST-CHATGPT · auditoría estática")
        print("=" * 42)
        for item in self.passes:
            print(f"[OK] {item}")
        for item in self.failures:
            print(f"[ERROR] {item}")
        print("-" * 42)
        print(f"correctas: {len(self.passes)} · errores: {len(self.failures)}")
        return 1 if self.failures else 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Valida archivos y datos del proyecto.")
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1],
                        help="carpeta raíz del repositorio")
    args = parser.parse_args()
    root = args.root.resolve()
    if not (root / "index.html").is_file():
        print(f"no se encontró index.html en {root}", file=sys.stderr)
        return 2
    return Audit(root).run()


if __name__ == "__main__":
    raise SystemExit(main())

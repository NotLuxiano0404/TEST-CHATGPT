#!/usr/bin/env python3
"""Auditor estático de TEST-CHATGPT; solo lectura y biblioteca estándar."""
from __future__ import annotations
import argparse, json, re, sys
from pathlib import Path

class Audit:
    def __init__(self, root: Path) -> None:
        self.root=root; self.ok=[]; self.errors=[]
    def check(self, condition: bool, success: str, failure: str) -> None:
        (self.ok if condition else self.errors).append(success if condition else failure)
    def read(self, path: str) -> str:
        target=self.root/path
        if not target.is_file():
            self.errors.append(f"falta el archivo: {path}"); return ""
        return target.read_text(encoding="utf-8")
    def json(self, path: str):
        try: return json.loads(self.read(path))
        except (json.JSONDecodeError,ValueError) as exc:
            self.errors.append(f"JSON inválido en {path}: {exc}"); return None
    def run(self) -> int:
        html=self.read("index.html")
        self.check('id="ideas-grid"' in html and 'assets/js/ideas-lab.js' in html,
                   "laboratorio conectado mediante su módulo JavaScript.",
                   "falta el contenedor o el módulo del laboratorio.")
        self.check('class="idea-card"' not in html and "<style>" not in html,
                   "HTML sin tarjetas de ideas incrustadas ni bloque CSS inline.",
                   "el HTML todavía contiene tarjetas o estilos incrustados.")
        self.check("assets/css/site.css" in html,
                   "hoja de estilos principal externa.", "falta la hoja de estilos externa.")
        ideas=self.json("data/ideas.json")
        if isinstance(ideas,list):
            ids=[x.get("id") for x in ideas if isinstance(x,dict)]
            titles=[x.get("title","").strip().casefold() for x in ideas if isinstance(x,dict)]
            self.check(len(ideas)==300,f"300 ideas en JSON ({len(ideas)}).",f"se esperaban 300 ideas; hay {len(ideas)}.")
            self.check(sorted(ids)==list(range(1,301)),"IDs consecutivos del 1 al 300.","IDs ausentes, repetidos o fuera de rango.")
            self.check(len(titles)==len(set(titles)),"títulos de ideas únicos.","hay títulos duplicados.")
        else: self.errors.append("el catálogo de ideas no es una lista JSON.")
        inventory=self.json("data/features.json") or {}
        features=inventory.get("features",[])
        ids=[x.get("id") for x in features if isinstance(x,dict)]
        self.check(len(features)==20,f"inventario original de 20 funciones ({len(features)}).",f"inventario inesperado: {len(features)}.")
        self.check(len(ids)==len(set(ids)),"IDs de funciones únicas.","IDs de funciones duplicados.")
        terms=(self.json("data/glossary.json") or {}).get("terms",[])
        self.check(bool(terms),f"glosario disponible ({len(terms)} términos).","glosario vacío o inválido.")
        toolkit=self.read("assets/js/toolkit/index.js")
        modules=re.findall(r"import \{(\w+)\} from './([^']+)'",toolkit)
        self.check(len(modules)==50,f"50 módulos importados ({len(modules)}).",f"se esperaban 50 módulos; se importan {len(modules)}.")
        missing=[name for _,name in modules if not (self.root/"assets/js/toolkit"/name).is_file()]
        self.check(not missing,"todos los módulos importados existen.","faltan módulos: "+", ".join(missing))
        self.check("window.TestChatGPTToolkit" in toolkit,"API común del toolkit expuesta.","no se expone la API común.")
        sw=self.read("service-worker.js")
        self.check("test-chatgpt-shell-v3" in sw and "data/ideas.json" in sw,
                   "caché offline actualizada al catálogo v3.","caché offline desactualizada.")
        for label,items in (("ideas",["assets/js/ideas-lab.js","data/ideas.json"]),("toolkit",["assets/js/toolkit/index.js"])):
            for item in items:self.check(item in sw,f"recurso en caché: {item}.",f"falta en caché: {item}.")
        print("\nTEST-CHATGPT · auditoría estática\n"+"="*42)
        for item in self.ok:print("[OK] "+item)
        for item in self.errors:print("[ERROR] "+item)
        print("-"*42+f"\ncorrectas: {len(self.ok)} · errores: {len(self.errors)}")
        return 1 if self.errors else 0

def main() -> int:
    parser=argparse.ArgumentParser(description="Audita estructura y datos del proyecto.")
    parser.add_argument("--root",type=Path,default=Path(__file__).resolve().parents[1])
    args=parser.parse_args()
    if not (args.root/"index.html").is_file():
        print(f"no se encontró index.html en {args.root}",file=sys.stderr); return 2
    return Audit(args.root.resolve()).run()
if __name__=="__main__": raise SystemExit(main())

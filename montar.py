"""Junta as partes de src/ no index.html. Uso: python3 montar.py"""
from pathlib import Path

raiz = Path(__file__).parent
src = raiz / "src"
partes = [src / "topo.html", *sorted(src.glob("[0-9][0-9]_*.js")), src / "rodape.html"]
(raiz / "index.html").write_text("".join(p.read_text(encoding="utf-8") for p in partes), encoding="utf-8")
print("index.html montado com", len(partes), "partes")

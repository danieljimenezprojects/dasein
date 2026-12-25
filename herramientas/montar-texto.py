# Pasa texto-corto.md a las secciones de index.html. Uso: python3 herramientas/montar-texto.py
import re,html,pathlib
r=pathlib.Path(__file__).resolve().parent.parent;s=(r/'texto-corto.md').read_text();h=(r/'index.html').read_text();out=[]
for m in re.finditer(r'## (\d)\. (.+)\n((?:[NEL]: .+\n?)+)',s):
    ps=''.join('  <p class="%s">%s</p>\n'%({'N':'narra','E':'ella','L':'el'}[l[0]],' '.join('<span>%s</span>'%html.escape(x.strip()) for x in l[3:].split(' / '))) for l in m[3].strip().split('\n'))
    out.append(f' <section data-c="{m[1]}">\n  <h2>{m[2]}</h2>\n{ps} </section>')
h=re.sub(r' <section.*</section>',lambda _:'\n'.join(out),h,flags=re.S);(r/'index.html').write_text(h);print(len(out),'capítulos')

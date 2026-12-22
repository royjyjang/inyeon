"""Build index.html = base page (everything before the v19 layer) + src layer.
Usage: python3 src/build.py   (run from the repo root; rewrites index.html in place)"""
import os
R=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(R)
html=open(os.path.join(ROOT,'index.html'),encoding='utf-8').read()
i=html.find('\n<style id="v19css">')
base=html[:i]+html[html.index('</body>',i):] if i>=0 else html
rd=lambda f:open(os.path.join(R,f),encoding='utf-8').read()
css='\n'.join(rd(f) for f in ['v19.css','shop.css','ask.css','match.css'])
js='\n'.join(rd(f) for f in ['v19.js','share.js','shop.js','reveal.js','reveal_hook.js','deep.js','more.js','read.js','ask.js','match.js','city.js'])
layer='\n<style id="v19css">'+css+'</style>\n<script id="v19js">'+js+'</script>\n'
j=base.rindex('</body>')
out=base[:j]+layer+base[j:]
open(os.path.join(ROOT,'index.html'),'w',encoding='utf-8').write(out)
print(len(out))

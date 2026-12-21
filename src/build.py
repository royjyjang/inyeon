import sys
b=open('/home/user/rd/base.html',encoding='utf-8').read()
css=open('/home/user/rd/src/v19.css',encoding='utf-8').read()+'\n'+open('/home/user/rd/src/shop.css',encoding='utf-8').read()+'\n'+open('/home/user/rd/src/ask.css',encoding='utf-8').read()
js=open('/home/user/rd/src/v19.js',encoding='utf-8').read()+'\n'+open('/home/user/rd/src/share.js',encoding='utf-8').read()+'\n'+open('/home/user/rd/src/shop.js',encoding='utf-8').read()+'\n'+open('/home/user/rd/src/reveal.js',encoding='utf-8').read()+'\n'+open('/home/user/rd/src/reveal_hook.js',encoding='utf-8').read()+'\n'+open('/home/user/rd/src/ask.js',encoding='utf-8').read()
layer='\n<style id="v19css">'+css+'</style>\n<script id="v19js">'+js+'</script>\n'
i=b.rindex('</body>')
out=b[:i]+layer+b[i:]
import re
MAP={}
for a,b2 in MAP.items(): out=re.sub(re.escape(a),b2,out,flags=re.I)
open('/home/user/rd/site/index.html','w',encoding='utf-8').write(out)
print(len(out))

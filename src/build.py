"""Build index.html = base page (everything before the v19 layer) + src layer.
Usage: python3 src/build.py   (run from the repo root; rewrites index.html in place)"""
import os,re,hashlib,base64
R=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(R)
html=open(os.path.join(ROOT,'index.html'),encoding='utf-8').read()
i=html.find('\n<style id="v19css">')
base=html[:i]+html[html.index('</body>',i):] if i>=0 else html
rd=lambda f:open(os.path.join(R,f),encoding='utf-8').read()
css='\n'.join(rd(f) for f in ['v19.css','shop.css','ask.css','match.css','privacy.css','paper.css','you.css','wide.css'])
# iPhones before iOS 16 do not know cqw (sizes taken from the card's own width): the same card rules again, sized from --cq, which v19.js sets on each card
def old_phones(c):
    c=re.sub(r'/\*[\s\S]*?\*/','',c);o=[]
    for sel,body in re.findall(r'([^{}]+)\{([^{}]*[\d.]cqw[^{}]*)\}',c):
        d=[re.sub(r'(-?[\d.]+)cqw',r'calc(\1*var(--cq,3.4px))',x.strip()) for x in body.split(';') if 'cqw' in x]
        o.append(sel.strip()+'{'+';'.join(d)+'}')
    o.append('.pc19 .nm{font-size:calc(var(--fz,13)*var(--cq,3.4px))!important}')
    return '\n@supports not (width:1cqw){'+'\n'.join(o)+'}\n'
css+=old_phones(css)
js='\n'.join(rd(f) for f in ['v19.js','share.js','shop.js','reveal.js','reveal_hook.js','deep.js','more.js','read.js','ask.js','match.js','city.js','privacy.js','paper.js','you.js','dots.js'])
layer='\n<style id="v19css">'+css+'</style>\n<script id="v19js">'+js+'</script>\n'
j=base.rindex('</body>')
out=base[:j]+layer+base[j:]
# privacy. safe.js runs before every other script. Above it stands the content security policy: the browser runs only the scripts listed here by
# fingerprint, and sends nothing to any address that is not named here. A new outside address has to be added on purpose.
out=re.sub(r'<meta http-equiv="Content-Security-Policy"[^>]*>\n?|<meta name="referrer"[^>]*>\n?|<script id="safejs">[\s\S]*?</script>\n?','',out)
# the still first screen (src/first.html) stands right after the drawings at the top of the body; its colours are read from paper.css
def first():
    var=dict(re.findall(r'(--[a-z0-9-]+):((?:url\([^)]*\)|[^;}])+)',re.search(r':root\{([\s\S]*?)\}',rd('paper.css')).group(1)))
    return re.sub(r'\{\{(--[a-z0-9-]+)\}\}',lambda m:var[m.group(1)],rd('first.html').strip()),var
out=re.sub(r'<!--first-->[\s\S]*?<!--/first-->\n?|<!--ahead-->[\s\S]*?<!--/ahead-->\n?','',out)
F,V=first();k=out.index('</svg>',out.index('<body'))+6;out=out[:k]+F+'\n'+out[k:]
pic=lambda n:re.search(r'url\(([^)]*)\)',V[n]).group(1)
AHEAD='<!--ahead--><style>html,body{background:'+V['--p-pk']+'!important}</style><link rel="preload" href="fonts/fraunces-600.woff2" as="font" type="font/woff2" crossorigin>'+''.join(f'<link rel="preload" as="image" href="{u}" media="(max-width:519px)">' for u in ('img/ui/first.webp',pic('--p-table'),pic('--p-tk'),pic('--p-btn')))+'<!--/ahead-->\n'
head='<meta charset="utf-8">'
assert out.count(head)==1
out=out.replace(head,head+'@CSP@<script id="safejs">'+rd('safe.js')+'</script>\n'+AHEAD)
COUNT,PAY='https://inyeon.goatcounter.com','https://api.gumroad.com'
hashes=sorted({"'sha256-"+base64.b64encode(hashlib.sha256(x.encode('utf-8')).digest()).decode()+"'" for x in re.findall(r'<script(?:\s[^>]*)?>([\s\S]*?)</script>',out)})
csp='; '.join(["default-src 'none'","script-src "+' '.join(hashes),"style-src 'self' 'unsafe-inline'","img-src 'self' data: blob:","font-src 'self' data:",f"connect-src 'self' {COUNT} {PAY}","media-src 'self' data: blob:","form-action 'none'","base-uri 'none'","object-src 'none'","frame-src 'none'","worker-src 'none'"])
out=out.replace('@CSP@','<meta http-equiv="Content-Security-Policy" content="'+csp+'">\n<meta name="referrer" content="strict-origin">\n')
open(os.path.join(ROOT,'index.html'),'w',encoding='utf-8').write(out)
print(len(out))

import fs from 'node:fs'
const read=path=>fs.readFileSync('dist/'+path,'utf8')
const type={woff:'font/woff',woff2:'font/woff2',webp:'image/webp',svg:'image/svg+xml'}
const assets=text=>text.replace(/\/([\w/-]+\.(woff2?|webp|svg))(?=["')])/g,(match,path,ext)=>'data:'+type[ext]+';base64,'+fs.readFileSync('dist/'+path).toString('base64'))
const html=read('index.html')
const script=read(html.match(/src="\/(assets\/[^"]+.js)"/)[1])
const css=read(html.match(/href="\/(assets\/[^"]+.css)"/)[1])
const inline=assets(html.replace(/<script .*?<\/script>/,'').replace(/<link rel="stylesheet".*?>/,''))
const data=['0','1','2','3','print0','print1','print2','print3'].map(i=>assets('/'+i+'.webp"').slice(0,-1))
const js=script.replace(/\/(print)?\$\{(\w+)\}\.webp/g,(_,prefix,key)=>'$'+'{art['+(prefix?'4+':'')+key+']}')
if(js===script)throw new Error('Check dance images')
fs.writeFileSync('Fling.html',inline.replace('</head>',()=>'<style>'+assets(css)+'</style></head>').replace('</body>',()=>'<script type="module">const art='+JSON.stringify(data)+';'+js+'</script></body>'))

const ink='#103d38',rust='#b83f1a',gold='#f3bd50'
export function shoes(id,i,n,word){
 // Walking feet for the inside dancer. A bounce or hop stays on the supporting foot.
 const even=n%2===0
 let left=!even
 if(id===1){
 if(i===0||i===2)left=even||n===3
 if(i===1||i===3)left=!even&&n!==3
 if(i===4)left=n<4?even:!even
 if(i===5)left=n%4<2
 }
 if(id===0&&i===5)left=n%4>=2
 if(id===3){
 if(i===0)left=n!==3
 if(i===1)left=n===3
 if(i===2||i===5)left=n%4<2
 if(i===3||i===4)left=n>=2
 }
 function shoe(isLeft){
 const active=left===isLeft
 return `<g transform="translate(${isLeft?14:42} ${active?1:6}) rotate(${isLeft?-8:8})">
 <path transform="scale(${isLeft?1:-1} 1)" d="M-7 25Q-8 19 -10 12 Q-12 0 1 0 Q11 0 8 14 L6 25Z M-7 27H6V31Q6 37 0 37Q-7 37 -7 31Z" fill="currentColor" opacity="${active?1:.24}"/>
 <text x="0" y="17" text-anchor="middle" font-size="13" font-weight="700" class="${active?'footText':''}">${isLeft?'L':'R'}</text></g>`
 }
 return '<svg class="shoes" viewBox="0 0 56 46" aria-label="'+(word==='Clap'||word==='Face'?'Feet still':left?'Left foot':'Right foot')+'">'+
 (word==='Clap'||word==='Face'?'<text x="28" y="26" font-size="12" text-anchor="middle">Still</text>':shoe(true)+shoe(false))+'</svg>'
}
export function diagram(mode){
 let out=''
 const path=(d,color,w=7)=>out+='<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
 const label=(x,y,t,color=ink)=>out+='<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="13" font-weight="700" fill="'+color+'">'+t+'</text>'
 const head=(x,y,color,name,angle=0)=>{
 out+='<g transform="translate('+x+' '+y+') rotate('+angle+')"><rect x="-33" y="-10" width="66" height="20" rx="10" fill="'+color+'"/><circle r="17" fill="'+color+'" stroke="#fff9ec" stroke-width="2"/><path fill="'+color+'" d="M-6 -20L0 -28 6 -20Z"/></g>'
 label(x,y+38,name)
 }
 if(mode===0){
 head(91,91,rust,'You');head(216,91,gold,'Lizzie')
 path('M64 91Q60 28 120 27',rust);path('M189 91Q184 28 120 27',gold)
 path('M118 91Q138 130 245 108',rust);path('M243 91L245 108',gold)
 label(120,16,'Left hands');label(151,146,'Right hands behind Lizzie')
 }else if(mode===1||mode===3){
 const x=mode===1?96:153
 head(x,75,rust,'You');head(x+100,75,gold,'Lizzie')
 path('M'+(x+27)+' 75l23 -20',rust);path('M'+(x+73)+' 75l-23 -20',gold)
 label(x+50,42,'R + L')
 if(mode===3){head(53,75,ink,'Mary');path('M80 75l23 -20',ink);path('M126 75l-23 -20',rust);label(103,42,'R + L')}
 }else if(mode===2){
 head(115,45,gold,'Lizzie',180);head(192,111,rust,'You')
 path('M142 45L142 87L168 87',gold);path('M165 111L165 68L136 68',rust)
 label(56,76,'Right');label(252,77,'Right')
 }else{
 head(72,76,rust,'You',90);head(226,76,gold,'Lizzie',-90)
 path('M72 49Q90 19 149 19',rust);path('M226 49Q195 19 149 19',gold)
 path('M72 103Q157 152 236 100',rust);path('M226 103Q200 137 106 116',gold)
 label(148,41,'Left + right');label(152,149,'Arm + back')
 }
 return '<svg class="hold" viewBox="0 0 306 158" role="img" aria-label="Hold viewed from above">'+out+'</svg>'
}

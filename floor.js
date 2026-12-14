import {position} from './motion'
const pi=Math.PI, tau=2*pi,clamp=x=>Math.max(0,Math.min(x,1))
const ink='#103e39',rust='#bf411b',gold='#f3bd50'
function dot(x,y,color,label='',angle=null){
 const r=label?16:10
 return '<g transform="translate('+x+' '+y+')"><circle r="'+r+'" fill="'+color+'" stroke="#fffaf0" stroke-width="2"/>'+
 (angle===null?'':'<path d="M-5 -17L0 -24 5 -17Z" fill="'+color+'" transform="rotate('+angle*180/pi+')"/>')+
 '<text text-anchor="middle" y="4" font-weight="700" font-size="12" fill="'+(color===ink||color===rust?'white':ink)+'">'+label+'</text></g>'
}
function line(a,b,color=ink){
 return '<path stroke="'+color+'" stroke-width="3" d="M'+a.join(' ')+'L'+b.join(' ')+'"/>'
}
function willow(t){
 const side=t>=16&&t<36&&Math.floor((t-16)/4)%2===0
 const row=Math.min(2,Math.floor((t-16)/8))
 let x=60,y=30,theta=0,orbit=0
 if(t<16) theta=5*pi*t/16
 else if(side){
 const u=(t-16)%8/4
 x=60+100*(row+clamp(u*5))
 y=30+3*clamp(u*5)
 orbit=-tau*clamp((u-.2)/.8)
 theta=(row+1)*pi
 }else if(t<36){
 x=160+100*row
 const u=(t-20)%8/4
 theta=(row+1+u)*pi
 y=33-3*Math.sin(pi*u)
 }else{
 x=360+65*clamp((t-36)/2)
 theta=pi*(3+3*clamp((t-36)/6))
 y=33+66*clamp((t-42)/2)
 }
 let s='<text x="23" y="130" text-anchor="middle" transform="rotate(-90 23 130)" font-size="12" letter-spacing="2">BAND</text>'
 for(let k of [-1,1])for(let j=0;j<3;j++){
 let a=j===row?orbit:0
 s+=dot(160+100*j-k*33*Math.sin(a),130+k*(66+33*Math.cos(a)),j===row&&side?ink:'#b5cfc3',String(j+1))
 }
 let pts=[1,-1].map(k=>{
 let sign=k*Math.cos(theta)
 return side?[x+sign*33*Math.sin(orbit),130+sign*(y+33-33*Math.cos(orbit))]:[x-k*y*Math.sin(theta),130+k*y*Math.cos(theta)]
 })
 if(!side&&t<42)s+=line(...pts)
 if(side&&(t-16)%8>=.8)pts.forEach((p,i)=>{const k=(i?-1:1)*Math.cos(theta);s+=line(p,[x-k*33*Math.sin(orbit),130+k*(66+33*Math.cos(orbit))])})
 return s+dot(...pts[1],gold,'L')+dot(...pts[0],rust,'You')
}
export function floor(id,t,home=false){
 if(home){
 const points=[-1,1].map(k=>position(id,true,t,k))
 return points.map(({p,yaw},i)=>{
 const x=228+p.x*190,y=130+p.z*190+3*Math.sin(t*tau)
 return '<circle cx="'+(228+(i?68:-68))+'" cy="130" r="57" fill="none" stroke="#8ea89e" stroke-dasharray="4 5"/>'+dot(x,y,i?gold:rust,i?'L':'You',-yaw)
 }).join('')
 }
 if(id===2)return willow(t)
 const trio=id===3, gay=id===0
 const go=(from,to)=>clamp((t-from)/(to-from))
 let advance= gay?go(0,8)-go(8,16):trio?go(8,12)-go(12,16)+go(24,28)-go(28,32):go(0,4)-go(4,8)+go(16,20)-go(20,24)
 const spin=trio?0:go(24,32)
 const angle=0.44-advance*.82-spin*.88
 const spread=trio?43:24+(gay?0:35*(go(8,12)-go(12,16)))
 const shift=trio?-25*(go(2,4)-go(6,8)):0
 const cx=228,cy=130
 let s='<circle cx="228" cy="130" r="90" fill="none" stroke="#8ea89e" stroke-dasharray="5 5"/><path d="M230 40l11 -5v10Z" fill="#78978b"/>'
 for(let j=0;j<6;j++){
 let a=angle+j*tau/6,ca=Math.cos(a),sa=Math.sin(a)
 let center=[cx+90*ca,cy+90*sa]
 const turn=a+spin*tau
 const point=k=>[center[0]+(shift+k*spread)*Math.cos(turn),center[1]+(shift+k*spread)*Math.sin(turn)]
 let p=point(trio?0:-1),q=point(1),r=point(-1)
 if(j){
 for(let k of (trio?[-1,0,1]:[-1,1]))s+=dot(...point(k),'#a4c2b7')
 continue
 }
 if(trio||gay||t<=8||t>=16)s+=line(trio?r:p,q)
 const face=gay?pi*(go(3,4)-go(11,12)):0
 const hold=trio?0:pi/2*(gay?go(23,24)-go(31,32):go(15,16))
 s+=dot(...p,rust,'You',turn+face+hold)
 s+=dot(...q,gold,'L',turn+(gay?-face:face)-hold+(gay?tau*go(17,23):trio?tau*go(20,24):0))
 if(trio)s+=dot(...r,ink,'M',turn-tau*go(20,24))
 }
 return s
}

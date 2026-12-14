import {Vector3,MathUtils} from 'three'
const V=(...a)=>new Vector3(...a),pi=Math.PI,tau=2*pi
const spin=(v,a)=>v.applyAxisAngle(V(0,1,0),a)
const ease=MathUtils.smoothstep
const mix=MathUtils.lerp
const line=(t,a,b)=>MathUtils.clamp((t-a)/(b-a),0,1)
export function cast(id,home){
 if(home)return [-1,1]
 return id===2?[-1,1,-2,2,-3,3,-4,4]:id===3?[-1,1,2]:[-1,1]
}
// k=-1 is the learner, +1 is Lizzie. Numbered pairs stand along the two sides.
function reel(t,k,home){
 const s=Math.sign(k),row=Math.abs(k)-2
 if(home)return {p:V(s*.4,0,0),yaw:s*pi/2}
 const j=Math.min(2,Math.floor((t-16)/8)),b=t-16-8*j
 const side=j>=0&&b<4
 const x=-2.45+1.36*(j+line(b,0,1))
 const orbit=side?-tau*ease(b,1,4):0
 const theta=t<16?5*pi*t/16:t<36?(j+1+line(b,4,8))*pi:pi*(3+3*line(t,36,42))
 const radius=.39+.76*ease(t,42,44)
 let p,dir
 if(row>=0){
 const a=j===row?orbit:0
 p=V(-2.45+1.36*(row+1)-s*.39*Math.sin(a),0,s*(.78+.39*Math.cos(a)))
 dir=s===1?0:pi
 if(side&&j===row)dir+=(-pi/2)*(ease(b,0,1)-ease(b,3.6,4))-a
 }else if(side){
 const sign=-s*Math.cos(theta)
 p=V(x+sign*.39*Math.sin(orbit),0,sign*(.78-.39*Math.cos(orbit)))
 dir=(sign>0?pi/2:-pi/2)-orbit
 }else{
 p=V((t<16?-2.45:x)+.85*ease(t,36,38)+s*radius*Math.sin(theta),0,-s*radius*Math.cos(theta))
 dir=-s*pi/2-theta
 }
 return {p,yaw:dir}
}
export function position(id,home,t,k){
 if(id===2)return reel(t,k,home)
 const go=(a,b)=>ease(t,a,b),dist=home?0:1
 if(id===3){
 const side=k===2?-1:k===1?1:0
 const sway=.07*Math.sin((t-16)*pi/2)*(t>=16&&t<24)
 const x=side*.72+(home?.06:.42)*(go(6,8)-go(2,4))+sway
 const z=-dist*.65*(go(8,12)-go(12,16)+go(24,28)-go(28,32))
 return {p:V(x,0,z),yaw:-side*tau*go(20,24)}
 }
 const barn=id===1
 const turn=barn?0:go(3,4)-go(11,12)
 const a=-tau*line(t,24,32)*dist
 const yaw=k*pi*turn+(!barn&&k===1?-tau*go(17,23):0)+k*pi/2*(go(barn?15:23,barn?16:24)-go(31,32))+a
 const spread=barn?(home?.055:.62)*(go(8,11)-go(12,15)):0
 const p=spin(V(k*(.33+spread),0,0),a)
 const walk=barn?.85*(go(0,3)-go(4,7))+.58*(go(16,20)-go(20,24)):.29*Math.max(0,Math.min(t,16-t))
 p.z-=dist*(walk+1.9*line(t,24,32))
 if(home&&barn)p.z-=.06*(go(16,20)-go(20,24))
 return {p,yaw}
}
export function hand(id,home,t,k,side,p,yaw){
 const go=(a,b)=>ease(t,a,b)
 const free=p.clone().add(spin(V(side*.265,-.20,-.105),yaw))
 if(id===3){
 const lane=k===2?-1:k===1?1:0
 if((lane&&side===lane)||(home&&k===-1&&side===-1))return free
 const lift=go(19,20)-go(24,25)
 const edge=lane||side
 const centre=position(id,home,t,-1).p
 return centre.add(V(edge*mix(.36,.56,lift),.87+.96*lift,-.08))
 }
 if(id===2){
 const j=Math.floor((t-16)/8),b=t-16-j*8
 const outside=t>=16&&t<36&&b<4
 if(Math.abs(k)>1&&(!outside||Math.abs(k)!==j+2))return free
 if(side!==(outside?-1:1))return free
 if(home&&outside)return p.clone().add(spin(V(-.34,.17,-.18),yaw))
 let partner=-k
 if(outside){
 const parity=(j%2===0?1:-1)
 partner=Math.abs(k)>1?Math.sign(k)*parity:k*parity*(j+2)
 }
 const other=position(id,home,t,partner).p
 const reach=other.sub(p);reach.y=0
 if(reach.length()>1.1||t>42)return free
 const elbow=reach.normalize().multiplyScalar(.38)
 return p.clone().add(elbow).add(spin(V(0,.26,-.13),yaw))
 }
 const mid=position(id,home,t,1).p.lerp(position(id,home,t,-1).p,.5)
 const barn=id===1,open=go(31,32)
 const pivot=go(3,4)-go(11,12)
 const right=V(.50,1.44,.164),left=V(-.06,1.18,-.37)
 const initial=barn?(side===-k?V(0,.92,-.08).add(mid):free.clone()):(side===1?right:left).clone().add(mid)
 const target=initial.clone()
 if(barn){
 target.lerp(free,go(7,8))
 target.lerp(p.clone().add(V(0,.24,-.385)),go(10.6,11.2)-go(11.7,12.4))
 }else{
 target.lerp(mid.clone().add(side===1?V(-.06,1.18,.37):V(.50,1.44,-.164)),pivot)
 target.lerp(side===1?mid.clone().add(V(.25,1.88,-.05)):free,go(16,17))
 }
 const ballroom=side===k?V(0,1.32,-.46):k===1?V(-.25,1.25,.22):V(.37,1.21,.15)
 target.lerp(spin(ballroom,home?0:-tau*line(t,24,32)).add(mid),barn?go(15,16):go(23,24))
 return target.lerp(initial,open)
}
export function foot(id,home,t,k,side){
 const beat=Math.floor(t),f=t-beat
 const {p,yaw}=position(id,home,t,k)
 let swing=beat%2===0?1:-1,lift=.10*Math.sin(pi*f),stride=0
 if(id===1){
 if(beat<16)swing=k*(beat%4===3?1:swing)*(Math.floor(beat/4)%2?-1:1)
 else if(beat<24)swing*=k*(beat<20?1:-1)
 if(beat===3||beat===7){swing=-swing;lift=.16*Math.sin(pi*f)}
 if(beat===11||beat===15)lift=0
 }
 if(id<2&&t>=24){
 const onRight=beat%4<2
 swing=(onRight?-1:1)*(id===1?-1:1)
 lift=.105*Math.sin(pi*(t%2)/2)
 }
 if(id===3){
 if(t<8){swing=(t<4?-1:1)*(beat%4===3?-1:1);if(beat%4<2)stride=(beat%4===0?-.15:.07)*Math.sin(pi*f)}
 else if(t<16||t>=24){swing=beat%4<2?-1:1;lift=.095*Math.sin(pi*(t%2)/2)}
 else{swing=beat%4<2?1:-1;if(beat%2)lift=0}
 }
 if(id===2&&Math.abs(k)>1&&(t<16||t>=36||Math.floor((t-16)/8)!==Math.abs(k)-2||(t-16)%8>=4))lift=0
 const local=V(side*.105,.069+(swing===side?lift:0),side===swing?stride:0)
 const fixed=home||id===2||t>=24&&id!==3||id===3&&t<2||[3,11,23].includes(beat)&&id===0
 if(!fixed){
 const a=position(id,home,Math.max(0,beat-1),k).p,b=position(id,home,beat+1,k).p
 const base=position(id,home,beat,k).p
 if(side===swing)base.lerp(a,.52).lerp(b,.72*ease(f,0,1))
 p.lerp(base,.68)
 }
 return {p:p.add(spin(local,yaw)),yaw}
}

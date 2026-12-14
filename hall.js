import * as T from 'three'
const V=(...args)=>new T.Vector3(...args),up=V(0,1,0),pi=Math.PI
const rotate=(v,a)=>v.applyAxisAngle(up,a)
const ramp=(t,a,b)=>T.MathUtils.smoothstep(t,a,b)
const white=0xfff3de,ink=0x103d43,red=0xc63b18,leather=0x321f1c
const sphere=new T.SphereGeometry(1,20,14),box=new T.BoxGeometry()
function group(parent){
 const g=new T.Group();parent.add(g);return g
}
function mesh(parent,geometry,color){
 const m=new T.Mesh(geometry,color.isMaterial?color:new T.MeshStandardMaterial({color,roughness:.78}))
 parent.add(m);return m
}
function oval(parent,color,x,y,z,w,h,d){
 const m=mesh(parent,sphere,color);m.scale.set(w,h,d);m.position.set(x,y,z);return m
}
function block(parent,color,x,y,z,w,h,d){
 const m=mesh(parent,box,color);m.scale.set(w,h,d);m.position.set(x,y,z);return m
}
function fabric(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128
 const c=canvas.getContext('2d')
 c.fillStyle='#165353';c.fillRect(0,0,128,128)
 for(let j=0;j<2;j++){
 for(const [x,w,color] of [[20,44,'#0c1838aa'],[13,4,'#051725'],[68,4,'#051725'],[39,4,'#d24826'],[95,3,'#efc76e']]){
 c.fillStyle=color;c.fillRect(x,0,w,128)
 }
 c.transform(0,1,1,0,0,0)
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(6,2)
 return new T.MeshStandardMaterial({map})
}
function shape(parent,color,profile,depth=1){
 const m=mesh(parent,new T.LatheGeometry(profile.map(([y,r])=>new T.Vector2(r,y)),32),color)
 m.scale.z=depth;return m
}
function limb(parent,color,radius){
 const m=mesh(parent,new T.CapsuleGeometry(radius,.24,6,12),color)
 return (a,b)=>{
 m.position.lerpVectors(a,b,.5)
 m.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize())
 m.scale.y=(a.distanceTo(b)+radius*1.3)/(.24+2*radius)
 }
}
function joint(a,b,length,hint){
 const axis=b.clone().sub(a)
 const bend=Math.sqrt(Math.max(.001,length**2-axis.lengthSq()/4))
 axis.normalize();hint.addScaledVector(axis,-hint.dot(axis)).normalize()
 return a.clone().lerp(b,.5).addScaledVector(hint,bend)
}
function pose(t,k){
 const turn=ramp(t,3,4)-ramp(t,11,12)
 const spin=Math.max(0,t-24)/8
 const a=-spin*2*pi
 const yaw=k*pi*turn+(k===1?-2*pi*ramp(t,17,23):0)+k*pi/2*(ramp(t,23,24)-ramp(t,31,32))+a
 const p=rotate(V(k*.33,0,0),a)
 p.z-=.29*(Math.min(t,16-t)>0?Math.min(t,16-t):0)+1.9*spin
 return {p,yaw}
}
function footprint(t,k,side){
 // Each foot plants on its beat and waits for the other foot to pass.
 const beat=Math.floor(t),f=t-beat
 const swing=t>=24?(beat%4<2?1:-1):beat%2===0?1:-1
 const at=n=>{
 const {p,yaw}=pose(Math.min(32,Math.max(0,n)),k)
 return {p:p.add(rotate(V(side*.105,.069,0),yaw)),yaw}
 }
 if(t>=24){
 const planted=at(t)
 const hop=beat%2===1
 planted.p.y+=(hop?.065:0)*Math.sin(pi*f)
 if(swing!==side)planted.p.y+=.11*Math.sin(pi*(t%2)/2)
 return planted
 }
 const pivot=[3,11,23].includes(beat)
 const a=at(beat-(swing===side&&![4,12].includes(beat)?1:0)),b=at(beat+1)
 if(pivot){
 const c=at(beat)
 const rel=a.p.sub(c.p).add(rotate(V(side*.105,0,0),c.yaw))
 const angle=(b.yaw-c.yaw)*ramp(f,0,1)
 a.p=rotate(rel,angle).lerp(rotate(V(side*.105,.069,0),c.yaw+angle),f).add(pose(t,k).p)
 a.yaw=c.yaw+angle
 return a
 }
 const w=swing===side?ramp(f,0,1):0
 a.p.lerp(b.p,w);a.p.y+=.105*Math.sin(pi*w)
 return {p:a.p,yaw:T.MathUtils.lerp(a.yaw,b.yaw,w)}
}
function dancer(root,k,tartan){
 const girl=k===1,skin=girl?0xf3b387:0xce8355,hair=girl?0x903116:0x39241e
 const shirt=girl?red:white,body=group(root)
 shape(body,girl?red:ink,[[-.05,.16],[0,.172],[.12,.148],[.32,.207],[.40,.205],[.45,.105],[.45,0]],.74)
 const skirt=shape(body,girl?red:tartan,girl?[[-.61,.35],[-.59,.36],[-.38,.285],[0,.16]]:[[-.39,.237],[-.36,.24],[0,.17]],1)
 shape(body,leather,[[0,.178],[.064,.164]],.8)
 block(body,0xe9ad51,0,.032,-.145,.084,.052,.014)
 if(!girl){
 for(let j=0;j<4;j++)oval(body,0xeaba5f,0,.12+j*.065,-.116-j*.012,.012,.012,.012)
 oval(body,white,0,.41,-.117,.092,.085,.032)
 oval(body,red,0,.407,-.15,.058,.023,.02)
 oval(body,leather,0,-.166,-.18,.102,.114,.04)
 }
 oval(body,skin,0,.48,0,.078,.123,.075)
 const head=group(body);head.position.y=.615
 oval(head,skin,0,0,0,.146,.18,.149)
 oval(head,hair,0,.089,.022,.157,.124,.154)
 oval(head,hair,0,.014,.075,.153,.17,.093)
 oval(head,hair,-.051,.13,-.084,.12,.057,.096).rotation.z=-.3
 if(girl)oval(head,hair,0,.12,.166,.115,.108,.113)
 else oval(head,hair,0,-.105,-.023,.139,.093,.13)
 oval(head,skin,0,-.01,-.145,.026,.031,.027)
 oval(head,leather,0,-.069,-.138,.035,.008,.007)
 const sides=[-1,1].map(side=>{
 oval(head,leather,side*.059,.016,-.138,.012,.019,.012)
 oval(head,skin,side*.142,0,0,.026,.038,.024)
 if(girl)oval(head,0xffc651,side*.152,-.042,-.018,.018,.021,.018)
 const shoe=group(root)
 oval(shoe,leather,0,-.004,-.042,.073,.065,.146)
 oval(shoe,0x170f11,0,-.035,-.05,.076,.032,.15)
 const calf=limb(root,girl?skin:white,.059)
 const sleeve=limb(root,shirt,.067),arm=limb(root,skin,.048)
 const palm=oval(root,skin,0,0,0,.051,.065,.046)
 const shade=oval(root,new T.MeshBasicMaterial({color:0x3a190f,transparent:true,opacity:.26}),0,.004,0,.135,.003,.206)
 return (t,p,yaw,target)=>{
 const foot=footprint(t,k,side)
 shoe.position.copy(foot.p);shoe.rotation.y=foot.yaw
 shade.position.set(foot.p.x,.004,foot.p.z);shade.rotation.y=foot.yaw
 const hip=p.clone().add(rotate(V(side*.102,-.025,0),yaw))
 const knee=joint(hip,foot.p,.423,rotate(V(0,0,-1),yaw))
 const hem=hip.clone().add(V(0,girl?-.545:-.325,0))
 hem.lerp(knee,girl?.18:.27)
 calf(hem,foot.p)
 const shoulder=p.clone().add(rotate(V(side*.19,.371,0),yaw))
 const elbow=joint(shoulder,target,.342,rotate(V(side*.65,-1,.22),yaw))
 sleeve(shoulder,elbow);arm(elbow,target);palm.position.copy(target)
 }
 })
 return t=>{
 const {p,yaw}=pose(t,k)
 const wave=Math.sin(t*pi)
 p.y=(girl?.889:.931)+.032*wave*wave
 body.position.copy(p);body.rotation.y=yaw;body.rotation.z=.025*wave
 skirt.rotation.z=-.046*wave
 head.rotation.y=-k*.15
 const pivot=ramp(t,3,4)-ramp(t,11,12)
 const turn=ramp(t,16,17),hold=ramp(t,23,24),open=ramp(t,31,32)
 const z=pose(t,1).p.z
 const mid=pose(t,1).p.lerp(pose(t,-1).p,.5)
 const ballroom=(x,y,z)=>rotate(V(x,y,z),-2*pi*ramp(t,24,32)).add(mid)
 for(const [j,side] of [-1,1].entries()){
 const target=side===1?V(.50,1.44,z+.164):V(-.06,1.18,z-.37)
 target.lerp(side===1?V(-.06,1.18,z+.37):V(.50,1.44,z-.164),pivot)
 target.lerp(side===1?V(.25,1.88,z-.05):p.clone().add(rotate(V(-.31,-.15,-.12),yaw)),turn)
 const frame=side===k?ballroom(0,1.32,-.46):k===1?ballroom(-.25,1.25,.22):ballroom(.37,1.21,.15)
 target.lerp(frame,hold)
 target.lerp(mid.clone().add(side===1?V(.50,1.44,.164):V(-.06,1.18,-.37)),open)
 sides[j](t,p,yaw,target)
 }
 }
}
function decorate(scene){
 scene.background=new T.Color(0x325655)
 scene.fog=new T.FogExp2(0xf4ceb0,.041)
 const floor=new T.Group();scene.add(floor)
 for(let i=-27;i<=27;i++)block(floor,[0xba784b,0xb57242,0xc88651,0xab6d46][Math.abs(i)%4],i*.35,-.04,0,.348,.08,20)
 for(let j=0;j<4;j++){
 const wall=group(scene);wall.rotation.y=j*pi/2
 block(wall,0x22605d,0,2.8,-8,16,5.6,.15)
 block(wall,0x543228,0,.46,-7.87,16,.92,.12)
 for(let i=-3;i<=3;i++){
 const x=i*2.24
 block(wall,0x4a2a1c,x,2.25,-7.78,1.51,2.68,.12)
 block(wall,new T.MeshBasicMaterial({color:0xffdf9b}),x,2.25,-7.69,1.36,2.48,.04)
 block(wall,ink,x,2.25,-7.65,.055,2.48,.04)
 for(const y of [1.84,2.65])block(wall,ink,x,y,-7.65,1.36,.056,.04)
 block(wall,leather,x+1.1,2.5,-7.65,.14,5,.24)
 }
 }
 const key=new T.DirectionalLight(0xffecd2,2.05);key.position.set(-3,5,4)
 scene.add(key,new T.HemisphereLight(0xfff8ea,0xe0a68a,1.68))
 const rim=new T.DirectionalLight(0xffc473,2.4);rim.position.set(2,3,-5);scene.add(rim)
}
export function hall(){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:false})
 const canvas=renderer.domElement
 canvas.setAttribute('aria-label','Gay Gordons in 3D. You wear teal and Lizzie wears red.')
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.04,60)
 decorate(scene)
 const tartan=fabric()
 const dancers=[-1,1].map(k=>dancer(scene,k,tartan))
 function draw(t,view){
 const w=canvas.clientWidth,h=canvas.clientHeight
 if(!w||!h)return
 const scale=Math.min(devicePixelRatio,2)
 if(canvas.width!==Math.floor(w*scale)||canvas.height!==Math.floor(h*scale))renderer.setSize(w*scale,h*scale,false)
 camera.aspect=w/h
 dancers.forEach(d=>d(t))
 const mid=pose(t,1).p.lerp(pose(t,-1).p,.5)
 const [x,y,z,target]={
 Behind:[.5,1.49,3.35,.91],Front:[-.55,1.32,-3.35,.91],Feet:[.28,.66,2.22,.36],Hands:[1.35,2.46,-1.43,1.32],Above:[0,4,.01,0]
 }[view]
 camera.position.copy(mid).add(V(x,y,z));camera.lookAt(mid.add(V(0,target,0)))
 camera.updateProjectionMatrix()
 renderer.render(scene,camera)
 }
 return {canvas,draw}
}

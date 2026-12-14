import {hall} from './hall'
import {readStory} from './stories'
import {livingDance,space} from './living'
import {previews,videoGuide} from './lessons'
import {beginners} from './first'
import {march,silence} from './music'
import {shoes,diagram} from './guide'
import '@fontsource/fraunces/latin-600.css'
import '@fontsource/fraunces/latin-600-italic.css'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-500.css'
import '@fontsource/dm-sans/latin-700.css'
import './style.css'
import {dances} from './dances'
import {floor} from './floor'
const icons=import.meta.glob('/node_modules/lucide-static/icons/{footprints,play,pause,bookmark,arrow-down,arrow-up-right,users,chevron-left,chevron-right,x,repeat-1,volume-2,volume-x,rotate-ccw,hand,arrow-right}.svg',{eager:true,query:'?raw',import:'default'})
const icon=n=>icons['/node_modules/lucide-static/icons/'+n+'.svg']
const $=id=>document.getElementById(id)
document.querySelectorAll('[data-i]').forEach(e=>e.outerHTML=icon(e.dataset.i))
const get=(name,fallback)=>{try{return JSON.parse(localStorage.getItem(name))??fallback}catch{return fallback}}
function save(name,value){try{localStorage.setItem(name,JSON.stringify(value))}catch{}}
let bookmarks=get('fling-saved',[]),only=false
// Keep original IDs for bookmarks, illustrations and choreography.
const ordered=dances.map((dance,id)=>({...dance,id})).sort((a,b)=>a.difficulty-b.difficulty)
const rating=d=>d.difficulty+'/4 · '+['Easy','Gentle','Moderate','Challenging'][d.difficulty-1]
function render(){
 $('all').setAttribute('aria-pressed',!only)
 $('saved').setAttribute('aria-pressed',only)
 $('cards').innerHTML=ordered.map(d=>{
 const i=d.id
 const marked=bookmarks.includes(i)
 return only&&!marked?'':`<article class="card">
 <button class="choose" data-id="${i}"><img src="/${i}.webp" alt="">
 <span class="rating" data-level="${d.difficulty}"><span class="sr">Difficulty </span>${rating(d)}</span><span class="info"><span class="meta">${icon('users')}${d.type}</span>
 <strong>${d.name}</strong>${d.about}<span class="learn">Learn the dance ${icon('arrow-right')}</span></span></button>
 <button class="historyBtn" data-story="${i}">Read the story ${icon('arrow-up-right')}</button>
 <button class="mark" data-mark="${i}" aria-pressed="${marked}" aria-label="Save ${d.name}">${icon('bookmark')}</button></article>`
 }).join('')||'<p class="empty">No saved dances yet. Choose All dances and tap the bookmark on a dance to keep it here.</p>'
}
$('cards').onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.story)return readStory(+b.dataset.story,dances[b.dataset.story].name,openDance,icon)
 if(b.dataset.id)return openDance(+b.dataset.id)
 const i=+b.dataset.mark
 bookmarks=bookmarks.includes(i)?bookmarks.filter(n=>n!==i):bookmarks.concat(i)
 save('fling-saved',bookmarks);render()
 document.querySelector('[data-mark="'+i+'"]')?.focus({preventScroll:true})
}
$('all').onclick=()=>{only=false;render()}
$('saved').onclick=()=>{only=true;render()}
render()
const nav=()=>document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('here',a.hash===(location.hash||'#home')))
window.onhashchange=nav;nav()
$('start').onclick=()=>openDance(ordered[0].id)
$('room').onclick=()=>openDance(get('fling-last',ordered[0].id))
const modal=$('studio')
let lead=0, id,d,t=0,playing=false,loop=false,sound=false,bpm=64,ctx,frame,last,shown=-1
const basics=[
 ['Side by side','Both face the same way, Lizzie on your right. Each reach your left hand forward and lightly join left hands. Pass your right arm behind her shoulders. Meet her right hand above her right shoulder. Keep hands loose so you can turn. You can also practise with arms down.'],
 ['Nearest hands','Stand shoulder to shoulder with Lizzie on your right. Your right hand meets her left between you, low and relaxed. Your free feet on the far sides are the outside feet. Let go before moving apart.'],
 ['Arm turns','Face each other. Both bend your right elbow like a hook. Slip your forearms loosely together at the elbows, right shoulder beside right shoulder. Walk forward around the shared elbow. Let go before meeting the next person. With a side dancer both use left elbows. You can also circle without contact.'],
 ['Hands in a row','Stand shoulder to shoulder. Mary is on your left and Lizzie on your right. Offer your left hand to Mary’s right and your right to Lizzie’s left. Let your arms hang in a soft curve. Lift them for the turns, leaving room above both heads.']
]
const ballroom=['Ballroom hold','Face Lizzie. Your left hand meets her right at about shoulder height. Rest your right hand lightly on her left shoulder blade. Her left hand rests on your upper arm. Leave space between you. To simplify, just hold both hands in front.']
const under=['Underarm turn','Lift the joined hands just above the turning person’s head. They walk a small circle under the arch. Let fingers swivel freely, never pull. Drop hands if the turn feels awkward.']
const terms=['Feet & directions','A count is one pulse. Tap once per click first. To step, move your weight onto that foot. Close means bring the other foot beside it. A hop lands on the same foot. For a skip, step then hop. To pivot, turn on the spot. Anticlockwise means moving round the room with its centre on your left.']
let stage,view='Group',music=false
// Preview the join between figures without adding beats to the music.
const pivotCue='Turn towards each other, then keep turning until you both face back. Keep travelling the same way.'
const gordonsTurns=[
 {from:3,to:4,label:'Half turn',cue:pivotCue},
 {from:11,to:12,label:'Half turn',cue:pivotCue},
 {from:16,to:17,label:'Raise right hands',cue:'Release left hands. Lift your joined right hands above Lizzie’s head.'},
 {from:17,to:23,label:'Underarm turn',cue:'Lizzie turns under your right arm. Stay in place and keep stepping.'},
 {from:23,to:24,label:'Face each other',cue:'Turn a quarter towards each other. Change to ballroom hold for the polka.'},
 {from:31,to:32,label:'Open out',cue:'Release the ballroom hold. Turn side by side to face along the circle again.'}
]
let preview=null,transitions=[],home=get('fling-home',false)
function showTurn(turn){
 seek(turn.from)
 preview=turn
 play()
}
function nextMove(){
 const target=d.moves[which()+1]?.start??0
 const join=target&&transitions.find(turn=>turn.to===target||id===0&&turn.from===target&&target===16)
 if(join)showTurn(join)
 else seek(target)
}
$('feature').onclick=()=>openDance(0)
$('begin').onclick=()=>beginners(modal,openDance,icon)
function draw(){
 if(view==='Group')$('floor').innerHTML=floor(id,t,home)
 else stage.draw(t,view,id,home)
}
window.addEventListener('resize',()=>{if(modal.open&&$('floor'))draw()})
function switchView(name){
 if(name!=='Group'){
 try{stage??=hall();$('stage').append(stage.canvas)}
 catch{
 $('error').textContent='3D needs WebGL. The group view and film are still available.'
 name='Group'
 }
 }
 view=name
 $('stage').hidden=name==='Group'
 modal.querySelector('.map').hidden=name!=='Group'
 modal.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===name))
 draw()
}
function openDance(n,at=0,angle='Behind'){
 stop();view='Group';music=false;modal.onclose=closeDance
 id=n;d=home?livingDance(dances[n],n):dances[n];t=at;shown=-1;loop=false;save('fling-last',id)
 transitions=previews(n,home,gordonsTurns)
 const hold=home&&n===3?basics[1]:home&&n===2?['Elbow changes','Face each other. Bend your right elbows like hooks. Touch lightly and release. Practise the left side in the air.']:basics[n]
 const holds=[hold,...([0,3].includes(n)?[under]:[]),...(n<2?[ballroom]:[]),terms]
 modal.innerHTML=`<div class="row top"><select aria-label="Choose dance" id="pick">${ordered.map(a=>'<option value="'+a.id+'" '+(a.id===id?'selected':'')+'>'+a.difficulty+'/4 · '+a.name+'</option>').join('')}</select><button id="close" aria-label="Close practice">${icon('x')}</button></div>
 <div class="spaceMode"><div class="switch"><button id="full" aria-pressed="${!home}">Dance hall</button><button id="small" aria-pressed="${home}">Living room</button></div>
 <small>${home?'Mind the furniture · Two people, one spot each.':space[n]}</small></div>
 <div class="practice"><div>
 <div class="angles">${['Behind','Front','Feet','Hands','Above','Group'].map(a=>'<button data-view="'+a+'">'+a+'</button>').join('')}</div><div id="stage" hidden></div><div id="error"></div>
 <div class="map"><svg id="floor" viewBox="0 0 456 260" role="img" aria-label="Dance floor from above"></svg>
 <div class="key"><b>You</b><b>L · Lizzie</b>${!home&&id===3?'<b>M · Mary</b>':!home&&id===2?'1–3 · Side dancers':'▲ Facing direction'}</div></div>
 <div class="row controls"><button id="reset" aria-label="Restart dance">${icon('rotate-ccw')}</button><button id="prev" aria-label="Previous beat">${icon('chevron-left')}</button><button id="play" class="primary pill"></button><button id="next" aria-label="Next beat">${icon('chevron-right')}</button><button id="sound" aria-label="Metronome"></button></div>
 <div class="row options"><label>Speed <select id="speed">${[48,64,80,96,112,128].map(v=>'<option value="'+v+'" '+(v===bpm?'selected':'')+'>'+v+' bpm</option>').join('')}</select></label><button id="loop" aria-pressed="false">${icon('repeat-1')} Loop move</button></div><label class="lead"><input id="lead" type="checkbox"> Count me in for four beats</label>
 <label class="lead"><input id="music" type="checkbox"> Play practice music</label>
 </div><div class="cue">
 <div id="part" class="eyebrow"></div><h2 id="lesson"></h2><div id="counts"></div><p id="detail"></p>
 <div id="turns"></div>
 <div class="row"><button id="back">${icon('chevron-left')} Previous move</button><button id="ahead">Next move ${icon('chevron-right')}</button></div>
 <details id="guide"><summary>${icon('hand')} How to stand & hold</summary><p>${d.setup}</p>${holds.map(([name,txt],index)=>'<h3>'+name+'</h3>'+(index===0?diagram(home&&id===3?1:id):name==='Ballroom hold'?diagram(4):'')+'<p>'+txt+'</p>').join('')}</details>
 ${videoGuide(n,icon)}
 <button class="historyBtn" id="inStory">Read the story ${icon('arrow-up-right')}</button>
 </div></div><div class="notes"><strong>Difficulty ${rating(d)}</strong><p>${d.challenge}</p><strong>Getting started</strong><p>${d.setup}</p><p>${d.tip}</p>
 <h3>Jump to a move</h3><div class="chapters">${d.moves.map((m,i)=>'<button data-move="'+i+'">'+(i+1)+'. '+m.title+'</button>').join('')}</div>
 <p class="sources">Follow the highlighted count. The solid shoe shows a suggested foot to use. L means left and R means right. In the turns you can start with either foot. Use the arrows to practise silently, or switch on the speaker for a click on each beat. BPM means beats per minute. The map shows a simplified route. Follow your caller on the night.</p></div>`
 $('close').onclick=()=>modal.close()
 $('inStory').onclick=()=>{stop();readStory(id,d.name,null,icon)}
 const setRoom=value=>{
 if(value===home)return
 stop();home=value;save('fling-home',home)
 const wasMusic=music,countIn=$('lead').checked
 openDance(id,t,view)
 $('music').checked=music=wasMusic
 $('lead').checked=countIn
 }
 $('full').onclick=()=>setRoom(false)
 $('small').onclick=()=>setRoom(true)
 $('pick').onchange=e=>openDance(+e.target.value)
 $('speed').onchange=e=>bpm=+e.target.value
 $('guide').ontoggle=e=>{if(e.target.open){stop();e.target.scrollIntoView({block:'nearest'})}}
 $('play').onclick=()=>playing?stop():play()
 $('sound').onclick=()=>{sound=!sound;if(sound)click(true);paint()}
 $('loop').onclick=()=>{loop=!loop;$('loop').setAttribute('aria-pressed',loop)}
 $('prev').onclick=()=>seek(Math.floor(t)-1)
 $('next').onclick=()=>seek(Math.floor(t)+1)
 $('reset').onclick=()=>seek(0)
 $('back').onclick=()=>seek(d.moves[which()-1]?.start??0)
 $('ahead').onclick=nextMove
 modal.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>{seek(d.moves[b.dataset.move].start);modal.scrollTop=0})
 if(!modal.open)modal.showModal()
 modal.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>switchView(b.dataset.view))
 $('music').onchange=e=>{music=e.target.checked;if(!music)silence()}
 $('turns').onclick=e=>{
 const button=e.target.closest('[data-turn]')
 if(button)showTurn(transitions[+button.dataset.turn])
 }
 modal.querySelector('.videos').onclick=e=>{
 const choice=e.target.closest('[data-film]')
 if(choice||e.target.closest('.film'))stop()
 if(!choice)return
 modal.querySelectorAll('[data-film]').forEach(b=>b.setAttribute('aria-pressed',b===choice))
 modal.querySelectorAll('.clip').forEach((clip,i)=>clip.hidden=i!==Number(choice.dataset.film))
 }
 switchView(angle)
 modal.scrollTop=0;paint()
}
function closeDance(){stop();sound=false;music=false}
function click(strong,beat=false){
 if(preview)return
 if(music&&beat&&!lead)march(Math.floor(t),bpm,id)
 if(!sound||!window.AudioContext)return
 ctx??=new AudioContext()
 if(ctx.state==='suspended')ctx.resume()
 const osc=ctx.createOscillator(),gain=ctx.createGain()
 osc.frequency.value=strong?880:570
 gain.gain.value=.12;gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.08)
 osc.connect(gain).connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.09)
}
function which(){return d.moves.findLastIndex(m=>m.start<=t)}
function seek(v){stop();t=Math.max(0,Math.min(v,d.length-1));paint()}
function stop(){
 silence();playing=false;cancelAnimationFrame(frame)
 if(lead>0||preview){lead=0;preview=null;paint()}
 if($('play'))$('play').innerHTML=icon('play')+' Play'
}
function play(){
 if(t>=d.length)t=loop?d.moves.at(-1).start:0
 lead=!preview&&$('lead').checked?4:0;playing=true;last=null;click(Math.floor(t)%4===0,true);paint()
 frame=requestAnimationFrame(tick)
}
function tick(now){
 if(!playing)return
 const m=d.moves[which()],old=Math.floor(t)
 // RAF can supply a frame time earlier than the event that started playback.
 const elapsed=last===null?0:Math.max(0,Math.min(now-last,200))
 last=now
 const delta=elapsed*(preview?Math.min(40,bpm/2):bpm)/60000
 if(lead>0){
 const before=Math.ceil(lead)
 lead=Math.max(0,lead-delta)
 if(before!==Math.ceil(lead)){click(!lead,true);paint()}
 frame=requestAnimationFrame(tick);return
 }
 t+=delta
 if(preview&&t>=preview.to){t=preview.to;stop();return}
 if(!preview&&loop&&t>=m.start+m.steps.length)t-=m.steps.length
 if(t>=d.length){t=d.length;stop();paint();return}
 if(Math.floor(t)!==old){click(Math.floor(t)%4===0,true);paint()}
 else draw()
 frame=requestAnimationFrame(tick)
}
function paint(){
 const i=which(),m=d.moves[i],end=t===d.length
 draw()
 $('prev').disabled=t===0;$('next').disabled=t>=d.length-1
 $('back').disabled=i===0
 $('ahead').innerHTML=i===d.moves.length-1?'Start again': 'Next move '+icon('chevron-right')
 $('play').innerHTML=playing?icon('pause')+' Pause':icon('play')+(end?' Replay':' Play')
 $('sound').innerHTML=icon(sound?'volume-2':'volume-x')
 $('sound').setAttribute('aria-pressed',sound)
 $('part').textContent=end?'Round complete':'Move '+(i+1)+' of '+d.moves.length
 $('lesson').textContent=end?'You made it round!':m.title
 $('detail').textContent=end?d.tip:m.detail
 {
 const current=transitions.find(turn=>t>=turn.from&&t<turn.to)
 if(current&&!lead&&(preview||current.from!==m.start)){
 $('part').textContent=preview?'Slow preview · Pauses after the turn':'Move '+(i+1)+' · '+m.title
 $('lesson').textContent=current.label
 $('detail').textContent=current.cue
 }
 const options=transitions.map((turn,j)=>{
 if(turn.from<m.start||turn.from>=m.start+m.steps.length)return ''
 return '<button data-turn="'+j+'">'+icon('play')+turn.label+'</button>'
 }).join('')
 $('turns').innerHTML=options&&!lead?'<span>Slow preview</span>'+options:''
 }
 const local=Math.floor(t)-m.start,base=4*Math.floor(local/4)
 $('counts').innerHTML=end?'':m.steps.slice(base,base+4).map((step,j)=>'<button aria-pressed="'+(base+j===local)+'"><b>'+(base+j+1)+'</b>'+shoes(id,i,base+j,step)+step+'</button>').join('')
 Array.from($('counts').children).forEach((b,j)=>b.onclick=()=>seek(m.start+base+j))
 if(lead>0){
 $('part').textContent='Get ready'
 $('lesson').textContent='Start in '+Math.ceil(lead)
 $('counts').innerHTML=[4,3,2,1].map(n=>'<button disabled aria-pressed="'+(n===Math.ceil(lead))+'"><b>'+n+'</b></button>').join('')
 }
 if(shown!==i){shown=i;modal.querySelectorAll('[data-move]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
}

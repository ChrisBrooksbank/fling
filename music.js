// CC0 FreePats samples, trimmed to 1.4 seconds each, mono 24 kHz signed 16-bit PCM.
// Jeff Stauffer, Hohner button accordion https://freepats.zenvoid.org/Organ/accordion.html
// Roberto, Spanish classical guitar https://freepats.zenvoid.org/Guitar/acoustic-guitar.html
import bank from './band.pcm?url&inline'
const pitches=[55,62,67,69,71,74,76,31,38,43,47,50,55,59]
const corrections=[-30,-26,-29,-20,-7,-16,-22]
const levels=[1,1.18,1,.93,.76,.77,1,.87,1,1,1,1,1,.78]
// Original march in G. Each row follows four walking beats.
const melody=[
 [67,69],[71],[74,71],[69,67],
 [64,67],[72,71],[69],[66,62],
 [67,69],[71],[74,76],[74,71],
 [69,66],[62,66],[67],[67,69],
 [71,74],[79],[78,76],[74,71],
 [72,76],[79,76],[74],[69,66],
 [67,71],[74,71],[72,76],[74,72],
 [71,67],[69,66],[67],[67]
]
const chords={
 G:[43,38,50,55,59],C:[36,43,52,55,60],D:[38,45,50,54,57]
}
const harmony='GGGGCCDDGGGGDDGGGGDDCCDDGGCCGDGG'
let context,bus,buffers
function load(){
 const bytes=Uint8Array.from(atob(bank.split(',')[1]),c=>c.charCodeAt(0))
 const pcm=new Int16Array(bytes.buffer)
 return pitches.map((_,i)=>{
 const buffer=context.createBuffer(1,33600,24000)
 const data=buffer.getChannelData(0)
 for(let j=0;j<data.length;j++)data[j]=pcm[i*data.length+j]/32768
 return buffer
 })
}
export function silence(){
 if(bus){bus.gain.setTargetAtTime(0,context.currentTime,.014);bus=null}
}
export function march(beat,bpm,id=0){
 if(!window.AudioContext)return
 context??=new AudioContext()
 if(context.state==='suspended')context.resume()
 buffers??=load()
 if(!bus){
 bus=context.createGain()
 const warmth=context.createBiquadFilter()
 warmth.type='lowpass';warmth.frequency.value=4500;warmth.Q.value=.25
 bus.connect(warmth).connect(context.destination)
 }
 const duration=60/bpm,now=context.currentTime+.008
 function note(midi,start,len,gain,reed=false){
 let index=reed?0:7
 for(let j=index+1;j<(reed?7:pitches.length);j++){
 if(Math.abs(pitches[j]-midi)<Math.abs(pitches[index]-midi))index=j
 }
 const source=context.createBufferSource(),env=context.createGain()
 source.buffer=buffers[index]
 const rate=2**((midi-pitches[index]+(corrections[index]??0)/100)/12)
 source.playbackRate.value=rate
 const when=now+start*duration,end=when+Math.min(len*duration,1.38/rate)
 const volume=gain*levels[index]
 env.gain.setValueAtTime(0,when)
 env.gain.linearRampToValueAtTime(volume,when+(reed?.018:.004))
 env.gain.setValueAtTime(volume*.9,Math.max(when+.025,end-.085))
 env.gain.linearRampToValueAtTime(0,end)
 source.connect(env).connect(bus);source.start(when);source.stop(end)
 }
 // Keep the cadences on the figures. The reel has a longer ending.
 const bar=Math.floor(beat/4),offset=beat%4
 const sequence=[
 [0,1,2,3,4,5,6,7],
 [2,1,0,3,6,5,2,7],
 [4,5,6,7,0,1,2,3,6,2,7],
 [6,5,2,3,0,1,6,7]
 ][id]
 const index=sequence[bar]*4+offset
 const chord=chords[harmony[index]],phrase=melody[index]
 const compound=id===2||id===3
 note(chord[beat%2],0,.81,beat%2?.18:.24)
 chord.slice(2).forEach((pitch,i)=>note(pitch,(compound?.65:.50)+i*.013,compound?.30:.39,.084))
 const dotted=compound||beat%4===0
 if(compound&&offset%2===0&&phrase.length>1){
 const mid=phrase[0]+Math.sign(phrase[1]-phrase[0])*2
 const passing=[64,66,67,69,71,72,74,76,78,79].reduce((a,b)=>Math.abs(mid-a)<Math.abs(mid-b)?a:b)
 ;[phrase[0],passing,phrase[1]].forEach((pitch,j)=>note(pitch,j/3,.33,j?.16:.22,true))
 return
 }
 if(phrase.length===1)note(phrase[0],0,.94,.215,true)
 else{
 const offbeat=dotted?.68:.5
 note(phrase[0],0,offbeat,.22,true)
 note(phrase[1],offbeat,.99-offbeat,.18,true)
 }
}

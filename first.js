import {diagram} from './guide'
const pages=[
 ['Find a pulse','Sit comfortably with your feet on the floor. Start the soft click when you’re ready. Tap a finger on your knee whenever you hear it. Take as long as you like.'],
 ['Feel your weight shift','Stand with your feet a little apart. Let your weight settle over your left foot. Can you lift your right heel easily? Now try the other side.'],
 ['Walk on the spot','Start with your weight on the left. Lift your right foot a little and set it down. Then your left. Try one step per click.'],
 ['Stand side by side','Stand with Lizzie on your right, both looking the same way. Walk together for four small steps. Mary can say “right, left, right, left”.'],
 ['Try the Gay Gordons hold','Stand still. Both reach your left hands forward and join them lightly. Pass your right arm behind Lizzie. Meet her right hand just above her right shoulder. Try letting go and finding the hold again.'],
 ['Turn together','Start with hands free. Face Lizzie and let her face you. Keep turning until you are side by side facing back the way you came. That’s a half turn.'],
 ['Find your way back in','Lose the beat? Let your partner know, make space clear of the moving line and tap along again. Mary can call you in on the next “one”. It’s fine to sit out a round.']
]
export function beginners(modal,openDance,icon){
 let timer,ctx,index=0
 function stop(){
 clearInterval(timer);timer=null
 }
 function render(){
 stop()
 const [title,body]=pages[index]
 modal.innerHTML=`<div class="row top"><strong>First steps</strong><button id="close" aria-label="Close first steps">${icon('x')}</button></div>
 <div class="first"><div class="eyebrow">I’ve never danced before</div>
 <h2>${title}</h2>${index===4?diagram(0):''}<p>${body}</p>
 <button id="pulse">${icon('volume-2')} Start soft click</button>
 <div class="row"><button id="previous" ${index===0?'disabled':''}>Back</button>
 <button class="pill primary" id="continue">${index===pages.length-1?'Try the Gay Gordons':'Continue'} ${icon('arrow-right')}</button></div></div>`
 modal.querySelector('#close').onclick=()=>modal.close()
 modal.querySelector('#previous').onclick=()=>{index--;render()}
 modal.querySelector('#continue').onclick=()=>{
 stop()
 if(index===pages.length-1){modal.onclose=null;modal.classList.remove('intro');openDance(0)}
 else {index++;render()}
 }
 const btn=modal.querySelector('#pulse')
 btn.onclick=()=>{
 if(timer){stop();btn.innerHTML=icon('volume-2')+' Start soft click';return}
 ctx??=new AudioContext();ctx.resume()
 const pulse=()=>{
 const tone=ctx.createOscillator(),gain=ctx.createGain()
 tone.frequency.value=520;gain.gain.value=.09
 gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.12)
 tone.connect(gain).connect(ctx.destination);tone.start();tone.stop(ctx.currentTime+.13)
 }
 pulse();timer=setInterval(pulse,1000);btn.innerHTML=icon('pause')+' Stop click'
 }
 modal.scrollTop=0
 }
 modal.classList.add('intro');render();modal.showModal()
 modal.onclose=()=>{stop();modal.classList.remove('intro')}
}

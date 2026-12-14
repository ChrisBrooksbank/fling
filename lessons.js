const purposes=['Learn it','See it','Experience it']
const films=[
 [
  ['7YIqMg8jnpE','Learning the Gay Gordons','USCN · 5:43','Start with the hold. Find the two left hands in front, then the two right hands over the shoulder. Pause and try it standing still.'],
  ['E7fikiE39Ws','The Gay Gordons','Royal Scottish Country Dance Society · 0:51','Follow one pair through the pivot. Watch where they travel as they turn and begin stepping backwards.'],
  ['g-uSDOjw5v8','Edinburgh Ceilidh Club','HotScotch Ceilidh Band · 3:39','Watch the whole circle for a round. Notice how little space each pair needs when everyone takes small steps.']
 ],
 [
  ['mc0yO39IRKg','Learn to Ceilidh Dance','Iain Hale · 2:31','Pick one dancer. Say “one, two, three, hop” with their first steps. Try tapping that rhythm before getting up.'],
  ['Rii0IEUgXqk','The Commonwealth Ceilidh','Toronto · 3:13','Watch one pair move apart and come back together. Look for the moment they turn to face each other.'],
  ['XfFz4uCbeKg','Edinburgh Ceilidh Club','HotScotch Ceilidh Band · 5:47','Listen for the clap. At some ceilidhs you move on to a new partner. In Fling you stay together.']
 ],
 [
  ['TE3JiKfDpDA','Orcadian Strip the Willow','Nottingham Ceilidh Club · Called by Schuggie Dougie · 6:19','Listen for the caller. Bend your right elbow for your partner, then your left for a side dancer. Practise just the arms.'],
  ['Sh7TChOZ-fA','The weave from above','Orcadian or Shetland Strip the Willow · 0:32','Follow one dancer down the middle. Each time they leave the line, find the partner they come back to. Replay to follow the other dancer.'],
  ['kOK5-Z3Dero','A birthday ceilidh in Usk','Banshee Ceilidh Band · 2:38','Look at the people waiting in the lines. Notice when they step in for a turn and when they make space again.']
 ],
 [
  ['Ohi2t9C3oec','Step We Ceilidh on We Go','RSCDS Stirling · 36:21–39:37','Start with the heel and toe taps. Watch how the three dancers use the same foot, then try it sitting down.',2181],
  ['8cMTarttb9Y','Britannia Two Step','Douglas Watson · 2:29','Watch the middle dancer. Notice how both arms lift to make two arches as the outside dancers turn.'],
  ['2Tc92c6ZGR4','Christmas at Canonbie Village Hall','Frank Brown · 2:27','Pick a trio and watch how they keep their row together. Listen for the beat that brings them back into step.']
 ]
]

export function videoGuide(id,icon){
 const buttons=purposes.map((label,i)=>`<button aria-pressed="${i===0}" data-film="${i}">${label}</button>`).join('')
 const clips=films[id].map(([key,title,credit,cue,start],i)=>`
 <div class="clip" ${i?'hidden':''}>
 <p>${cue}</p>
 <a class="film" href="https://www.youtube.com/watch?v=${key}${start?'&amp;t='+start+'s':''}" target="_blank" rel="noopener">
 ${icon('play')}<span>${title}<small>${credit}</small></span>${icon('arrow-up-right')}</a>
 </div>`).join('')
 return `<section class="videos" aria-label="Video guide">
 <h3>Watch real dancers</h3>
 <div class="picks" role="group" aria-label="Choose a video">${buttons}</div>
 <div aria-live="polite">${clips}</div>
 <small>Opens YouTube in a new tab</small></section>`
}
export function previews(id,home,original){
 if(!id)return original.map(turn=>{
 if(!home)return turn
 if([3,11].includes(turn.from))return {...turn,cue:'Turn towards each other, then face back. Keep your feet on the spot.'}
 if(turn.from===31)return {...turn,cue:'Let go and turn back to stand side by side.'}
 return turn
 })
 const cue=(from,to,label,detail,compact)=>({from,to,label,cue:home&&compact?compact:detail})
 if(id===1)return [
 cue(3,4,home?'Heel lift':'First hop','Hop on your left foot. Lizzie hops on her right.','Lift your left heel. Lizzie lifts her right.'),
 cue(7,8,'Release hands','Finish the hop and release hands before moving apart.','Lift your heel and release hands.'),
 cue(10,12,'Clap together','Bring your own hands together on count four.'),
 cue(15,16,'Face each other','Turn towards your partner and take ballroom hold.','Turn to face each other and join hands.'),
 cue(23,24,'Change to polka','Finish the side steps and prepare to rotate together.','Finish the sway and stay facing each other.'),
 cue(31,32,'Open out','Return to your starting hold, side by side.','Let go and finish facing each other.')
 ]
 if(id===2){
 const list=[cue(14,16,'Release right','Look for the first person on your new side.','Release right elbows. Prepare to offer your left.')]
 for(const b of [16,24,32]){
 list.push(cue(b,b+2,'Left for the line','Meet a side dancer with your left arm.','Offer your left elbow to an imaginary dancer.'))
 list.push(cue(b+3,b+4,'Find Lizzie','Release your left arm and look back to the middle.','Lower your left arm and look at Lizzie.'))
 list.push(cue(b+4,b+6,'Right for partner','Meet with right arms and walk clockwise.','Offer your right elbow to Lizzie. Keep marching on the spot.'))
 }
 list.push(cue(42,44,'Finish together','Release and take a place on the side lines.','Lower your arms and finish together.'))
 return list
 }
 return [
 cue(0,2,'Heel to toe','Keep your weight on your right foot and tap left heel, then toe.'),
 cue(4,6,'Change feet','Keep your weight on your left foot. Tap right heel, then toe.'),
 cue(11,13,'Change direction','Stay facing forward. Reverse the direction of your skips.','Keep alternating feet in place.'),
 cue(19,20,'Raise the arch','Lift both joined hands to make two arches.','Lift your joined hands over Lizzie.'),
 cue(20,24,'Under the arch','Keep facing forward while both neighbours turn.','Stay on your spot as Lizzie turns under your arm.'),
 cue(27,29,'Return together','Keep facing forward as you skip backwards.','Keep stepping in place and lifting your heels.')
 ]
}

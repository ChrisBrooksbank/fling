// Small-space rehearsals use the full dance's beat positions so it's easy
// to compare the same figure in both views.
export const space=[
 'A clear path for eight walking steps, plus room to turn as a pair.',
 'Room for three steps forward and two side skips away from each other.',
 'An aisle between two facing lines, with space for pairs to turn.',
 'Three people abreast, with space to skip sideways and forward.'
]
const march='Right Left Right Left'
const repeat='Step Lift Step Lift Step Lift Step Lift'
const pivot=['Pivot on the spot','March in place. On four, turn towards each other and keep turning until you both face the other way. Try hands free first.',march]
const stay=['March in place','Stay on your own patch of floor. Count four steps together instead of walking backwards.',march]
const bounce=['Step and lift','Stay side by side. Step, lift the heel of the foot you’re standing on, then change feet. Repeat once.',repeat]
const outside=['Left for the line','Let go. Each bend your left elbow towards an imaginary side dancer. March for four counts.','Left Step Step Drop']
const inside=['Right for Lizzie','Face each other and offer right elbows again. Count four in place, then release.','Right Step Step Drop']
const drills=[
 [
  pivot,stay,pivot,stay,
  ['Turn under one arm','Keep stepping on the spot. Release left hands. Lift your right hands and let Lizzie turn in place. If space is tight, simply mark the arch. Then face each other.',march+' '+march],
  ['Polka in place','In a loose ballroom hold, step and lift your heel instead of hopping. Alternate feet without circling the room. Open out on eight.',repeat]
 ],
 [
  ['Three and lift','March on the spot, starting on your left and Lizzie’s right. On four, lift your standing heel.','Left Right Left Lift'],
  ['Change feet','Repeat starting on your right and Lizzie’s left. Let go on four.','Right Left Right Lift'],
  ['Lean and clap','Shift away from each other without moving your feet. Come back to centre and clap on four.','Lean Hold Centre Clap'],
  ['Face each other','Take three tiny steps in place. Turn to face each other and join both hands on four.','Right Left Right Face'],
  ['Sway together','Shift your weight to your left while Lizzie shifts to her right. Return to centre, repeat, then change direction.','Left Centre Left Centre Right Centre Right Centre'],
  ['Polka in place','Stay facing each other. Step on your left, lift the heel, then switch feet. Lizzie mirrors you. Repeat once.',repeat]
 ],
 [
  ['Right for your partner','Stand facing each other. Offer right elbows without pulling. March in place for sixteen counts. No spinning.','Step '.repeat(16).trim()],
  outside,inside,outside,inside,outside,
  ['Finish together','Offer right elbows and count eight small steps together. Release on eight.',march+' '+march]
 ],
 [
  ['Left heel and toe','Both tap your left heel, then toe. Put your weight on the left and bring the right foot alongside.','Heel-L Toe-L Left Close'],
  ['Right heel and toe','Tap with the right heel, then toe. Shift your weight right and bring the left foot alongside.','Heel-R Toe-R Right Close'],
  bounce,
  ['Sway on the spot','Shift your weight to the right, hold, then to the left. Keep both feet down.','Right Hold Left Hold'],
  ['One little arch','Keep swaying. Lift your joined hands into an arch. Lizzie can turn under it or simply stay beside you.','Right Hold Left Hold'],
  bounce
 ]
]
const setup=[
 'Start beside Lizzie, with Lizzie on your right. Check you can each turn in place. If not, try just the marching and hand positions.',
 'Stand side by side, Lizzie on your right. Join nearest hands. You can practise the rhythm seated by tapping your feet.',
 'Stand facing Lizzie. This drill rehearses the arm changes without a line of dancers. Keep your feet under you.',
 'Stand side by side with Lizzie on your right. Join nearest hands. You’ll practise the middle and right parts of the trio.'
]
export function livingDance(dance,id){
 const moves=dance.moves.map(({start},i)=>{
  const [title,detail,words]=drills[id][i]
  return {start,title,detail,steps:words.split(' ')}
 })
 return {...dance,moves,setup:setup[id],tip:'Swap roles and try the same move again. Switch to Dance hall to see where those steps take you in the full dance.'}
}

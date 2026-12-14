const spin = ['Polka round','Face each other in a loose ballroom hold. Turn clockwise as a pair, travelling anticlockwise around the hall. Walking the turn is fine.','Step Hop Step Hop Step Hop Step Hop']
const travel = ['Forward & back','Keep hands joined. Two little skips forward, then two back. A step and a gentle bounce work too.','Forward Bounce Forward Bounce Back Bounce Back Bounce']
const side = n => ['Left with the side', 'Go to person '+n+' on your side of the floor. Offer left arms, go once round anticlockwise and come back in. Look for your partner.', 'Meet Turn Turn Return']
const partner = ['Right with partner','Meet in the middle. Link right arms and go halfway round clockwise. You’ve swapped sides. Look one place further down the line.', 'Meet Turn Turn Release']
export const dances = [
{
 name:'The Gay Gordons',type:'Couples',difficulty:3,challenge:'You pivot together while travelling in the same direction, then change holds.',about:'Walk, pivot and twirl in a big circle of couples.',
 setup:'Stand side by side, facing anticlockwise round the hall. You’re on the inside, Lizzie on the outside. Join left hands in front and right hands just above her right shoulder. Mary can call the counts.',
 tip:'Say “same way, new face” on count four. Pivot together and keep travelling the way you were going. Try it without holding hands first.',
 moves:[
 ['Walk forward','Start on your right foot. Take four small walking steps together. On the fourth, turn towards each other to face back.','Right Left Right Left'],
 ['Back up','Walk backwards in the same direction you were travelling. Keep your steps small.','Right Left Right Left'],
 ['Walk home','Now walk forward the way you came. Pivot towards each other again on four.','Right Left Right Left'],
 ['Back into place','Back up four steps. You should end up where you began, facing the original way.','Right Left Right Left'],
 ['Under the arm','Let go of left hands. Raise your joined right hands for Lizzie to turn underneath. Keep time on the spot, then face each other.','Right Left Right Left Right Left Right Left'],spin]
},
{
 name:'Canadian Barn Dance',type:'Couples',difficulty:2,challenge:'The walking rhythm repeats. The challenge is timing the clap and coming back together.',about:'Three steps, a hop and a clap with your partner.',
 setup:'Stand side by side facing anticlockwise around the hall. Join nearer hands. You’re on the inside, Lizzie on the outside. Here you keep your partner. Listen for a change if your caller teaches a progressive version.',
 tip:'Say “one, two, three, up” as you walk. You can lift a heel instead of hopping. Mary can clap on every fourth count to help.',
 moves:[
 ['Three and hop','Start on the foot furthest from your partner. Take three steps forward, then hop on the foot you landed on.','Left Right Left Hop'],
 ['Back and hop','Three steps back. Hop on your right foot. Release hands.','Right Left Right Hop'],
 ['Apart and clap','Skip sideways away from each other twice. Clap on four.','Left Close Left Clap'],
 ['Come together','Skip back towards each other twice. Face each other and take a loose ballroom hold.','Right Close Right Face'],
 ['Side and back','Move together to your left for two side skips, then to your right for two. Your partner mirrors you.','Left Close Left Close Right Close Right Close'],spin]
},
{
 name:'Strip the Willow',type:'Long lines',difficulty:4,challenge:'You alternate arms and partners while moving down the line.',about:'Weave down the line, alternating partners and arms.',
 setup:'Orcadian version · Two lines face each other. You and Lizzie start nearest the band on the left of the map. Mary is the first side dancer marked 1 on the top row. This drill follows one couple through three pairs.',
 tip:'Right for Lizzie, left for the line. Try just one side turn with Mary, then a right turn with Lizzie. At a real ceilidh, keep going to the end, spin out and join the lines. The caller cues the next couple.',
 moves:[
 ['Right at the top','Link right arms with Lizzie. Walk clockwise for eight bars, ending across from your starting place. The number of turns is flexible.','Walk '.repeat(16).trim()],
 side(1),partner,side(2),partner,side(3),
 ['Finish together','Right arms with Lizzie again. Spin to the end of the phrase and take your places at the bottom of the lines.','Meet Turn Turn Turn Turn Turn Open Join']]
},
{
 name:'Britannia Two-Step',type:'Trios',difficulty:1,challenge:'All three of you start on the same foot and stay together in one row.',about:'A dance for three, with heel taps and turns.',
 setup:'Stand between Lizzie and Mary, all facing anticlockwise round the room. Join nearest hands. Everyone uses the same foot. Other trios line up ahead and behind.',
 tip:'Try the first four counts sitting down. Tap your left heel, then your toe, and slide left. Once everyone has it, stand up and join hands.',
 moves:[
 ['Heel, toe, left','Touch your left heel then toe to the floor. Skip a little to the left.','Heel-L Toe-L Left Close'],
 ['Heel, toe, right','Repeat with the right foot and skip right.','Heel-R Toe-R Right Close'],travel,
 ['Set on the spot','Shift your weight right, close, right, then left, close, left. For now just sway once each way.','Right Hold Left Hold'],
 ['Two turns','Keep setting in the middle. Lift both hands so Lizzie and Mary can each turn under an arm.','Right Hold Left Hold'],travel]
}]
for(const d of dances){
 let start=0
 d.moves=d.moves.map(([title,detail,words])=>{
 const steps=words.split(' '), move={title,detail,steps,start}
 start+=steps.length
 return move
 })
 d.length=start
}

const tradition='https://www.scotlandsmusic.com/Explore/Dances'
export const stories=[
 {
 title:'A march that turns on its heel',
 alt:'A fiddler plays for promenading couples under a ballroom chandelier.',
 text:'A dance called the Gay Gordons was mentioned as early as 1907. One tune closely associated with it is The Gordon Highlanders, by Scottish fiddler James Scott Skinner. Put yourself in the fiddler’s place for a moment. A whole room of people turns round in front of you, yet the procession keeps going the same way.',
 look:'Watch one couple against the windows. Which way are they travelling just after they turn?',
 credit:'Scotland’s Music · The Gay Gordons',url:tradition
 },
 {
 title:'A hop in the etiquette book',
 alt:'A couple hop in an open barn while an accordion player keeps time.',
 text:'Tucked among advice on weddings, dinner tables and polite society, an old edition of Modern Etiquette taught readers how to dance the Barn Dance. The opening would feel familiar today. The partners started on opposite feet, took three steps and hopped. In that account they went forward twice. In our Canadian version the second hop brings you back home.',
 look:'Count the steps before the first hop. See if you can predict the exact moment both dancers leave the floor.',
 credit:'Modern Etiquette · The Barn Dance, via the Library of Dance',url:'https://www.libraryofdance.org/manuals/1887-Warne-Modern_Etiquette_%28Arc%29.pdf#page=143'
 },
 {
 title:'A dance as long as a street',
 alt:'Neighbours arrive at an island hall beside the sea in Orkney.',
 text:'Imagine walking into an island hall and finding the line stretches all the way out of the door. On 30 December 2000, Edinburgh gave Strip the Willow a whole street. As part of the Hogmanay celebrations, 1,914 people danced on George Street and set a world record.',
 look:'Follow just one red dress in the Orcadian version. Every trip out to the side ends with a return to the same partner. That’s how a long line becomes a series of little reunions.',
 credit:'Scotland.org · Edinburgh’s Hogmanay',url:'https://www.scotland.org/events/hogmanay/edinburghs-hogmanay'
 },
 {
 title:'Three people, two arches',
 alt:'A trio dancing a heel step together under village bunting.',
 text:'The two-step was an American ballroom favourite in the 1890s. It crossed the Atlantic around the turn of the century. The Britannia gives that story a lovely twist. Instead of pairing off, three dancers stand in a row. When the middle dancer lifts both hands, one row turns into two arches.',
 look:'Watch the person in the middle. While both neighbours turn, the middle dancer can stay facing the band and keep the beat for all three.',
 credit:'Scotland’s Music · The Two-Step',url:tradition
 }
]
export function readStory(id,name,learn,icon){
 const s=stories[id],box=document.createElement('dialog')
 box.className='print'
 box.setAttribute('aria-label',s.title)
 box.innerHTML=`<div class="row top"><strong>${name}</strong><button id="dismissStory" aria-label="Close story">${icon('x')}</button></div>
 <div class="printBody"><img src="/print${id}.webp" alt="${s.alt}">
 <article><div class="eyebrow">The story behind the dance</div><h2>${s.title}</h2>
 <p>${s.text}</p><p><strong>Look out for this</strong><br>${s.look}</p>
 <a class="sources" href="${s.url}" target="_blank" rel="noopener">${s.credit} ↗</a>
 ${learn?'<button class="pill dark">Try this dance '+icon('arrow-right')+'</button>':''}</article></div>`
 document.body.append(box)
 box.querySelector('#dismissStory').onclick=()=>box.close()
 if(learn)box.querySelector('.pill').onclick=()=>{box.close();learn(id)}
 box.onclose=()=>box.remove()
 box.showModal()
}


import {reactions,chatter,branches,hints,achievement} from '../data/banter'
import {save,type GameState} from '../systems/state'
import {panel,add,button} from './panel'
import {say} from './dialog'
import type {AudioManager} from '../systems/audio'
let mood='',expires=0
function emote(value:string){mood=value;expires=performance.now()+1900}
export function reaction(){return performance.now()<expires?mood:''}
let previous=-1,next=30+Math.random()*60,branch=0,pets=0,cycle=0
function converse(back:()=>void,index:number){
 const [question,a,b,c,d]=branches[index]
 const answer=(text:string)=>{back();say(text)}
 const q=panel('K-07',()=>answer(reactions.ignore),'friends')
 const text=add(q,'p')
 let j=0
 const timer=setInterval(()=>{text.textContent=question.slice(0,++j);if(j>=question.length||!q.isConnected)clearInterval(timer)},21)
 button(q,a,()=>answer(b));button(q,c,()=>answer(d))
}
export function comment(dt:number,back:()=>void){
 if((next-=dt)>0)return
 next=30+Math.random()*60
 if(++cycle%3===0){say(chatter[Math.floor(Math.random()*chatter.length)]);return}
 const i=(previous+1+Math.floor(Math.random()*(branches.length-1)))%branches.length
 previous=i;converse(back,i)
}
export function friends(s:GameState,back:()=>void,audio:AudioManager,goat=false){
 next=30+Math.random()*60
 const p=panel(goat?'G-01':'K-07',back,'friends')
 const answer=(text:string)=>{save(s);back();say(text)}
 if(goat){
 if(!s.goats.includes(s.level))s.goats.push(s.level)
 if(s.goats.length>=3&&!s.loot.includes(achievement))s.loot.push(achievement)
 save(s);audio.sound('goat')
 add(p,'p',reactions.goat+'  K-07 · Mmmmm.')
 button(p,'¿Qué?',()=>answer('Siento una conexión espiritual con esa señora.'))
 add(p,'p',s.goats.length>=3?achievement:'Hallazgos · '+s.goats.length+'/3')
 button(p,'Acariciar',()=>{emote('goat');audio.sound('goat');answer('Dice que tu técnica es aceptable. Le dio un 9,8.')})
 button(p,'Dar trébol',()=>{emote('feed');audio.sound('goat');answer('Se comió el trébol. Y la etiqueta de garantía.')})
 return
 }
 add(p,'b','◉  ‿  ◉','face')
 button(p,'Hablar',()=>{
 if(branch%branches.length===previous)branch++
 previous=branch++%branches.length
 converse(back,previous)
 })
 button(p,'Terminar conversación',back)
 button(p,'Acariciar',()=>{emote('pet');audio.sound('pet');answer(pets++?reactions.again:reactions.pet)})
 button(p,'Molestar',()=>{emote('mad');answer('Una cosa te pedí. UNA. No toques el botón de fábrica.')})
 button(p,'Pista',()=>answer(hints[s.level]))
 button(p,s.waiting?'Sígueme':'Espera',()=>{s.waiting=!s.waiting;answer(s.waiting?'Me quedo aquí. Por radio sigo siendo insoportable.':'Motores listos. Dignidad en reparación.')})
}

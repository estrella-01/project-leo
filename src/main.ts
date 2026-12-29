import {farewell} from './ui/farewell'
import './style.css'
import {GoatRun,goatScreen} from './scenes/goatRun'
import {rewards} from './ui/transmission'
import {cinema} from './scenes/cinema'
import {City,letter,ending,scope} from './scenes/beyond'
import {letters} from './data/letters'
import {Arcade,consume} from './systems/arcade'
import {AudioManager} from './systems/audio'
import {zones} from './scenes/zones'
import {snack} from './entities/creatures'
import {friends,comment,reaction} from './ui/friends'
let lastAlert=-30,running=false,seated=false
let city:City,arcade=new Arcade(),use='',eating='',chew=0
const audio=new AudioManager(()=>s)
import {trials} from './minigames/trials'
import {engineering} from './minigames/engineering'
import {play} from 'leo-driver'
import {restartLevel,fresh,save,read,advance} from './systems/state'
import {keys,bind,controls,axes} from './systems/input'
import {hits} from './systems/collision'
import {names,colors,layout,tasks,secrets} from './levels/maps'
import {reactions} from './data/banter'
import {intro} from './data/story'
import {hero,bot,sheet,box,glow} from './entities/art'
import {sky,facility,machine,station,gates} from './scenes/paint'
import {say,speech} from './ui/dialog'
import {main,hud,panel,clear,button,add} from './ui/panel'
import type {Mission} from './types/game'
const canvas=document.createElement('canvas'),c=canvas.getContext('2d')!
let s=read()||fresh(),a=sheet(s),home=true,finale=false,t=0,x=0,y=0,rx=0,ry=0,face=false,idle=0,hit=0,pose=0,deaths=0,room=facility(0),near=-1
let mission:Mission={s,win,back:resume,tick:()=>{}}
function menu(){
 document.body.classList.toggle('reduced',s.reduced)
 goatRun=undefined;home=true;finale=false
 const p=panel('',undefined,'title')
 add(p,'b','PROJECT');add(p,'h1','L.E.O.');add(p,'p','THE LAST PROTOCOL')
 const has=!!read()
 if(has)button(p,'▶  Continuar',()=>{s=read()!;start()},'primary')
 if(s.done&&s.reward)button(p,'Archivo final',()=>finishFilm(4))
 if(s.done&&s.dlc)button(p,'GOAT PROTOCOL',()=>bonus())
 const begin=()=>{s={...fresh(),settings:s.settings,music:s.music,legacy:s.legacy,cues:s.cues,reduced:s.reduced,effects:s.effects,volume:s.volume};save(s);start()}
 button(p,'Nueva partida',()=>{if(!has)return begin();const q=panel('¿Reiniciar partida?',menu);add(q,'p','Se reemplazará tu progreso actual.');button(q,'Reiniciar',begin);button(q,'Volver',menu)},has?'':'primary')
 button(p,'Configuración',()=>settings(menu))
}
function settings(back:()=>void){
 const p=panel('Configuración',back)
 for(const key of ['shirt','pants','fx'] as const){
 const label=key==='shirt'?['Azul','Coral','Oro','Turquesa'][s.settings.shirt]:key==='pants'?['Índigo','Vino','Petróleo'][s.settings.pants]:s.settings.fx?'Sí':'No'
 button(p,({shirt:'Camiseta',pants:'Pantalón',fx:'Partículas'})[key]+' · '+label,()=>{
 if(key==='fx')s.settings.fx=!s.settings.fx;else s.settings[key]=(s.settings[key]+1)%(key==='shirt'?4:3)
 a=sheet(s);if(read())save(s);settings(back)
 })
 }
 for(const [key,label] of [['music','Música'],['legacy','Música anterior en bucle'],['cues','Música de persecución'],['effects','Efectos'],['reduced','Reducir movimiento']] as const)
 button(p,label+' · '+(s[key]?'Sí':'No'),()=>{s[key]=!s[key];document.body.classList.toggle('reduced',s.reduced);if(read())save(s);settings(back)})
 const vol=add(p,'input') as HTMLInputElement
 vol.type='range';vol.ariaLabel='Volumen';vol.value=String(s.volume*100)
 vol.oninput=()=>{s.volume=Number(vol.value)/100;if(read())save(s)}
 add(p,'p','Q · pulso defensivo / K · compañero')
 add(p,'p','Mando o WASD / flechas · E o espacio para actuar · Esc para pausar')
 button(p,'Volver',back)
}
function pause(){
 if(home||finale)return
 if(!main.hidden){main.querySelector<HTMLButtonElement>('.close')?.click();return}
 const p=panel('Pausa',resume)
 button(p,'Reanudar',resume,'primary');button(p,'Configuración',()=>settings(()=>{resume();pause()}));button(p,'Inicio',menu)
}
function inventory(){
 const p=panel('Archivo · '+s.modules.length+'/7',resume)
 add(p,'p',s.bag.join(' · ')||'Sin equipo')
 add(p,'p',s.loot.join(' · ')||'Cofres sin explorar')
 for(const name of new Set(s.food))button(p,'Consumir '+name,()=>{if(consume(s,name)){chew=1.3;eating=name;resume();say(name==='Coca-Cola'?reactions.cola:reactions.eat)}})
 if(s.score)add(p,'p','Pista · '+s.score+' puntos')
 for(const n of s.letters)button(p,'✉ '+letters[n-1][0],()=>letter(n,inventory))
}
function resume(){
 running=false;clear();hud.replaceChildren();mission.tick=()=>{}
 add(hud,'div','','').id='goal'
 if(goatRun)button(hud,'Balar',bleat)
 else button(hud,'K-07',()=>friends(s,resume,audio))
 if(!goatRun)button(hud,'▤',inventory).ariaLabel='Inventario'
 button(hud,'Ⅱ',pause).ariaLabel='Pausa'
 const pulse=button(hud,'Pulso',defend);pulse.id='pulse';pulse.onpointerdown=defend
 pulse.hidden=!goatRun&&[6,8].includes(s.level)
 const run=add(hud,'button','Correr');run.id='run';run.hidden=!!goatRun
 run.onpointerdown=e=>{run.setPointerCapture(e.pointerId);running=true}
 run.onlostpointercapture=()=>running=false
 const j=add(hud,'div');j.id='stick';add(j,'i');bind()
 const b=add(hud,'button');b.id='act';b.onpointerdown=action;b.onclick=e=>{if(!e.detail)action()}
}
function defend(){
 if(goatRun&&main.hidden){goatRun.attack();return}
 if(!main.hidden||[6,8].includes(s.level)||!arcade.pulse())return
 audio.sound('pulse')
 if(s.level===7)city.repel()
}
window.addEventListener('keydown',e=>{
 if(!main.hidden||e.repeat)return
 if(e.code==='KeyQ')defend()
 if(e.code==='KeyB')bleat()
 if(!goatRun&&e.code==='KeyK')friends(s,resume,audio)
})
function spawn(){
 [x,y]=s.checkpoint
 if(s.level!==7){
 const walls=gates(s.level,s.step)
 if(hits(x,y,walls)){
 outer:for(let r=4;r<=160;r+=4)for(let i=0;i<16;i++){
 const u=x+r*Math.cos(i*Math.PI/8),v=y+r*Math.sin(i*Math.PI/8)
 if(!hits(u,v,walls)){x=u;y=v;break outer}
 }
 }
 }
 rx=x+37;ry=y-48;near=-1
}
let goatRun:GoatRun|undefined
function bonus(stage='intro'){
 if(!s.done||!s.dlc)return
 finale=false;home=false;goatRun=undefined
 goatScreen(s,()=>{goatRun=new GoatRun();resume()},()=>stage==='won'?farewell(menu,()=>audio.sound('goat')):finishFilm(4),stage)
 if(stage==='won')button(main.querySelector('section')!,'Continuar',()=>farewell(menu,()=>audio.sound('goat')),'primary')
}
function bleat(){if(goatRun){goatRun.bleat=.8;audio.sound('goat')}}
const reduce=()=>s.reduced||matchMedia('(prefers-reduced-motion: reduce)').matches
let elapsed=0,shown=false,celebrating=false
function finishFilm(index=0){
 home=false;finale=true;elapsed=20;shown=true
 ending(menu,playFilm,()=>{celebrating=true},()=>rewards(s,audio,()=>finishFilm(4),()=>bonus()),index)
}
function playFilm(){
 audio.rewind();elapsed=0;shown=celebrating=false
 if(reduce()){finishFilm();return}
 button(panel('',undefined,'film'),'Saltar',()=>finishFilm())
}
function start(){
 seated=false;home=false;arcade=new Arcade();hit=chew=0;use='';a=sheet(s);mission={s,win,back:resume,tick:()=>{}}
 if(s.done){finale=true;playFilm();return}
 if(!s.hp){gameOver();return}
 room=facility(s.level);spawn();city=new City(x,y,()=>damage(true));resume();say(intro[s.level])
}
function win(){
 const n=s.level
 audio.sound('door')
 s.bag.push(tasks[n][s.step]+(n===5&&s.step<2?[' · 6',' · 3'][s.step]:''));s.step++;s.checkpoint=[x,y]
 if(s.step===tasks[n].length){
 advance(s);save(s);start();if(n>0&&n<8)letter(n,()=>{resume();say(intro[s.level])});return
 }
 save(s);resume();say(n===0?['La red está muerta. Palanca A al sureste.','Puerta A abierta. Necesitamos una llave al norte.','Ahora el relé B. Al sur.','Busca la tarjeta en la sala C.','El generador necesita esa llave.','¡Hay corriente! Sal por el este.'][s.step-1]:[1,2,3].includes(n)&&s.step===tasks[n].length-1?reactions.win:'Recuperado. Sigue la baliza dorada.')
}
function action(){
 if(!main.hidden)return
 if(goatRun){goatRun.jump();return}
 if(s.level===7){city.jump();return}
 audio.sound(s.level===6?'fry':'pet')
 pose=.32
 if(seated){seated=false;return}
 if(use&&near!==s.step){
 if(use==='Mesa'){seated=true;say('¿Un descanso? Abre ▤ para comer o K-07 para conversar.');return}
 if(use==='G-01'){friends(s,resume,audio,true);return}
 if(!s.food.includes(use)){s.food.push(use);save(s);say(use+' · en el inventario ▤')}else say('Ya llevas una. Abre ▤ para consumirla.')
 return
 }
 if(near===99){s.loot.push(secrets[s.level]);save(s);say(reactions.rare+' · '+secrets[s.level]);near=-1;return}
 if(near!==s.step){say('Acércate a la baliza dorada.');return}
 if(s.level===8&&s.step===2){scope(mission);return}
 if(engineering(mission)||trials(mission))return
 win()
}
function gameOver(){
 const p=panel('GAME OVER',undefined,'lost')
 add(p,'p',names[s.level]+' · Módulos a salvo '+s.modules.length+'/7')
 button(p,'Reiniciar nivel',()=>{restartLevel(s);start()},'primary');button(p,'Inicio',menu)
}
function damage(fall=false){
 if(fall)arcade.cooldown=0
 if(arcade.shield>0||arcade.cooldown>1.19)return
 if(arcade.hurt(s))gameOver()
 else say(reactions.hurt)
 hit=1;audio.sound('hit')
}
canvas.addEventListener('pointerup',e=>{
 if(home||finale||goatRun||!main.hidden||s.level===7||arcade.danger)return
 const rect=canvas.getBoundingClientRect(),w=canvas.width,h=canvas.height
 const cx=w>960?(960-w)/2:Math.max(0,Math.min(960-w,x-w/2))
 const cy=h>480?(480-h)/2:Math.max(0,Math.min(480-h,y-h*.51))
 if(Math.hypot(e.clientX-rect.left-(rx-cx)*rect.width/w,e.clientY-rect.top-(ry-cy)*rect.height/h)<27&&Math.hypot(x-rx,y-ry)<99)friends(s,resume,audio)
})
function frame(ms:number){
 const dt=Math.min(.04,ms/1000),portrait=innerHeight>innerWidth
 const scale=finale?Math.max(1,Math.min(innerWidth/320,Math.max(innerWidth/640,innerHeight/440))):home?Math.max(1,Math.min(innerWidth/360,innerHeight/285)):Math.max(.72,Math.min(innerWidth/325,innerHeight/340,2.2))
 audio.mix(finale?(elapsed>=5?'final':'silent'):goatRun?'silent':!home&&(arcade.danger||s.level===7)?'accion':'aventura-suave',dt)
 const w=Math.round(innerWidth/scale),h=Math.round(innerHeight/scale)
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 c.imageSmoothingEnabled=false
 if(!main.hidden&&main.classList.contains('farewell')){
 t+=dt
 cinema(c,w,h,reduce()?20:20+t,s.settings.fx&&!reduce(),true,a)
 return
 }
 if(home||finale){
 t+=dt;sky(c,w,h,finale&&reduce()?1:t)
 if(finale){
 if(!reduce())elapsed+=dt
 if(!shown&&elapsed>=20)finishFilm()
 cinema(c,w,h,elapsed,s.settings.fx&&!reduce(),celebrating,a);return
 }
 const px=w*(portrait?.52:.726),py=h*(portrait?.618:.798)
 box(c,px-100,py,200,h,'#101020');box(c,px-102,py,204,3,'#55fafa')
 for(let i=0;i<8;i++)box(c,px-94+i*25,py+8,17,3,'#854af4')
 hero(c,a,px,py,Math.floor(t*2)%2,false,portrait?3:Math.max(2,Math.round(h/107)));bot(c,px+45,py-59,t)
 return
 }
 if(!main.hidden){mission.tick(dt);return}
 t+=dt;hit-=dt;pose-=dt;chew-=dt
 if(goatRun){
 const g=goatRun,status=g.step(dt,axes()[0])
 hud.children[0].textContent='♥'.repeat(g.life)+' ★ '+g.stars+' · '+Math.floor(g.x/108)+'%'
 document.getElementById('pulse')!.textContent=g.butt>0?g.butt.toFixed(1):'Testazo'
 document.getElementById('act')!.textContent='Saltar'
 g.draw(c,w,h);if(status!=='play')bonus(status);return
 }
 const sprint=arcade.sprint((running||keys.has('ShiftLeft')||keys.has('ShiftRight'))&&axes().some(k=>Math.abs(k)>.1),dt)
 hud.style.setProperty('--energy',arcade.stamina+'%')
 const hearts='♥'.repeat(s.hp)+'♡'.repeat(3-s.hp)
 const pulse=document.getElementById('pulse')!
 const caption=arcade.cooldown>0?arcade.cooldown.toFixed(1):'Pulso'
 if(pulse.textContent!==caption)pulse.textContent=caption
 pulse.classList.toggle('charging',arcade.cooldown>0)
 if(s.level===7){
 audio.ambience(7,city.floor>=0&&!!axes()[0],sprint,dt)
 arcade.cooldown=Math.max(0,arcade.cooldown-dt)
 arcade.shield=Math.max(0,arcade.shield-dt);hud.children[0].textContent=hearts+' 6/7 → '+Math.min(100,Math.floor(city.x/16.8))+'%'
 document.getElementById('act')!.textContent='Saltar'
 speech(dt,innerWidth*.4,innerHeight*.4)
 city.frame(c,w,h,dt,axes()[0],a,mission,sprint)
 if(chew>0)snack(c,Math.min(city.x,w*.32)+13,city.y+h*.65-270+6*Math.cos(chew*12),eating==='Coca-Cola')
 return
 }
 const n=s.level,color=colors[n],{points}=layout(n),walls=gates(n,s.step)
 let [dx,dy]=axes();const d=Math.max(1,Math.hypot(dx,dy));dx/=d;dy/=d
 const move=Math.hypot(dx,dy)>.1
 audio.ambience(n,move,sprint,dt)
 if(dx)face=dx<0
 if(move)seated=false
 idle=move?0:idle+dt
 if(n===2&&y>=270&&y<=313&&x%300>45&&x%300<267)dx+=.47
 if(n===3&&x%300>34&&x%300<131&&Math.abs(y-210-Math.sin(t*1.8+Math.floor(x/300))*55)<18)dy+=.64*Math.cos(t*1.8+Math.floor(x/300))
 const speed=(sprint?211:140)*dt
 if(!hits(x+dx*speed,y,walls))x+=dx*speed
 if(!hits(x,y+dy*speed,walls))y+=dy*speed
 const cx=Math.round(w>960?(960-w)/2:Math.max(0,Math.min(960-w,x-w/2))),cy=Math.round(h>480?(480-h)/2:Math.max(0,Math.min(480-h,y-h*.51)))
 c.fillStyle='#09091c';c.fillRect(0,0,w,h);c.save();c.translate(-cx,-cy);c.drawImage(room,0,0)
 for(const [l,b,ww,hh] of walls)machine(c,l,b,ww,hh,hh===92||ww===142?'#fb7185':color,t,n)
 const alertBefore=arcade.danger
 arcade.update(n,x,y,t,dt,walls,damage)
 use=zones(c,s,arcade,x,y,t,damage,reaction())
 if(arcade.danger&&!alertBefore&&hit<=0&&t-lastAlert>18){lastAlert=t;if(n===4)audio.sound('stone');say(reactions.chase[deaths++%4])}
 if(!arcade.danger&&hit<=0&&!s.waiting&&!use&&near<0&&(arcade.hidden||![1,2,3,5].includes(n))){
 if(idle>=16&&idle-dt<16&&t-lastAlert>30){say(reactions.idle);lastAlert=t}
 comment(dt,resume)
 }
 near=-1
 if(!s.loot.includes(secrets[n])){
 station(c,50,394,'◇','#a855f7',t,false);if(Math.hypot(x-50,y-394)<48)near=99
 }
 points.forEach(([l,b],i)=>{
 if(i<s.step)return
 station(c,l,b,tasks[n][i],i===s.step?'#fbbf24':'#978bb9',t,i===s.step)
 if(i===s.step&&Math.hypot(l-x,b-y)<52)near=i
 })
 if(n===5&&s.step){
 c.fillStyle='#abffcd';c.fillText(s.step===1?'B1 · 6':'B1 · 6    B2 · 3',460,391)
 }
 if(n===8){
 c.save();c.translate(816,218)
 for(const d of [-1,1]){c.rotate(d*.45);box(c,-2,0,4,28,'#acc6ea');c.rotate(-d*.45)}
 c.rotate(-.55);box(c,-42,-13,110,26,'#ac92ff');box(c,56,-17,13,34,'#65fbff');c.restore()
 }
 if(s.settings.fx&&!reduce())for(let i=0;i<65;i++)box(c,i*73%953,420-(t*19+i*i)%354,2,2,color+'99')
 const dir=face?1:-1
 if(!s.waiting){rx+=(x+dir*32-rx)*dt*5;ry+=(y-50-ry)*dt*6}
 box(c,x-13,y-2,26,5,'#080822aa')
 c.globalAlpha=arcade.hidden?.35:1
 hero(c,a,x,y,hit>.7?9:pose>0?8:move?(sprint?4:2)+Math.floor(t*9)%2:seated||idle>9?10:Math.floor(t*2)%2,face)
 c.globalAlpha=1
 if(arcade.hidden){c.fillStyle='#95ffdb';c.fillText('OCULTO',x,y-54)}
 if(chew>0)snack(c,x+(face?-13:13),y-30+Math.cos(chew*12)*6,eating==='Coca-Cola')
 if(arcade.shield>0){c.strokeStyle='#96faff';c.beginPath();c.arc(x,y-22,32,0,7);c.stroke()}
 const mood=reaction()
 bot(c,rx,ry,t,hit>0||arcade.danger||mood==='mad')
 if(mood==='pet'){
 c.fillStyle='#ff91b8';c.font='bold 17px monospace';c.fillText('♥',rx,ry-18+Math.sin(t*4)*4)
 }
 c.restore()
 speech(dt,s.waiting?innerWidth/2:(rx-cx)*scale,s.waiting?180:(ry-cy)*scale)
 const [tx,ty]=points[s.step]||[x,y]
 const dirHint=near===s.step?'◆':['→','↘','↓','↙','←','↖','↑','↗'][(Math.round(Math.atan2(ty-y,tx-x)*4/Math.PI)+8)%8]
 const goal=hearts+'  '+(arcade.danger?'ALERTA':names[n])+' · '+s.modules.length+'/7\n'+dirHint+' '+(mission.objective||tasks[n][s.step])+' '+s.step+'/'+points.length
 if(hud.children[0].textContent!==goal)hud.children[0].textContent=goal
 document.getElementById('act')!.textContent=seated?'Salir':near===s.step?'Usar':use==='Mesa'?'Sentar':use==='G-01'?use:use?'Tomar':near===99?'Cofre':'E'
}
menu();controls(action,pause);play(canvas,frame)

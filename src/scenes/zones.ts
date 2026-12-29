import {details} from './detail'
import {box,glow} from '../entities/art'
import {foe,goat,snack} from '../entities/creatures'
import type {Arcade} from '../systems/arcade'
import type {GameState} from '../systems/state'
import {answers} from '../minigames/model'
import {station} from './paint'
type C=CanvasRenderingContext2D
export const sightings:Record<number,number[]>={0:[880,100],2:[380,105],4:[875,380],5:[390,386],6:[670,396],8:[727,367]}
export function zones(c:C,s:GameState,a:Arcade,x:number,y:number,t:number,damage:()=>void,mood:string){
 const n=s.level
 let use=''
 c.textAlign='center';c.font='bold 11px monospace'
 for(let i=0;i<3;i++){
 const l=i*300,xx=l+258,yy=240+124*Math.sin(t*(1+n*.13)+i*2)
 details(c,n,l,t)
 if(!n){
 glow(c,l+76,311,55,'#2dd4bf')
 c.strokeStyle='#2dd4bf';c.beginPath();c.arc(l+76,311,40,0,7);c.stroke()
 c.fillStyle='#8effed';c.fillText('REFUGIO',l+76,314)
 if(a.danger){glow(c,l+145,70,78,'#ff2040');c.fillStyle='#ffa2aa';c.fillText('ALARMA',l+145,88)}
 }
 if(n===1){
 const lit=s.step>i,light=lit?'#6bffb0':'#ffab21'
 for(let j=0;j<5;j++){box(c,l+50+j*14,151,10,89,'#101329');box(c,l+51+j*14,155,8,lit?76:16,light)}
 if(!lit){
 glow(c,xx,yy,44,'#fa378e')
 for(let j=0;j<28;j++)box(c,xx+Math.sin(j*1.2+t*13)*5,yy-28+j*2,5,3,'#ffe6ab')
 if(Math.abs(x-xx)<14&&Math.abs(y-yy)<34)damage()
 }
 if(s.step>=4)glow(c,l+160,228,200,light)
 }
 if(n===2){
 box(c,l+45,270,222,43,'#100d23')
 for(let k=0;k<10;k++)box(c,l+49+(k*21+t*57)%210,275,7,32,'#446679')
 const angle=Math.sin(t*1.6+i),u=l+197+Math.cos(angle)*73,v=217+Math.sin(angle)*73
 for(let j=0;j<=73;j+=4)box(c,l+193+Math.cos(angle)*j,213+Math.sin(angle)*j,9,9,'#ffa44e')
 box(c,u-9,v-9,18,18,'#ff4159')
 if(Math.hypot(x-u,y-v)<22)damage()
 }
 if(n===3){
 const b=196+Math.sin(t*1.8+i)*55
 box(c,l+34,134,97,131,'#070416')
 box(c,l+34,b,97,29,'#693dc1');box(c,l+34,b,97,3,'#45edff')
 c.fillStyle='white';c.fillText(s.step>i?'x = '+answers[i]:'x = ?',l+82,b+18)
 if(s.step<=i&&Math.hypot(x-xx,y-yy)<17)damage()
 if(s.step<=i)box(c,xx-9,yy-9,18,18,'#fc5470')
 }
 if(n===4){
 for(const d of [60,245]){
 for(let j=0;j<54;j++){
 const w=Math.min(18,2+j*.7)
 box(c,l+d-w,76+j,w*2,1,['#8b40ac','#f89565','#3763b7'][Math.floor(j/14)%3])
 }
 box(c,l+d-2,76,4,54,'#2a173e');box(c,l+d-18,108,36,3,'#2a173e')
 box(c,l+d-3,152,6,19,'#8d5b39');glow(c,l+d,148,34,'#ff773a')
 box(c,l+d-5,142+Math.sin(t*5)*3,10,14,'#ffd77e')
 }
 for(let j=0;j<6;j++)box(c,l+102+j*16,59,11,20,'#705176')
 box(c,l+102,76,91,14,'#493451')
 }
 if(n===5){
 for(let j=0;j<3;j++){
 const b=102+j*115
 c.fillStyle=['#89ffbe','#7ebfff','#ffe98b'][(i+j)%3];c.fillText('SECTOR 0'+(1+i+j*3),l+92,b)
 }
 const trap=Math.sin(t*2+i)
 box(c,xx-18,319,36,30,trap>.45?'#fb4260':'#5e3448')
 if(trap>.45&&Math.abs(xx-x)<22&&Math.abs(y-334)<19)damage()
 }
 if(n===6){
 if(Math.hypot(x-l-78,y-249)<37)use='Mesa'
 snack(c,l+181,225,false);snack(c,l+211,225,true)
 if(i<2){
 const u=l+82,v=i?370:193,label=i?'Hamburguesa':'Coca-Cola'
 box(c,u-24,v-52,48,55,i?'#ff924c':'#dd2143')
 box(c,u-20,v-48,40,38,'#250d2c');snack(c,u,v-33,!i)
 station(c,u,v,label,'#ffe5b5',t,false)
 if(Math.hypot(x-u,y-v)<40)use=label
 }
 }
 if([0,2,4,5].includes(n)){
 const e=a.foes[i]
 if(!e.dead){
 foe(c,e.x,e.y,e.mode==='idle'?0:t,n===4,e.chase,e.stun>0,n===2||n===5?.75:1)
 if(e.mode==='search'||e.mode==='suspect'){c.fillStyle='#ffdf71';c.fillText('?',e.x,e.y-38)}
 if(e.mode==='attack'){c.beginPath();c.strokeStyle='#ff5763';c.arc(e.x,e.y,36,0,7);c.stroke()}
 }
 const sy=n===5?237:311
 box(c,l+44,sy-22,64,44,'#072332');box(c,l+44,sy-22,64,4,'#63ffe0')
 c.fillStyle='#78ffdf';c.fillText(n===4?'COLUMNA':!n?'MESA':'REFUGIO',l+76,sy+5)
 }
 }
 const spot=sightings[n]
 if(spot){
 const distance=Math.hypot(x-spot[0],y-spot[1])
 const approach=distance<105&&distance>22?.31:0
 const u=spot[0]+Math.sin(t)*9+(x-spot[0])*approach,v=spot[1]+(y-spot[1])*approach+(mood==='feed'?Math.sin(t*11)*3:0)
 goat(c,u,v,t,mood==='goat')
 if(mood==='feed')for(let j=0;j<3;j++)box(c,u+18+j*4,v-17+Math.sin(t*9+j)*3,5,6,'#89fd92')
 if(Math.hypot(x-u,y-v)<52)use='G-01'
 }
 if(a.cooldown>1.18){
 c.strokeStyle='#61fff3';c.lineWidth=3;c.beginPath();c.arc(x,y-15,Math.max(1,(1.61-a.cooldown)*240),0,7);c.stroke();c.lineWidth=1
 }
 return use
}

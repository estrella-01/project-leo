import {hits} from './collision'
import type {Box} from '../levels/maps'
import {save,type GameState} from './state'
export function consume(s:GameState,name:string){
 const i=s.food.indexOf(name)
 if(i<0)return false
 s.food.splice(i,1);s.hp=Math.min(3,s.hp+(name==='Coca-Cola'?1:2));save(s);return true
}
export function visible(x:number,y:number,u:number,v:number,walls:Box[]){
 const steps=Math.ceil(Math.hypot(x-u,y-v)/5)
 for(let j=1;j<steps;j++)if(hits(x+(u-x)*j/steps,y+(v-y)*j/steps,walls))return false
 return true
}
export function shelter(n:number,x:number,y:number){
 return [0,2,4,5].includes(n)&&Math.abs(x%300-76)<32&&Math.abs(y-(n===5?237:311))<22
}
type Mode='idle'|'patrol'|'suspect'|'detect'|'chase'|'attack'|'search'|'return'
export class Arcade{
 foes=[0,1,2].map(i=>({x:253+300*i,y:128,stun:0,chase:false,mode:'idle' as Mode,timer:0,dead:false,home:253+i*300}))
 cooldown=0;shield=0;danger=false;hidden=false;stamina=100;exhausted=false
 sprint(request:boolean,dt:number){
 const run=request&&!this.exhausted
 this.stamina=Math.min(100,Math.max(0,this.stamina+(run?-24:16)*dt))
 if(!this.stamina)this.exhausted=true
 if(this.stamina>25)this.exhausted=false
 return run
 }
 pulse(){if(this.cooldown>0)return false;this.cooldown=1.6;return true}
 hurt(s:GameState){
 if(this.shield>0||this.cooldown>1.19||s.hp<=0)return false
 this.shield=1.8;s.hp--;save(s);return s.hp===0
 }
 update(n:number,x:number,y:number,t:number,dt:number,walls:Box[],damage:()=>void){
 this.cooldown=Math.max(0,this.cooldown-dt);this.shield=Math.max(0,this.shield-dt);this.danger=false
 this.hidden=shelter(n,x,y)
 if(![0,2,4,5].includes(n))return
 this.foes.forEach((e,i)=>{
 if(e.dead)return
 const d=Math.hypot(x-e.x,y-e.y),clear=d<202&&visible(x,y,e.x,e.y,walls)
 e.stun-=dt;e.timer+=dt
 const set=(mode:Mode)=>{e.mode=mode;e.timer=0}
 if(clear&&d<103&&this.cooldown>1.2&&e.stun<=0){
 e.dead=n===2||n===5;e.stun=4;e.chase=false;set('idle')
 }
 if(e.stun>0)return
 const sees=!this.hidden&&clear&&d<(e.chase?198:139)
 if(!sees){
 if(e.chase||e.mode==='suspect')set('search')
 else if(e.mode==='search'&&e.timer>1.6)set('return')
 else if(e.mode==='return'&&e.timer>2)set('patrol')
 else if(e.mode==='idle'&&e.timer>.8&&n!==4)set('patrol')
 }else if(e.mode==='attack'){
 if(e.timer>.45){if(d<36)damage();set('chase')}
 }else if(e.mode==='chase'){if(d<28)set('attack')}
 else if(e.mode==='detect'){if(e.timer>.22)set('chase')}
 else if(e.mode==='suspect'){if(e.timer>.24)set('detect')}
 else set('suspect')
 e.chase=['attack','chase','detect'].includes(e.mode)
 this.danger||=e.chase||e.mode==='suspect'
 if(!['chase','return','patrol'].includes(e.mode))return
 const returning=e.mode==='return'||n===4
 let dx=(e.chase?x:e.home+(returning?0:28*Math.sin(t+i)))-e.x
 let dy=(e.chase?y:returning?128:186+91*Math.cos(t*.67+i))-e.y
 if(n===4&&!e.chase&&Math.hypot(dx,dy)<4)set('idle')
 if(n===4&&e.chase){
 if(i===1){const v=Math.min(Math.abs(dx),Math.abs(dy));dx=Math.sign(dx)*v;dy=Math.sign(dy)*v}
 else if(Math.abs(dx)>Math.abs(dy))dy=0;else dx=0
 }
 const k=Math.min(1,dt*(e.chase?96:44)/Math.max(1,Math.hypot(dx,dy)))
 if(!hits(e.x+dx*k,e.y,walls))e.x+=dx*k
 if(!hits(e.x,e.y+dy*k,walls))e.y+=dy*k
 })
 }
}

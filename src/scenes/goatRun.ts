import {sky} from './paint'
import {box,glow} from '../entities/art'
import {goat,foe,snack} from '../entities/creatures'
import {add,button,panel} from '../ui/panel'
import {save,type GameState} from '../systems/state'
export const diploma='LICENCIADO EN CABROLOGÍA.'
export class GoatRun {
 x=0;y=0;v=0;butt=0;bleat=0;life=3;stars=0;inv=0;time=0
 hurdles=Array.from({length:30},(_,i)=>({x:410+341*i+Math.sin(i*14)*55,hit:false,got:false}))
 jump(){if(!this.y)this.v=298}
 attack(){if(this.butt<=0)this.butt=1.05}
 step(dt:number,dx:number){
 this.time+=dt;this.butt-=dt;this.inv-=dt;this.bleat-=dt
 this.x+=dt*(147+dx*26+(this.butt>.7?60:0))
 this.v-=dt*670;this.y=Math.max(0,this.y+this.v*dt)
 if(!this.y)this.v=0
 this.hurdles.forEach((o,i)=>{
 if(!o.got&&Math.abs(o.x-103-this.x)<26&&Math.abs(this.y-(i%2?52:12))<32){o.got=true;this.stars++}
 if(o.hit||Math.abs(o.x-this.x)>29||this.y>32)return
 o.hit=true
 if(this.butt<=.7&&this.inv<=0){this.life--;this.inv=1.35}
 })
 return this.life<=0?'lost':this.x>=10800?'won':'play'
 }
 draw(c:CanvasRenderingContext2D,w:number,h:number){
 const floor=Math.floor(h*.62),px=Math.round(w*.24)
 sky(c,w,h,this.time,true,this.x)
 box(c,0,floor,w,h,'#241538');box(c,0,floor,w,5,'#75feda')
 for(let j=-1;j<w/50+1;j++)box(c,j*50-this.x%50,floor+12,33,5,'#8056dd')
 this.hurdles.forEach((o,i)=>{
 const u=px+o.x-this.x
 if(u<0||u>w+145)return
 if(!o.got){
 const y=floor-(i%2?66:26)
 glow(c,u-103,y,22,'#ffc756');c.fillStyle='#ffdf87';c.font='22px monospace';c.textAlign='center';c.fillText('★',u-103,y+7)
 }
 if(!o.hit){box(c,u-13,floor-32,26,32,'#b23867');box(c,u-13,floor-32,26,5,'#ffbc66');box(c,u-4,floor-24,8,17,'#ffe7ba')}
 })
 const enemy=px+Math.max(26,Math.min(w*.54,10830-this.x))
 foe(c,enemy,floor-35,this.time,false,true,false,1.4)
 snack(c,enemy,floor-13,false)
 if(this.inv>0||this.butt>.7)glow(c,px,floor-this.y-15,46,this.inv>0?'#fc4891':'#42fff2')
 goat(c,px,floor-this.y,this.time*2,this.butt>.7)
 if(this.bleat>0){c.fillStyle='white';c.font='bold 15px monospace';c.fillText('¡BEEEE!',px,floor-this.y-52)}
 }
}
export function goatScreen(s:GameState,run:()=>void,back:()=>void,stage='intro'){
 if(!s.done||!s.dlc)return
 const p=panel('GOAT PROTOCOL',back,'goatgame')
 if(stage==='won'){
 s.goatWin=true;if(!s.loot.includes(diploma))s.loot.push(diploma);save(s)
 add(p,'h2',diploma);add(p,'p','Ingeniero, estratega, chef y cabra certificada.')
 add(p,'b','100 % DE CAOS COMPLETADO')
 }else if(stage==='lost')add(p,'p','La hamburguesa se enfría. La cabra exige revancha.')
 else{
 add(p,'h3','La venganza de la cabra.')
 for(const line of ['ERROR CRÍTICO: Una hamburguesa ha sido secuestrada.','Unidad G-01 activada.','Recuperar la hamburguesa. Balido autorizado.'])add(p,'p',line)
 add(p,'small','Carrera automática · mueve el mando para variar el ritmo · espacio salta · Q embiste · B bala')
 }
 const a=add(p,'canvas') as HTMLCanvasElement;a.width=222;a.height=72;a.style.display='block';a.style.margin='auto'
 const c=a.getContext('2d')!;goat(c,82,60,1,true);snack(c,139,44,false)
 c.fillStyle='#ffd456';c.font='22px monospace';c.fillText('★',12,36);c.fillText('★',181,42)
 button(p,stage==='intro'?'¡A correr!':stage==='won'?'Repetir nivel':'Reintentar',run,'primary')
 button(p,'Volver',back)
}

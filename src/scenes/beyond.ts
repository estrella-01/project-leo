import {panel,button,add} from '../ui/panel'
import {letters,reveal,finalLetter,birthday,officialLink} from '../data/letters'
import {modules} from '../data/story'
import type {Mission} from '../types/game'
import {sky} from './paint'
import {box,hero,bot,glow} from '../entities/art'
import {save} from '../systems/state'
export function letter(n:number,back:()=>void){
 const p=panel('K-07 · '+modules[n],back,'archive')
 const [title,body]=letters[n-1]
 add(p,'p','Archivo oculto 0'+n)
 const b=button(p,'✦  ✉  ✦',()=>{
 b.remove();const page=add(p,'article','','paper');add(page,'b',['⚙','⚡','∑','♞','▦','♨','✦'][n-1],'stamp');add(page,'h3',title);body.split('\n\n').forEach(line=>add(page,'p',line));button(p,'Guardar en archivo',back)
 },'mail')
}
export function ending(menu:()=>void,replay:()=>void,surprise:()=>void,reward:()=>void,i=0){
 const p=panel('',undefined,'end')
 if(i<reveal.length){
 const avatar=add(p,'canvas') as HTMLCanvasElement
 avatar.width=70;avatar.height=50
 bot(avatar.getContext('2d')!,35,24,1)
 add(p,'b','K-07')
 const line=reveal[i],title=add(p,'h2',line)
 button(p,'Continuar',()=>ending(menu,replay,surprise,reward,i+1),'primary')
 if(!document.body.classList.contains('reduced')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const start=performance.now()
 title.style.minHeight=title.offsetHeight+'px'
 function type(){
 if(!title.isConnected)return
 const count=Math.floor((performance.now()-start)/33)+1
 title.textContent=line.slice(0,count)
 if(count<line.length)requestAnimationFrame(type)
 }
 type()
 }
 if(i===1){
 const archive=add(p,'details')
 add(archive,'summary','Cartas coleccionables')
 letters.forEach(([name],j)=>button(archive,name,()=>letter(j+1,()=>ending(menu,replay,surprise,reward,1))))
 }
 return
 }
 surprise()
 p.classList.add('greeting')
 add(p,'h2',finalLetter)
 add(p,'p','Una última sorpresita para ti.')
 button(p,'✉ Abrir carta',()=>{
 const q=panel('',undefined,'birthday'),paper=add(q,'article','','paper')
 birthday.forEach(line=>add(paper,'p',line,line.startsWith('Feliz cumpleaños')?'wish':line===birthday.at(-1)?'signature':''))
 const b=button(q,'Descubrir recompensa',reward,'primary')
 b.hidden=true
 const read=()=>b.hidden=paper.scrollTop+paper.clientHeight<paper.scrollHeight-6
 paper.onscroll=read;requestAnimationFrame(read)
 button(q,'Cerrar carta',()=>ending(menu,replay,surprise,reward,4))
 },'gold')
 if(officialLink.startsWith('https://')){const link=add(p,'a','Escuchar Paraíso Lunar') as HTMLAnchorElement;link.href=officialLink;link.target='_blank';link.rel='noopener'}
 button(p,'Repetir',replay);button(p,'Inicio',menu)
}
export function scope(m:Mission){
 const p=panel('Telescopio',m.back)
 add(p,'p','Las flechas desplazan los cinco anillos. ↻ gira 45°. Centra cada anillo en un astro dorado.')
 const a=add(p,'canvas') as HTMLCanvasElement;a.width=280;a.height=230;a.style.maxWidth='100%'
 const c=a.getContext('2d')!
 let x=100,y=140,r=0
 function draw(){
 box(c,0,0,280,230,'#0b0725')
 for(let j=1;j<120;j++)box(c,j*47%280,j*j*17%230,2,2,'#7068aa')
 for(const [u,v] of [[-50,10],[-20,-35],[0,0],[35,-17],[48,31]]){
 const tx=170-v,ty=90+u
 glow(c,tx,ty,13,'#ffdb79');box(c,tx-2,ty-2,5,5,'#fffabb')
 c.beginPath();c.arc(x+u*Math.cos(r)-v*Math.sin(r),y+v*Math.cos(r)+u*Math.sin(r),7,0,7);c.strokeStyle='#2dd4bf';c.stroke()
 }
 if(x===170&&y===90&&Math.sin(r)>.999)m.win()
 }
 add(p,'br')
 ;['←','→','↑','↓','↻'].forEach((d,i)=>button(p,d,()=>{x=Math.max(50,Math.min(230,x+[-10,10,0,0,0][i]));y=Math.max(50,Math.min(180,y+[0,0,-10,10,0][i]));if(i===4)r+=Math.PI/4;draw()}))
 draw()
}
export class City{
 bridge=0;hunter=-85
 repel(){this.hunter-=135}
 v=0;jumps=0;floor=-1;t=0;left=false
 constructor(public x:number,public y:number,private crash=()=>{}){this.hunter=x-190}
 jump(){if(this.jumps<2){this.jumps++;this.v=-276;this.floor=-1}}
 frame(c:CanvasRenderingContext2D,w:number,h:number,dt:number,dx:number,a:HTMLCanvasElement,m:Mission,sprint=false){
 const {s}=m
 const prev=this.t;this.t+=dt
 const t=this.t
 if(dx)this.left=dx<0
 if(this.floor===3)this.x+=32*(Math.sin(t*2)-Math.sin(prev*2))
 this.x=Math.max(12,this.x+Math.max(-1,Math.min(1,dx))*dt*(sprint?201:175))
 const old=this.y
 this.v+=610*dt;this.y+=this.v*dt
 const cam=Math.max(0,this.x-w*.32)
 sky(c,w,h,t,true,cam);c.save();c.translate(-Math.round(cam),Math.round(h*.65-240))
 if(this.x>115)this.hunter=Math.max(this.x-Math.min(181,w*.29),this.hunter+dt*91)
 const hx=this.hunter,hy=160+20*Math.sin(t*2)
 if(s.settings.fx)for(let j=0;j<34;j++)box(c,this.x+((j*79-t*65)%550)-90,60+j*79%190,3,2,'#ffd280')
 glow(c,hx,hy,76,'#ff4058')
 for(let j=0;j<4;j++)box(c,hx-64,hy-43+j*21,72+Math.cos(t*4+j)*17,13,'#905485')
 box(c,hx-45,hy-39,76,79,'#181531');box(c,hx-27,hy-20,66,24,'#522055')
 box(c,hx-15,hy-15,57,9,'#ff4d60')
 for(let j=0;j<5;j++)box(c,hx+j*7,hy+9,5,12-j,'#ffd7ac')
 if(this.floor===5||this.bridge>0)this.bridge+=dt
 for(let i=0;i<6;i++){
 const bx=cam+((i*97+t*19)%w),by=78+i*9
 for(let j=-5;j<6;j++)box(c,bx+j,by+Math.abs(j)*Math.sin(t*4+i)*.5,1,2,'#2b1743')
 }
 for(const u of [85,900,1620]){
 box(c,u,270,65,18,'#62307b');box(c,u+12,261,39,12,'#df5797')
 box(c,u+17,264,26,7,'#5ae4ff');box(c,u,313,75,4,'#ff5698')
 }
 this.floor=-1
 const platforms=[[0,240,190],[265,206,108],[465,169,95],[680+32*Math.sin(t*2),196,99],[885,220,166],[1160,175,115],[1400,202,80],[1610,158,190]]
 platforms.forEach(([x,y,b],j)=>{
 if(j===5&&this.bridge>2.4)return
 box(c,x,y,b,j===3||j===5?22:h,'#15142f');box(c,x,y,b,5,j===4?'#2dd4bf':'#ffaa68')
 for(let i=6;i<b-10;i+=19)box(c,x+i,y+11,10,5,'#8960ca')
 if(j===5&&this.bridge>0)box(c,x,y-7,b*(1-this.bridge/2.4),5,'#ff2540')
 if(this.x>=x-5&&this.x<x+b+5&&old<=y&&this.y>=y&&this.v>=0){
 this.y=y;this.v=this.jumps=0;this.floor=j
 if(j===4&&s.checkpoint[0]<900){s.checkpoint=[941,220];save(s)}
 }
 })
 if(!s.loot.includes('Jaguar')){
 const mask=['1100011','1111111','1011101','0110110','0011100']
 mask.forEach((line,j)=>[...line].forEach((d,i)=>{if(+d)box(c,1217+i*4,54+j*4,4,4,'#ffcf37')}))
 if(Math.hypot(this.x-1230,this.y-85)<38){s.loot.push('Jaguar');save(s)}
 }
 box(c,1018,195+6*Math.sin(t*3),20,25,'#fb4162')
 if(this.x<hx+42||this.y>360||this.x>1012&&this.x<1044&&this.y>=195+6*Math.sin(t*3)){[this.x,this.y]=s.checkpoint;this.v=this.jumps=0;this.hunter=this.x-200;this.bridge=0;this.crash()}
 glow(c,1700,120,60,'#2dd4bf');box(c,1692,81,15,77,'#72fff0')
 hero(c,a,this.x,this.y,this.floor<0?this.v<0?6:7:dx?4+Math.floor(t*10)%2:0,this.left)
 if(!s.waiting)bot(c,this.x-32,this.y-58,t)
 c.restore()
 if(this.floor===7&&this.x>1680)m.win()
 }
}

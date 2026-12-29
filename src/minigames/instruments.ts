import {add} from '../ui/panel'
import {circuit} from './model'
function instrument(p:HTMLElement,h:number){
 const el=add(p,'canvas') as HTMLCanvasElement
 el.width=300;el.height=h;el.style.cssText='display:block;margin:auto;max-width:100%;background:#070f21'
 return el.getContext('2d')!
}
export function wiring(p:HTMLElement,v:number[]){
 const c=instrument(p,136)
 let tick=0
 return (on:boolean,dt:number)=>{
 tick+=dt*36
 const [r,current]=circuit(v),lit=on&&!!r&&current>0
 c.clearRect(0,0,300,136)
 c.lineWidth=2;c.font='12px monospace';c.textAlign='center'
 const line=(points:number[][],live:boolean)=>{
 c.beginPath();for(const [x,y] of points)c.lineTo(x,y)
 c.strokeStyle='#465477';c.stroke()
 if(live){c.setLineDash([6,12]);c.lineDashOffset=-tick;c.strokeStyle='#6bffde';c.stroke();c.setLineDash([])}
 }
 line([[23,55],[23,17],[65,17],[92,on?17:5]],lit)
 line([[92,17],[168,17],[168,38]],lit)
 line([[270,84],[270,126],[23,126],[23,79]],lit)
 line([[10,55],[36,55]],false);line([[16,79],[30,79]],false)
 c.fillStyle='white';c.fillText('12 V',24,71)
 c.fillStyle=lit?'#a2ff70':'#7b5974';c.beginPath();c.arc(129,17,9,0,7);c.fill()
 for(let j=0;j<2;j++){
 const y=57+j*45,active=lit&&Number.isFinite(v[j*2]+v[j*2+1])
 line([[168,38],[66,38],[66,y],[270,y],[270,84]],active)
 for(let k=0;k<2;k++){
 const x=120+k*88,a=v[j*2+k]
 c.fillStyle='#151f32';c.fillRect(x-28,y-11,56,22)
 c.strokeStyle='#ffc651';c.strokeRect(x-28,y-11,56,22)
 c.fillStyle='#ffdc85';c.fillText(Number.isFinite(a)?a+'Ω':'∞',x,y+4)
 }
 }
 }
}
export function radar(p:HTMLElement){
 const c=instrument(p,170),path:number[]=[]
 return (rows:string[],x:number,y:number,t:number,bits:string)=>{
 if(!x)path.length=0
 path[x]=y;c.clearRect(0,0,300,170)
 rows.forEach((row,j)=>[...row].forEach((a,i)=>{
 c.fillStyle=i===6&&t%4<3?'#fb7185':path[i]===j?'#42efc5':a==='1'?'#407ac8':'#16253a'
 c.fillRect(10+i*32,9+j*21,26,16)
 }))
 c.fillStyle='#ffd244';c.fillRect(15+x*32,10+y*21,16,14)
 c.fillStyle='white';c.font='bold 14px monospace';c.fillText('◆',272,22)
 c.fillText('SENSOR  '+bits+'    CICLO  '+t,29,154)
 }
}

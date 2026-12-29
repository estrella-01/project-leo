import {mountain} from './detail'
import {fixture} from '../entities/fixtures'
import {box,glow} from '../entities/art'
import {colors,layout} from '../levels/maps'
type C=CanvasRenderingContext2D
export function sky(c:C,w:number,h:number,t:number,sunset=false,cam=0){
 const g=c.createLinearGradient(0,0,0,h)
 ;(sunset?['#251353','#9342ac','#ff695d','#ffce72']:['#070923','#211351','#553294','#1594b0']).forEach((v,i)=>g.addColorStop(i/3,v))
 c.fillStyle=g;c.fillRect(0,0,w,h)
 for(let i=0;i<12;i++)glow(c,w*.72+i*22-120,h*.38+Math.sin(i)*27,95,i%2?'#562ccd':'#7e22ce')
 for(let i=1;i<=155;i++){
 const x=(i*173.7)%w,y=(i*i*43.17)%(h*.78)
 c.globalAlpha=.62+.37*Math.sin(t*2+i);box(c,x,y,i%9?1:3,1,'#ffefcb');if(i%9===0)box(c,x+1,y-1,1,3,'white')
 }
 c.globalAlpha=1
 const x=w*.74,y=h*.42,r=Math.min(w,h)*.156
 glow(c,x,y,r*2,sunset?'#ffab3e':'#38bdf8')
 for(let i=-Math.floor(r);i<=r;i++){
 const d=Math.round(Math.sqrt(r*r-i*i));if(i<0||i%5)box(c,x-d,y+i,d*2,1,sunset?'#ffde7c':i<-r*.35?'#fff1cf':'#91e8fb')
 }
 c.save();c.translate(x,y);c.rotate(-.26);c.strokeStyle='#ffe4c49a';c.lineWidth=2;c.beginPath();c.ellipse(0,0,r*1.8,r*.19,0,0,7);c.stroke();c.restore()
 for(let j=0;j<3;j++)for(let i=-1;i<w/28+3;i++){
 const a=i*31-(cam*(j+1)*.1)%31,b=Math.floor(h*(.64+j*.109)-Math.sin(i*72+j*8)*h*.11)
 const color=['#433272','#262453','#11142e'][j]
 box(c,a,b,32,h,color);box(c,a+5,b-9,19,10,color);box(c,a+18,b-25,1,20,color);box(c,a+18,b-25,2,2,'#fb7185')
 for(let k=0;k<28;k++)if((i*k+j)%5<2)box(c,a+3+k%4*6,b+5+Math.floor(k/4)*7,3,2,j===1?'#fda668':'#42edf998')
 }
}
export function facility(n:number){
 const a=document.createElement('canvas');a.width=960;a.height=480
 const c=a.getContext('2d')!,color=colors[n]
 sky(c,960,480,0)
 box(c,15,54,930,378,'#101020')
 for(let y=58;y<425;y+=28)for(let x=20;x<940;x+=40){
 box(c,x,y,39,27,(x+y)%3?'#22203f':'#1c1a38');box(c,x,y,39,27,color+'0c')
 box(c,x+2,y+2,34,1,'#444166');box(c,x+4,y+5,2,2,'#14152e')
 if((x+y)%7===0)for(let z=0;z<5;z++)box(c,x+8,y+7+z*3,23,2,'#11132e')
 }
 for(let i=0;i<3;i++){
 const x=160+i*300
 glow(c,x,239,140,color)
 c.font='bold 52px monospace';c.fillStyle=color+'30';c.fillText('0'+n+' / '+String.fromCharCode(65+i),x-90,308)
 for(let j=0;j<4;j++)box(c,x-136,32+j*6,288,4,j%2?'#61497d':'#231a41')
 for(let j=0;j<6;j++){
 const b=x-130+j*49
 box(c,b,24,39,43,'#11112c');box(c,b+3,26,33,36,'#474367');box(c,b+6,30,27,22,'#181832')
 for(let k=0;k<4;k++)box(c,b+9,33+k*4,7+(k*n+j*5)%15,2,color)
 box(c,b+7,57,25,3,color)
 }
 for(let j=0;j<8;j++)box(c,x-121+j*35,428,22,4,color)
 }
 if(n===8){
 c.save();c.beginPath();c.rect(20,58,920,366);c.clip();sky(c,960,480,1);mountain(c)
 for(let j=0;j<3;j++){
 const x=150+j*300
 c.strokeStyle='#72beff66'
 for(let r=40;r<180;r+=33){c.beginPath();c.arc(x,230,r,0,7);c.stroke()}
 }
 c.restore()
 }else for(let i=0;i<3;i++){
 const x=40+i*300
 c.globalAlpha=.38
 if(n===4||n===5){
 const size=n===4?8:9
 for(let j=0;j<size*size;j++){
 const l=x+j%size*26,b=122+Math.floor(j/size)*26
 if(n===4&&(j+Math.floor(j/size))%2)box(c,l,b,26,26,color)
 if(n===5){c.strokeStyle=color;c.strokeRect(l,b,26,26);c.font='15px monospace';if(j%4)c.fillText(String(1+(j*7+i)%9),l+8,b+18)}
 }
 }else if(n===1||n===2||n===6){
 for(let j=0;j<5;j++){
 const b=94+j*72
 box(c,x,b,214,4,color)
 for(let k=0;k<9;k++)box(c,x+k*24,b-5,9,n===1?13:4,color)
 if(n===1)box(c,x+(j%2)*210,b,4,72,color)
 }
 }else if(n===3){
 c.font='13px monospace'
 for(let j=0;j<15;j++)c.fillText(['log₂(x)   /   CPU   0xFF','Σ    01000101   Δ  +∞','∫  f(x) dx    →    RAM'][j%3],x,93+j*21)
 }
 c.globalAlpha=1
 }
 return a
}
export function machine(c:C,x:number,y:number,w:number,h:number,color:string,t:number,n:number){
 if(n===4){
 box(c,x,y,w,h,'#2c183b')
 for(let i=0;i<h-6;i+=9)for(let j=0;j<w-6;j+=14)box(c,x+j,y+i,12,7,i%2?'#675077':'#493658')
 box(c,x,y,w,3,color);return
 }
 if(h<=16){box(c,x,y,w,h,'#171328');for(let j=3;j<w-8;j+=13)box(c,x+j,y+3,7,h-6,color);return}
 box(c,x-2,y, w+4,h+5,'#0e0d23');box(c,x,y,w,h,'#504c76');box(c,x+3,y+3,w-6,h-6,'#171831')
 for(let j=6;j<h-4;j+=12)box(c,x+5,y+j,w-10,4,'#373456')
 box(c,x+3,y+1,w-6,2,color)
 if(w>40){
 for(let j=0;j<3;j++){
 const a=x+j*20+7
 box(c,a,y+5,15,23,'#15132e')
 if(n===4){box(c,a+5,y+10,6,12,color);box(c,a+2,y+21,12,3,color)}
 else if(n===6){box(c,a,y+9,14,6,'#ffbe64');box(c,a,y+16,14,4,'#bf473e');box(c,a,y+21,14,3,'#92de54')}
 else for(let k=0;k<5;k++)box(c,a+2,y+7+k*4,Math.round(7+5*Math.sin(t*3+k+j)),2,color)
 }
 }
}
export function station(c:C,x:number,y:number,name:string,color:string,t:number,ready:boolean){
 glow(c,x,y,44,color)
 const custom=fixture(c,x,y,name,color,t)
 if(!custom){
 machine(c,x-16,y-22,32,26,color,t,0)
 box(c,x-11,y-18,22,11,color);box(c,x-7,y-15,10,2,'#151933')
 }
 if(ready){const yy=y-(custom?59:31)+Math.sin(t*4)*2;for(let i=0;i<5;i++)box(c,x-5+i,yy+i,10-2*i,1,'#ffdb76')}
 c.font='bold 11px monospace';c.textAlign='center'
 const w=c.measureText(name).width+10
 box(c,x-w/2,y+8,w,16,'#100e26');c.fillStyle=color;c.fillText(name,x,y+20)
}
export function gates(n:number,step:number){
 const {walls,gaps}=layout(n)
 const locks=n===0?[2,4]:n===6?[2,4]:[1,2]
 gaps.forEach((y,i)=>{if(step<locks[i])walls.push([300+300*i,y-46,28,92])})
 if(n>=1&&n<=3&&step<(n===1?4:3))walls.push([799,n===3?180:275,142,16])
 return walls
}

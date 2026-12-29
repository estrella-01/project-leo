import {hero,box,glow} from '../entities/art'
const glyphs=['8888F','F8E8F','69996','9DDB9','699F9','E9EA9','E999E','69996']
const colors=['#ffd574','#d294ff','#79cfff','#ff98ca']
const clamp=(n:number)=>Math.min(1,Math.max(0,n))
function star(c:CanvasRenderingContext2D,x:number,y:number,r:number){
 c.beginPath()
 for(let j=0;j<8;j++){
 const a=j*Math.PI/4,d=j%2?r*.43:r
 c.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d)
 }
 c.closePath();c.fillStyle='#ffce55';c.fill()
 c.fillStyle='#fff9c4';c.fillRect(x-r*.32,y-r*.32,r*.64,r*.64)
}
function fireworks(c:CanvasRenderingContext2D,w:number,h:number,t:number){
 c.save()
 const opacity=c.globalAlpha
 const small=Math.min(w,h),count=innerWidth<760?16:26
 for(let j=0;j<4;j++){
 const age=(t+j*1.65)%6.6/2.7
 if(age>=1)continue
 const x=w*(j%2?.88:.12),y=h*(j<2?.18:.74)
 c.globalAlpha=opacity*clamp(age*10)*(1-age)
 c.strokeStyle=colors[(j+Math.floor(t/6.6+j*.25))%4]
 c.beginPath()
 for(let k=0;k<count;k++){
 const a=k*2*Math.PI/count+j,r=small*(k%2?.105:.155)*(1-(1-age)**3)
 const dx=Math.cos(a)*r,dy=Math.sin(a)*r,drop=small*.075*age*age
 c.moveTo(x+dx*.82,y+dy*.82+drop);c.lineTo(x+dx,y+dy+drop)
 }
 c.stroke()
 }
 const f=t%4/2
 if(f<1){
 c.globalAlpha=opacity*Math.sin(f*Math.PI)
 const x=w*(.88-.76*f),y=h*(.04+.19*f)
 const tail=c.createLinearGradient(x,y,x+w*.12,y-h*.03)
 tail.addColorStop(0,'#fff9df');tail.addColorStop(1,'#ccaaff00')
 c.strokeStyle=tail;c.beginPath();c.moveTo(x,y);c.lineTo(x+w*.12,y-h*.03);c.stroke()
 star(c,x,y,2.5)
 }
 c.restore()
}
export function cinema(c:CanvasRenderingContext2D,w:number,h:number,seconds:number,fx:boolean,celebrate:boolean,sheet:HTMLCanvasElement){
 const time=seconds*.73
 const x=w/2,y=h*.66,rad=Math.min(w,h)*.17
 const fade=Math.min(1,Math.max(0,(time-5)/2))
 c.fillStyle='rgba(6,4,30,'+fade*.96+')';c.fillRect(0,0,w,h)
 if(time<7){
 c.globalAlpha=1-fade
 for(let i=0;i<7;i++){
 const angle=Math.PI*(1+i/6),u=x+Math.cos(angle)*rad*1.55,v=y+Math.sin(angle)*rad*1.55
 const phase=Math.min(1,Math.max(0,(time-i*.46)/.39))
 if(phase>0&&phase<1)box(c,x-rad+(u-x+rad)*phase,y+(v-y)*phase,7,7,'#fff178')
 const on=phase>=1
 if(on)glow(c,u,v,23,'#ffbe38')
 box(c,u-5,v-5,10,10,on?'#ffde7a':'#655796')
 }
 c.fillStyle='#272047';c.beginPath();c.arc(x,y+rad*.35,rad,Math.PI,Math.PI*2);c.fill()
 for(let i=-2;i<3;i++)box(c,x+i*rad*.34,y,7,13,time>3.1?'#8afcff':'#6857a9')
 hero(c,sheet,x-rad,y+32,time<3.2?8:11,false)
 c.save();c.translate(x,y-30);c.rotate(-Math.min(Math.PI/2,.42+time*.36))
 box(c,-8,-10,66,20,'#9b8cdc');box(c,49,-13,12,26,'#6affee');c.restore()
 if(time>3.45){
 const len=Math.min(y,(time-3.45)*y)
 for(let j=0;j<5;j++)box(c,x-3-j*4,y-len,6+j*8,len,j?'#53edff25':'#fffdd2')
 }
 c.globalAlpha=1
 }
 const small=Math.min(w,h)
 if(time>4.5&&seconds<10){
 c.globalAlpha=clamp(10-seconds)
 glow(c,x,h*.23,small*.55,'#ffc465')
 if(fx)for(let j=1;j<(innerWidth<760?70:126);j++){
 const d=(time-4.5)*(j%43+16)*2
 star(c,x+Math.sin(j*6.1)*d,h*.23+Math.cos(j*6.1)*d,1+j%3)
 }
 c.globalAlpha=1
 }
 if(seconds<9)return
 c.save()
 c.globalAlpha=clamp(seconds-9)
 glow(c,w*.14,h*.31,small*.57,'#7136bd')
 glow(c,w*.86,h*.73,small*.61,'#49289c')
 for(let i=1;i<95;i++){
 const u=(i*163.7+seconds*(i%3))%w,v=(i*i*37.5)%h
 if(seconds>=13&&Math.abs(v-h/2)<h*.19)continue
 box(c,u,v,i%6?1:2,1,'#bdaee7')
 }
 if(seconds<13){
 const progress=clamp((seconds-9.6)/1.8)*7
 c.globalAlpha=clamp(seconds-9.6)*clamp(13-seconds)
 const points=Array.from({length:7},(_,j)=>{
 const angle=-Math.PI/2+j*Math.PI*6/7
 return [x+Math.cos(angle)*small*.34,h*.515+Math.sin(angle)*small*.34]
 })
 c.strokeStyle='#ffe4a0';c.beginPath()
 for(let j=0;j<progress;j++){
 const [u,v]=points[j],[a,b]=points[(j+1)%7],f=clamp(progress-j)
 c.moveTo(u,v);c.lineTo(u+(a-u)*f,v+(b-v)*f)
 }
 c.stroke()
 points.forEach(([u,v],i)=>{
 if(i>progress)return
 glow(c,u,v,small*.075,'#ffbe51');star(c,u,v,small*.023*(1+.12*Math.sin(time+i)))
 })
 }else if(seconds<20){
 if(fx&&seconds>16){
 c.globalAlpha=clamp(seconds-16)*clamp(20-seconds)
 fireworks(c,w,h,seconds-16)
 }
 const size=Math.min(w/45,h/19)
 glyphs.forEach((rows,i)=>{
 c.globalAlpha=clamp((seconds-13.25-i*.29)*2)*clamp(20-seconds)
 ;[...rows].forEach((hex,j)=>{
 for(let k=0;k<4;k++)if(parseInt(hex,16)&(8>>k)){
 const u=x+(i*5+k-19)*size,v=h/2+(j-2)*size
 star(c,u,v,size*.55)
 }
 })
 })
 }else if(celebrate&&fx)fireworks(c,w,h,seconds-20)
 c.restore()
}

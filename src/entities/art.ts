import type {GameState} from '../systems/state'
type C=CanvasRenderingContext2D
export function box(c:C,x:number,y:number,w:number,h:number,color:string){
 c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)
}
export function glow(c:C,x:number,y:number,r:number,color:string){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+'77');g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
}
const hair=['   aaaaa  a','  abbbbbba',' abbbccbbba','abbbbbbbbba',' abbaabbaa',' abbssssss',' aasstssst','  asstssst','   sssssss','    dsssd']
const torso=['   eeddee','  eefeeefe','  feeeeffe','  feeggeef','  seefeefs','  seeeee s','  shhhhh s']
const palettes=['#38bdf8','#fb7185','#fbbf24','#2dd4bf']
export function sheet(s:GameState){
 const a=document.createElement('canvas');a.width=16*12;a.height=26
 const c=a.getContext('2d')!
 const p:Record<string,string>={a:'#382038',b:'#85422d',c:'#cc7336',s:'#ffc08b',d:'#df794d',t:'#5a2e25',e:palettes[s.settings.shirt],f:'#34518c',g:'#f9fdff',h:['#354374','#65315a','#276064'][s.settings.pants]}
 for(let i=0;i<12;i++){
 c.save();c.translate(i*16+2,i===10?3:i===1||i===3?1:0)
 ;[...hair,...torso].forEach((row,y)=>[...row].forEach((v,x)=>{if(p[v])box(c,x,y,1,1,p[v])}))
 for(let j=0;j<2;j++){
 const x=3+j*4+(j?1:-1)*([0,0,1,-1,2,-2,2,1,0,0,1,0][i])
 const h=i===10?3:(i===6||i===2||i===4)&&!j?4:6
 box(c,3+j*3,17,3,2,p.h);box(c,x,18,2,h,p.h);box(c,x,17+h,3,2,'#a8c8ee');box(c,x,18+h,3,1,'white')
 }
 if(i===8||i===11)box(c,9,12,5,2,p.s)
 if(i===11){box(c,1,7,2,6,p.s);box(c,12,7,2,6,p.s)}
 if(i===9)box(c,0,1,11,22,'#ff386080')
 c.restore()
 }
 return a
}
export function hero(c:C,a:HTMLCanvasElement,x:number,y:number,i:number,left:boolean,size=2){
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(left?-size:size,size);c.drawImage(a,16*i,0,16,26,-8,-26,16,26);c.restore()
}
export function bot(c:C,x:number,y:number,t:number,sad=false){
 x=Math.round(x);y=Math.round(y+4*Math.sin(t*4))
 glow(c,x,y,33,'#a855f7')
 box(c,x-4,y+8,8,4+Math.round(Math.sin(t*15)*2),'#38bdf8')
 box(c,x-14,y-6,28,11,'#7c3aed');box(c,x-11,y-9,22,17,'#b18aff');box(c,x-9,y-7,19,13,'#15132e')
 box(c,x-8,y-11,11,2,'#e9d5ff')
 for(const dx of [-5,3])box(c,x+dx,y-3,4,sad||t%4<.17?2:6,sad?'#fb7185':'#60fff5')
}

import {box,glow} from './art'
type C=CanvasRenderingContext2D
export function goat(c:C,x:number,y:number,t:number,pet=false){
 const step=Math.sin(t*7)
 const rows=['          h  h','          hh h','        b wwwww','         wwwwbw','w       wwwwwwwh',' wwwwwwwwwww hh',' wwwbwwbwww  w',' wwwwwwwwb   w','  wwwwwww','  h h  h h','  b b  b b']
 rows.forEach((r,i)=>[...r].forEach((k,j)=>{if(k!==' ')box(c,x+j*3-21+(i>8?step*(j%2?2:-2):0),y-32+i*3+Math.sin(t*3),3,3,k==='h'?'#cc8852':k==='w'?'#ffefdb':'#46274c')}))
 if(pet){glow(c,x,y-42,18,'#fb7185');box(c,x-4,y-45,9,5,'#fb7185');box(c,x-2,y-40,5,3,'#fb7185')}
}
export function foe(c:C,x:number,y:number,t:number,gothic:boolean,active:boolean,stun=false,size=1){
 const ink='#171027',light=stun?'#7f8699':active?'#ff425f':'#ffad39'
 c.save();c.translate(Math.round(x),Math.round(y-14+4*Math.sin(t*4)));c.scale(size,size)
 glow(c,0,0,30,light)
 for(const d of [-1,1]){
 if(gothic)for(let j=0;j<16;j++)box(c,d*(10+j),-6-j*(.7+.45*Math.sin(t*7)),2,19-j%5*2,'#90719f')
 else{box(c,d*15-3,-8,7,16,'#66709b');box(c,d*15-2,8,5,5+Math.sin(t*10)*3,light)}
 box(c,d*9-2,-15,4,12,'#c28281')
 }
 box(c,-12,-10,25,21,ink);box(c,-10,-9,21,5,'#8570a1');box(c,-9,-2,19,6,light);box(c,-4,6,9,2,'#f5af84')
 if(active)box(c,-1,-23,3,6,light)
 c.restore()
}
export function snack(c:C,x:number,y:number,cola:boolean){
 if(cola){box(c,x-5,y-9,11,18,'#eb2947');box(c,x-5,y-9,11,3,'white');box(c,x-4,y,9,2,'white')}
 else ['#ffb259','#8ecc44','#87302a','#ffcf44','#dc753a'].forEach((v,j)=>box(c,x-11,y-9+j*4,22,4,v))
}

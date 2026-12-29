import {box,glow,bot} from '../entities/art'
import {snack} from '../entities/creatures'
type C=CanvasRenderingContext2D
export function details(c:C,n:number,l:number,t:number){
 const b=(x:number,y:number,w:number,h:number,k:string)=>box(c,l+x,y,w,h,k)
 const metal='#889aca',dark='#16122e',light='#4ef7ed',gold='#ffc961'
 if(n===0){
 for(let i=0;i<3;i++){
 b(37+i*23,92,18,66,dark);b(39+i*23,95,14,57,'#2d647b')
 b(41+i*23,113,10,38,i===1?'#cc78fe':'#35d6cd')
 b(44+i*23,141-(t*22+i*7)%28,3,4,'white')
 }
 for(let i=0;i<80;i++)b(100+i,139+Math.sin(i*.1)*9,2,3,'#fd755a')
 b(173,109,57,40,dark);b(177,113,49,31,'#195271')
 for(let i=0;i<6;i++)b(180,116+i*4,16+i%3*10,2,light)
 for(let i=0;i<6;i++)b(223+i*3,153+(t*27+i*5)%22,2,3,gold)
 b(35,277,82,15,metal);b(36,291,6,44,metal);b(111,291,6,44,metal)
 b(50,273,24,4,'white');b(56,256,5,18,metal)
 for(let i=0;i<8;i++)b(52+i*2,246+i*2,7,5,light)
 b(81,263,9,14,gold);b(83,258,5,7,gold)
 }
 if(n===1){
 for(let j=0;j<2;j++){
 for(let k=0;k<8;k++)b(147+j*47,99+k*8,33,5,k%2?'#ffac56':'#b65026')
 b(158+j*47,89,9,80,'#ffdc88')
 }
 b(58,207,46,24,metal);b(61,210,40,18,dark);c.fillStyle=gold;c.fillText('12 V',l+81,223)
 }
 if(n===2){
 const x=49+(t*57+l)%181
 b(x,279,31,17,metal);b(x+6,275,16,24,'#1470ae');b(x+21,281,7,12,light)
 for(const j of [0,22])for(const k of [273,296])b(x+j,k,8,6,dark)
 b(62,101,66,8,metal);b(67,108,5,41,metal);b(118,108,5,41,metal)
 b(86,112,16,16,gold);b(92,128,4,22+Math.sin(t*2)*8,light)
 }
 if(n===3){
 for(let i=0;i<7;i++){b(166+i*13,292,11,55,dark)
 for(let j=0;j<6;j++)b(168+i*13,297+j*8,6,2,Math.cos(t*2+j+i)>0?'#b968ff':light)}
 }
 if(n===4){
 for(let j=0;j<7;j++)b(102-j*3,99+j*7,92+j*6,6,j%2?'#786397':'#453766')
 for(const x of [35,211]){
 b(x,318,29,53,'#9c225b');b(x+12,322,5,39,gold);b(x+6,331,17,5,gold)
 b(x-4,315,37,4,gold)
 }
 b(59,243,34,68,'#5b477e');b(68,243,9,68,'#b29ab9')
 for(const y of [237,246,305])b(52,y,48,6,'#ac8293')
 b(125,323,36,7,metal);b(132,305,21,18,metal);b(138,283,10,24,metal)
 for(let i=0;i<20;i++){const d=Math.floor(Math.sqrt(100-(10-i)**2));b(143-d,267+i,d*2,1,'#f9ddba')}
 }
 if(n===5){
 for(let j=0;j<3;j++){b(60,118+j*117,40,5,light);b(58,115+j*117,5,11,'#65fd80')}
 }
 if(n===6){
 glow(c,l+172,151,91,'#ff744a')
 for(let j=0;j<14;j++)b(45+j*15,61,15,19+(j%2)*4,j%2?'#ff6266':'#ffedb6')
 for(const x of [57,124]){b(x,231,22,28,'#a73948');b(x,229,22,8,'#f69275')}
 b(75,217,54,46,'#8e4731');b(76,213,52,42,'#ffb976');snack(c,l+98,231,false);snack(c,l+118,228,true)
 bot(c,l+205,174,t);b(193,151,23,9,'#fff2de');b(190,147,28,7,'white')
 }
 if(n===8){
 for(let j=0;j<6;j++){
 const x=45+j*44,h=32+20*Math.cos(j*3+l)
 for(let k=0;k<h;k+=2)b(x-k*.38,407-h+k,k*.76,3,'#0e2341')
 }
 const u=(t*98+l)%470
 if(u<260)for(let i=0;i<16;i++)b(u-i*3,77+u*.25-i,3,1,'#c4dbff')
 }
}
export function mountain(c:C){
 for(let x=22;x<939;x+=2){
 const h=43+Math.abs(Math.sin(x*.014))*59+Math.sin(x*.083)*7
 box(c,x,425-h,2,h,'#172345')
 if(h>87)box(c,x,425-h,2,h-87,'#7a88be')
 }
 c.fillStyle='#594b93';c.beginPath();c.arc(809,182,76,Math.PI,Math.PI*2);c.fill()
 box(c,736,182,147,38,'#2c2255');box(c,796,107,17,75,'#101232')
 for(let i=0;i<7;i++)box(c,743+i*20,193,9,13,'#79fff5')
}

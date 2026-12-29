import {box,glow} from './art'
import {snack} from './creatures'
export function fixture(c:CanvasRenderingContext2D,x:number,y:number,name:string,color:string,t:number){
 const draw=(a:number,b:number,w:number,h:number,k:string)=>box(c,x+a,y+b,w,h,k)
 const navy='#181531',steel='#a9bade',red='#ff615a'
 if(name==='Salida'){
 draw(-24,-46,48,51,steel);draw(-20,-42,40,47,navy)
 for(const d of [-1,1]){draw(d*16-2,-39,4,39,color);draw(d*10-1,-35,2,32,'#635496')}
 draw(-6,-19,12,4,color);draw(3,-22,4,10,color)
 }else if(['Resistores','LED','Fuente'].includes(name)){
 draw(-22,-16,44,19,navy);draw(-18,-12,36,3,color)
 if(name==='Resistores'){
 draw(-11,-17,22,13,'#ffcc83')
 ;[red,navy,'#47a15d'].forEach((v,i)=>draw(-7+i*6,-17,3,13,v))
 }else if(name==='LED'){
 draw(-7,-28,14,13,red);draw(-9,-16,18,3,steel);glow(c,x,y-23,24,red)
 }else{draw(-14,-26,28,22,steel);draw(-9,-31,7,5,red);draw(-9,-17,18,3,navy);draw(-6,-20,2,9,navy)}
 }else if(name==='Corona'||name==='Torre'){
 draw(-18,-6,36,9,'#75566b');draw(-14,-10,28,5,steel)
 draw(-10,-27,20,16,color)
 for(let j=-1;j<=1;j++)draw(j*10-4,-35,8,12,color)
 draw(-3,-25,6,9,name==='Corona'?red:navy)
 }else if(name==='Refrigerador'){
 draw(-18,-48,36,52,steel);draw(-16,-46,32,49,'#78b1cc');draw(-16,-28,32,2,navy)
 for(const b of [-42,-23])draw(9,b,4,10,'#ecfaff')
 }else if(['Parrilla','Tabla','Montaje','Entrega','Salsas'].includes(name)){
 draw(-27,-15,54,20,'#9b5045');draw(-30,-19,60,12,'#ffc386')
 if(name==='Parrilla'){
 draw(-25,-24,50,18,navy)
 for(let i=0;i<8;i++)draw(-22+i*6,-23,3,16,'#6a7293')
 for(let i=0;i<3;i++)draw(-14+i*14,-26,11,9,red)
 for(let i=0;i<5;i++)draw(-20+i*9,-32-(t*10+i*7)%20,5,6,'#ffeedd88')
 }else if(name==='Tabla'){
 draw(-15,-28,10,10,red);draw(4,-30,13,9,steel);draw(17,-30,9,4,navy)
 }else if(name==='Salsas'){
 for(let i=0;i<3;i++){draw(i*14-18,-32,10,16,[red,color,'#7cfc61'][i]);draw(i*14-15,-37,4,6,steel)}
 }else snack(c,x,y-25,false)
 }else if(name.startsWith('Palanca')){
 draw(-13,-8,26,12,steel)
 for(let i=0;i<6;i++)draw(-2+i*2,-6-i*4,5,5,navy)
 draw(5,-31,12,10,color)
 }else if(name==='◇'){
 draw(-16,-17,32,21,'#733199');draw(-17,-20,34,6,color);draw(-4,-15,8,9,'#ffd660')
 }else return false
 return true
}

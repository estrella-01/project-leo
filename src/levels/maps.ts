export const names=['Despertar','Overload','Autonomous Protocol','The Equation','Checkmate','Mind Lock','The Last Burger','Into the Sunset','Beyond the Stars']
export const colors=['#2dd4bf','#fbbf24','#38bdf8','#c084fc','#ff9c78','#84fba3','#fb7185','#ffb05b','#85bcff']
export const tasks=[
 ['Linterna','Palanca A','Llave inglesa','Palanca B','Tarjeta','Generador','Salida'],
 ['Resistores','LED','Fuente','Circuito','Salida'],
 ['Sensores','Servos','Pista','Salida'],
 ['Dominio','Cambio de base','Secuencia','Salida'],
 ['Torre','Corona','Tablero'],
 ['Fragmento B1','Fragmento B2','Matriz'],
 ['Refrigerador','Tabla','Parrilla','Salsas','Montaje','Entrega'],
 ['Observatorio'],['Lente','Trípode','Telescopio']]
export const secrets=['Tarjeta de 1984','Diodo azul','Mini K-06','01001100 01000101 01001111','Caballo de latón','Chip 81','Burger orbital','Jaguar','Fragmento de Orión']
export type Box=[number,number,number,number]
export function layout(n:number){
 const points=[[[90,112],[226,365],[414,106],[533,365],[695,116],[804,360],[895,233]],
 [[128,360],[441,111],[728,351],[875,160],[886,352]],
 [[208,110],[494,369],[831,125],[880,356]],[[164,340],[446,121],[821,345],[883,115]],[[171,107],[468,349],[824,103]],[[175,366],[517,95],[850,305]],
 [[108,110],[227,354],[410,112],[514,348],[691,115],[850,340]],[[1560,200]],[[194,354],[480,131],[816,246]]][n]
 const gaps=[0,1].map(i=>n===0?240:150+((n+i)%3)*90)
 const walls:Box[]=[]
 gaps.forEach((y,i)=>{let x=300+i*300;walls.push([x,54,28,y-100],[x,y+46,28,380-y])})
 for(let i=0;i<3;i++)walls.push([162+i*300,205+(n+i)%3*18,69,34])
 if(n>=1&&n<=3)walls.push([764,n===3?180:275,35,16])
 if(n>=1&&n<=3)walls.push([762,n===3?55:289,16,138])
 if(n===5)for(let j=0;j<3;j++){
 const l=j*300
 walls.push([l+34,164,158,12],[l+113,296,156,12])
 }
 return {points,walls,gaps}
}

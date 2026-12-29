export function circuit([a,b,c,d]:number[]){
 const r=1/(1/(a+b)+1/(c+d))
 return [r,10000/r]
}
export const answers=[6,8,47]
export const track=['000000111','000001100','000100100','001000100','111011111','001000100']
export function sense(x:number,y:number,t:number){
 if(x===5&&t%4<3)return 'STOP'
 return [-1,0,1].map(i=>track[y+i]?.[x+1]==='1'?1:0).join('')
}
export const program:Record<string,number>={'010':0,'100':-1,'001':1,'110':-1,'011':1,'111':-1,'000':0,STOP:2}

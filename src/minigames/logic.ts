export const puzzle='100007090030020008009600500005300900010080002600004000300000010040000007007000300'
export function peer(i:number,j:number){return i!==j&&(i%9===j%9||Math.floor(i/9)===Math.floor(j/9)||Math.floor(i/27)===Math.floor(j/27)&&Math.floor(i%9/3)===Math.floor(j%9/3))}
export function solve(grid:string,out:string[]=[]){
 let best=-1,opts='1234567890'
 for(let i=0;i<81;i++)if(grid[i]==='0'){
 let a='123456789'
 for(let j=0;j<81;j++)if(peer(i,j))a=a.replace(grid[j],'')
 if(!a)return out
 if(a.length<opts.length){opts=a;best=i}
 }
 if(best<0)out.push(grid)
 else for(const d of opts){solve(grid.slice(0,best)+d+grid.slice(best+1),out);if(out.length>=2)break}
 return out
}
// White king, white queen, black king
export type Board=number[]
const squares=Array.from({length:64},(_,i)=>i)
function dist(a:number,b:number){return Math.max(Math.abs(a%8-b%8),Math.abs((a>>3)-(b>>3)))}
function ray(a:number,b:number,block:number){
 if(a<0||a===b)return false
 const dx=b%8-a%8,dy=(b>>3)-(a>>3)
 if(dx&&dy&&Math.abs(dx)!==Math.abs(dy))return false
 const step=Math.sign(dx)+8*Math.sign(dy)
 for(let j=a+step;j!==b;j+=step)if(j===block)return false
 return true
}
export function check([k,q,b]:Board){return ray(q,b,k)}
export function replies([k,q,b]:Board){return squares.filter(j=>dist(j,b)===1&&dist(j,k)>1&&!ray(q,j,k)).map(j=>[k,q===j?-1:q,j])}
export function white([k,q,b]:Board){
 return squares.flatMap(j=>j===b||j===k||j===q?[]:[...(dist(k,j)===1&&dist(j,b)>1?[[j,q,b]]:[]),...(ray(q,j,k)&&!rayBlocked(q,j,b)?[[k,j,b]]:[])])
}
function rayBlocked(q:number,j:number,b:number){return !ray(q,j,b)}
export const mate=(a:Board)=>check(a)&&!replies(a).length
export const forced=(a:Board)=>replies(a).length>0&&replies(a).every(b=>white(b).some(mate))

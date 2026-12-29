export function fresh(){
 return {hp:3,legacy:false,cues:true,reward:false,dlc:false,goatWin:false,food:[] as string[],goats:[] as number[],waiting:false,volume:.25,music:true,effects:true,reduced:false,version:1,level:0,unlocked:[0],modules:[] as number[],letters:[] as number[],bag:[] as string[],loot:[] as string[],checkpoint:[94,240],hints:{} as Record<string,number>,settings:{shirt:0,pants:0,fx:true},step:0,done:false,grid:'',notes:{} as Record<number,string>,score:0}
}
export type GameState=ReturnType<typeof fresh>
const key='leo.v1'
export function save(s:GameState){try{localStorage.setItem(key,JSON.stringify(s));return true}catch{return false}}
export function read(){try{const x=JSON.parse(localStorage.getItem(key)||'null');if(x?.version===1&&Number.isInteger(x.level)&&x.level>=0&&x.level<=8&&Array.isArray(x.bag))return {...fresh(),...x,hp:Math.min(3,Math.max(0,x.hp??3))} as GameState}catch{}return null}
export function advance(s:GameState){
 const n=s.level
 if(n===8){s.done=s.modules.length===7;return}
 if(n&&!s.modules.includes(n)){s.modules.push(n);s.letters.push(n)}
 s.hp=3;s.unlocked.push(++s.level);s.checkpoint=[94,240];s.step=0;s.bag=[]
}
export function restartLevel(s:GameState){
 s.hp=3;s.step=0;s.checkpoint=[94,240];s.bag=[]
 if(s.level===4)delete s.hints.chess
 if(s.level===5){s.grid='';s.notes={};delete s.hints.cells}
 save(s)
}

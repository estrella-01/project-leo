import {add,button,panel} from '../ui/panel'
import {save} from '../systems/state'
import type {Mission} from '../types/game'
import {check,white,replies,mate,puzzle,solve,peer} from './logic'
export const boards=[[18,17,0],[18,19,0],[20,12,7]]
function grid(p:HTMLElement,n:number){
 const g=add(p,'div','','grid')
 g.style.gridTemplateColumns='repeat('+n+',1fr)'
 return g
}
export function trials(m:Mission){
 const {s,back,win}=m,i=s.step
 m.tick=()=>{}
 if(s.level===4&&i===2){
 let stage=s.hints.chess||0
 function reset(){
 let board=boards[stage],selected=-1,count=0,history='',over=false
 const p=panel('Mate en '+(stage?2:1)+' · '+(stage+1)+'/3',back,'castle')
 const g=grid(p,8),msg=add(p,'p','Blancas · toca pieza y destino')
 const coord=(j:number)=>'abcdefgh'[j%8]+(8-(j>>3))
 function draw(){
 g.replaceChildren()
 const moves=white(board).filter(a=>a[selected]!==board[selected])
 for(let j=0;j<64;j++){
 const idx=board.indexOf(j),move=moves.find(a=>a[selected]===j)
 const b=button(g,['♔','♕','♚'][idx]||(move?'•':''),()=>{
 if(over)return
 if(idx===0||idx===1){selected=idx;draw();return}
 if(!move)return
 history+=coord(board[selected])+'–'+coord(j)+(check(move)?'+ ':' ')
 board=move;selected=-1;count++
 if(mate(board)){
 over=true;msg.textContent=history+' Mate'
 button(p,'Continuar',()=>{if(++stage===3)win();else{s.hints.chess=stage;save(s);reset()}},'primary')
 }else{
 const reply=replies(board).sort((a,b)=>+white(a).some(mate)- +white(b).some(mate))[0]
 if(reply){history+=coord(board[2])+'–'+coord(reply[2])+' ';board=reply}
 over=!reply||count>=(stage?2:1)||board[1]<0
 msg.textContent=history+(over?' · '+(!reply?'Ahogado':'Reintenta'):'')
 }
 draw()
 })
 b.style.background=board[selected]===j?'#9863dc':(j+(j>>3))%2?'#37406a':'#757cac'
 b.style.color=idx===2?'#0b0820':move?'#55ffdf':'white'
 }
 }
 draw();button(p,'Reiniciar',reset);button(p,'Pista',()=>msg.textContent=['Protege la dama con tu rey en b7.','Acerca el rey a c7.','El rey puede cerrar la fuga desde f7.'][stage])
 }
 reset()
 }else if(s.level===5&&i===2){
 const p=panel('Mind Lock',back,'lock'),g=grid(p,9),answer=solve(puzzle)[0]
 let sel=1,note=false
 s.grid||=puzzle
 function put(d:string){
 if(puzzle[sel]!=='0')return
 const a=s.notes[sel]||''
 if(note&&d!=='0')s.notes[sel]=a.includes(d)?a.replace(d,''):a+d
 else{s.grid=s.grid.slice(0,sel)+d+s.grid.slice(sel+1);delete s.notes[sel]}
 save(s);draw()
 if(s.grid===answer){
 const code=[1,10,80].map(j=>answer[j]).join('')
 const q=panel('Cierre · '+code.split('').join(' / '),back)
 add(q,'p','Celdas B1, B2 e I9 recuperadas. Ajusta los tres discos.')
 let v=[0,0,0]
 v.forEach((_,j)=>{const b=button(q,'0',()=>{v[j]=(v[j]+1)%10;b.textContent=String(v[j]);if(v.join('')===code)win()})})
 }
 }
 function draw(){
 g.replaceChildren()
 ;[...s.grid].forEach((d,j)=>{
 const b=button(g,d==='0'?s.notes[j]||'':d,()=>{sel=j;draw()})
 b.style.background=j===sel?'#6d28d9':peer(sel,j)?'#343561':'#191838'
 b.style.color=d!=='0'&&[...s.grid].some((a,k)=>a===d&&peer(j,k))?'#fb7185':puzzle[j]==='0'?'#60ffda':'white'
 if(d==='0')b.style.fontSize='9px'
 if(j%3===2)b.style.borderRight='2px solid #b89aff'
 if(Math.floor(j/9)%3===2)b.style.borderBottom='2px solid #b89aff'
 })
 }
 draw()
 const pad=grid(p,9);for(const d of '123456789')button(pad,d,()=>put(d))
 const toggle=button(p,'Notas',()=>{note=!note;toggle.classList.toggle('on',note)})
 button(p,'Borrar',()=>put('0'));button(p,'Reiniciar',()=>{s.grid=puzzle;s.notes={};save(s);draw()})
 const hint=button(p,'Pistas '+(3-(s.hints.cells||0)),()=>{if((s.hints.cells||0)>=3||puzzle[sel]!=='0')return;s.hints.cells=(s.hints.cells||0)+1;hint.textContent='Pistas '+(3-s.hints.cells);note=false;toggle.classList.remove('on');put(answer[sel])})
 if(s.grid===answer)put(answer[sel])
 }else if(s.level===6){
 const p=panel(['Despensa','Corte','Parrilla','Vinagreta','Montaje','Pedido'][i],back,'grill')
 const msg=add(p,'p')
 if(i===1||i===2){
 let t=0,hits=0
 msg.textContent=i===1?'Tres cortes en verde':'Sella ambos lados en verde'
 const bar=add(p,'div');bar.style.cssText='height:22px;background:linear-gradient(90deg,#42265e 60%,#2dd4bf 60% 80%,#fc536f 80%)'
 const mark=add(bar,'div');mark.style.cssText='width:4px;background:white;height:100%'
 m.tick=dt=>{t=(t+dt*(i===1?.56:.29))%1;mark.style.marginLeft=t*100+'%'}
 button(p,i===1?'Cortar':'Voltear',()=>{if(t>=.6&&t<=.8){if(++hits===(i===1?3:2))win();else msg.textContent='Perfecto × '+hits}else msg.textContent='Fuera del punto';t=0})
 }else if(i===3){
 let a=0,b=0
 add(p,'p','40 ml en proporción 3:1')
 function update(){msg.textContent=a+' ml aceite · '+b+' ml vinagre';if(a===30&&b===10)win()}
 button(p,'Aceite +5',()=>{a+=5;update()});button(p,'Vinagre +5',()=>{b+=5;update()});button(p,'Vaciar',()=>{a=b=0;update()})
 }else if(i===5){add(p,'p','K-07 · Mi dieta admite exactamente cero hamburguesas.');button(p,'Servir',win)}
 else{
 const order=i?['Base','Carne','Tomate','Salsa','Tapa']:['Pan','Tomate','Carne']
 add(p,'p',order.join(' → '))
 let j=0
 for(const d of [...order,'Hielo'].reverse())button(p,d,()=>{if(d!==order[j]){j=0;msg.replaceChildren();return}
 const layer=add(msg,'div',d);layer.style.cssText='width:150px;margin:auto;background:'+(['Carne','Tomate','Salsa'].includes(d)?'#a23845':'#bd7115')
 layer.className='ingredient '+d
 msg.prepend(layer);if(++j===order.length){for(const b of p.querySelectorAll('button:not(.close)'))b.remove();button(p,i?'Empacar':'Preparar',win,'primary')}})
 }
 }else return false
 return true
}

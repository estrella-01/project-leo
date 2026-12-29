import {createServer} from 'vite'
import {chromium} from 'playwright-core'
const server=await createServer({server:{host:'127.0.0.1',port:4274,hmr:false}})
await server.listen()
const b=await chromium.launch({channel:'msedge'})
try{
const p=await b.newPage({viewport:{width:800,height:360},hasTouch:true})
p.on('console',m=>{if(m.type()==='log')console.log(m.text())})
p.on('pageerror',console.error)
// Instrument a development session with read-only coordinates and a deterministic frame clock.
await p.route('**/src/main.ts*',async route=>{
 const response=await route.fetch()
 await route.fulfill({response,body:await response.text()+'\nwindow.view=()=>structuredClone({x,y,near,n:s.level,i:s.step,hp:s.hp,city:{...city,crash:null},goatRun,arcade,done:s.done,letters:s.letters,goatWin:s.goatWin});'})
})
await p.addInitScript(()=>{
 let queue=[],time=performance.now()
 window.requestAnimationFrame=f=>queue.push(f)
 window.frameStep=(ms=1000/60)=>{time+=ms;let callbacks=queue;queue=[];callbacks.forEach(f=>f(time))}
})
await p.goto(server.resolvedUrls.local[0])
await p.waitForFunction(()=>window.view!==undefined,null,{polling:100,timeout:5000})
await p.evaluate(async()=>{
 const {layout}=await import('/src/levels/maps.ts'),{gates}=await import('/src/scenes/paint.ts'),{hits}=await import('/src/systems/collision.ts')
 const {solve,puzzle,white,replies,mate,forced}=await import('/src/minigames/logic.ts')
 const el=s=>document.querySelector(s)
 const buttons=()=>[...document.querySelectorAll('button')].filter(b=>!b.closest('[hidden]'))
 const click=name=>{let b=buttons().find(b=>b.textContent.trim()===name);if(!b)throw Error(name+' missing '+document.body.innerText.slice(-200));b.click()}
 const key=(code,down)=>window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code}))
 const press=k=>{key(k,true);key(k,false)}
 const step=()=>frameStep()
 const close=()=>el('main .close')?.click()
 function walk(){
 const {n,i}=view(),[a,b]=layout(n).points[i],walls=gates(n,i)
 const grid=6,Q=[],seen=new Map(),index=(x,y)=>x*1000+y
 for(let x=36;x<=930;x+=grid)for(let y=84;y<=414;y+=grid)if(Math.hypot(x-a,y-b)<36&&!hits(x,y,walls)){Q.push([x,y]);seen.set(index(x,y),0)}
 for(const [x,y] of Q)for(const [dx,dy] of [[6,0],[-6,0],[0,6],[0,-6]]){
 const u=x+dx,v=y+dy,k=index(u,v)
 if(!seen.has(k)&&!hits(u,v,walls)){Q.push([u,v]);seen.set(k,seen.get(index(x,y))+1)}
 }
 for(let j=0;j<680;j++){
 const {x,y,near,arcade,hp}=view()
 if(!hp)throw Error('game over '+[n,i,x,y])
 if(!el('main').hidden)close()
 if(near===i){press('KeyE');return}
 let score=Infinity,dir=[]
 for(let u=Math.round(x/grid)*grid-24;u<x+25;u+=6)for(let v=Math.round(y/grid)*grid-24;v<y+25;v+=6){
 let d=seen.get(index(u,v));if(d===undefined)continue
 const dx=u-x,dy=v-y
 if([.2,.4,.6,.8].some(k=>hits(x+k*dx,y+k*dy,walls)))continue
 const value=d*6+Math.hypot(dx,dy)*.66
 if(value<score){score=value;dir=[dx,dy]}
 }
 if(!arcade.cooldown&&(arcade.danger||Math.abs(x%300-258)<42))press('KeyQ')
 const keys=[]
 if(Math.abs(dir[0])>1.4)keys.push(dir[0]>0?'KeyD':'KeyA')
 if(Math.abs(dir[1])>1.4)keys.push(dir[1]>0?'KeyS':'KeyW')
 keys.forEach(k=>key(k,true));step();keys.forEach(k=>key(k,false))
 }
 throw Error('walk '+[n,i,view().x,view().y,document.body.innerText])
 }
 const repeat=(n,fn)=>{for(let j=0;j<n;j++)fn()}
 click('Nueva partida');step()
 for(let task=0;task<50&&!view().done;task++){
 const {n,i}=view()
 console.log('Playing '+n+'.'+i+' hp '+view().hp)
 if(n===7){
 const edges=[165,348,535,751,982,1250,1460]
 let target=0
 for(let j=0;j<1400&&view().n===7;j++){
 const c=view().city,f=c.floor
 if(f>=0&&c.x>=edges[f]+(f===3?32*Math.sin(c.t*2):0)){target=[300,500,720,920,1210,1430,1650][f];press('Space')}
 if(c.jumps===1&&c.v>=0)press('Space')
 key('KeyD',!(view().city.jumps&&c.x>=target));step()
 }
 key('KeyD',false)
 }else walk()
 if(n===0&&i===5){click('1');click('4')}
 if(n===1&&i===3){
 ;[3,6,4,5].forEach((count,k)=>repeat(count,()=>document.querySelectorAll('.electric div button')[k].click()))
 click('Conectar')
 }
 if(n===2&&i===2){
 for(const k of ['100','110','111','001','011','010','000'])repeat(['001','011'].includes(k)?3:['010','000'].includes(k)?2:1,()=>buttons().find(b=>b.textContent.startsWith(k)).click())
 click('Ejecutar');for(let j=0;j<500&&view().i===2;j++)step()
 }
 if(n===3&&i<3){
 const block=el('.equation'),text=block.innerText
 if(!text||!block.offsetHeight||el('input').value)throw Error('enunciado')
 click('Validar');click('Pista')
 if(block.innerText!==text||!el('.feedback').innerText)throw Error('error o pista')
 el('input').value=['6','8','47'][i];click('Validar')
 }
 if(n===4&&i===2)for(let board of [[18,17,0],[18,19,0],[20,12,7]]){
 for(let j=0;j<2;j++){
 const moves=white(board),move=moves.find(mate)||moves.find(forced),piece=move[0]===board[0]?1:0
 el('.grid').children[board[piece]].click();el('.grid').children[move[piece]].click()
 if(mate(move))break
 board=replies(move)[0]
 }
 click('Continuar')
 }
 if(n===5&&i===2){
 const answer=solve(puzzle)[0]
 for(let j=0;j<81;j++)if(puzzle[j]==='0'){el('.grid').children[j].click();document.querySelectorAll('.grid')[1].children[+answer[j]-1].click()}
 ;[1,10,80].forEach((k,j)=>repeat(+answer[k],()=>document.querySelectorAll('section button:not(.close)')[j].click()))
 }
 if(n===6){
 if(i===1||i===2)repeat(i===1?3:2,()=>{repeat(i===1?74:144,step);click(i===1?'Cortar':'Voltear')})
 else if(i===3){repeat(6,()=>click('Aceite +5'));repeat(2,()=>click('Vinagre +5'))}
 else (i===0?['Pan','Tomate','Carne','Preparar']:i===4?['Base','Carne','Tomate','Salsa','Tapa','Empacar']:['Servir']).forEach(click)
 }
 if(n===8&&i===2){repeat(2,()=>click('↻'));repeat(7,()=>click('→'));repeat(5,()=>click('↑'))}
 if(el('main.archive .mail')){el('.mail').click();click('Guardar en archivo')}
 step()
 if(view().n===n&&view().i===i)throw Error('No progress '+document.body.innerText)
 }
 if(!view().done||view().letters.length!==7)throw Error('no final')
 console.log('Nine levels complete')
 repeat(1050,step);repeat(4,()=>click('Continuar'));click('✉ Abrir carta')
 const paper=el('.birthday article');paper.scrollTop=paper.scrollHeight;step()
 click('Descubrir recompensa')
 if(el('.voice'))click('Omitir mensaje')
 click('¡A correr!')
 for(let j=0;j<5000&&view().goatRun;j++){
 const g=view().goatRun
 if(g.hurdles.some(h=>!h.hit&&h.x-g.x<54&&h.x>g.x))press('KeyQ')
 step()
 }
 if(!view().goatWin)throw Error('DLC')
 console.log('GOAT completed')
})
}finally{await b.close();await server.close()}

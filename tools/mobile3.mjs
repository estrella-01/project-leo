import {preview} from 'vite'
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {fresh} from '../src/systems/state.ts'
import {layout} from '../src/levels/maps.ts'
const server=await preview({preview:{host:'127.0.0.1',port:4209}})
const browser=await chromium.launch({channel:'msedge'})
try{
for(const [width,height] of [[360,800],[390,844],[800,360],[1366,768]]){
const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true})
p.setDefaultTimeout(6500)
const tap=name=>p.getByRole('button',{name,exact:true}).tap()
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
await p.goto(server.resolvedUrls.local[0])
const client=await p.context().newCDPSession(p)
const touch=(type,touchPoints)=>client.send('Input.dispatchTouchEvent',{type,touchPoints})
async function load(extra){
 await p.evaluate(s=>localStorage['leo.v1']=JSON.stringify(s),{...fresh(),...extra})
 await p.reload();await tap('▶ Continuar')
}
await tap('Nueva partida')
const points=[]
for(const [j,id] of ['stick','run','pulse'].entries()){
 const b=await p.locator('#'+id).boundingBox()
 points.push({id:j,x:b.x+b.width/2,y:b.y+(j?b.height/2:5)})
 await touch('touchStart',points)
}
await p.waitForFunction(()=>parseFloat(document.querySelector('#hud').style.getPropertyValue('--energy'))<98&&document.querySelector('#pulse').textContent!=='Pulso')
await touch('touchEnd',[])
for(let i=0;i<3;i++){
 await load({level:3,step:i,checkpoint:layout(3).points[i]})
 await tap('Usar')
 const q=p.locator('.equation'),text=await q.innerText()
 assert(text.includes((i+1)+' / 3'));assert.equal(await p.inputValue('input'),'')
 await tap('Validar');await tap('Pista')
 assert.equal(await q.innerText(),text)
 assert(await q.evaluate(e=>e.scrollWidth<=e.clientWidth&&e.getBoundingClientRect().bottom<=innerHeight+1))
 await p.fill('input',['6','8','47'][i]);await tap('Validar')
}
await load({level:3,step:3,checkpoint:[883,115]});await tap('Usar')
await p.locator('.mail').tap()
const paper=p.locator('.paper')
assert((await paper.innerText()).includes('Inteligencia'))
await tap('Guardar en archivo')
if(width===360){
 await load({level:4,checkpoint:[250,128],hp:1,modules:[1,2,3],letters:[1,2,3]})
 await tap('Reiniciar nivel')
 const saved=await p.evaluate(()=>JSON.parse(localStorage['leo.v1']))
 assert.equal(saved.hp,3);assert.equal(saved.level,4);assert.equal(saved.letters.length,3)
}
await p.emulateMedia({reducedMotion:'reduce'})
await load({level:8,done:true,modules:[1,2,3,4,5,6,7]})
for(let j=0;j<4;j++)await tap('Continuar')
await tap('✉ Abrir carta')
const r=await paper.boundingBox()
const point=k=>[{x:r.x+r.width/2,y:r.y+r.height*(.85-k*.06)}]
await touch('touchStart',point(0))
for(let j=1;j<12;j++)await touch('touchMove',point(j))
await touch('touchEnd',[])
await p.waitForFunction(()=>document.querySelector('.paper').scrollTop>5)
assert.deepEqual(errors,[])
console.log(width,height,'multitouch, formulas, letter scroll OK')
await p.close()
}
}finally{await browser.close();server.httpServer.close()}

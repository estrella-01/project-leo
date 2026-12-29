import {preview} from 'vite'
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const server=await preview({preview:{host:'127.0.0.1',port:4191}})
const b=await chromium.launch({channel:'msedge'})
try{
for(const [width,height] of [[360,800],[390,844],[800,360],[1366,768]]){
const p=await b.newPage({viewport:{width,height},hasTouch:true})
p.setDefaultTimeout(3000)
p.on('pageerror',console.error)
await p.goto(server.resolvedUrls.local[0])
await p.getByText('Nueva partida').tap()
const stick=await p.locator('#stick').boundingBox()
const session=await p.context().newCDPSession(p)
const touch=(type,touchPoints)=>session.send('Input.dispatchTouchEvent',{type,touchPoints})
await touch('touchStart',[{x:stick.x+stick.width/2,y:stick.y+3}])
await p.waitForFunction(()=>document.querySelector('#act').textContent==='Usar')
await touch('touchEnd',[])
await p.tap('#act')
await p.waitForFunction(()=>JSON.parse(localStorage['leo.v1']).step===1)
await p.reload()
await p.getByText('Continuar').tap()
await p.waitForFunction(()=>document.querySelector('#goal').textContent.includes('Palanca'))
assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
console.log(width,'OK')
await p.close()
}
}finally{await b.close();server.httpServer.close()}

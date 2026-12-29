import {chromium} from 'playwright-core'
import {preview} from 'vite'
import {white,replies,mate,forced,solve,puzzle} from '../src/minigames/logic.ts'
import {fresh} from '../src/systems/state.ts'
import assert from 'node:assert/strict'
const server=await preview({preview:{host:'127.0.0.1',port:4207}})
const browser=await chromium.launch({channel:'msedge'})
const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true})
const errors=[]
p.on('pageerror',e=>{errors.push(e);console.error(e)})
p.setDefaultTimeout(4500)
const tap=name=>p.getByRole('button',{name,exact:true}).tap()
const state=()=>p.evaluate(()=>JSON.parse(localStorage['leo.v1']))
async function load(level,step,checkpoint,other={}){
 const s={...fresh(),level,step,checkpoint,...other}
 await p.evaluate(s=>localStorage['leo.v1']=JSON.stringify(s),s)
 await p.reload();await tap('▶ Continuar')
 await p.waitForFunction(()=>document.querySelector('#act')?.textContent.length)
}
try{
 await p.goto(server.resolvedUrls.local[0])
 await load(0,0,[94,240])
 for(const name of ['Acariciar','Molestar','Pista','Espera','Sígueme']){
 await tap('K-07');await tap(name)
 assert.equal((await state()).waiting,name==='Espera')
 }
 await tap('K-07');await tap('Hablar');await tap('¿Qué pasó?')
 await p.locator('#pulse').tap()
 console.log('K-07 OK')
 let goats=[]
 for(const [level,x,y] of [[0,880,100],[2,380,105],[4,875,380]]){
 await load(level,0,[x,y],{goats})
 await tap('G-01');await tap(level===2?'Dar trébol':'Acariciar')
 goats=(await state()).goats
 }
 assert.equal(goats.length,3);assert((await state()).loot.includes('La cabra era parte del plan'))
 console.log('G-01 OK')
 for(const [x,y,name] of [[82,193,'Coca-Cola'],[382,370,'Hamburguesa']]){
 await load(6,0,[x,y],{hp:1})
 await tap('Tomar');await tap('Inventario');await tap('Consumir '+name)
 assert((await state()).hp>1)
 }
 console.log('kitchen OK')
 await load(1,3,[875,160]);await tap('Usar')
 const resistors=p.locator('.electric div button')
 for(const [j,num] of [3,6,4,5].entries())for(let i=0;i<num;i++)await resistors.nth(j).click()
 await tap('Conectar');assert.equal((await state()).step,4)
 await load(2,2,[831,125]);await tap('Usar')
 for(const k of ['100','110','111','001','011','010','000']){
 const r=p.locator('.pilot button').filter({hasText:k})
 for(let j=0;j<(['001','011'].includes(k)?3:['010','000'].includes(k)?2:1);j++)await r.click()
 }
 await tap('Ejecutar');await p.waitForFunction(()=>JSON.parse(localStorage['leo.v1']).step===3,null,{timeout:12000})
 console.log('circuit + sensors OK')
 await load(3,0,[164,340]);await tap('Usar');await p.fill('input','6,0');await tap('Validar')
 assert.equal((await state()).step,1)
 await load(4,2,[824,103]);await tap('Usar');assert.equal(await p.locator('.grid button').count(),64)
 for(let board of [[18,17,0],[18,19,0],[20,12,7]]){
 for(let i=0;i<2;i++){
 const moves=white(board),move=moves.find(mate)||moves.find(forced)
 const piece=move[0]===board[0]?1:0
 await p.locator('.grid button').nth(board[piece]).tap()
 await p.locator('.grid button').nth(move[piece]).tap()
 if(mate(move))break
 board=replies(move)[0]
 }
 await tap('Continuar')
 }
 assert.equal((await state()).level,5)
 await load(5,2,[850,320]);await tap('Usar');assert.equal(await p.locator('.grid').first().locator('button').count(),81)
 const solution=solve(puzzle)[0]
 await p.evaluate(({solution,puzzle})=>{
 for(let j=0;j<81;j++)if(puzzle[j]==='0'){
 document.querySelectorAll('.grid')[0].children[j].click()
 document.querySelectorAll('.grid')[1].children[Number(solution[j])-1].click()
 }
 },{solution,puzzle})
 for(const [i,k] of [1,10,80].entries())for(let j=0;j<Number(solution[k]);j++)await p.locator('section button:not(.close)').nth(i).click()
 assert.equal((await state()).level,6)
 await load(7,0,[94,240]);await tap('Saltar');await tap('Saltar')
 console.log('math, boards and jump OK')
 await load(8,2,[816,246],{modules:[1,2,3,4,5,6,7]});await tap('Usar')
 for(const [symbol,count] of [['↻',2],['→',7],['↑',5]])for(let j=0;j<count;j++)await tap(symbol)
 assert((await state()).done)
 await p.getByText('Continuar',{exact:true}).waitFor({timeout:30000})
 for(let i=0;i<4;i++)await tap('Continuar')
 await tap('✉ Abrir carta')
 await p.locator('.birthday article').evaluate(el=>el.scrollTop=el.scrollHeight)
 await tap('Descubrir recompensa')
 if(await p.locator('.voice').count())await tap('Omitir mensaje')
 await tap('¡A correr!');await tap('Balar');await tap('Saltar');await p.tap('#pulse')
 assert((await state()).dlc)
 await tap('Pausa');await tap('Inicio');await tap('Archivo final');await tap('Repetir');await tap('Saltar')
 assert(await p.getByText(/todavía queda/).isVisible())
 await p.emulateMedia({reducedMotion:'reduce'})
 await p.reload();await tap('▶ Continuar')
 await p.getByText(/todavía queda/).waitFor()
 assert.deepEqual(errors,[])
 console.log('final + replay OK')
}finally{await browser.close();server.httpServer.close()}

import {test,expect} from 'vitest'
import {layout} from '../levels/maps'
import {hits} from '../systems/collision'
import {gates} from '../scenes/paint'
test('cada objetivo tiene ruta con sus puertas activas',()=>{
 for(const n of [0,1,2,3,4,5,6,8]){
 let start=[94,240]
 layout(n).points.forEach(([a,b],step)=>{
 const walls=gates(n,step),queue=[start],seen=new Set()
 let ok=false
 for(const [x,y] of queue){
 if(Math.hypot(x-a,y-b)<40){start=[x,y];ok=true;break}
 for(const [u,v] of [[x+10,y],[x-10,y],[x,y+10],[x,y-10]]){
 const k=u*1000+v
 if(!seen.has(k)&&!hits(u,v,walls)){seen.add(k);queue.push([u,v])}
 }
 }
 expect(ok,n+' / '+step).toBe(true)
 })
 }
})

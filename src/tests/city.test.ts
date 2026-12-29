import {vi,test,expect} from 'vitest'
import {fresh} from '../systems/state'
vi.mock('../ui/panel',()=>({}))
vi.mock('../scenes/paint',()=>({sky:()=>{}}))
vi.mock('../entities/art',()=>({box:()=>{},glow:()=>{},hero:()=>{},bot:()=>{}}))
import {City} from '../scenes/beyond'
test('cruce con doble salto y checkpoint',()=>{
 const s=fresh(),win=vi.fn(),city=new City(94,240)
 const c={save(){},restore(){},translate(){}} as unknown as CanvasRenderingContext2D
 const edges=[165,348,535,751,982,1250,1460]
 let target=0
 for(let i=0;i<1500&&!win.mock.calls.length;i++){
 const f=city.floor
 if(f>=0&&city.x>=edges[f]+(f===3?32*Math.sin(city.t*2):0)){target=[300,500,720,920,1210,1430,1650][f];city.jump()}
 if(city.jumps===1&&city.v>=0)city.jump()
 city.frame(c,400,320,1/60,city.jumps&&city.x>=target?0:1,{} as HTMLCanvasElement,{s,win,back(){},tick(){}})
 }
 expect(s.checkpoint[0]).toBe(941)
 expect(win).toHaveBeenCalled()
})

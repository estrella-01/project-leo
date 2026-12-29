import {test,expect,vi} from 'vitest'
import {fresh,read} from '../systems/state'
import {Arcade,consume} from '../systems/arcade'
import {gates} from '../scenes/paint'
import {hits} from '../systems/collision'
test('guardado anterior y consumibles',()=>{
 const old={version:1,level:5,step:2,bag:['Fila','Bloque'],checkpoint:[519,99]}
 vi.stubGlobal('localStorage',{getItem:()=>JSON.stringify(old),setItem:vi.fn()})
 const s=read()!;expect(s).toMatchObject({...old,hp:3,goats:[]})
 s.hp=1;s.food.push('Coca-Cola','Hamburguesa')
 expect(consume(s,'Coca-Cola')).toBe(true);expect(consume(s,'Coca-Cola')).toBe(false)
 consume(s,'Hamburguesa');expect(s.hp).toBe(3)
})
test('persecución, refugio y pulso',()=>{
 const a=new Arcade(),e=a.foes[0],damage=vi.fn()
 function step(x:number,y:number){a.update(0,x,y,1,.03,[],damage)}
 step(240,128);expect(e.mode).toBe('suspect');expect(damage).not.toHaveBeenCalled()
 for(let i=0;i<40;i++)step(240,128)
 expect(e.chase).toBe(true);expect(damage).toHaveBeenCalled()
 e.x=88;e.y=310;step(76,311);expect(e.chase).toBe(false)
 expect(a.pulse()).toBe(true);expect(a.pulse()).toBe(false)
 step(80,310);expect(e.stun).toBeGreaterThan(0)
})
test('daño y reaparición sin perder checkpoint',()=>{
 const a=new Arcade(),s=fresh();s.hp=2;s.checkpoint=[481,300]
 expect(a.hurt(s)).toBe(false);expect(a.hurt(s)).toBe(false);expect(s.hp).toBe(1)
 a.update(1,40,90,0,2,[],vi.fn());expect(a.hurt(s)).toBe(true)
 expect(s.hp).toBe(0);expect(s.checkpoint).toEqual([481,300])
})
test('el piloto abre la puerta física',()=>{
 expect(hits(840,278,gates(2,2))).toBe(true)
 expect(hits(840,278,gates(2,3))).toBe(false)
})

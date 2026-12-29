import {test,expect,vi} from 'vitest'
import {fresh,restartLevel,advance,save,read} from '../systems/state'
import {Arcade,visible,shelter} from '../systems/arcade'
import {branches} from '../data/banter'
import {letters,birthday} from '../data/letters'
import {GoatRun} from '../scenes/goatRun'
vi.mock('../ui/panel',()=>({}))
test('tres vidas, reinicio local y progreso previo',()=>{
 const s=fresh(),a=new Arcade()
 advance(s);advance(s);s.step=2;s.checkpoint=[390,163]
 for(let i=0;i<3;i++){expect(a.hurt(s)).toBe(i===2);a.update(3,0,0,0,2,[],vi.fn())}
 expect(s.hp).toBe(0);restartLevel(s)
 expect(s).toMatchObject({hp:3,level:2,step:0,checkpoint:[94,240],modules:[1],letters:[1]})
})
test('paredes, refugios, enemigo pequeño y resistencia',()=>{
 expect(visible(210,118,277,118,[[234,100,16,40]])).toBe(false)
 expect(shelter(4,76,311)).toBe(true);expect(shelter(1,76,311)).toBe(false)
 const a=new Arcade()
 a.update(4,45,390,0,1,[],vi.fn());expect(a.foes[0].mode).toBe('idle')
 a.pulse();a.update(2,222,120,0,.03,[],vi.fn());expect(a.foes[0].dead).toBe(true)
 a.sprint(true,5);expect(a.stamina).toBe(0);a.sprint(false,7);expect(a.stamina).toBe(100)
})
test('once diálogos y siete sobres sin firma',()=>{
 expect(branches).toHaveLength(11);expect(branches.every(row=>row.length===5)).toBe(true)
 expect(letters.map(([name])=>name)).toEqual(['Curiosidad','Creatividad','Inteligencia','Ingenio','Perseverancia','Autenticidad','Determinación'])
 expect(letters.flat().join('')).not.toContain('Estrella');expect(birthday).toHaveLength(18);expect(birthday.at(-1)).toBe('Estrella. ♡')
})
test('DLC, balizas, salto, derrota y duración',()=>{
 const g=new GoatRun();g.jump();g.step(.04,0);expect(g.y).toBeGreaterThan(0)
 let outcome='play'
 while(outcome==='play')outcome=g.step(.04,0)
 expect(outcome).toBe('lost')
 const run=new GoatRun()
 do{
 if(run.hurdles.some(o=>!o.hit&&o.x-run.x<50&&o.x>run.x))run.attack()
 outcome=run.step(.04,0)
 }while(outcome==='play')
 expect(outcome).toBe('won');expect(run.stars).toBeGreaterThan(0);expect(run.time).toBeGreaterThan(60);expect(run.time).toBeLessThan(120)
})
test('audio anterior opcional y desbloqueos persistentes',()=>{
 let json=''
 vi.stubGlobal('localStorage',{getItem:()=>json,setItem:(_:string,v:string)=>json=v})
 const s=fresh();expect(s.legacy||s.dlc||s.reward).toBe(false)
 s.done=s.dlc=s.reward=s.goatWin=true;save(s);expect(read()).toEqual(s)
})
test('conversación espontánea entre 30 y 90 segundos activos',async()=>{
 const prompt=vi.fn(),answer=vi.fn()
 vi.doMock('../ui/panel',()=>({panel:prompt.mockReturnValue({}),add:()=>({isConnected:true}),button:answer}))
 vi.doMock('../ui/dialog',()=>({say:vi.fn()}))
 vi.useFakeTimers()
 try{
 const {comment}=await import('../ui/friends')
 comment(29,()=>{});expect(prompt).not.toHaveBeenCalled()
 comment(61,()=>{});expect(prompt).toHaveBeenCalledOnce()
 const first=answer.mock.calls[0][1]
 answer.mock.calls[0][2]()
 comment(90,()=>{});expect(prompt).toHaveBeenCalledTimes(2)
 expect(answer.mock.calls[2][1]).not.toEqual(first)
 }finally{vi.useRealTimers()}
})

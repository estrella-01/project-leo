import {expect,test,vi} from 'vitest'
import {fresh,advance,read,save} from '../systems/state'
import {hits} from '../systems/collision'
test('progreso y versión',()=>{
 let value=''
 vi.stubGlobal('localStorage',{getItem:()=>value,setItem:(_:string,v:string)=>value=v})
 const s=fresh();for(let i=0;i<9;i++)advance(s)
 expect(s.done).toBe(true);expect(s.letters).toHaveLength(7);save(s);expect(read()).toEqual(s)
 value='{"version":0}';expect(read()).toBeNull()
})
test('colisión',()=>expect(hits(140,105,[[132,100,40,50]])).toBe(true))

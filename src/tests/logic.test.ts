import {test,expect} from 'vitest'
import {white,mate,forced,solve,puzzle,replies} from '../minigames/logic'
test('única',()=>expect(solve(puzzle)).toHaveLength(1))
test('mates',()=>{expect(white([18,17,0]).some(mate)).toBe(true)
for(const a of [[18,19,0],[20,12,7]]){expect(white(a).some(mate)).toBe(false);expect(white(a).some(forced)).toBe(true)}
expect(replies([63,1,0])).toContainEqual([63,-1,1])})

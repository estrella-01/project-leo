import {test,expect} from 'vitest'
import {answers,circuit,sense,program} from '../minigames/model'
test('ramas',()=>{expect(circuit([300,700,400,600])[1]).toBe(20);expect(circuit([0,0,200,400])[0]).toBe(0)})
test('pista',()=>{let x=0,y=4;for(let t=0;t<24&&x<8;t++){let d=program[sense(x,y,t)];if(d!==2){x++;y+=d}}expect([x,y]).toEqual([8,0])})
test('códigos',()=>expect(answers).toEqual([Math.sqrt(32+4),2**3,2*(2*11+1)+1]))

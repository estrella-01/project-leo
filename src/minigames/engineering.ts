import {wiring,radar} from './instruments'
import {panel,add,button} from '../ui/panel'
import type {Mission} from '../types/game'
import {circuit,answers,track,sense,program} from './model'
import {save} from '../systems/state'
export function engineering(m:Mission){
 const {s,win,back}=m,n=s.level,i=s.step
 if(!(n===0&&i===5||n===1&&i===3||n===2&&i===2||n===3&&i>=0&&i<answers.length))return false
 const p=panel(['Relés','Overload','Piloto','The Equation'][n],back,['relay','electric','pilot','math'][n]),msg=add(p,'div')
 m.tick=()=>{}
 function hint(...lines:string[]){
 const k=n+'-'+i
 button(p,'Pista',()=>{const a=s.hints[k]||0;msg.textContent=lines[Math.min(a,lines.length-1)];s.hints[k]=a+1;save(s)})
 }
 if(!n){
 add(p,'p','Enciende los cinco relés. Cada pulso invierte también los vecinos inmediatos.')
 const v=[0,0,0,0,0]
 const bs=v.map((_,j)=>button(p,String(j+1),()=>{bs.forEach((b,k)=>{if(Math.abs(k-j)<=1)v[k]^=1;b.classList.toggle('on',!!v[k])});if(v.every(Boolean))win()}))
 hint('Un extremo necesita un pulso en una de las dos primeras posiciones.','Desde cero prueba 1 y 4.')
 }else if(n===1){
 add(p,'p','12 V ─ interruptor ─ LED (2 V) ─ dos ramas paralelas ─ 0 V. Ajusta 20 mA totales con ambas ramas activas. Toca para cambiar Ω. ∞ abre y 0 puentea.')
 const v=[Infinity,Infinity,Infinity,Infinity],opts=[Infinity,0,200,300,400,600,700,800,1200]
 let on=false
 const display=wiring(p,v)
 m.tick=dt=>display(on,dt)
 function show(){
 const [r,a]=circuit(v)
 msg.textContent=!on?'Desconectado':!r?'Corto · protección activa':r.toFixed(2)+' Ω · '+a.toFixed(2)+' mA'
 if(on&&v.every(Number.isFinite)&&Math.abs(a-20)<.00001)win()
 }
 for(let j=0;j<4;j+=2){
 const row=add(p,'div','├─')
 for(const k of [j,j+1]){
 const b=button(row,'∞',()=>{v[k]=opts[(opts.indexOf(v[k])+1)%opts.length];b.textContent=v[k]===Infinity?'∞':String(v[k]);show()});add(row,'span',k===j?'─':'─┤')
 }}
 const b=button(p,'Conectar',()=>{on=!on;b.textContent=on?'Cortar':'Conectar';show()})
 hint('R = 10 V / 0,020 A','Dos ramas iguales de 1 kΩ.')
 }else if(n===3){
 const [name,problem,formula,ask]=[
 ['Dominio','Los dos argumentos del logaritmo deben ser positivos. Resuelve en los reales.','log₂(x − 2) + log₂(x + 2) = 5','Introduce el valor admisible de x.'],
 ['Cambio de base','Ambos logaritmos tienen el mismo argumento positivo y bases distintas.','log₄ x + log₈ x = 5/2','Encuentra x e introduce su valor.'],
 ['Secuencia','Las constantes p y q son fijas. Conoces a₁ = 2, a₂ = 5 y a₃ = 11.','aₙ₊₁ = p · aₙ + q','Deduce p y q. Introduce solo el valor de a₅.']
 ][i]
 const block=add(p,'article','','equation')
 add(block,'b',(i+1)+' / 3 · '+name)
 add(block,'p',problem);add(block,'strong',formula);add(block,'p',ask)
 const field=add(p,'input') as HTMLInputElement;field.ariaLabel=ask;field.autocomplete='off';field.value='';field.inputMode='decimal';field.style.width='90%'
 const feedback=add(p,'div','','feedback');feedback.role='status';p.append(msg)
 button(p,'Validar',()=>{if(Number(field.value.replace(',','.'))===answers[i])win();else feedback.textContent='Código rechazado. Revisa el cálculo.'})
 hint(['Combina el producto.','Usa base dos.','Resta ambas ecuaciones.'][i],['x² − 4 = 32, x > 2','(1/2 + 1/3) log₂ x = 5/2','3p = 6'][i])
 }else{
 add(p,'p','Cruza de izquierda a derecha hasta ◆. Cada ciclo avanza una columna. Bits = línea arriba, frente, abajo en la siguiente columna. · es un hueco transitable. STOP bloquea la columna roja. ‖ espera un ciclo. Toca cada regla para alternar ↗, →, ↘ o ‖.')
 const screen=radar(p),rules:Record<string,number>={}
 let x=0,y=4,t=0,run=false,age=0,errors=0
 function draw(){
 const bits=sense(x,y,t)
 screen(track,x,y,t,bits)
 for(const b of p.querySelectorAll('button'))if(b.textContent?.includes(' '))b.classList.toggle('on',b.textContent.startsWith(bits+' '))
 }
 for(const k in program){
 rules[k]=2
 const b=button(p,k+' ‖',()=>{rules[k]=rules[k]===2?-1:rules[k]+1;b.textContent=k+' '+['↗','→','↘','‖'][rules[k]+1]})
 }
 add(p,'br')
 const go=button(p,'Ejecutar',()=>{run=!run;go.textContent=run?'Pausa':'Ejecutar'})
 function reset(){run=false;x=t=0;y=4;go.textContent='Ejecutar';draw()}
 button(p,'Reiniciar',reset)
 hint('La bifurcación inferior no llega a la meta.','Sube en 110 y 111. Espera ante STOP.')
 draw()
 m.tick=dt=>{
 if(!run||(age+=dt)<.45)return
 age=0;const k=sense(x,y,t++),v=rules[k]
 if(v!==2){x++;y+=v}
 if(k==='STOP'&&v!==2||y<0||y>5||x===8&&y!==0||t>24||v!==2&&k!=='000'&&track[y]?.[x]!=='1'){errors++;msg.textContent='Desvío en '+k;reset();return}
 if(x===8){run=false;s.score=Math.max(1,150-t*3-errors*5-Object.values(rules).filter(a=>a!==2).length);win()}
 draw()
 }
 }
 return true
}

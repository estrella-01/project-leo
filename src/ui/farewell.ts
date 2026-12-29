import {panel,add,button} from './panel'
import {goat} from '../entities/creatures'

const message=`Bueno, amorcito, hasta aquí mis ocurrencias por hoy. Espero que hayas disfrutado tu regalito, fue hecho con muchísimo cariño y una cantidad cuestionable de dulces. JAJAJAJA.

Aunque todavía te queda una última misión: ser muy, muy feliz, mi Leito.

En fin, las cabras y sus cabrosas.

Dulces sueños, mi cumpleañero bonito. Te quiero muchísimo. ♡

— Estrella.`

export function farewell(menu:()=>void,bleat:()=>void){
 const p=panel('',undefined,'farewell')
 const sky=add(p,'div','','night')
 sky.setAttribute('aria-hidden','true')
 for(let i=0;i<48;i++){
 const star=add(sky,'span',i%23===0?'♡':i%9===0?'✦':'·')
 star.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:-'+Math.random()*7+'s'
 }
 add(sky,'strong','✦')
 message.split('\n\n').forEach((line,i)=>add(p,'p',line).style.animationDelay=i*1.65+'s')
 const aside=add(p,'aside','','goat-note')
 const bubble=add(aside,'div','Meeee. No sé muy bien qué está pasando, pero feliz cumpleaños, señor ingeniero.')
 bubble.setAttribute('aria-live','polite')
 const pet=add(aside,'canvas') as HTMLCanvasElement
 pet.width=84;pet.height=72
 goat(pet.getContext('2d')!,42,55,1,true)
 let second=0
 const observer=new IntersectionObserver(entries=>{
 if(!entries.some(entry=>entry.isIntersecting))return
 observer.disconnect()
 if(!aside.isConnected)return
 aside.classList.add('visible')
 bleat()
 second=window.setTimeout(()=>{if(aside.isConnected)bubble.textContent='¿Y mi hamburguesa?'},6500)
 },{threshold:.75})
 const first=window.setTimeout(()=>observer.observe(aside),document.body.classList.contains('reduced')||matchMedia('(prefers-reduced-motion: reduce)').matches?0:8300)
 button(p,'Volver al menú principal',()=>{clearTimeout(first);clearTimeout(second);observer.disconnect();menu()})
}

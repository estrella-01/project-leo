import {reset} from '../systems/input'
import {say} from './dialog'
export const main=document.querySelector('main')!,hud=document.querySelector<HTMLElement>('#hud')!
export function clear(){
 main.hidden=true;main.replaceChildren();hud.hidden=false;reset()
}
export function panel(title:string,back?:()=>void,style=''){
 reset();say('');hud.hidden=true;main.hidden=false;main.className=style;main.scrollTop=0;main.innerHTML='<section></section>'
 const el=main.querySelector('section')!
 if(back)button(el,'×',back,'close').ariaLabel='Cerrar'
 if(title)add(el,'h2',title)
 return el
}
export function add(parent:HTMLElement,tag:string,text='',cls=''){
 const el=document.createElement(tag);el.textContent=text;el.className=cls;parent.append(el);return el
}
export function button(parent:HTMLElement,text:string,fn:()=>void,cls=''){
 const b=add(parent,'button',text,cls);b.onclick=fn;return b
}

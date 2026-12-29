export const keys=new Set<string>()
export let stick=[0,0]
export function reset(){stick=[0,0];keys.clear()}
export function controls(action:()=>void,pause:()=>void){
 window.onkeydown=e=>{
 if(e.code==='Escape')pause()
 if(!document.querySelector('main')!.hidden)return
 keys.add(e.code)
 if(!e.repeat&&['Space','KeyE','ArrowUpJump'].includes(e.code)){e.preventDefault();action()}
 }
 window.onkeyup=e=>{keys.delete(e.code)}
 window.onblur=()=>{reset();if(document.querySelector('main')!.hidden)pause()}
}
export function bind(){
 const el=document.querySelector<HTMLElement>('#stick')!
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);move(e)}
 function move(e:PointerEvent){
 if(!el.hasPointerCapture(e.pointerId))return
 const r=el.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,d=Math.max(36,Math.hypot(x,y))
 stick=[x/d,y/d];el.children[0].setAttribute('style','transform:translate('+stick[0]*32+'px,'+stick[1]*32+'px)')
 }
 el.onpointermove=move
 el.onlostpointercapture=()=>{stick=[0,0];el.children[0].removeAttribute('style')}
}
export function axes(){
 const k=(a:string,b:string)=>+(keys.has(a)||keys.has(b))
 return [stick[0]+k('KeyD','ArrowRight')-k('KeyA','ArrowLeft'),stick[1]+k('KeyS','ArrowDown')-k('KeyW','ArrowUp')]
}

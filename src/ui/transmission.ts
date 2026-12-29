import {add,button,panel} from './panel'
import {source,type AudioManager} from '../systems/audio'
import {save,type GameState} from '../systems/state'
export function rewards(s:GameState,audio:AudioManager,back:()=>void,bonus:()=>void){
 if(!s.done)return
 s.reward=true;save(s)
 const path=source('mensaje-estrella')
 const reveal=()=>{if(s.dlc)bonus()}
 if(!path){back();return}
 const voice=new Audio(path);audio.voice=voice
 const leave=()=>{voice.pause();audio.voice=undefined}
 const p=panel('Una transmisión desde las estrellas.',()=>{leave();back()},'voice')
 add(p,'p','✦ CLASIFICADO · Estrella ✦')
 const bars=add(p,'div','','waves')
 for(let i=0;i<29;i++){const b=add(bars,'i');b.style.animationDelay=-i*.18+'s'}
 const progress=add(p,'progress') as HTMLProgressElement;progress.max=1;progress.value=0
 const play=()=>{voice.volume=s.volume;voice.play().catch(()=>{status.textContent='No se pudo reproducir. Vuelve a intentarlo.'})}
 button(p,'Reproducir',play,'primary');button(p,'Pausa',()=>voice.pause())
 button(p,'Repetir',()=>{voice.currentTime=0;play()})
 voice.ontimeupdate=()=>{progress.value=voice.currentTime/voice.duration||0}
 voice.onplay=()=>{audio.mix('final',0);bars.classList.add('playing')}
 voice.onpause=()=>bars.classList.remove('playing')
 const status=add(p,'small')
 const next=button(p,'Descubrir GOAT PROTOCOL',()=>{leave();reveal()})
 next.hidden=!s.dlc
 voice.onended=()=>{s.dlc=true;save(s);next.hidden=false}
 voice.onerror=()=>{status.textContent='No se pudo cargar la transmisión.'}
}

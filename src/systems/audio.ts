import type {GameState} from './state'
type Track='aventura-suave'|'exploracion'|'accion'|'final'
declare const __tracks__:string[]
declare global {interface Window {leoAudio?:Record<string,string>}}
export function source(name:string){
 if(!__tracks__.includes(name))return ''
 return window.leoAudio?.[name]??'assets/audio/'+name+'.mp3'
}
export class AudioManager{
 voice?:HTMLAudioElement
 private foot=0
 private air=0
 rewind(){
 const a=this.tracks.get('final')
 if(a){a.pause();a.currentTime=0}
 }
 ambience(n:number,moving:boolean,fast:boolean,dt:number){
 this.air-=dt;this.foot-=dt
 if(moving&&this.foot<=0){this.foot=fast?.24:.39;this.sound('step')}
 if(this.air<=0){
 this.air=4+Math.random()*8
 this.sound(n>=7?'wind':n===1?'spark':n===4?'stone':n===6?'fry':'motor')
 }
 }
 tracks=new Map<Track,HTMLAudioElement>()
 private gains=new Map<Track,GainNode>()
 private blocked=new Set<Track>()
 private play(name:Track,a:HTMLAudioElement){
 if(a.ended||a.error||!a.paused||this.blocked.has(name))return
 a.play().catch(err=>{if(err.name==='NotAllowedError'&&a.paused)this.blocked.add(name)})
 }
 context?:AudioContext
 constructor(private state:()=>GameState){
 const unlock=()=>{
 if(!this.context&&window.AudioContext)this.context=new AudioContext()
 if(this.context?.state!=='running')this.context?.resume().catch(()=>{})
 this.blocked.clear()
 for(const name of ['aventura-suave','exploracion','accion','final'] as Track[]){
 const file=name==='final'&&__tracks__.includes('paraiso-lunar')?'paraiso-lunar':name
 const path=source(file)
 if(path&&!this.tracks.has(name)){
 const a=new Audio(path)
 a.loop=true
 if(file==='paraiso-lunar')a.onerror=()=>{
 a.onerror=null
 this.blocked.delete(name)
 a.src=source('final')
 }
 // GainNode also controls volume on mobile browsers with read-only media volume.
 if(this.context&&(location.protocol!=='file:'||window.leoAudio?.[file])){
 const gain=this.context.createGain()
 gain.gain.value=0
 this.context.createMediaElementSource(a).connect(gain).connect(this.context.destination)
 this.gains.set(name,gain)
 }else a.volume=0
 this.tracks.set(name,a)

 }
 }
 this.mix(this.target,.01)
 }
 for(const event of ['pointerdown','pointerup','keydown'])window.addEventListener(event,unlock)
 document.addEventListener('visibilitychange',()=>{if(document.hidden){this.voice?.pause();this.tracks.forEach(a=>a.pause());this.context?.suspend()}else this.context?.resume().catch(()=>{})})
 }
 private target:Track|'silent'='aventura-suave'
 mix(target:Track|'silent',dt:number){
 this.target=target
 if(document.hidden)return
 const s=this.state()
 const speaking=this.voice&&!this.voice.paused
 const wanted=!s.music||speaking?'silent':target==='accion'&&!s.cues?'aventura-suave':target
 const active=wanted==='aventura-suave'&&s.legacy?'exploracion':wanted
 const switching=[...this.tracks].some(([k,a])=>k!==active&&!a.paused)
 this.tracks.forEach((a,k)=>{
 const goal=k===active&&!switching?s.volume:0
 const gain=this.gains.get(k)?.gain
 const current=gain?.value??a.volume
 const next=speaking||!s.music||!s.volume?0:Math.abs(goal-current)<=dt*.65?goal:current+Math.sign(goal-current)*dt*.65
 if(gain)gain.value=next
 else a.volume=next
 if(!next&&!goal){if(!a.paused)a.pause()}
 else this.play(k,a)
 })
 }
 sound(kind:'step'|'wind'|'motor'|'fry'|'stone'|'spark'|'door'|'goat'|'pulse'|'pet'|'hit'){
 const c=this.context,s=this.state()
 if(!c||!s.effects||!s.volume||document.hidden)return
 if(['step','wind','fry','stone','spark','motor'].includes(kind)){
 const [duration,hz]=kind==='step'?[.08,220]:kind==='wind'?[2.5,460]:kind==='motor'?[1.5,96]:kind==='stone'?[.6,160]:[.38,2900]
 const noise=c.createBuffer(1,Math.ceil(c.sampleRate*duration),c.sampleRate),data=noise.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 const a=c.createBufferSource(),filter=c.createBiquadFilter(),g=c.createGain()
 a.buffer=noise;filter.type='bandpass';filter.frequency.value=hz
 g.gain.value=0;g.gain.linearRampToValueAtTime(.11*s.volume,c.currentTime+duration*.2)
 g.gain.linearRampToValueAtTime(0,c.currentTime+duration)
 a.connect(filter).connect(g).connect(c.destination);a.start();return
 }
 const o=c.createOscillator(),g=c.createGain(),t=c.currentTime
 o.type=kind==='goat'?'sawtooth':'triangle'
 const notes: number[]=({door:[87,125,195],goat:[240,325,270,310,274,210],pulse:[110,740,300],pet:[480,670,860],hit:[170,65]} as Record<string,number[]>)[kind]
 notes.forEach((v,i)=>o.frequency.linearRampToValueAtTime(v,t+i*.074))
 g.gain.setValueAtTime(.065*s.volume,t);g.gain.exponentialRampToValueAtTime(.0001,t+notes.length*.095)
 o.connect(g).connect(c.destination);o.start();o.stop(t+notes.length*.1)
 }
}

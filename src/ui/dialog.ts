const bubble=document.querySelector<HTMLElement>('#bubble')!
let line='',age=0
bubble.onclick=()=>{if(age<line.length*.022)age=line.length*.022;else say('')}
export function say(text:string){line=text;age=0;bubble.classList.toggle('up',!!line)}
export function speech(dt:number,x:number,y:number){
 if(!line)return
 age+=dt
 bubble.textContent='▣ K-07  › '+line.slice(0,Math.floor(age/.022))
 bubble.style.left=Math.min(innerWidth-bubble.offsetWidth-8,Math.max(8,x-80))+'px'
 bubble.style.top=Math.max(64,Math.min(innerHeight-bubble.offsetHeight-138,y>160?y-bubble.offsetHeight-18:y+28))+'px'
 if(age>4+line.length*.045)say('')
}

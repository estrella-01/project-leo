export function play(canvas,frame){
 document.querySelector('#game').append(canvas)
 let last=performance.now()
 function loop(now){frame(now-last);last=now;requestAnimationFrame(loop)}
 requestAnimationFrame(loop)
}

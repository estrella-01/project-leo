import type {Box} from '../levels/maps'
export function hits(x:number,y:number,boxes:Box[]){return x<32||x>933||y<81||y>416||boxes.some(([a,b,w,h])=>x>a-10&&x<a+w+10&&y>b-5&&y<b+h+10)}

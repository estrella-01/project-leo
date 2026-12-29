import type {GameState} from '../systems/state'
export interface Mission{s:GameState;win:()=>void;back:()=>void;tick:(dt:number)=>void;objective?:string}

import {create} from 'zustand';import{command,createSimulation,step,type State}from'../simulation/engine';
type Store=State&{dispatch:(a:string,id?:string,v?:number)=>void;tick:(dt:number)=>void};
export const useTwin=create<Store>((set)=>({...createSimulation(),dispatch:(a,id,v)=>set(s=>({...command(s,a,id,v)})),tick:dt=>set(s=>({...step(s,dt)}))}));

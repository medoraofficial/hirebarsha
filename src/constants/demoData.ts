export interface DemoRow { month:string; region:string; revenue:number; orders:number; }
export const DEMO_DATA:DemoRow[]=['Jan','Feb','Mar','Apr','May','Jun'].flatMap((month,i)=>['East','West','North','South'].map((region,j)=>({month,region,revenue:Math.round((18000+i*3200+j*2400+(i*j*1370)%5400)),orders:70+i*13+j*8})));

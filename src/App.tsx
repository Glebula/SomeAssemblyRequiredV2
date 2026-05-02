import { useMemo, useState,useEffect } from 'react';
import { DndContext, useDraggable, useDroppable } from '@dnd-kit/core';
import { missions, parts } from './data/gameData';
import './index.css';

type Phase='home'|'draw'|'build'|'curveball'|'question'|'simulation'|'results';
function DraggablePart({id,name}:{id:string;name:string}){const {attributes,listeners,setNodeRef,transform}=useDraggable({id});return <button ref={setNodeRef} {...listeners} {...attributes} className='p-3 rounded bg-[#1a1f3a] border border-cyan-400 min-w-40' style={{transform:transform?`translate3d(${transform.x}px,${transform.y}px,0)`:undefined}}>{name}</button>}
function App(){
const [phase,setPhase]=useState<Phase>('home'); const [mission,setMission]=useState(missions[0]); const [bits,setBits]=useState(80); const [selected,setSelected]=useState<string[]>([]); const [time,setTime]=useState(120);
const {setNodeRef}=useDroppable({id:'bench'});
useEffect(()=>{if(phase!=='build')return; if(time<=0){setPhase('curveball');return;} const t=setTimeout(()=>setTime(v=>v-1),1000); return ()=>clearTimeout(t)},[phase,time]);
const min=String(Math.floor(time/60)).padStart(1,'0'); const sec=String(time%60).padStart(2,'0');
const onAdd=(id:string)=>{const p=parts.find(x=>x.id===id); if(!p||bits<p.cost)return; setSelected(s=>[...s,id]); setBits(b=>b-p.cost)};
const onStart=()=>{setPhase('draw'); setBits([80,65,50][Math.floor(Math.random()*3)]); setMission(missions[Math.floor(Math.random()*missions.length)]);};
if(phase==='home')return <main className='min-h-screen flex flex-col items-center justify-center gap-8 text-center'><h1 className='text-5xl font-bold text-cyan-300'>SOME ASSEMBLY REQUIRED</h1><p>Design. Build. Test.</p><button onClick={onStart} className='px-8 py-4 bg-[#00b4ff] text-black font-bold rounded-xl'>PLAY</button></main>
if(phase==='draw')return <main className='p-6'><h2 className='text-2xl'>{mission.title}</h2><p>{mission.description}</p><button onClick={()=>setPhase('build')}>Accept Mission</button><button onClick={()=>{setBits(b=>Math.max(0,b-10)); setMission(missions[Math.floor(Math.random()*missions.length)])}}>Redraw (-10 Bits)</button></main>
if(phase==='build')return <main className='p-4'><div className='flex justify-between mono'><span>⏱ {min}:{sec}</span><span>Bits: {bits}</span></div><DndContext onDragEnd={(e)=>{if(e.over?.id==='bench')onAdd(String(e.active.id));}}><section ref={setNodeRef} className='h-72 border-2 border-dashed border-cyan-300 mt-4 rounded-xl flex items-center justify-center'>Workbench ({selected.length} parts)</section><div className='mt-4 flex gap-3 overflow-x-auto'>{parts.map(p=><DraggablePart key={p.id} id={p.id} name={`${p.name} (${p.cost})`} />)}</div></DndContext><button className='mt-4 bg-orange-500 px-4 py-2 rounded' onClick={()=>setPhase('curveball')}>Finish Build</button></main>
if(phase==='curveball')return <main className='p-6'><h2>Curveball: Budget Cut</h2><button onClick={()=>setPhase('question')}>Remove cheapest part</button><button onClick={()=>setPhase('question')}>-10 score</button></main>
if(phase==='question')return <main className='p-6'><h2>Question</h2><p>Which sensor best helps low visibility?</p><button onClick={()=>setPhase('simulation')}>Thermal Camera (+10 Bits)</button></main>
if(phase==='simulation')return <main className='p-6'><h2>Simulation running...</h2><button onClick={()=>setPhase('results')}>Complete</button></main>
return <main className='p-6'><h2>Results</h2><p>Score: 78 (Silver)</p><button onClick={()=>setPhase('home')}>Play Again</button></main>
}
export default App;

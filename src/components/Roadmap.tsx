'use client';
import {useState} from 'react';
import Link from 'next/link';
import {motion,useReducedMotion} from 'framer-motion';
import milestones from '@/content/roadmap.json';
const statuses=['all','planned','in-progress','completed'];
export default function Roadmap(){
 const [filter,setFilter]=useState('all');const reduced=useReducedMotion();
 const visible=milestones.filter(m=>filter==='all'||m.status===filter);
 return <><div className="roadmap-filters" role="group" aria-label="Filter roadmap by status">{statuses.map(status=><button key={status} className="button secondary" aria-pressed={filter===status} onClick={()=>setFilter(status)}>{status.replace('-',' ')}</button>)}</div><p role="status" className="fine-print">{visible.length} milestones</p><ol className="roadmap-list">{visible.map((m,i)=><motion.li key={m.title} initial={reduced?false:{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.08}} transition={{duration:0.45,delay:Math.min(i,6)*.055,ease:[0.22,1,0.36,1]}} whileHover={reduced?undefined:{y:-4,transition:{type:'spring',stiffness:360,damping:24}}}><span className="roadmap-step" aria-hidden="true">{String(milestones.indexOf(m)+1).padStart(2,'0')}</span><details className="feature-card"><summary><span className="eyebrow">{m.date} · {m.status.replace('-',' ')}</span><h2>{m.title}</h2><span className="fine-print">Explore this step +</span></summary><p>{m.description}</p><Link className="button secondary" href={m.href}>Explore resources →</Link></details></motion.li>)}</ol>{!visible.length&&<p className="feature-card">No milestones with this status yet.</p>}</>;
}

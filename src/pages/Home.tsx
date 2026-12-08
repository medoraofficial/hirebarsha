import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import Hero from '@/components/features/Hero';
import ContentRail from '@/components/features/ContentRail';
import SeasonCard from '@/components/features/SeasonCard';
import SkillCard from '@/components/features/SkillCard';
import SkillPanel from '@/components/features/SkillPanel';
import ComingNext from '@/components/features/ComingNext';
import ArtworkRail from '@/components/features/ArtworkRail';
import { useLanguage } from '@/hooks/useLanguage';
import { SEASONS, SKILLS, image, type Skill } from '@/constants/content';
import { useJourney } from '@/hooks/useJourney';
interface Props {onTrailer:()=>void;muted:boolean;onSound:()=>void;}
export default function Home(props:Props){const [skill,setSkill]=useState<Skill|null>(null);const{watched}=useJourney();const {t}=useLanguage();return <main><Hero {...props}/><div className="relative -mt-6"><ContentRail title={t('Continue Exploring — My Life in Seasons')} label={watched.length?t('{count} episodes explored · Your story continues',{count:watched.length}):t('Start with a chapter. Stay for the story.')}>{SEASONS.map(s=><SeasonCard key={s.id} season={s}/>)}</ContentRail><ContentRail title={t('Top Picks for You — My Skills')} label={t('The learning collection')}>{SKILLS.map((s,i)=><SkillCard key={s.title} skill={s} index={i} onClick={()=>setSkill(s)}/>)}</ContentRail><section className="page-pad py-8"><div className="relative min-h-[380px] rounded-lg overflow-hidden flex items-center"><img src={image('photo-1518770660439-4636190af475',1400)} alt="Circuit board detail" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-50"/><div className="absolute inset-0 cinematic-shade"/><div className="relative p-7 sm:p-12 max-w-2xl"><p className="eyebrow text-primary mb-4">{t('BARSHaFLIX ORIGINAL · THE DATA LAB')}</p><h2 className="display text-5xl sm:text-6xl">{t('INSIDE THE WORLD OF DATA')}</h2><p className="text-subtle mt-3">{t('From Raw Data to Meaningful Insights.')}</p><p className="text-sm text-subtle leading-relaxed mt-4 max-w-md">{t('An interactive look at Power BI, SQL, Advanced Excel and the art of visualization. Explore fictional data. Discover real concepts.')}</p><Link to="/lab" className="btn btn-light mt-6"><Play size={17} fill="currentColor"/>{t('Explore the Data Lab')}</Link><p className="text-[10px] tracking-widest text-subtle mt-4">{t('DEMONSTRATION DATA · NOT PROFESSIONAL PROJECTS')}</p></div></div></section><ArtworkRail/><ComingNext/></div><SkillPanel skill={skill} onClose={()=>setSkill(null)}/></main>}

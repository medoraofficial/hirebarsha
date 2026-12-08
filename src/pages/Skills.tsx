import { useSearchParams } from 'react-router-dom';
import SkillCard from '@/components/features/SkillCard';
import SkillPanel from '@/components/features/SkillPanel';
import { SKILLS } from '@/constants/content';
import { useLanguage } from '@/hooks/useLanguage';
export default function Skills(){const[params,setParams]=useSearchParams();const {t}=useLanguage();const skill=SKILLS.find(s=>s.title===params.get('skill'))||null;return <main className="page-pad pt-36 pb-12"><p className="eyebrow text-primary mb-5">{t('The learning collection · 12 skill originals')}</p><h1 className="display text-6xl sm:text-8xl">{t('TOP PICKS FOR YOU')}</h1><p className="detail-copy mt-5 max-w-2xl">{t('A collection of digital tools and concepts from my computer application and data analytics courses. Select a title to discover what it does.')}</p><div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 sm:gap-6 mt-12 [&>button]:w-full">{SKILLS.map((s,i)=><SkillCard key={s.title} skill={s} index={i} onClick={()=>setParams({skill:s.title})}/>)}</div><SkillPanel skill={skill} onClose={()=>setParams({})}/></main>}

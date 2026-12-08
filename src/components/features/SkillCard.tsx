import type { Skill } from '@/constants/content';
import { Plus } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
interface Props {skill: Skill; onClick: () => void; index: number;}
export default function SkillCard({skill,onClick,index}: Props) {
 const {t}=useLanguage();return <button className="poster w-[174px] sm:w-[195px] h-[270px] sm:h-[294px] text-left group" onClick={onClick}><img src={skill.image} alt="" loading="lazy"/><div className="poster-shade"/><span className="absolute top-3 left-3 display text-xl text-primary">BF</span><span className="absolute top-3 right-3 text-xs text-foreground/80">{String(index+1).padStart(2,'0')}</span><div className="absolute bottom-5 left-4 right-4"><p className="text-[9px] tracking-[.16em] text-subtle mb-2">{t(skill.category)}</p><h3 className="display text-[32px] leading-none group-hover:text-primary transition-opacity">{skill.title}</h3><div className="mt-4 flex items-center justify-between"><span className="text-[10px] text-subtle">{t('SKILL ORIGINAL')}</span><Plus size={16}/></div></div></button>;
}

import { useRef, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
interface Props { title: string; label?: string; children: ReactNode; id?: string; }
export default function ContentRail({title,label,children,id}: Props) {
 const ref = useRef<HTMLDivElement>(null);const {t}=useLanguage();
 const scroll = (direction: number) => ref.current?.scrollBy({left:direction * (ref.current.clientWidth * .7),behavior:'smooth'});
 return <section id={id} className="py-5"><div className="page-pad flex items-center justify-between gap-4"><div>{label && <p className="eyebrow text-primary mb-2">{label}</p>}<h2 className="section-title">{title}</h2></div><div className="flex gap-1"><button className="icon-btn border border-border" aria-label={`${t('Previous')}: ${title}`} onClick={()=>scroll(-1)}><ChevronLeft size={18}/></button><button className="icon-btn border border-border" aria-label={`${t('Next chapter')}: ${title}`} onClick={()=>scroll(1)}><ChevronRight size={18}/></button></div></div><div ref={ref} className="rail">{children}</div></section>;
}

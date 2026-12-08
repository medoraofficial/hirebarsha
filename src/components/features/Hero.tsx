import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Play, Info, ArrowDown, Volume2, VolumeX } from 'lucide-react';
import gsap from 'gsap';
import { PROFESSIONAL_PORTRAIT } from '@/constants/content';
import { useLanguage } from '@/hooks/useLanguage';
interface Props {onTrailer:()=>void; muted:boolean; onSound:()=>void;}
export default function Hero({onTrailer,muted,onSound}:Props) {
 const ref=useRef<HTMLElement>(null);const {t,language}=useLanguage();
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const ctx=gsap.context(()=>{gsap.from('[data-reveal]',{y:22,opacity:0,stagger:.07,duration:.3,ease:'power2.out'});},ref);return()=>ctx.revert();},[]);
 return <section ref={ref} className="relative min-h-[760px] lg:min-h-[780px] flex items-center overflow-hidden pt-24 pb-24"><div className="absolute inset-0 noise opacity-55"/><div className="absolute right-0 top-16 bottom-0 w-[70%] lg:w-[49%]"><img src={PROFESSIONAL_PORTRAIT} alt={t('Professional portrait')} className="hero-portrait w-full h-full object-cover object-top"/></div><div className="absolute inset-0 cinematic-shade"/><div className="relative page-pad w-full"><div className="max-w-[660px]">
 <p data-reveal className="eyebrow flex items-center gap-3 mb-6"><span className="display text-3xl text-primary">BF</span>{t('BARSHaFLIX ORIGINAL SERIES')}</p>
 <h1 data-reveal className="display text-[76px] sm:text-[100px] lg:text-[112px] leading-[.88]">{language==='en'?<>THE STORY<br/>OF <span className="text-primary">BARSHA</span></>:<span className="text-primary">{t('THE STORY OF BARSHA')}</span>}</h1>
 <div data-reveal className="flex flex-wrap gap-3 items-center mt-6 text-xs"><span className="text-primary font-bold">{t('A journey worth exploring')}</span><span className="text-subtle">{t('5 seasons')}</span><span className="border border-subtle px-1.5 py-0.5 text-[10px]">{t('PERSONAL ORIGINAL')}</span></div>
 <p data-reveal className="text-lg sm:text-xl font-medium mt-6 max-w-[510px]">{t('A curious mind. A creative soul.')}<br className="hidden sm:block"/>{t('An evolving professional.')}</p>
 <p data-reveal className="text-subtle text-sm sm:text-base leading-relaxed mt-4 max-w-[500px]">{t('Explore the journey of Barsha Kumari Singh, from academic foundations to computer applications and the fascinating world of data analytics.')}</p>
 <div data-reveal className="flex flex-wrap gap-3 mt-8"><button className="btn btn-primary" onClick={onTrailer}><Play size={18} fill="currentColor"/>{t('Play Intro')}</button><Link className="btn btn-secondary" to="/story"><Info size={18}/>{t('More Information')}</Link></div>
 <Link data-reveal className="inline-flex items-center gap-2 text-sm text-subtle mt-6 min-h-11" to="/seasons">{t('Explore my CV')}<ArrowDown size={15}/></Link>
 </div></div><div className="absolute bottom-12 right-[5%] flex gap-4 items-center"><span className="eyebrow text-subtle hidden sm:block">{t('Your next discovery starts here')}</span><button className="icon-btn border border-subtle" aria-label={t(muted?'Enable ambient soundtrack':'Mute soundtrack')} onClick={onSound}>{muted?<VolumeX size={18}/>:<Volume2 size={18}/>}</button></div></section>;
}

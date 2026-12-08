import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowUpRight } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { SEASONS, SKILLS } from '@/constants/content';
import { ARTWORKS } from '@/constants/artworks';
import { useLanguage } from '@/hooks/useLanguage';
interface Props {open:boolean;onClose:()=>void;}
interface SearchEntry { title:string; detail:string; path:string; }
export default function SearchPanel({open,onClose}:Props) {
 const [query,setQuery]=useState('');const {t}=useLanguage();
 const entries:SearchEntry[]=[...SEASONS.map(s=>({title:s.title,detail:s.institution,path:`/seasons/${s.id}`})),...SKILLS.map(s=>({title:s.title,detail:'Skill original',path:`/skills?skill=${encodeURIComponent(s.title)}`})),...ARTWORKS.map(a=>({title:a.title,detail:'The creative collection',path:'/about'})),{title:'INSIDE THE WORLD OF DATA',detail:'Interactive demonstration lab',path:'/lab'},{title:'Connect with Barsha',detail:'Contact · Kolkata',path:'/contact'}];
 const matches=entries.filter(entry=>[entry.title,entry.detail,t(entry.title),t(entry.detail)].join(' ').toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
 return <Dialog open={open} onOpenChange={value=>!value&&onClose()}><DialogContent className="!bg-background !border-border !max-w-2xl"><DialogTitle className="display text-3xl">{t('Find your next chapter')}</DialogTitle><DialogDescription className="text-subtle">{t('Search education, skills and stories.')}</DialogDescription><label htmlFor="portfolio-search" className="text-sm">{t('Search BARSHaFLIX')}</label><div className="relative"><Search className="absolute left-3 top-3.5 text-subtle" size={18}/><input id="portfolio-search" className="field !pl-10" placeholder={t('Try Power BI, graduation, Excel…')} value={query} onChange={event=>setQuery(event.target.value)}/></div><div className="max-h-[45vh] overflow-auto">{matches.map(entry=><Link key={entry.title} to={entry.path} onClick={onClose} className="flex justify-between items-center p-4 border-b border-border hover:bg-surface"><div><p className="font-medium">{t(entry.title)}</p><p className="text-xs text-subtle mt-1">{t(entry.detail)}</p></div><ArrowUpRight size={18}/></Link>)}{!matches.length&&<p className="p-8 text-subtle text-center">{t('No chapters found. Try a skill or institution name.')}</p>}</div></DialogContent></Dialog>;
}

import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Search, Download, Menu, X } from 'lucide-react';
import { PORTRAIT } from '@/constants/content';
import { downloadResume } from '@/lib/resume';
import LanguageSelector from '@/components/features/LanguageSelector';
import { useLanguage } from '@/hooks/useLanguage';
interface Props {onSearch:()=>void;}
const LINKS = [['Home','/home'],['My Story','/story'],['Seasons','/seasons'],['Skills','/skills'],['Data Lab','/lab'],['About','/about'],['Contact','/contact']];
export default function Header({onSearch}:Props) {
 const [open,setOpen]=useState(false);const {t}=useLanguage();
 return <header className="fixed z-40 top-0 left-0 right-0 bg-background/90 backdrop-blur-md border-b border-border/30"><div className="page-pad h-[76px] flex items-center gap-4 xl:gap-8"><Link to="/home" className="brand" aria-label="BARSHaFLIX home">BARSH<span className="text-[.8em]">a</span>FLIX</Link><nav className="hidden xl:flex gap-4 flex-1">{LINKS.map(([name,path])=><NavLink key={path} to={path} className="nav-link">{t(name)}</NavLink>)}</nav><div className="ml-auto flex items-center gap-1 sm:gap-3"><LanguageSelector/><button className="icon-btn hidden sm:inline-flex" onClick={onSearch} aria-label={t('Search portfolio')}><Search size={20}/></button><button className="hidden 2xl:flex btn btn-secondary !py-2 !px-3 !text-xs" onClick={downloadResume}><Download size={14}/>{t('Download CV')}</button><Link to="/" aria-label={t('Switch profile')} className="hidden sm:flex items-center justify-center min-w-11 min-h-11"><img className="w-8 h-8 object-cover rounded border border-primary" src={PORTRAIT} alt="Barsha"/></Link><button className="icon-btn xl:hidden" aria-label={t('Toggle menu')} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X size={22}/>:<Menu size={22}/>}</button></div></div>{open&&<nav className="xl:hidden page-pad grid grid-cols-2 gap-2 py-4 border-t border-border bg-background">{LINKS.map(([name,path])=><NavLink key={path} to={path} onClick={()=>setOpen(false)} className="nav-link">{t(name)}</NavLink>)}<button className="nav-link text-primary" onClick={downloadResume}>{t('Download CV')}</button><button className="nav-link" onClick={()=>{setOpen(false);onSearch();}}><Search size={16} className="mr-2"/>{t('Search portfolio')}</button></nav>}</header>;
}

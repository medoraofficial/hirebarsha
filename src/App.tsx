import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Toaster } from 'sonner';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ErrorBoundary from '@/components/layout/ErrorBoundary';
import LanguageProvider from '@/components/layout/LanguageProvider';
import SearchPanel from '@/components/features/SearchPanel';
import Trailer from '@/components/features/Trailer';
import { JourneyProvider } from '@/hooks/useJourney';
import { useSoundtrack } from '@/hooks/useSoundtrack';
const Profile=lazy(()=>import('@/pages/Profile'));
const Home=lazy(()=>import('@/pages/Home'));
const Story=lazy(()=>import('@/pages/Story'));
const Seasons=lazy(()=>import('@/pages/Seasons'));
const SeasonDetail=lazy(()=>import('@/pages/SeasonDetail'));
const Episode=lazy(()=>import('@/pages/Episode'));
const Skills=lazy(()=>import('@/pages/Skills'));
const DataLab=lazy(()=>import('@/pages/DataLab'));
const About=lazy(()=>import('@/pages/About'));
const Contact=lazy(()=>import('@/pages/Contact'));
const NotFound=lazy(()=>import('@/pages/NotFound'));
function PortfolioRoutes(){const location=useLocation();const[search,setSearch]=useState(false);const[trailer,setTrailer]=useState(false);const{muted,toggle}=useSoundtrack();const reduced=useReducedMotion();const profile=location.pathname==='/';useEffect(()=>{window.scrollTo({top:0,behavior:'instant' as ScrollBehavior});},[location.pathname]);return <>{!profile&&<Header onSearch={()=>setSearch(true)}/>}<Suspense fallback={<div className="min-h-screen flex items-center justify-center"><span className="brand">BARSHaFLIX</span></div>}><AnimatePresence mode="wait"><motion.div key={location.pathname} initial={{opacity:reduced?1:0}} animate={{opacity:1}} exit={{opacity:reduced?1:0}} transition={{duration:.2}}><Routes location={location}><Route path="/" element={<Profile/>}/><Route path="/home" element={<Home onTrailer={()=>setTrailer(true)} muted={muted} onSound={toggle}/>}/><Route path="/story" element={<Story/>}/><Route path="/seasons" element={<Seasons/>}/><Route path="/seasons/:id" element={<SeasonDetail/>}/><Route path="/episodes/:id/:episode" element={<Episode/>}/><Route path="/skills" element={<Skills/>}/><Route path="/lab" element={<DataLab/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes>{!profile&&<Footer/>}</motion.div></AnimatePresence></Suspense><SearchPanel open={search} onClose={()=>setSearch(false)}/><Trailer open={trailer} onClose={()=>setTrailer(false)}/><Toaster theme="dark" richColors position="bottom-right"/></>}
export default function App(){return <ErrorBoundary><BrowserRouter><LanguageProvider><JourneyProvider><PortfolioRoutes/></JourneyProvider></LanguageProvider></BrowserRouter></ErrorBoundary>}

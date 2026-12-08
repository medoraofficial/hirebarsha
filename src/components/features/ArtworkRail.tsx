import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Expand } from 'lucide-react';
import ContentRail from '@/components/features/ContentRail';
import ArtworkLightbox from '@/components/features/ArtworkLightbox';
import { ARTWORKS } from '@/constants/artworks';
import { useLanguage } from '@/hooks/useLanguage';
export default function ArtworkRail() {
 const [index,setIndex]=useState<number|null>(null);const {t}=useLanguage();
 return <><ContentRail title={t('Behind the Scenes — Beyond the CV')} label={t('The creative collection')}>{ARTWORKS.map((artwork,i)=><button key={artwork.id} onClick={()=>setIndex(i)} className="poster w-[220px] sm:w-[260px] h-[330px] text-left" aria-label={`${t('View artwork')}: ${t(artwork.title)}`}><img src={artwork.image} alt={t(artwork.description)} loading="lazy"/><div className="poster-shade"/><span className="absolute top-3 right-3 icon-btn bg-background/70"><Expand size={18}/></span><div className="absolute bottom-5 left-5 right-5"><p className="eyebrow text-primary mb-2">{t('Sketching')} · 0{i+1}</p><h3 className="text-xl font-semibold">{t(artwork.title)}</h3></div></button>)}<Link to="/about" className="poster w-[220px] sm:w-[260px] h-[330px] flex flex-col justify-center p-6"><p className="eyebrow text-primary mb-4">{t('Behind the scenes')}</p><h3 className="display text-3xl">{t('MORE THAN A CV.')}</h3><p className="detail-copy mt-4">{t('Meet the person behind the story')}</p><ArrowRight className="text-primary mt-6"/></Link></ContentRail><ArtworkLightbox index={index} onSelect={setIndex} onClose={()=>setIndex(null)}/></>;
}

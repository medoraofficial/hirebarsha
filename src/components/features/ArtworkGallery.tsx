import { useState } from 'react';
import { Expand } from 'lucide-react';
import { ARTWORKS } from '@/constants/artworks';
import { useLanguage } from '@/hooks/useLanguage';
import ArtworkLightbox from '@/components/features/ArtworkLightbox';
export default function ArtworkGallery() {
 const [index,setIndex]=useState<number|null>(null);const {t}=useLanguage();
 return <section id="artwork" className="mt-16"><div className="mb-8"><p className="eyebrow text-primary mb-4">{t('The creative collection')}</p><h2 className="display text-4xl sm:text-6xl">{t('ART, IN MY OWN FRAME.')}</h2><p className="detail-copy mt-4 max-w-2xl">{t('Five sketches shared from my collection: a closer look at line, expression, light and color.')}</p><p className="text-sm text-subtle mt-2">{t('Select an artwork to view the full image.')}</p></div><div className="artwork-grid">{ARTWORKS.map((artwork,i)=><button key={artwork.id} onClick={()=>setIndex(i)} className={`artwork-card group ${i===0?'artwork-featured':''}`} aria-label={`${t('View artwork')}: ${t(artwork.title)}`}><div className="artwork-image"><img src={artwork.image} alt={t(artwork.description)} loading="lazy" decoding="async"/><span className="absolute right-3 top-3 icon-btn bg-background/80 border border-border"><Expand size={18}/></span></div><div className="p-5 text-left"><p className="eyebrow text-primary mb-2">0{i+1} · {t('Sketching')}</p><h3 className="text-lg font-semibold">{t(artwork.title)}</h3></div></button>)}</div><ArtworkLightbox index={index} onSelect={setIndex} onClose={()=>setIndex(null)}/></section>;
}

import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import type { Season } from '@/constants/content';
import { useJourney } from '@/hooks/useJourney';
import { useLanguage } from '@/hooks/useLanguage';
export default function SeasonCard({season}: {season: Season}) {
 const {watched} = useJourney();const {t}=useLanguage(); const progress = [0,1,2].filter(e => watched.includes(`${season.id}-${e}`)).length;
 return <Link to={`/seasons/${season.id}`} className="poster w-[280px] sm:w-[310px] h-[200px] group" aria-label={`${t('Explore season')} ${season.id}: ${t(season.title)}`}><img src={season.image} alt="" loading="lazy"/><div className="poster-shade"/><div className="absolute top-4 left-4 eyebrow text-foreground/90">B<span className="text-primary">F</span> {t('ORIGINAL')}</div><span className="absolute top-3 right-3 bg-background/70 px-2 py-1 text-[10px] tracking-widest">{season.year === 'Date not specified' ? t('SPECIAL CHAPTER') : season.year}</span><div className="absolute bottom-5 left-5 right-5"><p className="eyebrow text-subtle mb-1">{t('Season')} 0{season.id} · {t('3 episodes')}</p><h3 className="display text-3xl">{t(season.title)}</h3><div className="flex justify-between items-center mt-2"><span className="text-xs text-subtle">{progress ? t('{count} of 3 explored',{count:progress}) : t('Discover the chapter')}</span><Play size={16} className="text-primary"/></div></div><div className="absolute bottom-0 w-full red-line"><span style={{width:`${progress / 3 * 100}%`}}/></div></Link>;
}

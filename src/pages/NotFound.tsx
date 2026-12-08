import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
export default function NotFound(){const {t}=useLanguage();return <main className="min-h-[80vh] page-pad flex flex-col justify-center items-start"><p className="eyebrow text-primary mb-4">{t('Scene not found · 404')}</p><h1 className="display text-6xl">{t('THIS CHAPTER IS MISSING.')}</h1><p className="detail-copy mt-5">{t('The story continues. Return to the main collection.')}</p><Link to="/home" className="btn btn-primary mt-8"><ArrowLeft size={18}/>{t('Back to BARSHaFLIX')}</Link></main>}

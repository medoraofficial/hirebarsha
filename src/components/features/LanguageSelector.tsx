import { Languages } from 'lucide-react';
import { useId } from 'react';
import { LANGUAGES, type Language } from '@/lib/i18n';
import { useLanguage } from '@/hooks/useLanguage';
export default function LanguageSelector() {
 const id=useId();const {language,setLanguage,t}=useLanguage();
 return <div className="language-control"><label htmlFor={id} className="flex items-center gap-1.5 text-xs text-subtle"><Languages size={16} aria-hidden="true"/><span>{t('Language')}</span></label><select id={id} value={language} onChange={event=>setLanguage(event.target.value as Language)} title={t('Choose your language')} className="language-select">{LANGUAGES.map(item=><option key={item.code} value={item.code} lang={item.code}>{item.name}</option>)}</select></div>;
}

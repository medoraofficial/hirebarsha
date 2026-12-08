import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { LanguageContext, translate, type Language, type TranslationParams } from '@/lib/i18n';
interface Props { children: ReactNode; }
export default function LanguageProvider({children}: Props) {
 const [language,setLanguage] = useState<Language>(()=>{const saved=localStorage.getItem('barshaflix-language');return saved==='hi'||saved==='bn'?saved:'en';});
 useEffect(()=>{localStorage.setItem('barshaflix-language',language);document.documentElement.lang=language;document.documentElement.dataset.language=language;},[language]);
 const t=useCallback((text:string,params?:TranslationParams)=>translate(text,language,params),[language]);
 const value=useMemo(()=>({language,setLanguage,t}),[language,t]);
 return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

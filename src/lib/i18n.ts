import { createContext } from 'react';
import { NAVIGATION_TRANSLATIONS } from '@/constants/translations/navigation';
import { HOME_TRANSLATIONS } from '@/constants/translations/home';
import { ABOUT_TRANSLATIONS } from '@/constants/translations/about';
import { JOURNEY_TRANSLATIONS } from '@/constants/translations/journey';
import { SEASON_CONTENT_TRANSLATIONS } from '@/constants/translations/seasonContent';
import { SKILL_TRANSLATIONS } from '@/constants/translations/skills';
import { LAB_TRANSLATIONS } from '@/constants/translations/lab';
import { CONTACT_TRANSLATIONS } from '@/constants/translations/contact';
export type Language = 'en' | 'hi' | 'bn';
export type TranslationParams = Record<string, string | number>;
export interface LanguageState { language: Language; setLanguage: (language: Language) => void; t: (text: string, params?: TranslationParams) => string; }
export const LANGUAGES: { code: Language; name: string }[] = [{code:'en',name:'English'},{code:'hi',name:'हिन्दी'},{code:'bn',name:'বাংলা'}];
const TRANSLATIONS: Record<string, [string, string]> = {...NAVIGATION_TRANSLATIONS,...HOME_TRANSLATIONS,...ABOUT_TRANSLATIONS,...JOURNEY_TRANSLATIONS,...SEASON_CONTENT_TRANSLATIONS,...SKILL_TRANSLATIONS,...LAB_TRANSLATIONS,...CONTACT_TRANSLATIONS};
export function translate(text: string, language: Language, params: TranslationParams = {}): string {
 const value = language === 'en' ? text : TRANSLATIONS[text]?.[language === 'hi' ? 0 : 1] ?? text;
 return value.replace(/\{(\w+)\}/g, (match, key: string) => String(params[key] ?? match));
}
export const LanguageContext = createContext<LanguageState>({language:'en',setLanguage:()=>{},t:(text,params)=>translate(text,'en',params)});

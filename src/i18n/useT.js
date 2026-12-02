import translations from './translations'
import { useLanguageStore } from '../store/useLanguageStore'

export default function useT() {
  const language = useLanguageStore((state) => state.language)
  return (key) => translations[language]?.[key] ?? key
}
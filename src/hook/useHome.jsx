import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { useLanguageStore } from '../store/useLanguageStore'

export default function useHome({ limit = 10, sectionLimit = 8 } = {}) {
  const language = useLanguageStore((state) => state.language)

  return useQuery({
    queryKey: ['home', limit, sectionLimit, language],
    queryFn: async () => {
      const { data } = await axios.get('https://knowledgeshop.runasp.net/api/Home', {
        params: { limit, sectionLimit },
        headers: { 'Accept-Language': language },
      })
      return data.response
    },
  })
}
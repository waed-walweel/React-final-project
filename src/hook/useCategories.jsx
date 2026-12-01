import { useQuery, keepPreviousData } from '@tanstack/react-query'
import axios from 'axios'
import { useLanguageStore } from '../store/useLanguageStore'

export default function useCategories({ page = 1, limit = 4 } = {}) {
  const language = useLanguageStore((state) => state.language)

  return useQuery({
    queryKey: ['categories', page, limit, language],
    queryFn: async () => {
      const { data } = await axios.get('https://knowledgeshop.runasp.net/api/Categories', {
        params: { page, limit },
        headers: { 'Accept-Language': language },
      })
      return data.response
    },
    placeholderData: keepPreviousData,
  })
}
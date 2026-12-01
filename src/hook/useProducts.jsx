import { useQuery, keepPreviousData } from '@tanstack/react-query'
import axios from 'axios'
import { useLanguageStore } from '../store/useLanguageStore'

export default function useProducts({ page = 1, limit = 8 } = {}) {
  const language = useLanguageStore((state) => state.language)

  return useQuery({
    queryKey: ['products', page, limit, language],
    queryFn: async () => {
      const { data } = await axios.get('https://knowledgeshop.runasp.net/api/Products', {
        params: { page, limit },
        headers: { 'Accept-Language': language },
      })
      return data.response
    },
    placeholderData: keepPreviousData,
  })
}

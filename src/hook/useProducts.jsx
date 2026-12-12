import { useQuery, keepPreviousData } from '@tanstack/react-query'
import axios from 'axios'
import { useLanguageStore } from '../store/useLanguageStore'


const CATEGORY_PARAM = 'categoryId'

export default function useProducts({ page = 1, limit = 8, categoryId } = {}) {
  const language = useLanguageStore((state) => state.language)

  return useQuery({
    queryKey: ['products', page, limit, categoryId ?? null, language],
    queryFn: async () => {
      const params = { page, limit }
      if (categoryId) params[CATEGORY_PARAM] = categoryId

      const { data } = await axios.get('https://knowledgeshop.runasp.net/api/Products', {
        params,
        headers: { 'Accept-Language': language },
      })
      return data.response
    },
    placeholderData: keepPreviousData,
  })
}

import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { useLanguageStore } from '../store/useLanguageStore'

export default function useProductDetails(id) {
  const language = useLanguageStore((state) => state.language)

  return useQuery({
    queryKey: ['product', id, language],
    queryFn: async () => {
      const { data } = await axios.get(`https://knowledgeshop.runasp.net/api/Products/${id}`, {
        headers: { 'Accept-Language': language },
      })
      return data.response ?? data
    },
    enabled: !!id,
  })
}
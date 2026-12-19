import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import useAuthStore from '../store/useAuthStore'

const REVIEW_URL = 'https://knowledgeshop.runasp.net/api/Products/{productId}/reviews'

export default function useAddReview() {
  const token = useAuthStore((state) => state.token)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ productId, rating, comment }) => {
      const { data } = await axios.post(
        REVIEW_URL.replace('{productId}', productId),
        { ProductId: productId, Rating: rating, Comment: comment },
        { headers: { Authorization: `Bearer ${token}` } },
      )
      return data
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['product'] }),
  })
}
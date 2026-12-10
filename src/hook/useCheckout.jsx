import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import useAuthStore from '../store/useAuthStore'


const CHECKOUT_URL = 'https://knowledgeshop.runasp.net/api/Checkouts'

export default function useCheckout() {
  const token = useAuthStore((state) => state.token)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (values) => {
      const body = {
        PaymentMethod: values.paymentMethod === 'visa' ? 'Visa' : 'Cash', 
        FullName: values.fullName,
        Phone: values.phone,
        City: values.city,
        Address: values.address,
        Notes: values.notes,
      }
      const { data } = await axios.post(CHECKOUT_URL, body, {
        headers: { Authorization: `Bearer ${token}` },
      })
      return data
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['cart'] }),
  })
}
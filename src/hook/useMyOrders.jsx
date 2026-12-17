import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import useAuthStore from '../store/useAuthStore'

const ORDERS_URL = 'https://knowledgeshop.runasp.net/api/Products/1/reviews'

export default function useMyOrders() {
  const token = useAuthStore((state) => state.token)

  return useQuery({
    queryKey: ['my-orders'],
    queryFn: async () => {
      const { data } = await axios.get(ORDERS_URL, {
        headers: { Authorization: `Bearer ${token}` },
      })
      console.log('ORDERS:', JSON.stringify(data, null, 2)) // احذفه بعد ما نتأكد من الشكل
      return data.response ?? data
    },
    enabled: !!token,
    retry: false,
  })
}

export function getPurchasedIds(data) {
  const orders = Array.isArray(data) ? data : data?.data ?? data?.orders ?? data?.items ?? []
  const ids = new Set()

  orders.forEach((order) => {
    const items = order.items ?? order.orderItems ?? order.products ?? []
    items.forEach((item) => {
      const id = item.productId ?? item.id
      if (id != null) ids.add(Number(id))
    })
  })

  return ids
}
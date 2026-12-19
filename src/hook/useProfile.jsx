import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import useAuthStore from '../store/useAuthStore'

const URL = 'https://knowledgeshop.runasp.net/api/Profile'

export default function useProfile() {
  const token = useAuthStore((state) => state.token)

  return useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      const { data } = await axios.get(URL, { headers: { Authorization: `Bearer ${token}` } })
      console.log('PROFILE:', JSON.stringify(data, null, 2))
      const p = data.response ?? data
      return {
        fullName: p.fullName ?? p.name ?? '',
        userName: p.userName ?? '',
        email: p.email ?? '',
        phone: p.phoneNumber ?? p.phone ?? '',
      }
    },
    enabled: !!token,
  })
}

export function useUpdateProfile() {
  const token = useAuthStore((state) => state.token)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values) =>
      axios.patch(
        URL,
        { FullName: values.fullName, UserName: values.userName, PhoneNumber: values.phone },
        { headers: { Authorization: `Bearer ${token}` } },
      ),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['profile'] }),
  })
}
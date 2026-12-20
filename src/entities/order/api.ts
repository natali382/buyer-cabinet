import { useQuery } from '@tanstack/react-query'
import { apiGet } from '@/api/client'
import { toOrder } from './mapper'
import type { OrderDto } from './types'

/** Заявка покупателя. Сейчас — статический order.json, позже — GET /api/orders/:number. */
export function useOrder() {
  return useQuery({
    queryKey: ['order'],
    queryFn: async () => toOrder(await apiGet<OrderDto>('order.json')),
  })
}

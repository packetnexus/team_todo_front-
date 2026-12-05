import { useQuery } from '@tanstack/vue-query'
import { apiClient } from '../client'

export const memberKeys = {
  all: ['members'] as const,
}

export function useMembersQuery() {
  return useQuery({
    queryKey: memberKeys.all,
    queryFn: () => apiClient.listMembers(),
    select: (data) => data.members,
  })
}

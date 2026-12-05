import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { apiClient } from '../client'
import type { CreateMemberRequest, UpdateMemberRequest } from '../../types/member'
import { todoKeys } from './todoQueries'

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

export function useCreateMemberMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (vars: { actorId: number; body: CreateMemberRequest }) =>
      apiClient.createMember(vars.actorId, vars.body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: memberKeys.all }),
  })
}

export function useUpdateMemberMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (vars: { actorId: number; id: number; body: UpdateMemberRequest }) =>
      apiClient.updateMember(vars.actorId, vars.id, vars.body),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: memberKeys.all }),
        queryClient.invalidateQueries({ queryKey: todoKeys.all }),
      ]),
  })
}

export function useDeleteMemberMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (vars: { actorId: number; id: number }) => apiClient.deleteMember(vars.actorId, vars.id),
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: memberKeys.all }),
        queryClient.invalidateQueries({ queryKey: todoKeys.all }),
      ]),
  })
}

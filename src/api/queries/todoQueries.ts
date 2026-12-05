import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { apiClient } from '../client'
import type { CreateTodoRequest, ListTodoParams, UpdateTodoRequest } from '../../types/todo'

export const todoKeys = {
  all: ['todos'] as const,
  list: (params: ListTodoParams) => ['todos', 'list', params] as const,
}

export function useTodosQuery(params: MaybeRefOrGetter<ListTodoParams>) {
  return useQuery({
    queryKey: computed(() => todoKeys.list(toValue(params))),
    queryFn: () => apiClient.listTodos(toValue(params)),
    select: (data) => data.todos,
  })
}

export function useCreateTodoMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (vars: { actorId: number; body: CreateTodoRequest }) =>
      apiClient.createTodo(vars.actorId, vars.body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: todoKeys.all }),
  })
}

export function useUpdateTodoMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (vars: { actorId: number; id: number; body: UpdateTodoRequest }) =>
      apiClient.updateTodo(vars.actorId, vars.id, vars.body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: todoKeys.all }),
  })
}

export function useDeleteTodoMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (vars: { actorId: number; id: number }) => apiClient.deleteTodo(vars.actorId, vars.id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: todoKeys.all }),
  })
}

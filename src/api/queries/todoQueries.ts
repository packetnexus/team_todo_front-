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

/** 指定メンバーが担当する未完了TODOの件数を取得する関数を返す（メンバー削除の確認用） */
export function useIncompleteTodoCounter() {
  const queryClient = useQueryClient()
  return async (assigneeId: number): Promise<number> => {
    const params: ListTodoParams = {
      assigneeId,
      includeCompleted: false,
      sortBy: 'due_date',
      sortOrder: 'asc',
    }
    const data = await queryClient.fetchQuery({
      queryKey: todoKeys.list(params),
      queryFn: () => apiClient.listTodos(params),
      staleTime: 0,
    })
    return data.todos.length
  }
}

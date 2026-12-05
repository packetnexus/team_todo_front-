import type { CreateMemberRequest, ListMemberResponse, UpdateMemberRequest } from '../types/member'
import type { CreateTodoRequest, ListTodoParams, ListTodoResponse, UpdateTodoRequest } from '../types/todo'
import { mockClient } from './mock/mockClient'

export interface ApiClient {
  listTodos(params: ListTodoParams): Promise<ListTodoResponse>
  createTodo(actorId: number, body: CreateTodoRequest): Promise<void>
  updateTodo(actorId: number, id: number, body: UpdateTodoRequest): Promise<void>
  deleteTodo(actorId: number, id: number): Promise<void>
  listMembers(): Promise<ListMemberResponse>
  createMember(actorId: number, body: CreateMemberRequest): Promise<void>
  updateMember(actorId: number, id: number, body: UpdateMemberRequest): Promise<void>
  deleteMember(actorId: number, id: number): Promise<void>
}

/** バックエンド接続時は、この export を実APIクライアントに差し替える */
export const apiClient: ApiClient = mockClient

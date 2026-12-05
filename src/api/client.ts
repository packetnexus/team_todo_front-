import { ApiError } from '../types/error'
import type { ErrorResponse } from '../types/error'
import type { CreateMemberRequest, ListMemberResponse, UpdateMemberRequest } from '../types/member'
import type { CreateTodoRequest, ListTodoParams, ListTodoResponse, UpdateTodoRequest } from '../types/todo'

/**
 * APIのベースURL。未設定の場合は同一オリジンへ送信する。
 * 開発時は vite.config.ts のプロキシが http://localhost:8080 へ中継する。
 */
const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? ''

const NETWORK_ERROR_MESSAGE = 'サーバーに接続できませんでした'
const UNKNOWN_ERROR_MESSAGE = 'サーバーエラーが発生しました'

type QueryValue = string | number | boolean | undefined

interface RequestOptions {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE'
  path: string
  query?: Record<string, QueryValue>
  actorId?: number
  body?: unknown
}

function buildUrl(path: string, query?: Record<string, QueryValue>): string {
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined) search.set(key, String(value))
  }
  const qs = search.toString()
  return `${API_BASE_URL}${path}${qs ? `?${qs}` : ''}`
}

async function toApiError(response: Response): Promise<ApiError> {
  try {
    const body = (await response.json()) as Partial<ErrorResponse>
    return new ApiError(response.status, body.message || UNKNOWN_ERROR_MESSAGE)
  } catch {
    return new ApiError(response.status, UNKNOWN_ERROR_MESSAGE)
  }
}

async function request<T = void>(options: RequestOptions): Promise<T> {
  const headers: Record<string, string> = {}
  if (options.actorId !== undefined) headers['X-Actor-Id'] = String(options.actorId)
  if (options.body !== undefined) headers['Content-Type'] = 'application/json'

  let response: Response
  try {
    response = await fetch(buildUrl(options.path, options.query), {
      method: options.method,
      headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    })
  } catch {
    throw new ApiError(0, NETWORK_ERROR_MESSAGE)
  }

  if (!response.ok) throw await toApiError(response)
  if (response.status === 204 || response.status === 201) return undefined as T
  return (await response.json()) as T
}

export const apiClient = {
  listTodos(params: ListTodoParams): Promise<ListTodoResponse> {
    return request<ListTodoResponse>({
      method: 'GET',
      path: '/v1/todos',
      query: {
        status: params.status,
        assignee_id: params.assigneeId,
        priority: params.priority,
        include_completed: params.includeCompleted,
        sort_by: params.sortBy,
        sort_order: params.sortOrder,
      },
    })
  },

  createTodo(actorId: number, body: CreateTodoRequest): Promise<void> {
    return request({ method: 'POST', path: '/v1/todos', actorId, body })
  },

  updateTodo(actorId: number, id: number, body: UpdateTodoRequest): Promise<void> {
    return request({ method: 'PUT', path: `/v1/todos/${id}`, actorId, body })
  },

  deleteTodo(actorId: number, id: number): Promise<void> {
    return request({ method: 'DELETE', path: `/v1/todos/${id}`, actorId })
  },

  listMembers(): Promise<ListMemberResponse> {
    return request<ListMemberResponse>({ method: 'GET', path: '/v1/members' })
  },

  createMember(actorId: number, body: CreateMemberRequest): Promise<void> {
    return request({ method: 'POST', path: '/v1/members', actorId, body })
  },

  updateMember(actorId: number, id: number, body: UpdateMemberRequest): Promise<void> {
    return request({ method: 'PUT', path: `/v1/members/${id}`, actorId, body })
  },

  deleteMember(actorId: number, id: number): Promise<void> {
    return request({ method: 'DELETE', path: `/v1/members/${id}`, actorId })
  },
}

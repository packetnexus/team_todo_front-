import type { ApiClient } from '../client'
import { ApiError } from '../../types/error'
import type { CreateTodoRequest, ListTodoParams, ListTodoResponse, Todo, UpdateTodoRequest } from '../../types/todo'
import type { CreateMemberRequest, ListMemberResponse, UpdateMemberRequest } from '../../types/member'
import { toApiDateTime, todayInTokyo } from '../../utils/dateFormat'
import { buildMembers, mockMembers, mockTodos, toMemberRef } from './mockData'
import type { MockTodo } from './mockData'

const LATENCY_MS = 300
const PRIORITY_RANK = { HIGH: 0, MID: 1, LOW: 2 } as const

const wait = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, LATENCY_MS))

function requireActor(actorId: number): void {
  const actor = mockMembers.find((m) => m.id === actorId && !m.deleted)
  if (!actor) throw new ApiError(404, `操作者のメンバーが存在しません: ${actorId}`)
}

function requireAssignee(assigneeId: number): void {
  const assignee = mockMembers.find((m) => m.id === assigneeId && !m.deleted)
  if (!assignee) throw new ApiError(404, `担当者IDが存在しません: ${assigneeId}`)
}

function findTodo(id: number): MockTodo {
  const todo = mockTodos.find((t) => t.id === id)
  if (!todo) throw new ApiError(404, `TODO IDが存在しません: ${id}`)
  return todo
}

function toTodo(t: MockTodo, today: string): Todo {
  return {
    id: t.id,
    title: t.title,
    assignee: toMemberRef(t.assigneeId),
    dueDate: t.dueDate,
    status: t.status,
    priority: t.priority,
    isOverdue: t.dueDate < today && t.status !== 'DONE',
    createdBy: toMemberRef(t.createdBy),
    updatedBy: toMemberRef(t.updatedBy),
    createdAt: t.createdAt,
    updatedAt: t.updatedAt,
  }
}

function compare(a: MockTodo, b: MockTodo, params: ListTodoParams): number {
  let result = 0
  if (params.sortBy === 'due_date') result = a.dueDate.localeCompare(b.dueDate)
  else if (params.sortBy === 'priority') result = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]
  else result = a.createdAt.localeCompare(b.createdAt)
  if (params.sortOrder === 'desc') result = -result
  return result !== 0 ? result : a.id - b.id
}

function findMember(id: number) {
  const member = mockMembers.find((m) => m.id === id && !m.deleted)
  if (!member) throw new ApiError(404, `メンバーIDが存在しません: ${id}`)
  return member
}

/** 名前の重複判定。削除済みを含み、大文字小文字・末尾の空白を区別しない */
function requireUniqueName(name: string, selfId?: number): void {
  const key = name.trimEnd().toLowerCase()
  const duplicated = mockMembers.some((m) => m.id !== selfId && m.name.trimEnd().toLowerCase() === key)
  if (duplicated) throw new ApiError(409, `同じ名前のメンバーが既に存在します: ${name}`)
}

export const mockClient: ApiClient = {
  async listTodos(params): Promise<ListTodoResponse> {
    await wait()
    const today = todayInTokyo()
    const todos = mockTodos
      .filter((t) => {
        if (params.status) return t.status === params.status
        return params.includeCompleted || t.status !== 'DONE'
      })
      .filter((t) => params.assigneeId === undefined || t.assigneeId === params.assigneeId)
      .filter((t) => !params.priority || t.priority === params.priority)
      .sort((a, b) => compare(a, b, params))
      .map((t) => toTodo(t, today))
    return { todos }
  },

  async createTodo(actorId: number, body: CreateTodoRequest): Promise<void> {
    await wait()
    requireAssignee(body.assigneeId)
    requireActor(actorId)
    const now = toApiDateTime(new Date())
    mockTodos.push({
      id: Math.max(0, ...mockTodos.map((t) => t.id)) + 1,
      title: body.title,
      assigneeId: body.assigneeId,
      dueDate: body.dueDate,
      status: 'TODO',
      priority: body.priority ?? 'MID',
      createdBy: actorId,
      updatedBy: actorId,
      createdAt: now,
      updatedAt: now,
    })
  },

  async updateTodo(actorId: number, id: number, body: UpdateTodoRequest): Promise<void> {
    await wait()
    const todo = findTodo(id)
    requireAssignee(body.assigneeId)
    requireActor(actorId)
    Object.assign(todo, {
      title: body.title,
      assigneeId: body.assigneeId,
      dueDate: body.dueDate,
      status: body.status,
      priority: body.priority,
      updatedBy: actorId,
      updatedAt: toApiDateTime(new Date()),
    })
  },

  async deleteTodo(actorId: number, id: number): Promise<void> {
    await wait()
    const todo = findTodo(id)
    requireActor(actorId)
    mockTodos.splice(mockTodos.indexOf(todo), 1)
  },

  async listMembers(): Promise<ListMemberResponse> {
    await wait()
    return { members: buildMembers() }
  },

  async createMember(actorId: number, body: CreateMemberRequest): Promise<void> {
    await wait()
    requireActor(actorId)
    requireUniqueName(body.name)
    const now = toApiDateTime(new Date())
    mockMembers.push({
      id: Math.max(0, ...mockMembers.map((m) => m.id)) + 1,
      name: body.name,
      deleted: false,
      createdBy: actorId,
      updatedBy: actorId,
      createdAt: now,
      updatedAt: now,
    })
  },

  async updateMember(actorId: number, id: number, body: UpdateMemberRequest): Promise<void> {
    await wait()
    const member = findMember(id)
    requireActor(actorId)
    requireUniqueName(body.name, id)
    Object.assign(member, { name: body.name, updatedBy: actorId, updatedAt: toApiDateTime(new Date()) })
  },

  async deleteMember(actorId: number, id: number): Promise<void> {
    await wait()
    const member = findMember(id)
    requireActor(actorId)
    Object.assign(member, { deleted: true, updatedBy: actorId, updatedAt: toApiDateTime(new Date()) })
  },
}

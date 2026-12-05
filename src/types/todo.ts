export type TodoStatus = 'TODO' | 'IN_PROGRESS' | 'DONE'
export type TodoPriority = 'HIGH' | 'MID' | 'LOW'
export type TodoSortBy = 'due_date' | 'priority' | 'created_at'
export type SortOrder = 'asc' | 'desc'

export interface TodoSort {
  sortBy: TodoSortBy
  sortOrder: SortOrder
}

export interface MemberRef {
  id: number
  name: string
  isDeleted: boolean
}

export interface Todo {
  id: number
  title: string
  assignee: MemberRef
  dueDate: string
  status: TodoStatus
  priority: TodoPriority
  isOverdue: boolean
  createdBy: MemberRef
  updatedBy: MemberRef
  createdAt: string
  updatedAt: string
}

export interface ListTodoResponse {
  todos: Todo[]
}

export interface ListTodoParams {
  status?: TodoStatus
  assigneeId?: number
  priority?: TodoPriority
  includeCompleted: boolean
  sortBy: TodoSortBy
  sortOrder: SortOrder
}

export interface CreateTodoRequest {
  title: string
  assigneeId: number
  dueDate: string
  priority?: TodoPriority
}

export interface UpdateTodoRequest {
  title: string
  assigneeId: number
  dueDate: string
  status: TodoStatus
  priority: TodoPriority
}

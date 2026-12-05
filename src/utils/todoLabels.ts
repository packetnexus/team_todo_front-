import type { TodoPriority, TodoStatus } from '../types/todo'

export const STATUS_LABELS: Record<TodoStatus, string> = {
  TODO: '未着手',
  IN_PROGRESS: '進行中',
  DONE: '完了',
}

export const PRIORITY_LABELS: Record<TodoPriority, string> = {
  HIGH: '高',
  MID: '中',
  LOW: '低',
}

export const STATUS_OPTIONS = (Object.keys(STATUS_LABELS) as TodoStatus[]).map((value) => ({
  value,
  title: STATUS_LABELS[value],
}))

export const PRIORITY_OPTIONS = (Object.keys(PRIORITY_LABELS) as TodoPriority[]).map((value) => ({
  value,
  title: PRIORITY_LABELS[value],
}))

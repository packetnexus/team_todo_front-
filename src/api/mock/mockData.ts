import type { Member, MemberSummary } from '../../types/member'
import type { MemberRef, TodoPriority, TodoStatus } from '../../types/todo'

export interface MockMember {
  id: number
  name: string
  deleted: boolean
  createdBy: number
  updatedBy: number
  createdAt: string
  updatedAt: string
}

export interface MockTodo {
  id: number
  title: string
  assigneeId: number
  dueDate: string
  status: TodoStatus
  priority: TodoPriority
  createdBy: number
  updatedBy: number
  createdAt: string
  updatedAt: string
}

const SEED_AT = '2026-10-25T10:00:00'

export const mockMembers: MockMember[] = [
  { id: 1, name: '佐藤花子', deleted: false, createdBy: 1, updatedBy: 1, createdAt: SEED_AT, updatedAt: SEED_AT },
  { id: 2, name: '山田太郎', deleted: false, createdBy: 1, updatedBy: 1, createdAt: SEED_AT, updatedAt: SEED_AT },
  { id: 3, name: '鈴木一郎', deleted: false, createdBy: 1, updatedBy: 2, createdAt: SEED_AT, updatedAt: '2026-10-26T09:00:00' },
  { id: 4, name: '田中美咲', deleted: true, createdBy: 1, updatedBy: 1, createdAt: SEED_AT, updatedAt: '2026-10-28T09:00:00' },
]

function offsetDate(days: number): string {
  const d = new Date()
  d.setDate(d.getDate() + days)
  const pad = (n: number): string => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export const mockTodos: MockTodo[] = [
  { id: 1, title: '設計書レビュー', assigneeId: 2, dueDate: offsetDate(3), status: 'TODO', priority: 'MID', createdBy: 1, updatedBy: 1, createdAt: '2026-10-25T10:00:00', updatedAt: '2026-10-25T10:00:00' },
  { id: 2, title: 'API仕様書の確認', assigneeId: 3, dueDate: offsetDate(-2), status: 'IN_PROGRESS', priority: 'HIGH', createdBy: 1, updatedBy: 2, createdAt: '2026-10-26T09:30:00', updatedAt: '2026-10-27T15:10:00' },
  { id: 3, title: '週次ミーティング資料の作成', assigneeId: 1, dueDate: offsetDate(0), status: 'TODO', priority: 'LOW', createdBy: 2, updatedBy: 2, createdAt: '2026-10-26T11:00:00', updatedAt: '2026-10-26T11:00:00' },
  { id: 4, title: 'テスト環境の構築', assigneeId: 4, dueDate: offsetDate(-5), status: 'IN_PROGRESS', priority: 'HIGH', createdBy: 4, updatedBy: 4, createdAt: '2026-10-20T14:00:00', updatedAt: '2026-10-22T16:45:00' },
  { id: 5, title: '要件定義書の更新', assigneeId: 2, dueDate: offsetDate(-1), status: 'DONE', priority: 'MID', createdBy: 1, updatedBy: 2, createdAt: '2026-10-18T10:00:00', updatedAt: '2026-10-24T17:00:00' },
  { id: 6, title: '画面デザインの確認', assigneeId: 1, dueDate: offsetDate(7), status: 'TODO', priority: 'MID', createdBy: 3, updatedBy: 3, createdAt: '2026-10-27T13:20:00', updatedAt: '2026-10-27T13:20:00' },
]

export function toMemberRef(id: number): MemberRef {
  const member = mockMembers.find((m) => m.id === id)
  return { id, name: member?.name ?? '', isDeleted: member?.deleted ?? false }
}

function toSummary(id: number): MemberSummary {
  return { id, name: mockMembers.find((m) => m.id === id)?.name ?? '' }
}

export function buildMembers(): Member[] {
  return mockMembers
    .filter((m) => !m.deleted)
    .map((m) => ({
      id: m.id,
      name: m.name,
      createdBy: toSummary(m.createdBy),
      updatedBy: toSummary(m.updatedBy),
      createdAt: m.createdAt,
      updatedAt: m.updatedAt,
    }))
}

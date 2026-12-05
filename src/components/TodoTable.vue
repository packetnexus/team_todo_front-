<script setup lang="ts">
import { computed } from 'vue'
import type { MemberRef, SortOrder, Todo, TodoSort, TodoSortBy } from '../types/todo'
import { formatDateTime } from '../utils/dateFormat'
import { PRIORITY_LABELS, STATUS_LABELS } from '../utils/todoLabels'

interface Props {
  todos: Todo[]
  loading: boolean
  canEdit: boolean
  sort: TodoSort
}

interface Emits {
  (e: 'edit', todo: Todo): void
  (e: 'delete', todo: Todo): void
  (e: 'update:sort', sort: TodoSort): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const HEADERS = [
  { title: 'ID', key: 'id', sortable: false },
  { title: 'タイトル', key: 'title', sortable: false },
  { title: '担当者', key: 'assignee', sortable: false },
  { title: '期限', key: 'dueDate', sortable: true },
  { title: 'ステータス', key: 'status', sortable: false },
  { title: '優先度', key: 'priority', sortable: true },
  { title: '期限超過', key: 'isOverdue', sortable: false },
  { title: '作成者', key: 'createdBy', sortable: false },
  { title: '更新者', key: 'updatedBy', sortable: false },
  { title: '作成日時', key: 'createdAt', sortable: true },
  { title: '更新日時', key: 'updatedAt', sortable: false },
  { title: '', key: 'actions', sortable: false, align: 'end' as const },
]

const KEY_TO_SORT_BY: Record<string, TodoSortBy> = {
  dueDate: 'due_date',
  priority: 'priority',
  createdAt: 'created_at',
}

const SORT_BY_TO_KEY: Record<TodoSortBy, string> = {
  due_date: 'dueDate',
  priority: 'priority',
  created_at: 'createdAt',
}

const tableSortBy = computed(() => [
  { key: SORT_BY_TO_KEY[props.sort.sortBy], order: props.sort.sortOrder as SortOrder },
])

function onSortBy(items: { key: string; order?: boolean | 'asc' | 'desc' }[]): void {
  const first = items[0]
  const sortBy = first ? KEY_TO_SORT_BY[first.key] : undefined
  if (!first || !sortBy) return
  emit('update:sort', { sortBy, sortOrder: first.order === 'desc' ? 'desc' : 'asc' })
}

function memberName(member: MemberRef): string {
  return member.isDeleted ? `${member.name}（削除済み）` : member.name
}
</script>

<template>
  <v-data-table-server
    :sort-by="tableSortBy"
    must-sort
    :items-length="todos.length"
    @update:sort-by="onSortBy"
    :headers="HEADERS"
    :items="todos"
    :loading="loading"
    :items-per-page="-1"
    hide-default-footer
    no-data-text="TODOがありません"
    loading-text="読み込み中..."
    :row-props="({ item }) => ({ class: item.isOverdue ? 'overdue-row' : '' })"
  >
    <template #item.assignee="{ item }">{{ memberName(item.assignee) }}</template>
    <template #item.status="{ item }">{{ STATUS_LABELS[item.status] }}</template>
    <template #item.priority="{ item }">{{ PRIORITY_LABELS[item.priority] }}</template>
    <template #item.isOverdue="{ item }">
      <v-chip v-if="item.isOverdue" color="error" size="small" label>期限超過</v-chip>
    </template>
    <template #item.createdBy="{ item }">{{ memberName(item.createdBy) }}</template>
    <template #item.updatedBy="{ item }">{{ memberName(item.updatedBy) }}</template>
    <template #item.createdAt="{ item }">{{ formatDateTime(item.createdAt) }}</template>
    <template #item.updatedAt="{ item }">{{ formatDateTime(item.updatedAt) }}</template>
    <template #item.actions="{ item }">
      <v-btn size="small" variant="text" :disabled="!canEdit" @click="emit('edit', item)">編集</v-btn>
      <v-btn size="small" variant="text" color="error" :disabled="!canEdit" @click="emit('delete', item)">削除</v-btn>
    </template>
  </v-data-table-server>
</template>

<style scoped>
:deep(.overdue-row) {
  background-color: rgba(var(--v-theme-error), 0.08);
}
</style>

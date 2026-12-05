<script setup lang="ts">
import { useQueryClient } from '@tanstack/vue-query'
import { computed, ref } from 'vue'
import { memberKeys, useMembersQuery } from '../api/queries/memberQueries'
import {
  todoKeys,
  useCreateTodoMutation,
  useDeleteTodoMutation,
  useTodosQuery,
  useUpdateTodoMutation,
} from '../api/queries/todoQueries'
import AppHeader from '../components/AppHeader.vue'
import ConfirmDialog from '../components/common/ConfirmDialog.vue'
import TodoFilterBar from '../components/TodoFilterBar.vue'
import type { TodoFilters } from '../components/TodoFilterBar.vue'
import TodoFormDialog from '../components/TodoFormDialog.vue'
import type { TodoFormValues } from '../components/TodoFormDialog.vue'
import TodoTable from '../components/TodoTable.vue'
import { useActor } from '../composables/useActor'
import { useToast } from '../composables/useToast'
import { ApiError } from '../types/error'
import type { ListTodoParams, Todo, TodoSort } from '../types/todo'

const queryClient = useQueryClient()
const { actorId } = useActor()
const { show: showToast } = useToast()

const filters = ref<TodoFilters>({
  status: null,
  assigneeId: null,
  priority: null,
  includeCompleted: false,
})

const sort = ref<TodoSort>({ sortBy: 'due_date', sortOrder: 'asc' })

const params = computed<ListTodoParams>(() => ({
  status: filters.value.status ?? undefined,
  assigneeId: filters.value.assigneeId ?? undefined,
  priority: filters.value.priority ?? undefined,
  includeCompleted: filters.value.includeCompleted,
  sortBy: sort.value.sortBy,
  sortOrder: sort.value.sortOrder,
}))

const { data: todos, isLoading, error: listError } = useTodosQuery(params)
const { data: members } = useMembersQuery()
const createMutation = useCreateTodoMutation()
const updateMutation = useUpdateTodoMutation()
const deleteMutation = useDeleteTodoMutation()

const formOpen = ref(false)
const formMode = ref<'create' | 'edit'>('create')
const editingTodo = ref<Todo | null>(null)
const deleteOpen = ref(false)
const deletingTodo = ref<Todo | null>(null)

const canEdit = computed(() => actorId.value !== null)
const memberList = computed(() => members.value ?? [])
const deleteMessage = computed(
  () => `TODO『${deletingTodo.value?.title ?? ''}』を削除します。この操作は取り消せません。よろしいですか？`,
)
const listErrorMessage = computed(() => (listError.value instanceof ApiError ? listError.value.message : null))

function handleError(error: unknown): void {
  const message = error instanceof ApiError ? error.message : 'サーバーエラーが発生しました'
  showToast(message)
  if (error instanceof ApiError && error.status === 404) {
    formOpen.value = false
    deleteOpen.value = false
    void queryClient.invalidateQueries({ queryKey: todoKeys.all })
    void queryClient.invalidateQueries({ queryKey: memberKeys.all })
  }
}

function openCreate(): void {
  formMode.value = 'create'
  editingTodo.value = null
  formOpen.value = true
}

function openEdit(todo: Todo): void {
  formMode.value = 'edit'
  editingTodo.value = todo
  formOpen.value = true
}

function openDelete(todo: Todo): void {
  deletingTodo.value = todo
  deleteOpen.value = true
}

function onSubmit(values: TodoFormValues): void {
  if (actorId.value === null) return
  const actor = actorId.value
  if (formMode.value === 'create') {
    createMutation.mutate(
      {
        actorId: actor,
        body: { title: values.title, assigneeId: values.assigneeId, dueDate: values.dueDate, priority: values.priority },
      },
      { onSuccess: () => (formOpen.value = false), onError: handleError },
    )
  } else if (editingTodo.value) {
    updateMutation.mutate(
      { actorId: actor, id: editingTodo.value.id, body: { ...values } },
      { onSuccess: () => (formOpen.value = false), onError: handleError },
    )
  }
}

function onDelete(): void {
  if (actorId.value === null || !deletingTodo.value) return
  deleteMutation.mutate(
    { actorId: actorId.value, id: deletingTodo.value.id },
    { onSuccess: () => (deleteOpen.value = false), onError: handleError },
  )
}
</script>

<template>
  <AppHeader title="TODO一覧" :link="{ to: '/members', label: 'メンバー管理' }" />
  <v-main>
    <v-container fluid>
      <v-alert v-if="listErrorMessage" type="error" class="mb-4">{{ listErrorMessage }}</v-alert>
      <div class="d-flex align-center mb-4">
        <div class="flex-grow-1">
          <TodoFilterBar v-model="filters" :members="memberList" />
        </div>
        <v-btn color="primary" prepend-icon="mdi-plus" class="ml-4" :disabled="!canEdit" @click="openCreate">
          新規作成
        </v-btn>
      </div>
      <p v-if="!canEdit" class="text-caption text-medium-emphasis mb-2">
        ヘッダーで「自分は誰か」を選択すると、TODOの作成・編集・削除ができます。
      </p>
      <TodoTable
        :todos="todos ?? []"
        :loading="isLoading"
        :can-edit="canEdit"
        :sort="sort"
        @update:sort="sort = $event"
        @edit="openEdit"
        @delete="openDelete"
      />
    </v-container>
  </v-main>

  <TodoFormDialog
    v-model="formOpen"
    :mode="formMode"
    :todo="editingTodo"
    :members="memberList"
    :saving="createMutation.isPending.value || updateMutation.isPending.value"
    @submit="onSubmit"
  />
  <ConfirmDialog
    v-model="deleteOpen"
    :message="deleteMessage"
    :loading="deleteMutation.isPending.value"
    @confirm="onDelete"
  />
</template>

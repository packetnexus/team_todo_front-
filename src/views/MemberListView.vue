<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  useCreateMemberMutation,
  useDeleteMemberMutation,
  useMembersQuery,
  useUpdateMemberMutation,
} from '../api/queries/memberQueries'
import { useIncompleteTodoCounter } from '../api/queries/todoQueries'
import AppHeader from '../components/AppHeader.vue'
import ConfirmDialog from '../components/common/ConfirmDialog.vue'
import MemberFormDialog from '../components/MemberFormDialog.vue'
import MemberTable from '../components/MemberTable.vue'
import { useActor } from '../composables/useActor'
import { useToast } from '../composables/useToast'
import { ApiError } from '../types/error'
import type { Member } from '../types/member'

const { actorId, syncWithMembers } = useActor()
const { show: showToast } = useToast()

const { data: members, isLoading, error: listError, refetch } = useMembersQuery()
const createMutation = useCreateMemberMutation()
const updateMutation = useUpdateMemberMutation()
const deleteMutation = useDeleteMemberMutation()
const countIncompleteTodos = useIncompleteTodoCounter()

const formOpen = ref(false)
const formMode = ref<'create' | 'edit'>('create')
const editingMember = ref<Member | null>(null)
const formError = ref<string | null>(null)
const deleteOpen = ref(false)
const deletingMember = ref<Member | null>(null)
const incompleteCount = ref(0)

const canEdit = computed(() => actorId.value !== null)
const listErrorMessage = computed(() => (listError.value instanceof ApiError ? listError.value.message : null))
const deleteMessage = computed(() => {
  const name = deletingMember.value?.name ?? ''
  if (incompleteCount.value === 0) {
    return `メンバー『${name}』を削除します。この操作は取り消せません。よろしいですか？`
  }
  return `メンバー『${name}』が担当している未完了のTODOが ${incompleteCount.value} 件あります。削除してもTODOは残ります。この操作は取り消せません。削除しますか？`
})

function messageOf(error: unknown): string {
  return error instanceof ApiError ? error.message : 'サーバーエラーが発生しました'
}

async function recoverFromNotFound(): Promise<void> {
  formOpen.value = false
  deleteOpen.value = false
  const result = await refetch()
  if (result.data) syncWithMembers(result.data)
}

function handleFormError(error: unknown): void {
  if (error instanceof ApiError && (error.status === 400 || error.status === 409)) {
    formError.value = error.message
    return
  }
  showToast(messageOf(error))
  if (error instanceof ApiError && error.status === 404) void recoverFromNotFound()
}

function handleDeleteError(error: unknown): void {
  showToast(messageOf(error))
  if (error instanceof ApiError && error.status === 404) void recoverFromNotFound()
}

function openCreate(): void {
  formMode.value = 'create'
  editingMember.value = null
  formError.value = null
  formOpen.value = true
}

function openEdit(member: Member): void {
  formMode.value = 'edit'
  editingMember.value = member
  formError.value = null
  formOpen.value = true
}

async function openDelete(member: Member): Promise<void> {
  try {
    incompleteCount.value = await countIncompleteTodos(member.id)
  } catch (error) {
    showToast(messageOf(error))
    return
  }
  deletingMember.value = member
  deleteOpen.value = true
}

function onSubmit(name: string): void {
  if (actorId.value === null) return
  const options = { onSuccess: () => (formOpen.value = false), onError: handleFormError }
  if (formMode.value === 'create') {
    createMutation.mutate({ actorId: actorId.value, body: { name } }, options)
  } else if (editingMember.value) {
    updateMutation.mutate({ actorId: actorId.value, id: editingMember.value.id, body: { name } }, options)
  }
}

function onDelete(): void {
  if (actorId.value === null || !deletingMember.value) return
  const deletedId = deletingMember.value.id
  deleteMutation.mutate(
    { actorId: actorId.value, id: deletedId },
    {
      onSuccess: () => {
        deleteOpen.value = false
      },
      onError: handleDeleteError,
    },
  )
}
</script>

<template>
  <AppHeader title="メンバー管理" :link="{ to: '/todos', label: 'TODO一覧' }" />
  <v-main>
    <v-container fluid>
      <v-alert v-if="listErrorMessage" type="error" class="mb-4">{{ listErrorMessage }}</v-alert>
      <div class="d-flex align-center mb-4">
        <v-spacer />
        <v-btn color="primary" prepend-icon="mdi-plus" :disabled="!canEdit" @click="openCreate">メンバー追加</v-btn>
      </div>
      <p v-if="!canEdit" class="text-caption text-medium-emphasis mb-2">
        ヘッダーで「自分は誰か」を選択すると、メンバーの追加・編集・削除ができます。
      </p>
      <MemberTable
        :members="members ?? []"
        :loading="isLoading"
        :can-edit="canEdit"
        @edit="openEdit"
        @delete="openDelete"
      />
    </v-container>
  </v-main>

  <MemberFormDialog
    v-model="formOpen"
    :mode="formMode"
    :member="editingMember"
    :saving="createMutation.isPending.value || updateMutation.isPending.value"
    :server-error="formError"
    @submit="onSubmit"
    @clear-error="formError = null"
  />
  <ConfirmDialog
    v-model="deleteOpen"
    :message="deleteMessage"
    :loading="deleteMutation.isPending.value"
    @confirm="onDelete"
  />
</template>

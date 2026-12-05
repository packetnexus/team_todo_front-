<script setup lang="ts">
import type { Member } from '../types/member'
import { formatDateTime } from '../utils/dateFormat'

interface Props {
  members: Member[]
  loading: boolean
  canEdit: boolean
}

interface Emits {
  (e: 'edit', member: Member): void
  (e: 'delete', member: Member): void
}

defineProps<Props>()
const emit = defineEmits<Emits>()

const HEADERS = [
  { title: 'ID', key: 'id', sortable: false },
  { title: '名前', key: 'name', sortable: false },
  { title: '作成者', key: 'createdBy', sortable: false },
  { title: '更新者', key: 'updatedBy', sortable: false },
  { title: '作成日時', key: 'createdAt', sortable: false },
  { title: '更新日時', key: 'updatedAt', sortable: false },
  { title: '', key: 'actions', sortable: false, align: 'end' as const },
]
</script>

<template>
  <v-data-table
    :headers="HEADERS"
    :items="members"
    :loading="loading"
    :items-per-page="-1"
    hide-default-footer
    no-data-text="メンバーがいません"
    loading-text="読み込み中..."
  >
    <template #item.createdBy="{ item }">{{ item.createdBy.name }}</template>
    <template #item.updatedBy="{ item }">{{ item.updatedBy.name }}</template>
    <template #item.createdAt="{ item }">{{ formatDateTime(item.createdAt) }}</template>
    <template #item.updatedAt="{ item }">{{ formatDateTime(item.updatedAt) }}</template>
    <template #item.actions="{ item }">
      <v-btn size="small" variant="text" :disabled="!canEdit" @click="emit('edit', item)">編集</v-btn>
      <v-btn size="small" variant="text" color="error" :disabled="!canEdit" @click="emit('delete', item)">削除</v-btn>
    </template>
  </v-data-table>
</template>

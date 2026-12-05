<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Member } from '../types/member'
import type { Todo, TodoPriority, TodoStatus } from '../types/todo'
import { parseApiDate, toApiDate } from '../utils/dateFormat'
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '../utils/todoLabels'

export interface TodoFormValues {
  title: string
  assigneeId: number
  dueDate: string
  status: TodoStatus
  priority: TodoPriority
}

interface Props {
  modelValue: boolean
  mode: 'create' | 'edit'
  todo: Todo | null
  members: Member[]
  saving: boolean
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'submit', values: TodoFormValues): void
}

const TITLE_MAX = 200

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const formRef = ref<{ validate: () => Promise<{ valid: boolean }> } | null>(null)
const title = ref('')
const assigneeId = ref<number | null>(null)
const dueDate = ref<Date | null>(null)
const status = ref<TodoStatus | null>('TODO')
const priority = ref<TodoPriority | null>('MID')

const rules = {
  title: [
    (v: string) => v.trim().length > 0 || 'タイトルを入力してください',
    (v: string) => v.length <= TITLE_MAX || `タイトルは${TITLE_MAX}文字以内で入力してください`,
  ],
  assignee: [(v: number | null) => v !== null || '担当者を選択してください'],
  dueDate: [(v: Date | null) => v !== null || '期限を入力してください'],
  status: [(v: TodoStatus | null) => v !== null || 'ステータスを選択してください'],
  priority: [(v: TodoPriority | null) => v !== null || '優先度を選択してください'],
}

watch(
  () => props.modelValue,
  (open) => {
    if (!open) return
    const todo = props.mode === 'edit' ? props.todo : null
    title.value = todo?.title ?? ''
    assigneeId.value = todo && !todo.assignee.isDeleted ? todo.assignee.id : null
    dueDate.value = todo ? parseApiDate(todo.dueDate) : null
    status.value = todo?.status ?? 'TODO'
    priority.value = todo?.priority ?? 'MID'
  },
)

async function onSubmit(): Promise<void> {
  const result = await formRef.value?.validate()
  if (!result?.valid || assigneeId.value === null || dueDate.value === null) return
  emit('submit', {
    title: title.value,
    assigneeId: assigneeId.value,
    dueDate: toApiDate(dueDate.value),
    status: status.value ?? 'TODO',
    priority: priority.value ?? 'MID',
  })
}
</script>

<template>
  <v-dialog :model-value="modelValue" max-width="520" persistent @update:model-value="emit('update:modelValue', $event)">
    <v-card :title="mode === 'create' ? 'TODO新規作成' : 'TODO編集'">
      <v-card-text>
        <v-form ref="formRef" @submit.prevent="onSubmit">
          <v-text-field v-model="title" label="タイトル" :rules="rules.title" counter autofocus />
          <v-select
            v-model="assigneeId"
            :items="members"
            item-title="name"
            item-value="id"
            label="担当者"
            :rules="rules.assignee"
          />
          <v-date-input v-model="dueDate" label="期限" :rules="rules.dueDate" prepend-icon="" prepend-inner-icon="$calendar" />
          <v-select
            v-if="mode === 'edit'"
            v-model="status"
            :items="STATUS_OPTIONS"
            label="ステータス"
            :rules="rules.status"
          />
          <v-select
            v-model="priority"
            :items="PRIORITY_OPTIONS"
            label="優先度"
            :rules="mode === 'edit' ? rules.priority : []"
            :clearable="mode === 'create'"
          />
        </v-form>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn :disabled="saving" @click="emit('update:modelValue', false)">キャンセル</v-btn>
        <v-btn color="primary" variant="flat" :loading="saving" @click="onSubmit">
          {{ mode === 'create' ? '作成' : '更新' }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

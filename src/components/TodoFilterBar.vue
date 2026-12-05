<script setup lang="ts">
import type { Member } from '../types/member'
import type { TodoPriority, TodoStatus } from '../types/todo'
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '../utils/todoLabels'

export interface TodoFilters {
  status: TodoStatus | null
  assigneeId: number | null
  priority: TodoPriority | null
  includeCompleted: boolean
}

interface Props {
  modelValue: TodoFilters
  members: Member[]
}

interface Emits {
  (e: 'update:modelValue', value: TodoFilters): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

function update<K extends keyof TodoFilters>(key: K, value: TodoFilters[K]): void {
  emit('update:modelValue', { ...props.modelValue, [key]: value })
}
</script>

<template>
  <v-row dense align="center">
    <v-col cols="12" sm="6" md="3">
      <v-select
        :model-value="modelValue.status"
        :items="STATUS_OPTIONS"
        label="ステータス"
        density="compact"
        hide-details
        clearable
        @update:model-value="update('status', $event ?? null)"
      />
    </v-col>
    <v-col cols="12" sm="6" md="3">
      <v-select
        :model-value="modelValue.assigneeId"
        :items="members"
        item-title="name"
        item-value="id"
        label="担当者"
        density="compact"
        hide-details
        clearable
        @update:model-value="update('assigneeId', $event ?? null)"
      />
    </v-col>
    <v-col cols="12" sm="6" md="3">
      <v-select
        :model-value="modelValue.priority"
        :items="PRIORITY_OPTIONS"
        label="優先度"
        density="compact"
        hide-details
        clearable
        @update:model-value="update('priority', $event ?? null)"
      />
    </v-col>
    <v-col cols="12" sm="6" md="3">
      <v-checkbox
        :model-value="modelValue.includeCompleted"
        label="完了を含む"
        density="compact"
        hide-details
        @update:model-value="update('includeCompleted', $event === true)"
      />
    </v-col>
  </v-row>
</template>

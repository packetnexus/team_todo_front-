<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Member } from '../types/member'

interface Props {
  modelValue: boolean
  mode: 'create' | 'edit'
  member: Member | null
  saving: boolean
  /** API から返ったエラー（400 / 409）の message */
  serverError: string | null
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'submit', name: string): void
  (e: 'clear-error'): void
}

const NAME_MAX = 50

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const formRef = ref<{ validate: () => Promise<{ valid: boolean }> } | null>(null)
const name = ref('')

const rules = [
  (v: string) => v.trim().length > 0 || '名前を入力してください',
  (v: string) => v.length <= NAME_MAX || `名前は${NAME_MAX}文字以内で入力してください`,
]

watch(
  () => props.modelValue,
  (open) => {
    if (open) name.value = props.mode === 'edit' ? (props.member?.name ?? '') : ''
  },
)

async function onSubmit(): Promise<void> {
  const result = await formRef.value?.validate()
  if (!result?.valid) return
  emit('submit', name.value)
}
</script>

<template>
  <v-dialog :model-value="modelValue" max-width="480" persistent @update:model-value="emit('update:modelValue', $event)">
    <v-card :title="mode === 'create' ? 'メンバー追加' : 'メンバー編集'">
      <v-card-text>
        <v-form ref="formRef" @submit.prevent="onSubmit">
          <v-text-field
            v-model="name"
            label="名前"
            :rules="rules"
            :error-messages="serverError ?? []"
            counter
            autofocus
            @update:model-value="emit('clear-error')"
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

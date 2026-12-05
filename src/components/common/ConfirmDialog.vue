<script setup lang="ts">
interface Props {
  modelValue: boolean
  message: string
  confirmLabel?: string
  loading?: boolean
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'confirm'): void
}

withDefaults(defineProps<Props>(), { confirmLabel: '削除', loading: false })
const emit = defineEmits<Emits>()
</script>

<template>
  <v-dialog :model-value="modelValue" max-width="480" persistent @update:model-value="emit('update:modelValue', $event)">
    <v-card>
      <v-card-text class="pt-6">{{ message }}</v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn :disabled="loading" @click="emit('update:modelValue', false)">キャンセル</v-btn>
        <v-btn color="error" variant="flat" :loading="loading" @click="emit('confirm')">{{ confirmLabel }}</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

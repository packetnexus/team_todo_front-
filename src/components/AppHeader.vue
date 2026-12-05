<script setup lang="ts">
import { computed, watch } from 'vue'
import { useMembersQuery } from '../api/queries/memberQueries'
import { useActor } from '../composables/useActor'

interface NavLink {
  to: string
  label: string
}

interface Props {
  title: string
  link: NavLink
}

defineProps<Props>()

const { data: members } = useMembersQuery()
const { actorId, setActor, syncWithMembers } = useActor()

const memberItems = computed(() => (members.value ?? []).map((m) => ({ value: m.id, title: m.name })))

watch(members, (list) => {
  if (list) syncWithMembers(list)
}, { immediate: true })
</script>

<template>
  <v-app-bar color="primary" density="comfortable">
    <v-app-bar-title>{{ title }}</v-app-bar-title>
    <v-select
      :model-value="actorId"
      :items="memberItems"
      label="自分は誰か"
      density="compact"
      variant="solo-filled"
      hide-details
      clearable
      class="actor-select mr-4"
      @update:model-value="setActor($event ?? null)"
    />
    <v-btn :to="link.to" variant="text" prepend-icon="mdi-account-group">{{ link.label }}</v-btn>
  </v-app-bar>
</template>

<style scoped>
.actor-select {
  max-width: 240px;
}
</style>

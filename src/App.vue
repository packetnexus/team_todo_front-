<script setup lang="ts">
import { useToast } from './composables/useToast'

const { state } = useToast()
</script>

<template>
  <v-app>
    <RouterView />
    <v-snackbar v-model="state.visible" :color="state.color" :timeout="5000" location="top">
      {{ state.message }}
    </v-snackbar>
  </v-app>
</template>

<script setup lang="ts">
import AppHeader from '../components/AppHeader.vue'
</script>

<template>
  <AppHeader title="メンバー管理" :link="{ to: '/todos', label: 'TODO一覧' }" />
  <v-main>
    <v-container>
      <p>メンバー管理画面は未実装です。</p>
    </v-container>
  </v-main>
</template>

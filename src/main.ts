import { VueQueryPlugin } from '@tanstack/vue-query'
import { createApp } from 'vue'
import App from './App.vue'
import { vuetify } from './plugins/vuetify'
import { router } from './router'

createApp(App).use(vuetify).use(router).use(VueQueryPlugin).mount('#app')

import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { ja } from 'vuetify/locale'

export const vuetify = createVuetify({
  components,
  directives,
  locale: { locale: 'ja', fallback: 'ja', messages: { ja } },
})

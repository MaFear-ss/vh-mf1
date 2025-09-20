// plugins/vuetify.ts
import { defineNuxtPlugin } from '#app'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

// ถ้าใช้ไอคอน MDI ให้เปิดบรรทัดนี้และลงแพ็กเกจ @mdi/font ไว้ด้วย
// import '@mdi/font/css/materialdesignicons.css'

export default defineNuxtPlugin((nuxtApp) => {
  const vuetify = createVuetify({
    ssr: true,          // 👈 สำคัญสำหรับ Nuxt SSR
    components,
    directives,
    // defaults: {...}   // ถ้ามีค่าเริ่มต้นอยากตั้งเพิ่ม
  })
  nuxtApp.vueApp.use(vuetify)
})
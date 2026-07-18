import { createPinia } from 'pinia'
import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { appRouter } from './router/app-router'

const app = createApp(App)

app.use(createPinia())
app.use(appRouter)
app.mount('#app')

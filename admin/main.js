import { createApp } from 'vue'
import App from './Gate.vue'
import profile from '../docs/.vuepress/profile.json'
import './style.css'
document.title = '创作中心 · ' + profile.name
createApp(App).mount('#app')

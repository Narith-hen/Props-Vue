import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import Header from './Header.vue'
import Footer from './Footer.vue'


const app = createApp(App)
app.component('Header', Header)
app.component('Footer', Footer)

app.mount('#app')

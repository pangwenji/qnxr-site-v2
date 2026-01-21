import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from '@/routes/index'
import Antd from 'ant-design-vue'
import { Button } from 'ant-design-vue'
import 'ant-design-vue/dist/antd.css'
import svgIcon from '@/components/svgIcon/SvgIcon.vue'
import 'virtual:svg-icons-register'
const app = createApp(App)
app.use(Antd)
app.use(Button)
app.use(router)
app.component('svg-icon', svgIcon)
app.mount('#app')

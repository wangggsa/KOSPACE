import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import Iconsax from 'iconsax-vue'

import '@/assets/css/color.css'
import '@/assets/css/typography.css'

// Font Awesome setup
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

// Import icons
import { faEnvelope } from '@fortawesome/free-regular-svg-icons'
import { faGithub, faWhatsapp } from '@fortawesome/free-brands-svg-icons'

library.add(faEnvelope, faGithub, faWhatsapp)

const app = createApp(App)

app.component('font-awesome-icon', FontAwesomeIcon)

app.use(Iconsax)

app.use(router)
app.mount('#app')
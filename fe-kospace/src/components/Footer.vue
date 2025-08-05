<template>
  <footer class="px-36 py-10">
    <div>
      <!-- Main Footer Content -->
      <div class="flex flex-col md:flex-row justify-between items-center gap-6 mb-6">
        <!-- Logo Section -->
        <div class="flex-shrink-0">
          <h2 class="heading-2 text-teal-600">LOGO</h2>
        </div>

        <!-- Navigation Menu -->
        <nav class="flex flex-wrap justify-center gap-8">
          <a 
            v-for="link in navigationLinks" 
            :key="link.name"
            :href="link.href"
            class="button-text text-gray-700 hover:text-teal-600 transition-colors duration-200 font-medium"
          >
            {{ link.name }}
          </a>
        </nav>

        <!-- Contact & Social Section -->
        <div class="flex flex-col items-center md:items-end gap-3">
          <!-- Social Media Icons -->
          <div class="flex items-center gap-3">
            <a 
              v-for="social in socialLinks" 
              :key="social.name"
              :href="social.href"
              class="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors duration-200"
              :aria-label="social.name"
              target="_blank"
            >
              <font-awesome-icon :icon="social.icon" class="w-4 h-4 text-white" />
            </a>
          </div>

          <!-- Email Contact -->
          <div class="flex items-center gap-2 text-gray-700">
            <span class="text-sm">More information about developers.</span>
          </div>
        </div>
      </div>

      <!-- Copyright -->
      <div class="border-t border-gray-200 pt-4">
        <p class="text-gray-500 text-sm">© 2024 Lorem Ipsum</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

const navigationLinks = [
  { name: 'Beranda', href: '#' },
  { name: 'Aktivitas', href: '#' },
  { name: 'Keuangan', href: '#' },
  { name: 'Galeri', href: '#' }
]

const socialLinks = [
  { 
    name: 'WhatsApp', 
    href: 'https://wa.me/', 
    icon: ['fab', 'whatsapp'] 
  },
  { 
    name: 'GitHub', 
    href: 'https://github.com/', 
    icon: ['fab', 'github'] 
  },
  { 
    name: 'Email', 
    href: 'mailto:loremipsum@gmail.com', 
    icon: ['far', 'envelope'] 
  }
]
</script>
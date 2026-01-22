<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

interface Props {
  nombre: string
}

const props = defineProps<Props>()

const router = useRouter()
const route = useRoute()
const isMenuOpen = ref(false)
const isScrolled = ref(false)

const navigation = [
  { name: 'Inicio', path: '/', icon: 'pi-home' },
  { name: 'Proyectos', path: '/proyectos', icon: 'pi-briefcase' },
  { name: 'Habilidades', path: '/habilidades', icon: 'pi-star' },
  { name: 'Experiencia', path: '/experiencia', icon: 'pi-calendar' },
  { name: 'Contacto', path: '/contacto', icon: 'pi-envelope' }
]

const isActive = (path: string) => {
  return route.path === path
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header class="navbar navbar-scrolled">
    <nav class="nav-container">
      <router-link to="/" class="nav-logo" @click="closeMenu">
        <span class="logo-text">{{ nombre.split(' ')[0] }}</span>
        <span class="logo-dot">.</span>
      </router-link>

      <ul class="nav-menu">
        <li v-for="item in navigation" :key="item.path">
          <router-link 
            :to="item.path" 
            :class="['nav-link', { 'active': isActive(item.path) }]"
            @click="closeMenu"
          >
            <i :class="[item.icon, 'nav-icon']"></i>
            <span>{{ item.name }}</span>
          </router-link>
        </li>
      </ul>

      <button 
        class="nav-toggle" 
        @click="toggleMenu"
        :aria-label="isMenuOpen ? 'Cerrar menú' : 'Abrir menú'"
      >
        <i :class="[isMenuOpen ? 'pi pi-times' : 'pi pi-bars', 'toggle-icon']"></i>
      </button>

      <div :class="['nav-mobile', { 'nav-mobile-open': isMenuOpen }]">
        <ul class="mobile-menu">
          <li v-for="item in navigation" :key="item.path">
            <router-link 
              :to="item.path" 
              :class="['mobile-link', { 'active': isActive(item.path) }]"
              @click="closeMenu"
            >
              <i :class="[item.icon, 'mobile-icon']"></i>
              <span>{{ item.name }}</span>
            </router-link>
          </li>
        </ul>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: transparent;
  transition: all 0.3s ease;
  padding: 1rem 0;
}

.navbar-scrolled {
  background: #ffffff;
  backdrop-filter: none;
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
  padding: 0.75rem 0;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-logo {
  font-size: 1.75rem;
  font-weight: 700;
  text-decoration: none;
  color: white;
  transition: color 0.3s ease;
}

.navbar-scrolled .nav-logo {
  color: #1e293b;
}

.logo-dot {
  color: #3b82f6;
}

.nav-menu {
  display: flex;
  gap: 0.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.3s ease;
  font-weight: 500;
}

.navbar-scrolled .nav-link {
  color: #64748b;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

.navbar-scrolled .nav-link:hover {
  background: #f1f5f9;
  color: #1e293b;
}

.nav-link.active {
  background: #3b82f6;
  color: white;
}

.navbar-scrolled .nav-link.active {
  background: #3b82f6;
  color: white;
}

.nav-icon {
  font-size: 1rem;
  display: none;
}

.nav-toggle {
  display: none;
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.5rem;
}

.navbar-scrolled .nav-toggle {
  color: #1e293b;
}

.nav-mobile {
  display: none;
  position: fixed;
  top: 70px;
  left: 0;
  right: 0;
  background: white;
  padding: 1rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transform: translateY(-100%);
  opacity: 0;
  transition: all 0.3s ease;
}

.nav-mobile-open {
  transform: translateY(0);
  opacity: 1;
}

.mobile-menu {
  list-style: none;
  margin: 0;
  padding: 0;
}

.mobile-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  color: #1e293b;
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.3s ease;
  font-weight: 500;
}

.mobile-link:hover,
.mobile-link.active {
  background: #3b82f6;
  color: white;
}

.mobile-icon {
  font-size: 1.25rem;
}

/* Responsive */
@media (min-width: 769px) {
  .nav-icon {
    display: none;
  }
}

@media (max-width: 768px) {
  .nav-menu {
    display: none;
  }

  .nav-toggle {
    display: block;
  }

  .nav-mobile {
    display: block;
  }

  .nav-logo {
    font-size: 1.5rem;
  }
}
</style>


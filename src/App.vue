<script setup lang="ts">
import NavBar from '@/components/NavBar.vue'
import { ref } from 'vue'
import Toast from 'primevue/toast'
import type { PortfolioData } from '@/types'
import portfolioData from '@/data/portfolio.json'

const data = ref<PortfolioData>(portfolioData as PortfolioData)
</script>

<template>
  <div class="app-container">
    <Toast position="top-right" />
    
    <NavBar :nombre="data.sobreMi.nombre" />
    
    <main class="main-content">
      <RouterView :key="$route.fullPath" />
    </main>
    
    <footer class="footer">
      <div class="footer-content">
        <p>&copy; {{ new Date().getFullYear() }} {{ data.sobreMi.nombre }}. Todos los derechos reservados.</p>
        <div class="footer-social">
          <a :href="data.sobreMi.redesSociales.github" target="_blank" rel="noopener noreferrer">
            <i class="pi pi-github"></i>
          </a>
          <a :href="data.sobreMi.redesSociales.linkedin" target="_blank" rel="noopener noreferrer">
            <i class="pi pi-linkedin"></i>
          </a>
          <a :href="`mailto:${data.sobreMi.redesSociales.email}`">
            <i class="pi pi-envelope"></i>
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  padding-top: 80px;
}

.footer {
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  color: white;
  padding: 2rem;
  margin-top: auto;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.footer-content p {
  margin: 0;
  opacity: 0.9;
}

.footer-social {
  display: flex;
  gap: 1rem;
}

.footer-social a {
  color: white;
  font-size: 1.5rem;
  transition: all 0.3s ease;
  opacity: 0.8;
}

.footer-social a:hover {
  opacity: 1;
  transform: translateY(-3px);
}

@media (max-width: 768px) {
  .footer-content {
    flex-direction: column;
    text-align: center;
  }
}
</style>


<script setup lang="ts">
import { computed } from 'vue'
import type { Proyecto } from '@/types'
import TarjetaProyecto from './TarjetaProyecto.vue'
import portfolioData from '@/data/portfolio.json'

const proyectos: Proyecto[] = portfolioData.proyectos as Proyecto[]

const proyectosDestacados = computed(() => proyectos.slice(0, 2))
const otrosProyectos = computed(() => proyectos.slice(2))

const webProjects = computed(() => proyectos.filter(p => 
  p.technologies.some(t => ['Vue.js', 'React', 'Angular', 'Node.js'].includes(t))
))
</script>

<template>
  <section class="proyectos-section">
    <div class="container">
      <div class="section-header">
        <span class="section-badge">Trabajos Destacados</span>
        <h2 class="section-title">Mis Proyectos</h2>
        <p class="section-description">
          Una selección de mis proyectos más recientes e interesantes
        </p>
      </div>

      <div class="proyectos-grid">
        <TarjetaProyecto 
          v-for="proyecto in proyectos" 
          :key="proyecto.id" 
          :proyecto="proyecto"
          class="proyecto-card"
        />
      </div>

      <div class="cta-container">
        <p class="cta-text">¿Te interesa ver más proyectos?</p>
        <a 
          href="https://github.com/josemanuel" 
          target="_blank" 
          rel="noopener noreferrer"
          class="btn btn-github"
        >
          <i class="pi pi-github"></i>
          Ver más en GitHub
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.proyectos-section {
  background: #f8fafc;
  padding: 6rem 0;
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-badge {
  display: inline-block;
  padding: 0.5rem 1rem;
  background: #eff6ff;
  color: #3b82f6;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.875rem;
  margin-bottom: 1rem;
}

.section-title {
  margin: 0 0 1rem 0;
  font-size: 3rem;
  font-weight: 800;
  color: #1e293b;
}

.section-description {
  margin: 0;
  font-size: 1.125rem;
  color: #64748b;
  max-width: 600px;
  margin: 0 auto;
}

.proyectos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.proyecto-card {
  animation: fadeInUp 0.6s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.proyecto-card:nth-child(1) { animation-delay: 0.1s; }
.proyecto-card:nth-child(2) { animation-delay: 0.2s; }
.proyecto-card:nth-child(3) { animation-delay: 0.3s; }
.proyecto-card:nth-child(4) { animation-delay: 0.4s; }
.proyecto-card:nth-child(5) { animation-delay: 0.5s; }
.proyecto-card:nth-child(6) { animation-delay: 0.6s; }

.cta-container {
  text-align: center;
  padding: 3rem;
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.cta-text {
  font-size: 1.25rem;
  color: #64748b;
  margin: 0 0 1.5rem 0;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  transition: all 0.3s ease;
  cursor: pointer;
  border: none;
}

.btn-github {
  background: #1e293b;
  color: white;
}

.btn-github:hover {
  background: #334155;
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(30, 41, 59, 0.3);
}

/* Responsive */
@media (max-width: 768px) {
  .proyectos-section {
    padding: 4rem 0;
  }

  .section-title {
    font-size: 2rem;
  }

  .proyectos-grid {
    grid-template-columns: 1fr;
  }

  .cta-container {
    padding: 2rem;
  }
}
</style>


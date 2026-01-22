<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Habilidad } from '@/types'
import TarjetaHabilidad from './TarjetaHabilidad.vue'
import portfolioData from '@/data/portfolio.json'

const habilidades: Habilidad[] = portfolioData.habilidades as Habilidad[]

const categorias = ['todas', 'frontend', 'backend', 'tools', 'soft-skills']
const categoriaSeleccionada = ref('todas')

const habilidadesFiltradas = computed(() => {
  if (categoriaSeleccionada.value === 'todas') {
    return habilidades
  }
  return habilidades.filter(h => h.category === categoriaSeleccionada.value)
})

const contarPorCategoria = (cat: string) => {
  if (cat === 'todas') return habilidades.length
  return habilidades.filter(h => h.category === cat).length
}

const seleccionarCategoria = (cat: string) => {
  categoriaSeleccionada.value = cat
}
</script>

<template>
  <section class="habilidades-section">
    <div class="container">
      <div class="section-header">
        <span class="section-badge">Lo que sé hacer</span>
        <h2 class="section-title">Habilidades y Tecnologías</h2>
        <p class="section-description">
          Un conjunto de habilidades técnicas y blandas que he desarrollado a lo largo de mi carrera profesional
        </p>
      </div>

      <div class="category-filters">
        <button 
          v-for="cat in categorias" 
          :key="cat"
          :class="['filter-btn', { 'active': categoriaSeleccionada === cat }]"
          @click="seleccionarCategoria(cat)"
        >
          <span class="filter-label">{{ cat === 'todas' ? 'Todas' : cat }}</span>
          <span class="filter-count">{{ contarPorCategoria(cat) }}</span>
        </button>
      </div>

      <div class="habilidades-grid">
        <TarjetaHabilidad 
          v-for="habilidad in habilidadesFiltradas" 
          :key="habilidad.id" 
          :habilidad="habilidad"
          class="habilidad-card"
        />
      </div>

      <div class="habilidades-stats">
        <div class="stat-item">
          <div class="stat-icon frontend">
            <i class="pi pi-desktop"></i>
          </div>
          <div class="stat-info">
            <span class="stat-number">{{ contarPorCategoria('frontend') }}</span>
            <span class="stat-label">Frontend</span>
          </div>
        </div>
        <div class="stat-item">
          <div class="stat-icon backend">
            <i class="pi pi-server"></i>
          </div>
          <div class="stat-info">
            <span class="stat-number">{{ contarPorCategoria('backend') }}</span>
            <span class="stat-label">Backend</span>
          </div>
        </div>
        <div class="stat-item">
          <div class="stat-icon tools">
            <i class="pi pi-wrench"></i>
          </div>
          <div class="stat-info">
            <span class="stat-number">{{ contarPorCategoria('tools') }}</span>
            <span class="stat-label">Herramientas</span>
          </div>
        </div>
        <div class="stat-item">
          <div class="stat-icon soft">
            <i class="pi pi-users"></i>
          </div>
          <div class="stat-info">
            <span class="stat-number">{{ contarPorCategoria('soft-skills') }}</span>
            <span class="stat-label">Soft Skills</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.habilidades-section {
  background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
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
  margin-bottom: 3rem;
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

/* Filtros */
.category-filters {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}

.filter-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: white;
  border: 2px solid #e2e8f0;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 600;
  color: #64748b;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: capitalize;
}

.filter-btn:hover {
  border-color: #3b82f6;
  color: #3b82f6;
}

.filter-btn.active {
  background: #3b82f6;
  border-color: #3b82f6;
  color: white;
}

.filter-count {
  padding: 0.15rem 0.5rem;
  background: rgba(0, 0, 0, 0.1);
  border-radius: 10px;
  font-size: 0.75rem;
}

.filter-btn.active .filter-count {
  background: rgba(255, 255, 255, 0.2);
}

/* Grid */
.habilidades-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 4rem;
}

.habilidad-card {
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Stats */
.habilidades-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  padding: 2rem;
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  border-radius: 20px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.stat-icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.stat-icon.frontend {
  background: rgba(59, 130, 246, 0.2);
  color: #60a5fa;
}

.stat-icon.backend {
  background: rgba(16, 185, 129, 0.2);
  color: #34d399;
}

.stat-icon.tools {
  background: rgba(245, 158, 11, 0.2);
  color: #fbbf24;
}

.stat-icon.soft {
  background: rgba(139, 92, 246, 0.2);
  color: #a78bfa;
}

.stat-number {
  display: block;
  font-size: 2rem;
  font-weight: 800;
  color: white;
}

.stat-label {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.7);
}

/* Responsive */
@media (max-width: 968px) {
  .habilidades-stats {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .habilidades-section {
    padding: 4rem 0;
  }

  .section-title {
    font-size: 2rem;
  }

  .habilidades-grid {
    grid-template-columns: 1fr;
  }

  .category-filters {
    gap: 0.5rem;
  }

  .filter-btn {
    padding: 0.5rem 1rem;
    font-size: 0.8rem;
  }
}

@media (max-width: 480px) {
  .habilidades-stats {
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    padding: 1.5rem;
  }

  .stat-item {
    flex-direction: column;
    text-align: center;
  }

  .stat-number {
    font-size: 1.5rem;
  }
}
</style>


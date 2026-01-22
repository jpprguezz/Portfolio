<script setup lang="ts">
import { ref } from 'vue'
import type { Experiencia } from '@/types'
import portfolioData from '@/data/portfolio.json'

const experiencia: Experiencia[] = portfolioData.experiencia as Experiencia[]
const sobreMi = portfolioData.sobreMi

const showDownloadConfirmation = ref(false)

const descargarCV = () => {
  showDownloadConfirmation.value = true
  
  setTimeout(() => {
    showDownloadConfirmation.value = false
  }, 3000)
}

const formatearFecha = (fecha: string) => {
  return fecha
}
</script>

<template>
  <section class="experiencia-section">
    <div class="container">
      <div class="section-header">
        <span class="section-badge">Mi Trayectoria</span>
        <h2 class="section-title">Experiencia Profesional</h2>
        <p class="section-description">
          Un recorrido por mi carrera profesional y los proyectos en los que he tenido el privilegio de participar
        </p>
      </div>

      <div class="timeline">
        <article 
          v-for="(exp, index) in experiencia" 
          :key="exp.id"
          class="timeline-item"
          :class="{ 'timeline-item-left': index % 2 === 0, 'timeline-item-right': index % 2 !== 0 }"
        >
          <div class="timeline-marker">
            <div class="marker-dot"></div>
            <div class="marker-line"></div>
          </div>
          
          <div class="timeline-content">
            <div class="experiencia-card">
              <div class="card-header">
                <div class="empresa-logo" v-if="exp.logo">
                  <img :src="exp.logo" :alt="exp.empresa" />
                </div>
                <div class="empresa-logo placeholder" v-else>
                  <i class="pi pi-building"></i>
                </div>
                <div class="empresa-info">
                  <span class="empresa-fecha">
                    <i class="pi pi-calendar"></i>
                    {{ exp.fecha }}
                  </span>
                </div>
              </div>
              
              <div class="card-body">
                <h3 class="card-posicion">{{ exp.posicion }}</h3>
                <h4 class="card-empresa">{{ exp.empresa }}</h4>
                <p class="card-descripcion">{{ exp.descripcion }}</p>
                
                <div class="card-tecnologias" v-if="exp.tecnologias && exp.tecnologias.length">
                  <span 
                    v-for="tech in exp.tecnologias" 
                    :key="tech"
                    class="tech-tag"
                  >
                    {{ tech }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>

      <div class="cv-section">
        <div class="cv-card">
          <div class="cv-icon">
            <i class="pi pi-file-pdf"></i>
          </div>
          <div class="cv-info">
            <p>Obtén una versión detallada de mi trayectoria profesional, educación y referencias</p>
          </div>
          <button class="btn btn-download" @click="descargarCV">
            <i class="pi pi-download"></i>
            Descargar PDF
          </button>
        </div>
      </div>

      <div v-if="showDownloadConfirmation" class="download-toast">
        <i class="pi pi-check-circle"></i>
        <span>¡CV descargado exitosamente!</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.experiencia-section {
  background: #f8fafc;
  padding: 6rem 0;
  min-height: 100vh;
}

.container {
  max-width: 1000px;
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

/* Timeline */
.timeline {
  position: relative;
  padding: 2rem 0;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: 0;
  bottom: 0;
  width: 3px;
  background: linear-gradient(to bottom, #3b82f6, #10b981);
  border-radius: 3px;
}

.timeline-item {
  display: flex;
  justify-content: flex-end;
  padding-right: calc(50% + 30px);
  position: relative;
  margin-bottom: 3rem;
}

.timeline-item:last-child {
  margin-bottom: 0;
}

.timeline-item.timeline-item-right {
  justify-content: flex-start;
  padding-right: 0;
  padding-left: calc(50% + 30px);
}

.timeline-marker {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
}

.marker-dot {
  width: 20px;
  height: 20px;
  background: white;
  border: 4px solid #3b82f6;
  border-radius: 50%;
  z-index: 1;
  flex-shrink: 0;
}

.marker-line {
  width: 3px;
  flex: 1;
  background: linear-gradient(to bottom, #3b82f6, rgba(59, 130, 246, 0.2));
  margin-top: 4px;
}

.timeline-item:last-child .marker-line {
  display: none;
}

.timeline-content {
  width: 100%;
}

.experiencia-card {
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.experiencia-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 40px rgba(59, 130, 246, 0.12);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e2e8f0;
}

.empresa-logo {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: #f1f5f9;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.empresa-logo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.empresa-logo.placeholder {
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  color: white;
  font-size: 1.5rem;
}

.empresa-info {
  flex: 1;
}

.empresa-fecha {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.75rem;
  background: #eff6ff;
  color: #3b82f6;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
}

.empresa-fecha i {
  font-size: 0.75rem;
}

.card-body {
  padding: 0.5rem 0;
}

.card-posicion {
  margin: 0 0 0.25rem 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: #1e293b;
}

.card-empresa {
  margin: 0 0 1rem 0;
  font-size: 1rem;
  font-weight: 500;
  color: #3b82f6;
}

.card-descripcion {
  margin: 0 0 1rem 0;
  color: #64748b;
  line-height: 1.7;
}

.card-tecnologias {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tech-tag {
  padding: 0.25rem 0.75rem;
  background: #f1f5f9;
  color: #475569;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
}

/* CV Section */
.cv-section {
  margin-top: 4rem;
}

.cv-card {
  display: flex;
  align-items: center;
  gap: 2rem;
  padding: 2rem;
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  border-radius: 20px;
  color: white;
}

.cv-icon {
  width: 80px;
  height: 80px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.cv-icon i {
  font-size: 2.5rem;
}

.cv-info {
  flex: 1;
}

.cv-info h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1.5rem;
  font-weight: 700;
}

.cv-info p {
  margin: 0;
  opacity: 0.8;
  line-height: 1.6;
}

.btn-download {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 2rem;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.btn-download:hover {
  background: #2563eb;
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(59, 130, 246, 0.3);
}

/* Toast */
.download-toast {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.5rem;
  background: #10b981;
  color: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(16, 185, 129, 0.3);
  animation: slideIn 0.3s ease-out;
  z-index: 1000;
}

.download-toast i {
  font-size: 1.25rem;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive */
@media (max-width: 768px) {
  .experiencia-section {
    padding: 4rem 0;
  }

  .section-title {
    font-size: 2rem;
  }

  .timeline::before {
    left: 20px;
  }

  .timeline-item,
  .timeline-item.timeline-item-right {
    padding-left: 60px;
    padding-right: 0;
    justify-content: flex-start;
  }

  .timeline-marker {
    left: 20px;
  }

  .cv-card {
    flex-direction: column;
    text-align: center;
    gap: 1.5rem;
  }

  .btn-download {
    width: 100%;
    justify-content: center;
  }
}
</style>


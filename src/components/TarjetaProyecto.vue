<script setup lang="ts">
import { computed } from 'vue'
import type { Proyecto } from '@/types'

interface Props {
  proyecto: Proyecto
}

const props = defineProps<Props>()

const hasDemo = computed(() => !!props.proyecto.demo || !!props.proyecto.link)
const demoLink = computed(() => props.proyecto.demo || props.proyecto.link)
</script>

<template>
  <article class="tarjeta-proyecto">
    <div class="proyecto-imagen">
      <img 
        v-if="proyecto.image" 
        :src="proyecto.image" 
        :alt="proyecto.title"
        loading="lazy"
      />
      <div v-else class="imagen-placeholder">
        <i class="pi pi-image"></i>
      </div>
      <div class="proyecto-overlay">
        <a 
          :href="demoLink" 
          target="_blank" 
          rel="noopener noreferrer"
          class="overlay-btn"
        >
          <i class="pi pi-external-link"></i>
          Ver Proyecto
        </a>
      </div>
    </div>
    
    <div class="proyecto-contenido">
      <h3 class="proyecto-titulo">{{ proyecto.title }}</h3>
      <p class="proyecto-descripcion">{{ proyecto.description }}</p>
      
      <div class="proyecto-tecnologias">
        <span 
          v-for="tech in proyecto.technologies" 
          :key="tech"
          class="tech-tag"
        >
          {{ tech }}
        </span>
      </div>
      
      <div class="proyecto-enlaces">
        <a 
          v-if="proyecto.github"
          :href="proyecto.github"
          target="_blank"
          rel="noopener noreferrer"
          class="enlace github"
        >
          <i class="pi pi-github"></i>
          GitHub
        </a>
        <a 
          :href="demoLink"
          target="_blank"
          rel="noopener noreferrer"
          class="enlace demo"
        >
          <i class="pi pi-external-link"></i>
          Demo
        </a>
      </div>
    </div>
  </article>
</template>

<style scoped>
.tarjeta-proyecto {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.tarjeta-proyecto:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 40px rgba(59, 130, 246, 0.15);
}

.proyecto-imagen {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.proyecto-imagen img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.tarjeta-proyecto:hover .proyecto-imagen img {
  transform: scale(1.1);
}

.imagen-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.imagen-placeholder i {
  font-size: 3rem;
  color: #94a3b8;
}

.proyecto-overlay {
  position: absolute;
  inset: 0;
  background: rgba(30, 41, 59, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.tarjeta-proyecto:hover .proyecto-overlay {
  opacity: 1;
}

.overlay-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: #3b82f6;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.overlay-btn:hover {
  background: #2563eb;
  transform: scale(1.05);
}

.proyecto-contenido {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.proyecto-titulo {
  margin: 0 0 0.75rem 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: #1e293b;
}

.proyecto-descripcion {
  margin: 0 0 1rem 0;
  color: #64748b;
  line-height: 1.6;
  flex: 1;
}

.proyecto-tecnologias {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.tech-tag {
  padding: 0.25rem 0.75rem;
  background: #eff6ff;
  color: #3b82f6;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
}

.proyecto-enlaces {
  display: flex;
  gap: 1rem;
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid #e2e8f0;
}

.enlace {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 600;
  transition: all 0.3s ease;
}

.enlace.github {
  color: #1e293b;
}

.enlace.github:hover {
  color: #3b82f6;
}

.enlace.demo {
  color: #3b82f6;
}

.enlace.demo:hover {
  color: #1d4ed8;
}
</style>


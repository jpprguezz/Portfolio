<script setup lang="ts">
import { computed } from 'vue'
import type { Habilidad } from '@/types'

interface Props {
  habilidad: Habilidad
}

const props = defineProps<Props>()

const nivelColor = computed(() => {
  if (props.habilidad.level >= 90) return '#10b981'
  if (props.habilidad.level >= 75) return '#3b82f6'
  if (props.habilidad.level >= 60) return '#f59e0b'
  return '#ef4444'
})

const nivelLabel = computed(() => {
  if (props.habilidad.level >= 90) return 'Experto'
  if (props.habilidad.level >= 75) return 'Avanzado'
  if (props.habilidad.level >= 60) return 'Intermedio'
  return 'Básico'
})

const categoryIcon = computed(() => {
  switch (props.habilidad.category) {
    case 'frontend': return 'pi pi-desktop'
    case 'backend': return 'pi pi-server'
    case 'tools': return 'pi pi-wrench'
    case 'soft-skills': return 'pi pi-users'
    default: return 'pi pi-star'
  }
})
</script>

<template>
  <article class="tarjeta-habilidad">
    <div class="habilidad-header">
      <div class="habilidad-logo">
        <img 
          v-if="habilidad.logo" 
          :src="habilidad.logo" 
          :alt="habilidad.name"
          loading="lazy"
        />
        <i v-else :class="[categoryIcon, 'logo-icon']"></i>
      </div>
      <div class="habilidad-info">
        <h3 class="habilidad-nombre">{{ habilidad.name }}</h3>
        <span class="habilidad-categoria">
          <i :class="[categoryIcon, 'categoria-icon']"></i>
          {{ habilidad.category }}
        </span>
      </div>
    </div>
    
    <p class="habilidad-descripcion">{{ habilidad.description }}</p>
    
    <div class="habilidad-nivel">
      <div class="nivel-header">
        <span class="nivel-label">Nivel</span>
        <span class="nivel-valor">{{ habilidad.level }}%</span>
      </div>
      <div class="nivel-barra">
        <div 
          class="nivel-progreso"
          :style="{ 
            width: `${habilidad.level}%`,
            backgroundColor: nivelColor
          }"
        ></div>
      </div>
      <span 
        class="nivel-badge"
        :style="{ backgroundColor: nivelColor }"
      >
        {{ nivelLabel }}
      </span>
    </div>
  </article>
</template>

<style scoped>
.tarjeta-habilidad {
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.tarjeta-habilidad:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 40px rgba(59, 130, 246, 0.12);
}

.habilidad-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.habilidad-logo {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
}

.habilidad-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 8px;
}

.logo-icon {
  font-size: 1.75rem;
  color: #3b82f6;
}

.habilidad-info {
  flex: 1;
  min-width: 0;
}

.habilidad-nombre {
  margin: 0 0 0.25rem 0;
  font-size: 1.125rem;
  font-weight: 700;
  color: #1e293b;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.habilidad-categoria {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.75rem;
  color: #64748b;
  text-transform: capitalize;
}

.categoria-icon {
  font-size: 0.75rem;
}

.habilidad-descripcion {
  margin: 0 0 1.25rem 0;
  color: #64748b;
  line-height: 1.6;
  font-size: 0.9rem;
  flex: 1;
}

.habilidad-nivel {
  margin-top: auto;
}

.nivel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.nivel-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.nivel-valor {
  font-size: 0.875rem;
  font-weight: 700;
  color: #1e293b;
}

.nivel-barra {
  height: 8px;
  background: #e2e8f0;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 0.75rem;
}

.nivel-progreso {
  height: 100%;
  border-radius: 4px;
  transition: width 1s ease-out;
}

.nivel-badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  color: white;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
</style>


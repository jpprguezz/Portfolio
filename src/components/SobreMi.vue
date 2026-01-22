<script setup lang="ts">
import { onMounted } from 'vue'
import type { SobreMi } from '@/types'
import portfolioData from '@/data/portfolio.json'

const sobreMi: SobreMi = portfolioData.sobreMi as SobreMi

onMounted(() => {
})
</script>

<template>
  <section class="sobre-mi-section">
    <div class="container">
      <div class="sobre-mi-content">
        <div class="perfil-container">
          <div class="perfil-imagen-wrapper">
            <img 
              :src="sobreMi.foto" 
              :alt="sobreMi.nombre"
              class="perfil-imagen"
            />
            <div class="perfil-decoration"></div>
          </div>
          <div class="perfil-badge">
            <i class="pi pi-check-circle"></i>
            <span>Disponible para trabajar</span>
          </div>
        </div>
        
        <div class="info-container">
          <div class="info-header">
            <span class="saludo">¡Hola!</span>
            <h1 class="nombre">{{ sobreMi.nombre }}</h1>
            <h2 class="titulo">{{ sobreMi.titulo }}</h2>
          </div>
          
          <p class="descripcion">{{ sobreMi.descripcion }}</p>
          
          <div class="redes-sociales">
            <a 
              v-if="sobreMi.redesSociales.github"
              :href="sobreMi.redesSociales.github"
              target="_blank"
              rel="noopener noreferrer"
              class="social-btn github"
              aria-label="GitHub"
            >
              <i class="pi pi-github"></i>
            </a>
            <a 
              v-if="sobreMi.redesSociales.linkedin"
              :href="sobreMi.redesSociales.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="social-btn linkedin"
              aria-label="LinkedIn"
            >
              <i class="pi pi-linkedin"></i>
            </a>
            <a 
              v-if="sobreMi.redesSociales.email"
              :href="`mailto:${sobreMi.redesSociales.email}`"
              class="social-btn email"
              aria-label="Email"
            >
              <i class="pi pi-envelope"></i>
            </a>
          </div>
          

          <div class="acciones">
            <a :href="sobreMi.cvUrl" download class="btn btn-primary">
              <i class="pi pi-download"></i>
              Descarga mi CV completo
            </a>
            <router-link to="/contacto" class="btn btn-secondary">
              <i class="pi pi-send"></i>
              Contactar
            </router-link>
          </div>

        </div>
      </div>
      
      <div class="stats-container">
        <div class="stat-item">
          <span class="stat-number">3+</span>
          <span class="stat-label">Años de experiencia</span>
        </div>
        <div class="stat-item">
          <span class="stat-number">5+</span>
          <span class="stat-label">Proyectos completados</span>
        </div>
        <div class="stat-item">
          <span class="stat-number">100%</span>
          <span class="stat-label">Compromiso</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sobre-mi-section {
  min-height: 100vh;
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
  padding: 4rem 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.sobre-mi-content {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 4rem;
  align-items: center;
  margin-bottom: 4rem;
}

/* Foto de perfil */
.perfil-container {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.perfil-imagen-wrapper {
  position: relative;
  margin-bottom: 1.5rem;
}

.perfil-imagen {
  width: 280px;
  height: 280px;
  border-radius: 50%;
  object-fit: cover;
  border: 6px solid white;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  position: relative;
  z-index: 1;
}

.perfil-decoration {
  position: absolute;
  top: -4px;
  left: -4px;
  right: -4px;
  bottom: -4px;
  border: 3px dashed #3b82f6;
  border-radius: 50%;
  z-index: 0;
  animation: rotate 20s linear infinite;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.perfil-badge {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.875rem;
}

.perfil-badge i {
  font-size: 1rem;
}

/* Información */
.info-container {
  padding: 1rem 0;
}

.info-header {
  margin-bottom: 1.5rem;
}

.saludo {
  display: inline-block;
  padding: 0.5rem 1rem;
  background: #eff6ff;
  color: #3b82f6;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.875rem;
  margin-bottom: 1rem;
}

.nombre {
  margin: 0 0 0.5rem 0;
  font-size: 3rem;
  font-weight: 800;
  color: #1e293b;
  line-height: 1.2;
}

.titulo {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 500;
  color: #3b82f6;
}

.descripcion {
  font-size: 1.125rem;
  line-height: 1.8;
  color: #64748b;
  margin-bottom: 2rem;
}

.redes-sociales {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.social-btn {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  transition: all 0.3s ease;
  text-decoration: none;
}

.social-btn.github {
  background: #1e293b;
  color: white;
}

.social-btn.github:hover {
  background: #334155;
  transform: translateY(-3px);
}

.social-btn.linkedin {
  background: #0a66c2;
  color: white;
}

.social-btn.linkedin:hover {
  background: #004182;
  transform: translateY(-3px);
}

.social-btn.email {
  background: #3b82f6;
  color: white;
}

.social-btn.email:hover {
  background: #2563eb;
  transform: translateY(-3px);
}

.acciones {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  transition: all 0.3s ease;
  cursor: pointer;
  border: none;
}

.btn-primary {
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  color: white;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(59, 130, 246, 0.3);
}

.btn-secondary {
  background: white;
  color: #1e293b;
  border: 2px solid #e2e8f0;
}

.btn-secondary:hover {
  border-color: #3b82f6;
  color: #3b82f6;
  transform: translateY(-2px);
}

/* Stats */
.stats-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  padding: 2rem;
  background: white;
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.stat-item {
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 2.5rem;
  font-weight: 800;
  color: #3b82f6;
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 0.875rem;
  color: #64748b;
  font-weight: 500;
}

/* Responsive */
@media (max-width: 968px) {
  .sobre-mi-content {
    grid-template-columns: 1fr;
    gap: 3rem;
    text-align: center;
  }

  .perfil-container {
    order: -1;
  }

  .perfil-imagen {
    width: 200px;
    height: 200px;
  }

  .redes-sociales {
    justify-content: center;
  }

  .acciones {
    justify-content: center;
  }

  .stats-container {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 576px) {
  .nombre {
    font-size: 2rem;
  }

  .titulo {
    font-size: 1.25rem;
  }

  .stats-container {
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
  }

  .stat-number {
    font-size: 2rem;
  }
}
</style>


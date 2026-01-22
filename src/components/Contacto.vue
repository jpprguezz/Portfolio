<script setup lang="ts">
import { ref } from 'vue'
import { useToast } from 'primevue/usetoast'
import portfolioData from '@/data/portfolio.json'

const toast = useToast()
const contacto = portfolioData.contacto

const formData = ref({
  nombre: '',
  email: '',
  asunto: '',
  mensaje: ''
})

const errores = ref({
  nombre: '',
  email: '',
  asunto: '',
  mensaje: ''
})

const isEnviando = ref(false)
const isEnviado = ref(false)

const validarEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

const validarFormulario = (): boolean => {
  let valido = true
  errores.value = {
    nombre: '',
    email: '',
    asunto: '',
    mensaje: ''
  }

  if (!formData.value.nombre.trim()) {
    errores.value.nombre = 'El nombre es obligatorio'
    valido = false
  }

  if (!formData.value.email.trim()) {
    errores.value.email = 'El email es obligatorio'
    valido = false
  } else if (!validarEmail(formData.value.email)) {
    errores.value.email = 'Por favor, introduce un email válido'
    valido = false
  }

  if (!formData.value.asunto.trim()) {
    errores.value.asunto = 'El asunto es obligatorio'
    valido = false
  }

  if (!formData.value.mensaje.trim()) {
    errores.value.mensaje = 'El mensaje es obligatorio'
    valido = false
  } else if (formData.value.mensaje.length < 10) {
    errores.value.mensaje = 'El mensaje debe tener al menos 10 caracteres'
    valido = false
  }

  return valido
}

const enviarMensaje = async () => {
  if (!validarFormulario()) {
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: 'Por favor, corrige los errores del formulario',
      life: 3000
    })
    return
  }

  isEnviando.value = true

  await new Promise(resolve => setTimeout(resolve, 2000))

  isEnviando.value = false
  isEnviado.value = true

  toast.add({
    severity: 'success',
    summary: '¡Mensaje enviado!',
    detail: 'Gracias por contactarme. Te responderé lo antes posible.',
    life: 5000
  })

  formData.value = {
    nombre: '',
    email: '',
    asunto: '',
    mensaje: ''
  }

  setTimeout(() => {
    isEnviado.value = false
  }, 5000)
}

const copiarEmail = () => {
  navigator.clipboard.writeText(contacto.email)
  toast.add({
    severity: 'success',
    summary: '¡Email copiado!',
    detail: 'El email ha sido copiado al portapapeles',
    life: 2000
  })
}
</script>

<template>
  <section class="contacto-section">
    <div class="container">
      <div class="section-header">
        <span class="section-badge">¿Hablamos?</span>
        <h2 class="section-title">Contacto</h2>
        <p class="section-description">
          ¿Tienes un proyecto en mente o simplemente quieres saludar? No dudes en escribirme
        </p>
      </div>

      <div class="contacto-grid">
        <div class="contacto-info">
          <div class="info-card">
            <h3 class="info-title">Información de contacto</h3>
            
            <div class="info-items">
              <div class="info-item" @click="copiarEmail">
                <div class="item-icon email">
                  <i class="pi pi-envelope"></i>
                </div>
                <div class="item-content">
                  <span class="item-label">Email</span>
                  <span class="item-value">{{ contacto.email }}</span>
                  <span class="item-hint">Haz clic para copiar</span>
                </div>
                <div class="item-action">
                  <i class="pi pi-copy"></i>
                </div>
              </div>
              
              <div class="info-item">
                <div class="item-icon location">
                  <i class="pi pi-map-marker"></i>
                </div>
                <div class="item-content">
                  <span class="item-label">Ubicación</span>
                  <span class="item-value">{{ contacto.ubicacion || 'Tenerife, Islas Canariasa, España' }}</span>
                </div>
              </div>
              
              <div class="info-item">
                <div class="item-icon github">
                  <i class="pi pi-github"></i>
                </div>
                <div class="item-content">
                  <span class="item-label">GitHub</span>
                  <a :href="contacto.github" target="_blank" rel="noopener noreferrer" class="item-link">
                    {{ contacto.github.replace('https://', '') }}
                  </a>
                </div>
                <div class="item-action">
                  <i class="pi pi-external-link"></i>
                </div>
              </div>
              
              <div class="info-item">
                <div class="item-icon linkedin">
                  <i class="pi pi-linkedin"></i>
                </div>
                <div class="item-content">
                  <span class="item-label">LinkedIn</span>
                  <a :href="contacto.linkedin" target="_blank" rel="noopener noreferrer" class="item-link">
                    {{ contacto.linkedin.replace('https://', '') }}
                  </a>
                </div>
                <div class="item-action">
                  <i class="pi pi-external-link"></i>
                </div>
              </div>
            </div>
            
            <div class="disponibilidad">
              <div class="status-dot"></div>
              <span>Disponible para nuevos proyectos</span>
            </div>
          </div>
        </div>

        <div class="contacto-form">
          <form @submit.prevent="enviarMensaje" class="form-container">
            <h3 class="form-title">Envíame un mensaje</h3>
            
            <div v-if="isEnviado" class="success-message">
              <i class="pi pi-check-circle"></i>
              <span>¡Mensaje enviado correctamente!</span>
            </div>
            
            <div class="form-grid">
              <div class="form-group">
                <label for="nombre">Nombre <span class="required">*</span></label>
                <input 
                  id="nombre"
                  v-model="formData.nombre"
                  type="text"
                  placeholder="Tu nombre"
                  :class="{ 'error': errores.nombre }"
                />
                <span v-if="errores.nombre" class="error-message">{{ errores.nombre }}</span>
              </div>
              
              <div class="form-group">
                <label for="email">Email <span class="required">*</span></label>
                <input 
                  id="email"
                  v-model="formData.email"
                  type="email"
                  placeholder="tu@email.com"
                  :class="{ 'error': errores.email }"
                />
                <span v-if="errores.email" class="error-message">{{ errores.email }}</span>
              </div>
            </div>
            
            <div class="form-group">
              <label for="asunto">Asunto <span class="required">*</span></label>
              <input 
                id="asunto"
                v-model="formData.asunto"
                type="text"
                placeholder="¿De qué quieres hablar?"
                :class="{ 'error': errores.asunto }"
              />
              <span v-if="errores.asunto" class="error-message">{{ errores.asunto }}</span>
            </div>
            
            <div class="form-group">
              <label for="mensaje">Mensaje <span class="required">*</span></label>
              <textarea 
                id="mensaje"
                v-model="formData.mensaje"
                placeholder="Cuéntame más detalles sobre tu proyecto o consulta..."
                rows="5"
                :class="{ 'error': errores.mensaje }"
              ></textarea>
              <span v-if="errores.mensaje" class="error-message">{{ errores.mensaje }}</span>
            </div>
            
            <button 
              type="submit" 
              class="btn-submit"
              :disabled="isEnviando"
            >
              <span v-if="isEnviando" class="loading">
                <i class="pi pi-spin pi-spinner"></i>
                Enviando...
              </span>
              <span v-else>
                <i class="pi pi-send"></i>
                Enviar Mensaje
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contacto-section {
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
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

.contacto-grid {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 2rem;
}

/* Info Card */
.contacto-info {
  position: sticky;
  top: 100px;
  height: fit-content;
}

.info-card {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.info-title {
  margin: 0 0 1.5rem 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
}

.info-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: #f8fafc;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.info-item:hover {
  background: #eff6ff;
  transform: translateX(5px);
}

.item-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  flex-shrink: 0;
}

.item-icon.email {
  background: #eff6ff;
  color: #3b82f6;
}

.item-icon.location {
  background: #fef3c7;
  color: #f59e0b;
}

.item-icon.github {
  background: #1e293b;
  color: white;
}

.item-icon.linkedin {
  background: #0a66c2;
  color: white;
}

.item-content {
  flex: 1;
  min-width: 0;
}

.item-label {
  display: block;
  font-size: 0.75rem;
  color: #64748b;
  margin-bottom: 0.25rem;
}

.item-value {
  display: block;
  font-weight: 600;
  color: #1e293b;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-link {
  display: block;
  font-weight: 600;
  color: #3b82f6;
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-link:hover {
  text-decoration: underline;
}

.item-hint {
  display: block;
  font-size: 0.7rem;
  color: #94a3b8;
  margin-top: 0.25rem;
}

.item-action {
  color: #94a3b8;
  font-size: 0.875rem;
}

.disponibilidad {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  border-radius: 12px;
  color: white;
  font-weight: 600;
  font-size: 0.9rem;
}

.status-dot {
  width: 10px;
  height: 10px;
  background: white;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

/* Form */
.contacto-form {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.form-container {
  max-width: 600px;
}

.form-title {
  margin: 0 0 1.5rem 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
}

.success-message {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  background: #ecfdf5;
  color: #059669;
  border-radius: 12px;
  margin-bottom: 1.5rem;
  font-weight: 600;
}

.success-message i {
  font-size: 1.25rem;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-group {
  margin-bottom: 1.25rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #1e293b;
  font-size: 0.9rem;
}

.required {
  color: #ef4444;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.875rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 1rem;
  font-family: inherit;
  transition: all 0.3s ease;
  background: #f8fafc;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #3b82f6;
  background: white;
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
}

.form-group input.error,
.form-group textarea.error {
  border-color: #ef4444;
  background: #fef2f2;
}

.form-group textarea {
  resize: vertical;
  min-height: 120px;
}

.error-message {
  display: block;
  margin-top: 0.5rem;
  font-size: 0.8rem;
  color: #ef4444;
}

.btn-submit {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  width: 100%;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(59, 130, 246, 0.3);
}

.btn-submit:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.loading {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

/* Responsive */
@media (max-width: 968px) {
  .contacto-grid {
    grid-template-columns: 1fr;
  }

  .contacto-info {
    position: static;
  }
}

@media (max-width: 768px) {
  .contacto-section {
    padding: 4rem 0;
  }

  .section-title {
    font-size: 2rem;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .info-card,
  .contacto-form {
    padding: 1.5rem;
  }
}
</style>


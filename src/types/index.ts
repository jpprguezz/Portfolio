export interface Proyecto {
  id: number
  title: string
  description: string
  link: string
  image?: string
  technologies: string[]
  github?: string
  demo?: string
}

export interface Habilidad {
  id: number
  name: string
  logo: string
  description: string
  level: number
  category: 'frontend' | 'backend' | 'tools' | 'soft-skills'
}

export interface Experiencia {
  id: number
  empresa: string
  posicion: string
  fecha: string
  descripcion: string
  tecnologias?: string[]
  logo?: string
}

export interface SobreMi {
  nombre: string
  titulo: string
  descripcion: string
  foto: string
  cvUrl: string
  redesSociales: {
    github?: string
    linkedin?: string
    twitter?: string
    email: string
  }
}

export interface InfoContacto {
  email: string
  github: string
  linkedin: string
  telefono?: string
  ubicacion?: string
}

export interface PortfolioData {
  sobreMi: SobreMi
  proyectos: Proyecto[]
  habilidades: Habilidad[]
  experiencia: Experiencia[]
  contacto: InfoContacto
}

export interface Tarjeta {
  id: number
  title: string
  description: string
  link?: string
  image?: string
}


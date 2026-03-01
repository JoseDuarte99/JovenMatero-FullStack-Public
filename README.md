# 🧉 Joven Matero — Público (Frontend + Backend)

Este repositorio contiene una **versión pública** del proyecto **Joven Matero**, compuesto por un **Frontend en React + TypeScript + Vite** y un **Backend en Django REST Framework**.  
El objetivo es mostrar la arquitectura, organización y calidad del código utilizado en el proyecto real, **sin exponer información sensible ni configuraciones de producción**.


## ⚙️ Funcionalidades del Blog

El blog ofrece un conjunto de funciones diseñadas para brindar una experiencia moderna, rápida y segura:

- **Visualización de artículos** — Listado de posts, lectura individual, paginación y carga eficiente mediante React Query.
- **Gestión de contenido** — Publicación y administración desde Django Admin, con imágenes optimizadas en Cloudinary.
- **Sistema de suscripción** — Registro con validación, doble confirmación (Double Opt‑In) y activación mediante token seguro enviado por Resend.
- **Arquitectura desacoplada** — Frontend en Vercel y Backend en Railway, comunicados mediante API REST.
- **Base de datos en la nube** — PostgreSQL gestionado en Railway para un entorno estable y escalable.
- **Rendimiento y seguridad** — Variables sensibles protegidas, configuración desacoplada y uso de Cloudflare para DNS y protección del dominio.

---
## 📦 Contenido del repositorio

- **Backend/** → API REST construida con Django + DRF  
- **Frontend/** → Aplicación web construida con React + TypeScript + Vite  

---
## 🚀 Stack Tecnológico

- **Backend**: Django + Django REST Framework + PostgreSQL (Railway).
- **Frontend**: React + TypeScript + Vite
- **Routing**: React Router
- **Consumo de API**: React Query
- **Estilos**: CSS Modules
- **Control de versiones**: Git + GitHub
- **Otros**: Python-decouple, etc...

---
## ☁️ Infraestructura y Servicios Externos

- **Cloudflare**: Gestión del dominio y DNS
- **Cloudinary**: Almacenamiento y optimización de imágenes y medios
- **Resend**:  Envío de correos electrónicos (newsletter, confirmaciones, etc.)
- **Vercel**: Deploy del Frontend
- **Railway**: Deploy del Backend + Base de datos PostgreSQL

---
## 🔐 Seguridad y privacidad

Este repositorio **no incluye**:

- Archivos `.env` reales  
- Claves, tokens o credenciales  
- Configuraciones de producción  
- Datos reales de usuarios  
- Archivos de build (`dist/`, `__pycache__/`, etc.)

---
## 🌐 Arquitectura General

El proyecto sigue una arquitectura Frontend–Backend desacoplada, donde:

- El Frontend consume la API mediante React Query, manteniendo un flujo de datos eficiente y cacheado.
- El Backend expone endpoints REST seguros y organizados por aplicaciones internas (posts, subscriptions, etc.).
- Los medios se gestionan externamente con Cloudinary.
- El envío de correos se realiza mediante Resend.
- El despliegue se distribuye entre Vercel (Frontend) y Railway (Backend + DB).

Esta separación permite escalar cada parte del sistema de forma independiente y mantener un entorno de desarrollo limpio y modular.

---
## 📦 Estructura del Proyecto
```bash
JovenMatero.Blog/
├── Backend/              ## Django REST API
│ ├── apps/    
│ │ ├── posts/   
│ │ ├── subscriptions/          
│ ├── backend/      
│ │ ├── settings/
│ │ ├── static/    
│ ├── media/          
├── Frontend/             ## React + Vite
│ ├── public/
│ ├── src/
│ │ ├── api/                
│ │ ├── components/        
│ │ ├── context/              
│ │ ├── features/           
│ │ ├── layout/    
│ │ ├── page/           
│ │ └── types/             
```

---
## 🛠 Instalación

### Backend

```bash
cd backend
python -m venv env
source env/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## 🧠 Autor

**Jose Duarte** – Desarrollador en formación con enfoque FullStack, actualmente en transición hacia el mundo profesional. Formándome en tecnologías modernas como **React**, **Django**, **Vite**, **CSS Modules**, entre otras herramientas del ecosistema web.
📎[LinkedIn](https://www.linkedin.com/in/joseduarte99/)




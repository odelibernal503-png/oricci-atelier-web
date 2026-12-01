# 🧁 Oricci Atelier Dulce y Salado — Plataforma Web y API (Fase 3)

Plataforma web de e-commerce y gestión de pedidos personalizados para repostería artesanal (cupcakes, galletas gourmet, mini pasteles y postres en vaso), desplegada sobre una arquitectura contenerizada con **Docker Compose**, balanceo de carga con **Nginx** y cifrado **HTTPS/TLS**.

---

## 👥 Integrantes del Equipo

| Nombre Completo | Carné | Rol en el Proyecto |
| :--- | :--- | :--- |
| **Jekssy Odeli Bernal Montesinos** (Líder) | U20250299 | Arquitectura, Orquestación Docker Compose, Repositorio GitHub y Coordinación |
| **Edgar Rigofredo Bermudez Magaña** | U20251147 | Backend Core (`Dockerfile` y endpoint `/health`) |
| **Leonardo Israel Quintanilla Vasquez** | U20241478 | API de Catálogo (`/api/productos`) |
| **Ricardo Abraham Pereyra Zelayandia** | U20230750 | API de Pedidos Personalizados (`/api/pedidos`) e identificador de nodo |
| **Meybeline Abigail Corvera Cruz** | U20261631 | Frontend Estático (HTML5 / CSS / Estilos y visualización de nodo) |
| **Gustavo Nahum Marquez Cruz** | U20261632 | Integración Frontend-API (`fetch`) y pruebas en clúster |
| **Edwin Moises Cruz Perla** | U20240211 | Balanceador Nginx, configuración de red y pruebas de failover |

---

## 🏗️ Arquitectura del Sistema

El sistema separa el contenido estático del procesamiento dinámico mediante un balanceador / proxy inverso **Nginx** y servicios orquestados con **Docker Compose**:


[ Navegador Cliente ]
         │
         ▼ (HTTP / HTTPS)
[ Balanceador / Reverse Proxy: Nginx ]
   ├── /          ──▶ Servicio Web / Frontend Estático (HTML5 / CSS / JS)
   └── /api/* y   ──▶ Clúster Backend (Node.js + Express + TypeScript)
       /health        └── Respuestas JSON y distribución entre nodos

## 📁 Estructura del Repositorio
oricci-atelier-web/
├── backend/                  # API Node.js + Express + TypeScript + Dockerfile
│   └── src/
│       ├── index.ts
│       └── routes/
│           ├── pedidos.ts
│           └── productos.ts
├── frontend/                 # Sitio web estático (index.html, styles.css, app.js)
├── config/                   # Configuración de Nginx y SSL (nginx.conf, oricci-ssl.conf)
├── docs/                     # Capturas de evidencia (HTTPS, balanceo, failover y pruebas)
├── docker-compose.yml        # Orquestación de servicios del clúster
├── .gitignore
└── README.md

## 🔌 Endpoints de la API

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `GET` | `/health` | Estado del servicio / nodo que atiende la petición |
| `GET` | `/api/productos` | Catálogo completo de postres |
| `GET` | `/api/productos/:categoria` | Filtra por `cupcakes`, `galletas`, `pasteles` o `vasos` (`404` si no hay registros) |
| `GET` | `/api/pedidos` | Lista los pedidos registrados |
| `POST` | `/api/pedidos` | Registra un pedido personalizado (`400` si faltan campos obligatorios) |

## 🚀 Cómo levantar el proyecto

**1. Clonar el repositorio**

```bash
git clone [https://github.com/odelibernal503-png/oricci-atelier-web.git](https://github.com/odelibernal503-png/oricci-atelier-web.git)
cd oricci-atelier-web

docker compose up -d --build

docker compose ps

curl -i http://localhost:8081/health
curl -i http://localhost:8082/health
curl http://localhost:8081/api/productos

Frontend / Proxy Nodo 1: http://localhost:8081

Frontend / Proxy Nodo 2: http://localhost:8082

Backend Directo Nodo 1 y 2: puertos 4001 y 4002

## 🖼️ Evidencias
Las capturas y pruebas de funcionamiento (despliegue, balanceo de carga, failover y consumo de la API) se adjuntan en el documento de entrega del laboratorio y en los respaldos de docs/.

## 🔒 Seguridad

El balanceador / proxy inverso Nginx centraliza el tráfico hacia los servicios del clúster y permite que el cliente consuma la API de forma uniforme. Ninguna llave privada (*.key, *-key.pem, *.pfx) forma parte del repositorio; están excluidas mediante .gitignore.


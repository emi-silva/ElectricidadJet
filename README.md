# Electricidad Jet

Sitio web corporativo de **Electricidad Jet**, empresa rosarina dedicada a la venta de materiales eléctricos para hogar, industria, construcción y energía renovable.

## Tecnologías utilizadas

- **Next.js 16** — Framework de React con renderizado estático y enrutamiento por App Router
- **React 19** — Biblioteca de interfaz de usuario
- **TypeScript** — Tipado estático
- **Tailwind CSS 4** — Framework de estilos utilitario
- **ESLint** — Linter con configuración de Next.js

## Estructura del proyecto

```
/
├── public/
│   ├── brands/             # Logos de marcas distribuidas (24 marcas)
│   ├── logo.png            # Logo de la empresa
│   ├── product-default.jpg # Imagen genérica de productos
│   ├── aplique-24w.jpg     # Imagen de aplique LED
│   └── aplique-embutir.jpg # Imagen de aplique empotrable
│
├── src/
│   ├── app/
│   │   ├── globals.css     # Estilos globales + temas Tailwind
│   │   ├── layout.tsx      # Layout raíz con metadatos SEO
│   │   └── page.tsx        # Página principal (single-page)
│   │
│   └── components/
│       ├── Header.tsx      # Barra de navegación superior
│       ├── Hero.tsx        # Sección de bienvenida (hero)
│       ├── Brands.tsx      # Carrusel infinito de marcas
│       ├── Products.tsx    # Grid de productos con buscador
│       ├── About.tsx       # Sección "Sobre nosotros"
│       ├── Team.tsx        # Contacto + formulario de mensaje
│       └── Footer.tsx      # Pie de página
│
├── next.config.ts
├── tailwind.config.*
├── tsconfig.json
└── package.json
```

## Formato de la página

- **Single-page** con navegación por anclas: Inicio → Marcas → Productos → Contacto
- **Barra de navegación**: enlaces tipo botón naranja con hover azul oscuro
- **Hero**: fondo degradado oscuro con CTA a productos y contacto
- **Marcas**: carrusel de logos con desplazamiento infinito (animación CSS)
- **Productos**: grilla responsive de 4 columnas con buscador en tiempo real
- **Sobre nosotros**: descripción de la empresa con enlace a WhatsApp
- **Contacto**: tarjeta del vendedor + formulario de mensaje por correo
- **Footer**: logo, redes sociales, contacto, horarios y enlaces legales
- **Paleta de colores**: naranja (`#e75810`) como color principal, azul oscuro (`#0F172B`) como secundario
- **Responsive**: adaptado a dispositivos móviles, tablets y escritorio

## Scripts disponibles

```bash
npm run dev    # Inicia el servidor de desarrollo (Turbopack)
npm run build  # Compila para producción
npm run start  # Inicia el servidor de producción
npm run lint   # Ejecuta ESLint
```

## Contacto

- **WhatsApp**: [3417121226](https://wa.me/543417121226)
- **Email**: ventas@electricidadjet.com.ar
- **Ubicación**: Rosario, Santa Fe, Argentina

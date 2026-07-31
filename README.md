# Devs MRS — Sitio web

Carta de presentación de **Devs MRS S. de R.L.** — consultoría en inteligencia de negocios, ciencia de datos y desarrollo de software (Tegucigalpa, Honduras).

Página única en React con navegación por anclas. Sin dependencias de UI externas: el sistema de diseño, los iconos y las animaciones son propios.

## Requisitos

Node.js 20 o superior.

## Comandos

Instalar dependencias:

```bash
npm install
```

Levantar el servidor de desarrollo (http://localhost:5173):

```bash
npm run dev
```

Compilar para producción (verifica tipos y genera `dist/`):

```bash
npm run build
```

Revisar el resultado compilado antes de publicar:

```bash
npm run preview
```

Analizar el código:

```bash
npm run lint
```

## Antes de publicar

Todo el contenido editable vive en `src/data/`. **No hace falta tocar componentes** para cambiar textos.

1. **Datos de contacto** — `src/data/site.ts`:
   - `contact.email`: correo de contacto. Conviene migrarlo a un dominio propio cuando exista.
   - `contact.whatsapp`: número en formato internacional sin signos (ej. `50496009080`).
   - `contact.whatsappDisplay`: el mismo número, formateado para mostrar.
2. **Cargos y perfiles del equipo** — `src/data/team.ts`. Los cargos actuales son una propuesta; ajústelos según el acuerdo de los socios. El campo `linkedin` apunta al perfil personal de cada socio; si algún día existe una página de empresa, conviene añadirla también al pie.
3. **Servicios, proceso y ventajas** — `src/data/services.ts`, `process.ts`, `advantages.ts`.
4. **Tecnologías de la cinta** — `src/data/stack.ts`.
5. **SEO y vista previa al compartir** — `index.html`: título, descripción y datos estructurados.

### Contacto

La sección de contacto ofrece canales directos: WhatsApp, correo y ubicación. **No hay formulario**, por decisión del equipo.

Si más adelante se quiere uno, un sitio estático no puede enviar correos por sí solo: hace falta un servicio externo como [Formspree](https://formspree.io) o [Web3Forms](https://web3forms.com), que reciba un `POST` desde el navegador y lo reenvíe al correo de la empresa.

### Publicación

`npm run build` genera la carpeta `dist/`, que es HTML/CSS/JS estático. Se puede publicar gratis en Vercel, Netlify, Cloudflare Pages o GitHub Pages sin configuración adicional.

## Estructura

```
src/
├── data/                 Contenido del sitio (único lugar a editar para textos)
├── lib/                  Tipos compartidos y utilidades
├── hooks/                Comportamiento reutilizable ligado al scroll y al tema
├── styles/
│   ├── tokens.css        Color, tipografía, espaciado, temas claro/oscuro
│   ├── base.css          Reset y estilos base
│   └── reveal.module.css Animación de aparición al hacer scroll
└── components/
    ├── icons/            Set de iconos SVG propio + marca
    ├── ui/               Piezas reutilizables: Button, Container, Section…
    ├── layout/           Header, Footer, fondo, barra de progreso, WhatsApp
    └── sections/         Una carpeta por sección de la página
```

### Convenciones

- **Tokens primero.** Los CSS Modules de cada componente solo consumen variables de `tokens.css`; no llevan colores ni tamaños literales. Cambiar la paleta o la tipografía se hace en un solo archivo.
- **Un componente, una carpeta.** Cada componente vive junto a su `.module.css`.
- **El contenido no vive en el JSX.** Textos y listas se importan desde `src/data/`.
- **Accesibilidad.** Cada sección se etiqueta con `headingId()` (`src/lib/ids.ts`), el foco es siempre visible, y todas las animaciones respetan `prefers-reduced-motion`.

## Notas

- Las tipografías (Space Grotesk, Inter, JetBrains Mono) se sirven desde el propio sitio vía `@fontsource`: no hay peticiones a Google Fonts ni a ningún CDN.
- Los datos del tablero del hero son ilustrativos y no corresponden a ningún cliente.
- El sitio no debe publicar datos personales de la escritura de constitución (identidades, domicilios). La sección de equipo solo muestra información profesional.

# Proyecto Frontend P4 - Twitter Clone

## Estructura de Navegación
La aplicación utiliza Next.js con *App Router*. La navegación se ha estructurado utilizando rutas dinámicas para los perfiles y las publicaciones:
- `/` (Home): Muestra el timeline principal.
- `/login`: Permite el inicio de sesión y registro.
- `/profile/[id]`: Muestra el perfil de un usuario, junto a sus estadísticas y posts.
- `/post/[id]`: Muestra el detalle de una publicación específica y sus comentarios.

## Gestión de Datos Anidados de la API
Uno de los principales retos fue manejar los datos anidados que devuelve la API (por ejemplo, el campo de autor dentro de un post, o comentarios dentro de otro post). Para solucionarlo, se crearon funciones normalizadoras (`normalizeUser`, `normalizePost`, `normalizeComment`) en `src/lib/api/api.ts`. Estas funciones se encargan de mapear las propiedades devueltas por el backend (como `_id`, `id`, `contenido`, `autor`) a un formato consistente de TypeScript (`Post`, `User`, `Comment`), asegurando que todos los componentes reciban una estructura limpia y fácil de iterar en la interfaz. También se ajustó la llamada al perfil para unificar tanto la extracción del usuario como la extracción del array de publicaciones desde un mismo objeto.

## Problemas Encontrados y Soluciones

### 1. Rutas de Perfiles (Username vs ID)
Originalmente la idea era que en la barra de direcciones del cliente apareciera el `username` del usuario al visitar su perfil (ej. `/profile/john_doe`). Sin embargo, los endpoints del backend (`GET /api/users/{id}/profile`) exigen obligatoriamente enviar el identificador único (`id`) de la base de datos para recuperar la información. Al no contar con un endpoint intermedio que permitiese resolver un username a su respectivo ID de forma eficiente, se tuvo que sacrificar la URL ideal y cambiar la ruta del cliente a `/profile/[id]`, para que coincida directamente con lo que espera el backend.

### 2. Implementación de Tokens de Autenticación
Debido a que no pude asistir a la clase donde se explicaron los tokens, la implementación actual de la autenticación se ha llevado a cabo revisando tutoriales online y preguntando a compañeros. Es posible que el flujo de manejo del token no sea el más óptimo o siga las mejores prácticas al 100%, pero cumple su función básica en los interceptores de Axios para autorizar las peticiones necesarias al backend.

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).
## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

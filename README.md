# ccfhell

**COMPLETO CART FROM HELL: AHHHYUN CATS CITY EDITION**

Juego de terror/humor ambientado en un puesto de completos chileno de noche. Debes atender 6 clientes... pero no todos son humanos. Las entidades se ven y suenan como personas normales: no tienen ojos rojos ni voces extrañas. Solo puedes descubrirlas analizando lo que dicen.

🔗 **Juega en línea:** https://ccfhell.vercel.app/

## Cómo se juega

- Debes sobrevivir 6 turnos (clientes), sin ayudas visuales.
- **Interroga:** cada pregunta que hagas tiene un costo de paciencia del cliente. Pregunta por su trabajo, origen, familia, hobby, el clima, la ciudad y, sobre todo, **cómo quiere su pedido**.
- **Memoriza el pedido:** pregúntalo y anótalo mentalmente.
- **Cocina:** pon el pan, la vienesa y los agregados exactos que pidió.
- **Humanos:** entrégales un completo normal, tal cual lo pidieron (ingredientes exactos).
- **Entidades:** entrégales una **Vienesa Explosiva** (ignora el pedido). Si les das comida normal, te matan.
- **Cuidado:** si le das explosivos a un humano, eres un psicópata y mueres igual. Demorarse demasiado también es fatal.
- Cada partida incluye **entre 1 y 4 entidades** (nunca cero), elegidas al azar del mazo.

## Contenido del proyecto

- `index.html` — juego completo (lógica, UI y audio Web Audio) en un solo archivo.
- `humans.js` — base de datos de personajes humanos (`HUMANS_DB`).
- `entities.js` — base de datos de entidades malvadas (`ENTITIES_DB`), separadas para garantizar 1-4 por partida.
- `styles.css` — estilos retro / CRT.
- `server.js` — servidor Node local para desarrollo.
- `api/index.js` — handler serverless que sirve los archivos estáticos en Vercel.
- `vercel.json` — configuración de despliegue en Vercel como app de Node.
- `package.json` — scripts (`npm start`, `npm run dev`).

## Instalación en local (para editar)

Requisitos: [Node.js](https://nodejs.org/) 18+ y Git.

```bash
git clone https://github.com/vk7k/ccfhell.git
cd ccfhell
npm install
npm start
```

Abre http://localhost:3000/ en tu navegador. El servidor recarga los cambios de los archivos estáticos automáticamente (solo debes refrescar el navegador).

## Despliegue

El proyecto está configurado como aplicación de **Node** en Vercel. Al hacer push a `main`, Vercel redeploya automáticamente.

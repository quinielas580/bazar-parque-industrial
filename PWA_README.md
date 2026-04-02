# 🛒 Bazar-PIQ — PWA Bridge

Esta carpeta contiene la **página puente** que permite instalar Bazar-PIQ
como app en cualquier teléfono con el logo correcto.

---

## ¿Cómo funciona?

1. El usuario entra a `https://TU-USUARIO.github.io/bazarpiq-pwa/`
2. Ve el logo de Bazar-PIQ con animación por 0.8 segundos
3. La página lo redirige automáticamente a la app real en Apps Script
4. Si ya está instalada, la redirección es instantánea (0.1 seg)

---

## 📁 Archivos de esta carpeta

| Archivo | Para qué sirve |
|---------|---------------|
| `index.html` | Página puente con el logo y la redirección |
| `manifest.json` | Dice al navegador que es una PWA instalable |
| `sw.js` | Service Worker — hace la app instalable |
| `icon-96.png` | Ícono pequeño (96×96) |
| `icon-192.png` | Ícono mediano (192×192) |
| `icon-512.png` | Ícono grande (512×512) |

---

## 🚀 Cómo publicar en GitHub Pages (solo la primera vez)

1. Ve a **github.com** e inicia sesión
2. Crea un repositorio nuevo llamado `bazarpiq-pwa`
3. Sube TODOS estos archivos (arrastra y suelta)
4. Ve a **Settings → Pages → Branch: main → Save**
5. Tu URL quedará: `https://TU-USUARIO.github.io/bazarpiq-pwa/`

---

## 🔄 Cómo publicar una ACTUALIZACIÓN

1. Sube el nuevo `Index.html` a Apps Script → nueva versión → implementar → copia la nueva URL
2. En el **Panel Admin de Bazar-PIQ** → 📱 Actualización → pega la nueva URL → publicar
3. ¡Listo! Los usuarios verán el punto rojo y al tocarlo se abre la nueva versión
4. No necesitan reinstalar nada

---

## 📲 Cómo instalar la app (para compartir con usuarios)

**Android Chrome:**
1. Entra a `https://TU-USUARIO.github.io/bazarpiq-pwa/`
2. Chrome pregunta si quieres instalar → toca **Instalar**
3. El ícono de Bazar-PIQ aparece en tu pantalla de inicio

**iPhone Safari:**
1. Entra a `https://TU-USUARIO.github.io/bazarpiq-pwa/`
2. Toca el botón compartir ⬆️ → **Agregar a pantalla de inicio**
3. El ícono de Bazar-PIQ aparece en tu pantalla de inicio

---

## ⚠️ Importante

- Reemplaza `TU-USUARIO` con tu nombre de usuario de GitHub (`quinielas580`)
- Tu URL final es: **https://quinielas580.github.io/bazarpiq-pwa/**
- Comparte esa URL con todos tus vendedores y compradores

# UX Writing Guide - Territorio App

## Philosophy

Write for **field workers** (promotoras/brigadistas), not technical users.
- **Simple**: Use everyday language
- **Clear**: One idea per sentence
- **Action-Oriented**: Tell users exactly what to do
- **Friendly**: Encouraging and supportive tone
- **Honest**: Explain limitations (no connection, waiting for data)

---

## Tone & Voice

### DO ✓
- Use "tú" (informal Spanish) - they're part of a team
- Be encouraging: "Casi lo logras" (You're almost there)
- Be direct: "Ver casas en el mapa" (not "Visualizar domicilios")
- Use active voice: "Visita esta casa" (Visit this house)
- Acknowledge effort: "¡Buen trabajo hoy!" (Great work today!)

### DON'T ✗
- Don't use "usted" (formal) - feels distant
- Don't use jargon: "Sincronizar" instead of "Sincronización"
- Don't be passive: "Puede ser visitado" (avoid this)
- Don't over-explain: Keep it short
- Don't blame them: Never say "Error del usuario"

---

## Common Screens & Copy

### 1. Status Bar

**Online (Connected)**
```
✓ Conectada
```
- Green background
- Show immediately, no extra explanation

**Offline (No Connection)**
```
⚠ Sin conexión
```
- Amber background
- Reassure them: "Tus datos se guardarán cuando vuelvas a conectar"

### 2. Header / Territory Info

**Current State**
```
Lourdes - Sector 17
Tu territorio asignado

Casas visitadas: 89 de 247
36%

| Visitadas: 89 | Por visitar: 158 |
```

**What it tells them:**
- Where they are working
- Progress at a glance (percentage is most important)
- Two key numbers: visited and pending

**Alternative at high completion:**
```
¡Casi lo logras!
Casas visitadas: 200 de 247
81%

Quedan solo 47 casas.
```
- Encouragement when they're doing well

### 3. Map Section

**Empty/Placeholder State**
```
[Map Icon]

Mapa de Lourdes - Sector 17

Toca el mapa para ver las casas de tu sector

[Button: Ver casas en el mapa]
```

**What to avoid:**
- ❌ "Inicia sesión en el mapa"
- ❌ "Cargar datos cartográficos"
- ✓ "Ver casas en el mapa" (action-focused)

### 4. Households List

**House Status - Not Yet Visited**
```
[Empty circle]
Calle A #101
Pendiente
```

**House Status - Already Visited**
```
[✓ Checkmark]
Calle A #101
Visitada
```

**What the user learns:**
- Which house
- Its status (one word, clear)
- Visual indicator (icon + text for clarity)

### 5. CTA Buttons

**Primary Action**
```
[Button: Ver casas en el mapa]
```
- Clear what will happen
- No jargon
- Active verb

**Secondary Action**
```
[Button: Ocultar casas]
```
- Still clear
- Different style but same clarity

**Destructive Action (Delete, Mark Invalid)**
```
[Red Button: No puedo visitar esta casa]
```
- Red color signals caution
- Explain why: "Esta casa no existe" / "Ya no vive aquí"

### 6. Bottom Navigation

**Labels (Keep Short)**
```
🗺️ Mapa       (Map view)
📋 Actividad  (Activity log - with badge for pending items)
👤 Mi perfil  (My profile)
⋮ Más         (More options)
```

**With Badge (Pending Items)**
```
📋 Actividad [3]
```
- Number in red circle
- Draws attention without being overwhelming
- Updates in real-time

### 7. Progress & Loading States

**Loading (Short Wait - <2 seconds)**
```
Cargando casas...
```

**Loading (Longer Wait - >2 seconds)**
```
Cargando casas...
[Skeleton loaders appear]
```

**Completed**
```
✓ Listo
```
- Quick positive feedback
- Disappears after 2 seconds

**Error**
```
⚠ Algo salió mal
Intenta de nuevo

[Button: Intentar de nuevo]
```
- Not: "Error 500" or "Network timeout"
- Offer a clear next step

### 8. Offline Messaging

**When Offline:**
```
⚠ Sin conexión

Estás trabajando sin internet. Tus datos se guardarán
automáticamente y se enviarán cuando vuelvas a conectar.
```

**When Syncing:**
```
Enviando datos...
[Progress: 3 of 5 actividades enviadas]
```

**Sync Complete:**
```
✓ Tus datos fueron enviados

Puedes ver todo en la web en: app.territorio.com
```

### 9. Empty States

**No Activity Yet**
```
[Empty icon]

Aún no has registrado actividad

Visita una casa y registra qué pasó para empezar.
```

**No Households in Sector**
```
[Empty icon]

Tu sector no tiene casas aún

Comunícate con tu supervisor si crees que es un error.
```

### 10. Errors & Warnings

**House Can't Be Found**
```
⚠ No encontramos esta casa

El mapa podría estar desactualizado.
Contacta a tu supervisor.
```

**Not Authorized to Visit**
```
❌ No puedes visitar aquí

Este sector fue asignado a otra persona.
```

**Data Lost During Offline Work**
```
⚠ Hubo un problema

Recuperamos tu información, pero algunos datos se perdieron.
Llama al supervisor para ayuda.
```

---

## Word Choice Dictionary

### Instead of... → Use...

| Technical | Simple |
|-----------|--------|
| Sincronizar | Enviar / Guardar |
| Autenticar | Iniciar sesión |
| Domicilio | Casa |
| Geolocalización | Tu ubicación |
| Base de datos | Información |
| Caché | Guardar en el teléfono |
| Latitud/Longitud | Coordenadas (avoid in UI) |
| Validar | Confirmar |
| Entidad | Casa / Dirección |
| API | (hide this entirely) |

---

## Buttons & Actions

### Primary Button (Blue)
```
Ver casas en el mapa
Registrar visita
Guardar cambios
Enviar información
```
- Action verb at start
- Tells user exactly what happens

### Secondary Button (Gray)
```
Cancelar
Volver atrás
Ocultar detalles
```

### Danger Button (Red)
```
Marcar como no existe
Cancelar visita
Eliminar registro
```
- Only for actions they can recover from, or confirm twice

### Disabled State
```
Registrar visita (grayed out)
Tooltip: "Completa todos los campos antes de continuar"
```
- Explain WHY it's disabled
- Tooltip shows in 500ms on hover (web) or on tap (mobile)

---

## Help Text & Error Messages

### Help Text (Secondary text under input)
```
Nombre de la persona que atiende
Para saber a quién dirigirnos la próxima vez

[Input field]
```

### Error Messages
```
❌ Nombre requerido
Completa este campo para continuar

❌ Teléfono inválido
Usa formato: +51 999 999 999

❌ No podemos guardar sin conexión
Intenta de nuevo cuando tengas conexión
```

### Success Messages (Toast)
```
✓ Visita registrada
[Disappears in 3 seconds]
```

---

## Confirmation Dialogs

**Leaving without saving:**
```
¿Salir sin guardar?

Perderás los cambios que hiciste.

[Cancel] [Descartar cambios]
```

**Confirming a visit:**
```
¿Visitaste esta casa?

Registraremos:
- Calle A #101
- Hoy a las 3:45 PM

[Cancelar] [Confirmar visita]
```

**Marking house as unreachable:**
```
¿Por qué no pudiste visitar?

[Radio options:]
( ) No atiende nadie
( ) Casa cerrada
( ) No existe (removida)
( ) Peligro en el área

[Cancelar] [Continuar]
```

---

## Tips for Writers

### Keep It Short
- ❌ "Por favor, selecciona una de las opciones disponibles en el menú de abajo"
- ✓ "Elige una opción"

### Use Parallel Structure
- ❌ "Puedes enviar tu información o esperar a conectarte más tarde"
- ✓ "Enviar ahora / Hacerlo más tarde"

### Avoid Modals When Possible
- Use inline messages
- Only modal when destructive (delete) or attention-critical

### Progressive Disclosure
- Don't show all fields at once
- "¿Necesitas ayuda?" → click → show more info

### Icon + Text
- Never icon-only buttons
- "🗺️ Mapa" not just "🗺️"

---

## Accessibility (a11y)

Every interactive element needs a clear label:

```jsx
<button aria-label="Ver casas en el mapa">
  Ver casas en el mapa
</button>

<button aria-label="Cerrar">
  ✕
</button>

<input aria-label="Nombre de la persona" />
```

---

## Testing Copy

Ask field workers:
1. "What happens when you tap this button?"
2. "Can you tell me what this message means?"
3. "Is there anything you don't understand?"

If they say "what?", rewrite it.

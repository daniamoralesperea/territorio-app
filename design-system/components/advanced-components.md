# Advanced Components

Componentes especializados para la plataforma de gobernanza.

## Two-Variant Dashboard System

La plataforma soporta **dos tipos de dashboard** diferenciados por color:

### Estrategia (Primary Blue)
- **Color**: `#3b7dd4` (primary-500)
- **Uso**: Dashboard de estrategia y análisis a nivel macro
- **Variantes de color**: Azul claro a azul oscuro
- **Aplicación**: Botones, borders, progress bars, heatmaps

### Territorio (Warm Orange)
- **Color**: `#ef7c3e` (territorio-500)
- **Uso**: Dashboard de territorio y monitoreo local
- **Variantes de color**: Naranja claro a naranja oscuro
- **Aplicación**: Botones, borders, progress bars, heatmaps

**Implementación**:
```tsx
<KPICard variant="estrategia" />  // Azul
<KPICard variant="territorio" />  // Naranja
```

---

## KPI Card

Tarjeta de métrica con soporte para tendencias.

### Props
```typescript
interface KPICardProps {
  title: string;
  value: string | number;
  unit?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string | number;
  icon?: ReactNode;
  variant?: 'estrategia' | 'territorio';
  color?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
}
```

### Ejemplo
```tsx
<KPICard
  title="Ciudadanos Activos"
  value="12,458"
  trend="up"
  trendValue="8.2%"
  variant="estrategia"
/>
```

### Accesibilidad
- ✅ Etiquetas semánticas
- ✅ Alto contraste (4.5:1 mínimo)
- ✅ Iconos con aria-labels
- ✅ Información no solo por color (usa iconos + texto)

---

## Chart Wrapper

Contenedor para gráficos con estados de carga y vacío.

### Features
- Encabezado configurable
- Botones de descarga y más opciones
- Estado de carga con spinner
- Estado vacío con mensaje personalizado
- Soporte para ambos tipos de dashboard

### Ejemplo
```tsx
<ChartWrapper
  title="Comparativa Mensual"
  variant="estrategia"
  onDownload={() => downloadChart()}
>
  <BarChart data={data} />
</ChartWrapper>
```

### Accesibilidad
- ✅ Aria-labels en botones
- ✅ Loading state accesible
- ✅ Keyboard navigation en acciones

---

## Gráficos (Recharts Integration)

Componentes de gráficos basados en Recharts.

### Bar Chart
```tsx
<ResponsiveContainer width="100%" height={400}>
  <BarChart data={data}>
    <Bar dataKey="value" fill={colors.primary} />
  </BarChart>
</ResponsiveContainer>
```

### Line Chart
```tsx
<ResponsiveContainer width="100%" height={400}>
  <LineChart data={data}>
    <Line dataKey="value" stroke={colors.primary} />
  </LineChart>
</ResponsiveContainer>
```

### Pie Chart
```tsx
<ResponsiveContainer width="100%" height={400}>
  <PieChart>
    <Pie data={data} dataKey="value" fill={colors.primary} />
  </PieChart>
</ResponsiveContainer>
```

### Accesibilidad
- ✅ Tooltips con información detallada
- ✅ Colores accesibles (no solo color para significado)
- ✅ Leyendas claras
- ✅ Alt text para gráficos

---

## Map Container

Contenedor para mapas interactivos (Mapbox, Google Maps, Leaflet).

### Props
```typescript
interface MapContainerProps {
  title: string;
  description?: string;
  children: ReactNode;
  variant?: 'estrategia' | 'territorio';
  height?: string;
}
```

### Ejemplo
```tsx
<MapContainer
  title="Ubicación de Territorios"
  variant="territorio"
  height="h-96"
>
  {/* Tu mapa aquí */}
</MapContainer>
```

### Accesibilidad
- ✅ Título descriptivo
- ✅ Texto alternativo para información
- ✅ Leyenda de marcadores
- ✅ Keyboard navigation para mapas

---

## Heatmap Grid

Visualización de datos en matriz con colores.

### Props
```typescript
interface HeatmapGridProps {
  title: string;
  data: HeatmapCell[];
  rows: number;
  cols: number;
  variant?: 'estrategia' | 'territorio';
  unit?: string;
}
```

### Ejemplo
```tsx
<HeatmapGrid
  title="Actividad por Zona"
  data={zoneData}
  rows={3}
  cols={4}
  variant="estrategia"
  unit="reportes"
/>
```

### Accesibilidad
- ✅ Aria-labels para cada celda
- ✅ Role="img" con labels descriptivos
- ✅ Leyenda con instrucciones
- ✅ No solo color: intensidad visual y tooltips

---

## Progress Metric

Indicador de progreso customizable.

### Props
```typescript
interface ProgressMetricProps {
  label: string;
  value: number;
  target?: number;
  variant?: 'estrategia' | 'territorio';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}
```

### Ejemplo
```tsx
<ProgressMetric
  label="Cobertura de Servicios"
  value={85}
  target={100}
  variant="estrategia"
  size="lg"
/>
```

### Accesibilidad
- ✅ role="progressbar"
- ✅ aria-valuenow, aria-valuemin, aria-valuemax
- ✅ aria-label descriptivo
- ✅ Contraste mínimo 4.5:1

---

## ChatBot (AI Assistant)

Chat flotante para asistencia con IA.

### Props
```typescript
interface ChatBotProps {
  title?: string;
  placeholder?: string;
  onSendMessage?: (message: string) => Promise<string>;
  variant?: 'estrategia' | 'territorio';
  isOpen?: boolean;
  onClose?: () => void;
}
```

### Ejemplo
```tsx
<ChatBot
  variant="estrategia"
  onSendMessage={async (msg) => {
    const response = await callAIAPI(msg);
    return response;
  }}
/>
```

### Features
- Historial de mensajes
- Estado de carga con animación
- Timestamps en mensajes
- Responsive design

### Accesibilidad
- ✅ Botones con aria-labels claros
- ✅ Input con label accesible
- ✅ Anuncios de nuevos mensajes (aria-live)
- ✅ Navegación por teclado

---

## Colores por Tipo de Dashboard

### Estrategia (Azul)
```css
primary-50:   #f0f7ff
primary-100:  #e0f1ff
primary-200:  #c1e4ff
primary-300:  #a2d8ff
primary-400:  #82cbff
primary-500:  #3b7dd4  ← Color principal
primary-600:  #2a5fa8
primary-700:  #1a427c
primary-800:  #0a2550
primary-900:  #051839
```

### Territorio (Naranja)
```css
territorio-50:   #fef5f0
territorio-100:  #fde8de
territorio-200:  #fad4bd
territorio-300:  #f7b895
territorio-400:  #f49b70
territorio-500:  #ef7c3e  ← Color principal
territorio-600:  #d4622e
territorio-700:  #b94a23
territorio-800:  #8a341a
territorio-900:  #5a2212
```

---

## Principios de Diseño

### 1. Accesibilidad WCAG AA
- Contraste mínimo 4.5:1 para texto
- 3:1 para componentes grandes
- No confiar solo en color
- Soportar navegación por teclado
- Screen reader compatible

### 2. Dos Variantes Claras
- Usar `variant` prop en todos los componentes
- Colores distintos en KPI, Chart, Progress, Heatmap
- Borders en colores distintos
- Mismo tamaño, espaciado, tipografía

### 3. Responsive Design
- Mobile first
- Gráficos adaptativos (ResponsiveContainer)
- ChatBot flotante en mobile
- Mapas escalables

### 4. Performance
- Lazy load para gráficos pesados
- Memo para componentes costosos
- Recharts es optimizado para grandes datasets

---

## Ejemplo Completo

Ver `/dashboard-example` para una implementación completa con:
- KPI Cards con tendencias
- Gráficos de barras y líneas
- Heatmap de zonas
- Map container
- ChatBot funcional
- Selector de variante (Estrategia/Territorio)

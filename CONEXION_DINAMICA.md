# Conexión Dinámica entre Index.html y Detalle de Proyección

## 📋 Resumen

El sistema ahora permite que la tabla del detalle sea un **espejo dinámico** de las modificaciones realizadas en `index.html`. Solo se mostrarán los productos y semanas que fueron realmente modificados.

## 🔧 Implementación

### 1. En index.html

Agregar al final del `<body>`, antes del cierre:

```html
<script src="detalle-sync.js"></script>
```

### 2. Abrir el detalle

Para abrir la ventana del detalle desde index.html:

```javascript
// Opción 1: Usar la función global
PVCDetailSync.openDetalleWindow();

// Opción 2: Abrir manualmente y registrar
const detalleWindow = window.open('Respaldo_tabla.html', 'detalle', 'width=1400,height=800');
```

### 3. Botón en la interfaz (opcional)

Agregar un botón en index.html:

```html
<button onclick="PVCDetailSync.openDetalleWindow()" class="btn-detalle">
    Ver Detalle de Proyección
</button>
```

## 🔄 Funcionamiento

### Flujo de Datos

1. **Usuario modifica** valores en index.html (forecast, purchase, leadtime, supplier)
2. **Sistema detecta** la modificación y actualiza `modificationTracker`
3. **Automáticamente** se envía notificación a todas las ventanas del detalle abiertas
4. **Detalle se actualiza** mostrando solo productos y semanas modificados
5. **Valores sincronizados** entre original y modificado con tachado

### Comunicación

- **PostMessage API**: Comunicación segura entre ventanas
- **localStorage**: Persistencia de datos si se recarga el detalle
- **Interceptación automática**: Las funciones `trackForecastModification` y `trackPurchaseModification` ya están interceptadas

## 📊 Datos Mostrados

### Solo productos modificados
- ✅ Productos con cambios en forecast
- ✅ Productos con cambios en purchase
- ✅ Productos con cambios en leadtime
- ✅ Productos con cambios en supplier
- ❌ Productos sin modificaciones (no aparecen)

### Solo semanas modificadas
- ✅ Semanas de forecast con cambios
- ✅ Semanas de purchase con cambios
- ❌ Semanas sin modificaciones (no aparecen)

### Valores sincronizados
- **Valor actual**: Valor modificado en index.html
- **Valor original**: Valor tachado (strikethrough)
- **Tiempo real**: Actualizaciones instantáneas

## 🛠️ Funciones Disponibles

### PVCDetailSync.openDetalleWindow()
Abre una nueva ventana con el detalle de proyección.

### PVCDetailSync.notifyModificationChange()
Notifica manualmente cambios al detalle (normalmente automático).

### PVCDetailSync.notifyDetalleWindows()
Envía datos actuales a todas las ventanas del detalle.

## 🔍 Debug y Monitoreo

### En la consola del navegador:

**Index.html:**
```
🔗 Módulo de sincronización con detalle cargado
📤 Enviando modificaciones a ventanas del detalle...
✅ Mensaje enviado a ventana del detalle
```

**Detalle:**
```
🚀 Detalle de proyección cargado - iniciando...
📤 Solicitando datos actuales a index.html...
📨 Recibida actualización de modificaciones desde index.html
✅ Datos reales encontrados: {products: 8, modifications: {...}}
🎯 Productos con modificaciones: [0, 2, 5]
```

## 🚨 Solución de Problemas

### No se muestran datos reales
1. Verificar que `detalle-sync.js` esté incluido en index.html
2. Verificar que las ventanas puedan comunicarse (mismo dominio)
3. Revisar la consola para errores de comunicación

### Datos no se actualizan
1. Verificar que `trackForecastModification` y `trackPurchaseModification` se estén llamando
2. Llamar manualmente `PVCDetailSync.notifyModificationChange()`
3. Recargar la ventana del detalle

### Ventana no se abre
1. Verificar que no esté bloqueada por el navegador
2. Verificar la ruta del archivo `Respaldo_tabla.html`
3. Usar la función `PVCDetailSync.openDetalleWindow()`

## 📈 Beneficios

- ✅ **Tiempo real**: Cambios instantáneos
- ✅ **Eficiencia**: Solo datos relevantes
- ✅ **Trazabilidad**: Valores originales vs modificados
- ✅ **Sincronización**: Múltiples ventanas soportadas
- ✅ **Persistencia**: Datos guardados en localStorage
- ✅ **Automático**: Sin intervención manual necesaria






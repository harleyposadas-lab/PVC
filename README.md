# 🚀 PROTOTIPO PROYECTOR DE VENTAS Y COMPRAS

## 📋 Descripción
Este prototipo contiene **ÚNICAMENTE** los archivos esenciales que mantienen el **flujo funcional completo** del sistema Proyector de Ventas y Compras de Mercado Libre.

## 🔄 FLUJO FUNCIONAL COMPLETO

### 1. **PUNTO DE ENTRADA**
- **`listado-proyecciones.html`** → Lista de proyecciones disponibles

### 2. **NÚCLEO DEL SISTEMA**
- **`Proyector_de_ventas_y_compras.html`** → Tabla principal para crear/modificar proyecciones
- **`projections.js`** → Lógica principal del sistema
- **`styles.css`** → Estilos globales del sistema

### 3. **FORMULARIOS ESPECIALIZADOS**
- **`forecast-form.html`** + **`forecast-script.js`** → Solo modificaciones de forecast
- **`form.html`** + **`script.js`** → Solo modificaciones de purchase
- **`combined-form.html`** + **`combined-script.js`** → Forecast + Purchase (mismo SKU)
- **`mixer-form.html`** + **`mixer-script.js`** → Forecast + Purchase (SKUs diferentes)
- **`leadtime-form.html`** + **`leadtime-script.js`** → Modificaciones de leadtime/supplier

### 4. **CONFIRMACIÓN**
- **`congrats.html`** + **`congrats-dimmer.js`** → Página de confirmación final

### 5. **DETALLE DE PROYECCIÓN**
- **`Respaldo_tabla4.html`** → Vista detallada de proyección (conecta de vuelta al proyector)

### 6. **SISTEMA DE SINCRONIZACIÓN**
- **`detalle-sync.js`** → Sincronización dinámica entre ventanas
- **`CONEXION_DINAMICA.md`** → Documentación del sistema de sincronización

## 🔗 MAPA DE NAVEGACIÓN

```
listado-proyecciones.html
    ↓ (clic en "Modificar")
Proyector_de_ventas_y_compras.html
    ↓ (según tipo de modificaciones)
┌─ forecast-form.html (solo forecast)
├─ form.html (solo purchase)
├─ combined-form.html (forecast + purchase mismo SKU)
├─ mixer-form.html (forecast + purchase SKUs diferentes)
└─ leadtime-form.html (leadtime/supplier)
    ↓ (todos llevan a)
congrats.html
    ↓ (regresa a)
listado-proyecciones.html
```

## ✅ FLUJO GARANTIZADO

Todos los archivos en esta carpeta están **interconectados** y garantizan:

1. ✅ **Navegación completa** entre todas las pantallas
2. ✅ **Funcionalidad completa** de modificación de proyecciones
3. ✅ **Persistencia de datos** entre formularios
4. ✅ **Confirmación exitosa** del proceso
5. ✅ **Retorno al inicio** para nuevas proyecciones

## 🎯 ARCHIVOS ESENCIALES

**Total: 19 archivos** que conforman el ecosistema funcional completo:

### HTML (9 archivos)
- listado-proyecciones.html
- Proyector_de_ventas_y_compras.html
- forecast-form.html
- form.html
- combined-form.html
- mixer-form.html
- leadtime-form.html
- congrats.html
- Respaldo_tabla4.html

### JavaScript (8 archivos)
- projections.js
- forecast-script.js
- script.js
- combined-script.js
- mixer-script.js
- leadtime-script.js
- congrats-dimmer.js
- detalle-sync.js

### CSS (1 archivo)
- styles.css

### Documentación (1 archivo)
- CONEXION_DINAMICA.md

## 🚨 IMPORTANTE

**NO eliminar ningún archivo** de esta carpeta ya que todos son necesarios para mantener el flujo funcional completo del sistema.

---

**Fecha de creación**: Octubre 2024  
**Sistema**: Proyector de Ventas y Compras - Mercado Libre  
**Estado**: Prototipo funcional completo

// =================== SINCRONIZACIÓN CON DETALLE DE PROYECCIÓN ===================
// Este archivo debe ser incluido en index.html para sincronizar modificaciones
// con el detalle de proyección

(function() {
    'use strict';
    
    console.log('🔗 Módulo de sincronización con detalle cargado');
    
    // Variables para tracking de ventanas del detalle
    let detalleWindows = new Set();
    
    // Función para enviar modificaciones a todas las ventanas del detalle
    function notifyDetalleWindows() {
        console.log('📤 Enviando modificaciones a ventanas del detalle...');
        
        // Verificar que tenemos los datos necesarios
        if (typeof productData === 'undefined' || typeof modificationTracker === 'undefined') {
            console.warn('⚠️ productData o modificationTracker no están disponibles');
            return;
        }
        
        const message = {
            type: 'PVC_MODIFICATION_UPDATE',
            productData: productData,
            modificationTracker: modificationTracker,
            timestamp: Date.now()
        };
        
        // Enviar a todas las ventanas registradas
        detalleWindows.forEach(window => {
            try {
                if (window && !window.closed) {
                    window.postMessage(message, '*');
                    console.log('✅ Mensaje enviado a ventana del detalle');
                } else {
                    // Remover ventanas cerradas
                    detalleWindows.delete(window);
                }
            } catch (error) {
                console.warn('⚠️ Error enviando mensaje a ventana:', error);
                detalleWindows.delete(window);
            }
        });
        
        // También enviar a frames hijos
        const frames = document.querySelectorAll('iframe');
        frames.forEach(frame => {
            try {
                if (frame.contentWindow) {
                    frame.contentWindow.postMessage(message, '*');
                }
            } catch (error) {
                console.warn('⚠️ Error enviando a iframe:', error);
            }
        });
    }
    
    // Escuchar solicitudes de datos desde el detalle
    window.addEventListener('message', function(event) {
        if (event.data && event.data.type === 'PVC_REQUEST_DATA') {
            console.log('📨 Recibida solicitud de datos desde detalle:', event.data);
            
            // Registrar la ventana que solicita datos
            if (event.source) {
                detalleWindows.add(event.source);
            }
            
            // Enviar datos inmediatamente
            setTimeout(notifyDetalleWindows, 100);
        }
    });
    
    // Función para abrir ventana del detalle
    function openDetalleWindow() {
        console.log('🪟 Abriendo ventana del detalle...');
        
        const detalleWindow = window.open(
            'detalle-proyeccion.html',
            'detalle-proyeccion',
            'width=1400,height=800,scrollbars=yes,resizable=yes'
        );
        
        if (detalleWindow) {
            detalleWindows.add(detalleWindow);
            
            // Enviar datos cuando la ventana esté lista
            detalleWindow.addEventListener('load', function() {
                setTimeout(notifyDetalleWindows, 500);
            });
        }
        
        return detalleWindow;
    }
    
    // Función para notificar cambios (debe ser llamada cuando hay modificaciones)
    function notifyModificationChange() {
        console.log('🔄 Cambio de modificación detectado - notificando detalle...');
        setTimeout(notifyDetalleWindows, 200); // Pequeño delay para permitir múltiples cambios
    }
    
    // Interceptar las funciones de tracking existentes para notificar cambios
    if (typeof trackForecastModification !== 'undefined') {
        const originalTrackForecast = trackForecastModification;
        trackForecastModification = function(row, col, type) {
            originalTrackForecast.call(this, row, col, type);
            notifyModificationChange();
        };
    }
    
    if (typeof trackPurchaseModification !== 'undefined') {
        const originalTrackPurchase = trackPurchaseModification;
        trackPurchaseModification = function(row, col, field) {
            originalTrackPurchase.call(this, row, col, field);
            notifyModificationChange();
        };
    }
    
    // Exponer funciones globalmente
    window.PVCDetailSync = {
        openDetalleWindow: openDetalleWindow,
        notifyModificationChange: notifyModificationChange,
        notifyDetalleWindows: notifyDetalleWindows
    };
    
    console.log('✅ Sincronización con detalle configurada correctamente');
    
})();

// =================== INSTRUCCIONES DE USO ===================
/*
Para usar este módulo en index.html:

1. Incluir este archivo en index.html:
   <script src="detalle-sync.js"></script>

2. Para abrir el detalle:
   PVCDetailSync.openDetalleWindow();

3. Para notificar cambios manualmente (si es necesario):
   PVCDetailSync.notifyModificationChange();

4. Las funciones trackForecastModification y trackPurchaseModification
   ya están interceptadas automáticamente.
*/






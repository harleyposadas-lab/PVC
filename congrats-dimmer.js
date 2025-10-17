// Función para mostrar el dimmer y redirigir a congrats.html
function showCongratsDimmer() {
    // Crear el dimmer dinámicamente
    const dimmerOverlay = document.createElement('div');
    dimmerOverlay.className = 'dimmer-overlay';
    dimmerOverlay.innerHTML = `
        <div class="dimmer-content">
            <div class="spinner-container">
                <div class="spinner"></div>
            </div>
            <h2 class="dimmer-title">Estamos procesando la solicitud</h2>
        </div>
    `;
    
    // Agregar estilos CSS
    const style = document.createElement('style');
    style.textContent = `
        .dimmer-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
        }

        .dimmer-content {
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 24px;
        }

        .spinner-container {
            width: 64px;
            height: 64px;
            position: relative;
        }

        .spinner {
            width: 64px;
            height: 64px;
            border: 4px solid #f3f3f3;
            border-top: 4px solid #3483FA;
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }

        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        .dimmer-title {
            font-family: 'Proxima Nova', sans-serif;
            font-weight: 400;
            font-size: 16px;
            line-height: 20px;
            color: #000000;
            margin: 0;
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(dimmerOverlay);
    
    // Guardar información del formulario en sessionStorage antes de redirigir
    const urlParams = new URLSearchParams(window.location.search);
    let products = urlParams.get('products') || '1'; // Default a 1 si no se especifica
    const supplier = urlParams.get('supplier') || '';
    
    // Determinar el tipo de formulario basado en la página actual
    let formType = 'leadtime'; // Default
    if (window.location.pathname.includes('forecast')) {
        formType = 'forecast';
        // Extraer productos del HTML para el formulario de forecast
        const productSpan = document.querySelector('.provider-info-row span');
        if (productSpan && productSpan.textContent.includes('Productos')) {
            const match = productSpan.textContent.match(/Productos (\d+)/);
            if (match) {
                products = match[1];
            }
        }
    } else if (window.location.pathname.includes('mixer')) {
        formType = 'mixer';
        // Para mixer, usar la información separada por proveedor
        const separatedDataStr = sessionStorage.getItem('mixerSeparatedData');
        if (separatedDataStr) {
            try {
                const separatedData = JSON.parse(separatedDataStr);
                // Para el congrats del mixer, usar el total de productos modificados
                products = separatedData.totalProducts.toString();
                console.log('🔍 DEBUG - Usando total de productos del mixer:', products);
            } catch (e) {
                console.log('❌ Error leyendo datos separados para congrats:', e);
                // Fallback: extraer del HTML
                const productSpan = document.querySelector('.provider-main-info span');
                if (productSpan && productSpan.textContent.includes('Productos')) {
                    const match = productSpan.textContent.match(/Productos (\d+)/);
                    if (match) {
                        products = match[1];
                    }
                }
            }
        } else {
            // Fallback: extraer del HTML
            const productSpan = document.querySelector('.provider-main-info span');
            if (productSpan && productSpan.textContent.includes('Productos')) {
                const match = productSpan.textContent.match(/Productos (\d+)/);
                if (match) {
                    products = match[1];
                }
            }
        }
    } else if (window.location.pathname.includes('combined')) {
        formType = 'combined';
    } else if (window.location.pathname.includes('form.html') || 
               document.querySelector('.provider-header span')) {
        // Formulario de proyección de compra - extraer productos del HTML
        formType = 'projection';
        const productSpan = document.querySelector('.provider-header span');
        if (productSpan && productSpan.textContent.includes('Productos')) {
            const match = productSpan.textContent.match(/Productos (\d+)/);
            if (match) {
                products = match[1];
            }
        }
    }
    
    // Guardar información en sessionStorage
    sessionStorage.setItem('formType', formType);
    sessionStorage.setItem('modifiedSKUs', products);
    sessionStorage.setItem('formData', JSON.stringify({
        supplier: supplier,
        products: products,
        formType: formType,
        timestamp: new Date().toISOString()
    }));
    
    console.log('💾 Información guardada en sessionStorage:', {
        formType: formType,
        modifiedSKUs: products,
        supplier: supplier
    });
    
    // Redirigir después de 2 segundos
    setTimeout(() => {
        window.location.href = 'congrats.html';
    }, 2000);
}

// Función para integrar el dimmer en un botón de formulario
function integrateCongratsDimmer(buttonSelector) {
    const button = document.querySelector(buttonSelector);
    if (button) {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            showCongratsDimmer();
        });
    }
} // Test edit Tue Sep  2 08:08:15 -05 2025

// Lead Time and Supplier Form Script - Manejo para cambios de lead time y proveedor

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Formulario Simplificado de Variables Modificadas inicializado');
    
    // Exponer funciones globalmente ANTES de cualquier otra cosa
window.updateSupplierInfo = updateSupplierInfo;
window.updateLeadTimeInfo = updateLeadTimeInfo;
window.resetLeadTimeTracking = resetLeadTimeTracking;
window.testSupplierHeaderUpdate = testSupplierHeaderUpdate;
window.debugLeadTimeForm = debugLeadTimeForm;
console.log('✅ Funciones expuestas globalmente');

// Función para actualizar el header del proveedor en tiempo real
function updateSupplierInfo(previousSupplier, newSupplier) {
    console.log('🔄 updateSupplierInfo llamado:', { previousSupplier, newSupplier });
    
    const providerHeader = document.getElementById('provider-header-name');
    if (providerHeader) {
        providerHeader.textContent = newSupplier;
        console.log('✅ Header del proveedor actualizado:', newSupplier);
    } else {
        console.error('❌ No se encontró el elemento provider-header-name');
    }
}

// Function to simulate processing with spinner
function processCardWithSpinner(card, callback, delay = 800) {
    console.log('🔄 processCardWithSpinner called with:', {
        card: card,
        hasCallback: !!callback,
        delay: delay
    });
    
    if (!card) {
        console.error('❌ processCardWithSpinner: card is null or undefined');
        return;
    }
    
    // Add processing state
    card.classList.add('processing');
    console.log('✅ Added processing class to card');
    
    // Simulate processing time
    setTimeout(() => {
        console.log('⏰ Spinner timeout completed');
        
        // Remove processing state
        card.classList.remove('processing');
        console.log('✅ Removed processing class from card');
        
        // Show the card
        card.classList.remove('hidden');
        console.log('✅ Removed hidden class from card');
        
        // Execute callback
        if (callback) {
            console.log('🔄 Executing callback');
            callback();
        }
    }, delay);
}

// Function to scroll to next module
function scrollToNextModule(targetElement) {
    if (targetElement) {
        setTimeout(() => {
            const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 64;
            const cardRect = targetElement.getBoundingClientRect();
            const targetPosition = window.pageYOffset + cardRect.top - navbarHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }, 100);
    }
}
    
    // Debug automático al cargar
    setTimeout(() => {
        console.log('🔍 Auto-debugging después de carga:');
        debugLeadTimeForm();
    }, 1000);
    
    // Implementar polling para detectar cambios en la URL (fallback)
    setupSupplierPolling();
    
    // Obtener parámetros de la URL
    updateFormWithURLParams();
    
    initializeLeadTimeForm();
    
    // Configurar validación de link de documentación
    setupLinkValidation();
    
    // Debug inmediato para verificar pills
    setTimeout(() => {
        console.log('🔍 Verificación inmediata de pills:');
        const pillsContainer = document.querySelector('.pills');
        if (pillsContainer) {
            const pills = pillsContainer.querySelectorAll('.pill');
            console.log(`📊 Pills encontradas: ${pills.length}`);
            pills.forEach((pill, index) => {
                console.log(`  ${index + 1}. "${pill.textContent}" (visible: ${pill.offsetHeight > 0})`);
            });
            if (pills.length === 0) {
                console.log('⚠️ No hay pills! Ejecutando detectChangesType() manualmente...');
                detectChangesType();
            }
        } else {
            console.log('❌ Contenedor .pills no encontrado');
        }
    }, 500);
    initializeFooter();
    monitorFormCompletion();
    initializeExitModal();
    initializeCancelModal();
});

// Actualizar formulario con parámetros de la URL
function updateFormWithURLParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const supplier = urlParams.get('supplier');
    const products = urlParams.get('products');
    
    console.log('📊 Parámetros recibidos:', { supplier, products });
    
    // Actualizar proveedor
    const providerHeader = document.getElementById('provider-header-name');
    if (providerHeader) {
        const finalSupplier = supplier || 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina';
        providerHeader.textContent = finalSupplier;
        console.log('✅ Proveedor actualizado:', finalSupplier);
    }
    
    // Actualizar cantidad de productos
    const productsSpan = document.querySelector('.provider-header span');
    if (productsSpan) {
        const productCount = products ? parseInt(products) : 1;
        const productText = `Productos ${productCount}`;
        productsSpan.textContent = productText;
        console.log('✅ Productos actualizados:', productText);
    }
    
    // Actualizar footer también
    const leadtimeTotalCount = document.getElementById('leadtime-total-count');
    if (leadtimeTotalCount && products) {
        leadtimeTotalCount.textContent = products;
    }
}

function initializeLeadTimeForm() {
    console.log('📋 Inicializando formulario simplificado de Variables Modificadas...');
    
    // Elementos principales
    const confirmChangesBtn = document.getElementById('confirm-leadtime-changes');
    const documentationCard = document.getElementById('leadtime-documentation-card');
    const leadtimeSection = document.getElementById('leadtime-changes-section');
    const supplierSection = document.getElementById('supplier-changes-section');
    
    // Detectar qué tipo de cambios se realizaron (esto también actualiza las pills)
    detectChangesType();
    
    // Inicializar botón de confirmación
    if (confirmChangesBtn) {
        confirmChangesBtn.addEventListener('click', () => {
            if (validateForm()) {
                documentationCard?.classList.remove('hidden');
                confirmChangesBtn.disabled = true;
                console.log('✅ Cambios confirmados, mostrando documentación');
            }
        });
    }
    
    // Inicializar botón de confirmación para cambio de proveedor
    const confirmSupplierChangeBtn = document.getElementById('confirm-supplier-change');
    
    if (confirmSupplierChangeBtn) {
        confirmSupplierChangeBtn.addEventListener('click', () => {
            console.log('🔘 Botón de proveedor presionado');
            const supplierChangeJustification = document.getElementById('supplier-change-justification');
            if (supplierChangeJustification && supplierChangeJustification.value.trim().length > 0) {
                // Deshabilitar botón inmediatamente
                        confirmSupplierChangeBtn.disabled = true;
        console.log('🔒 Botón de proveedor deshabilitado inmediatamente');
        console.log('🔍 Estado después de deshabilitar:', confirmSupplierChangeBtn.disabled);
        console.log('🔍 Atributo después de deshabilitar:', confirmSupplierChangeBtn.getAttribute('disabled'));
        
        // Verificar si el estado cambia inmediatamente
        setTimeout(() => {
            console.log('🔍 Estado después de 100ms:', confirmSupplierChangeBtn.disabled);
            console.log('🔍 Atributo después de 100ms:', confirmSupplierChangeBtn.getAttribute('disabled'));
        }, 100);
                
                // Limpiar estados de error
                hideFieldError(supplierChangeJustification);
                
                // Verificar si hay también cambios de leadtime pendientes
                const urlParams = new URLSearchParams(window.location.search);
                const modificationType = urlParams.get('modificationType');
                const leadtimeCard = document.getElementById('leadtime-change-card');
                
                if (modificationType === 'both' && leadtimeCard) {
                    // Caso: Flujo secuencial - mostrar card de leadtime después del proveedor
                    console.log('✅ Cambio de proveedor confirmado, mostrando card de leadtime (flujo secuencial)');
                    
                    // Aplicar spinner a la card actual (proveedor) y luego mostrar la siguiente
                    const supplierCard = document.querySelector('.card:has(#confirm-supplier-change)');
                    if (supplierCard) {
                        processCardWithSpinner(supplierCard, () => {
                            // Botón ya está deshabilitado desde el inicio del click
                            console.log('✅ Spinner completado, botón ya deshabilitado');
                            
                            // Mostrar la siguiente card (leadtime)
                            leadtimeCard.style.display = 'block';
                            leadtimeCard.classList.remove('hidden');
                            scrollToNextModule(leadtimeCard);
                            console.log('📄 Card de leadtime mostrada después del spinner');
                        });
                    }
                } else {
                    // Caso: Solo proveedor - mostrar documentación directamente
                    if (documentationCard) {
                        console.log('✅ Cambio de proveedor confirmado, mostrando documentación');
                        
                        // Aplicar spinner a la card actual (proveedor) y luego mostrar documentación
                        const supplierCard = document.querySelector('.card:has(#confirm-supplier-change)');
                        if (supplierCard) {
                                                    processCardWithSpinner(supplierCard, () => {
                            // Botón ya está deshabilitado desde el inicio del click
                            console.log('✅ Spinner completado, botón ya deshabilitado');
                                
                                // Mostrar la siguiente card (documentación)
                                documentationCard.style.display = 'block';
                                documentationCard.classList.remove('hidden');
                                scrollToNextModule(documentationCard);
                                console.log('📄 Card de documentación mostrada después del spinner');
                            });
                        }
                    } else {
                        console.log('❌ Card de documentación no encontrada');
                    }
                }
            } else {
                showFieldError(supplierChangeJustification);
                console.log('❌ Debe justificar el cambio de proveedor');
            }
        });
    }
    
    // Inicializar botón de confirmación para cambio de leadtime
    const confirmLeadtimeChangeBtn = document.getElementById('confirm-leadtime-change');
    
    if (confirmLeadtimeChangeBtn) {
        confirmLeadtimeChangeBtn.addEventListener('click', () => {
            console.log('🔘 Botón de leadtime presionado');
            const leadtimeChangeJustification = document.getElementById('leadtime-change-justification');
            if (leadtimeChangeJustification && leadtimeChangeJustification.value.trim().length > 0) {
                // Deshabilitar botón inmediatamente
                        confirmLeadtimeChangeBtn.disabled = true;
        console.log('🔒 Botón de leadtime deshabilitado inmediatamente');
        console.log('🔍 Estado después de deshabilitar:', confirmLeadtimeChangeBtn.disabled);
        console.log('🔍 Atributo después de deshabilitar:', confirmLeadtimeChangeBtn.getAttribute('disabled'));
        
        // Verificar si el estado cambia inmediatamente
        setTimeout(() => {
            console.log('🔍 Estado después de 100ms:', confirmLeadtimeChangeBtn.disabled);
            console.log('🔍 Atributo después de 100ms:', confirmLeadtimeChangeBtn.getAttribute('disabled'));
        }, 100);
                
                // Limpiar estados de error
                hideFieldError(leadtimeChangeJustification);
                
                // Mostrar la card de documentación con spinner
                if (documentationCard) {
                    console.log('✅ Cambio de leadtime confirmado, mostrando documentación');
                    
                    // Aplicar spinner a la card actual (leadtime) y luego mostrar documentación
                    const leadtimeCard = document.querySelector('.card:has(#confirm-leadtime-change)');
                    if (leadtimeCard) {
                        processCardWithSpinner(leadtimeCard, () => {
                            // Botón ya está deshabilitado desde el inicio del click
                            console.log('✅ Spinner completado, botón ya deshabilitado');
                            
                            // Mostrar la siguiente card (documentación)
                            documentationCard.style.display = 'block';
                            documentationCard.classList.remove('hidden');
                            scrollToNextModule(documentationCard);
                            console.log('📄 Card de documentación mostrada después del spinner');
                        });
                    }
                } else {
                    console.log('❌ Card de documentación no encontrada');
                }
            } else {
                showFieldError(leadtimeChangeJustification);
                console.log('❌ Debe justificar el cambio de leadtime');
            }
        });
    }
    
    // Contadores de caracteres
    setupCharacterCounters();
    
    // Validación en tiempo real
    setupRealTimeValidation();
    
    // Event listeners para re-habilitar botones cuando se modifican campos
    // Ejecutar después de un pequeño delay para asegurar que todos los elementos estén disponibles
    setTimeout(() => {
        setupButtonReactivation();
    }, 100);
    
    console.log('✅ Formulario simplificado de Variables Modificadas inicializado completamente');
}

// Variable para trackear si el leadtime fue modificado manualmente
let leadTimeModifiedManually = false;

function detectChangesType() {
    // Detectar cambios reales basados en parámetros URL
    const urlParams = new URLSearchParams(window.location.search);
    const modificationType = urlParams.get('modificationType') || 'supplier'; // Default a supplier
    
    // Detectar tipos de cambios basados en parámetros y estado actual
    let hasLeadTimeChanges = false;
    let hasSupplierChanges = false;
    let isLeadTimeManual = false;
    
    if (modificationType === 'leadtime') {
        hasLeadTimeChanges = true;
        isLeadTimeManual = true; // Si el modificationType es leadtime, significa que fue manual
        hasSupplierChanges = false;
    } else if (modificationType === 'supplier') {
        hasLeadTimeChanges = true; // Puede haber leadtime automático
        isLeadTimeManual = false; // Leadtime automático por cambio de proveedor
        hasSupplierChanges = true;
    } else if (modificationType === 'both') {
        hasLeadTimeChanges = true;
        isLeadTimeManual = true; // Si es 'both', entonces leadtime fue modificado manualmente
        hasSupplierChanges = true;
    }
    
    // También verificar si hay cambios reales detectados por tracking interno
    if (leadTimeModifiedManually) {
        hasLeadTimeChanges = true;
        isLeadTimeManual = true;
    }
    
    console.log('📊 Cambios detectados:', { 
        leadTime: hasLeadTimeChanges, 
        supplier: hasSupplierChanges,
        leadTimeManual: isLeadTimeManual,
        leadTimeModifiedManually: leadTimeModifiedManually,
        modificationType: modificationType
    });
    
    // Actualizar pills y cards según los cambios detectados
    updateVariablePills(hasLeadTimeChanges, hasSupplierChanges, isLeadTimeManual);
    updateCardsVisibility(hasLeadTimeChanges, hasSupplierChanges, isLeadTimeManual);
}

function updateVariablePills(hasLeadTime, hasSupplier, isLeadTimeManual = false) {
    const pillsContainer = document.querySelector('.pills');
    console.log('🏷️ updateVariablePills llamada con:', { hasLeadTime, hasSupplier, isLeadTimeManual });
    console.log('📦 Contenedor pills encontrado:', !!pillsContainer);
    
    if (!pillsContainer) {
        console.log('❌ No se encontró el contenedor .pills');
        return;
    }
    
    const existingPills = pillsContainer.querySelectorAll('.pill');
    console.log('🗑️ Eliminando pills existentes:', existingPills.length);
    existingPills.forEach(pill => pill.remove());
    
    // Lógica especial: Si hay cambios de proveedor y leadtime cambió automáticamente (no manualmente)
    // entonces solo mostrar el pill de PROVEEDOR
    if (hasSupplier && hasLeadTime && !isLeadTimeManual) {
        console.log('📋 Solo mostrando pill PROVEEDOR (leadtime cambió automáticamente)');
        const supplierPill = document.createElement('span');
        supplierPill.className = 'pill';
        supplierPill.textContent = 'PROVEEDOR';
        pillsContainer.appendChild(supplierPill);
        console.log('✅ Pill PROVEEDOR agregado');
        return;
    }
    
    console.log('📋 Mostrando pills individuales...');
    let pillsAdded = 0;
    
    // Lógica normal: mostrar pills según cambios individuales
    if (hasLeadTime) {
        const leadTimePill = document.createElement('span');
        leadTimePill.className = 'pill';
        leadTimePill.textContent = 'LEAD TIME';
        pillsContainer.appendChild(leadTimePill);
        pillsAdded++;
        console.log('✅ Pill LEAD TIME agregado');
    }
    
    if (hasSupplier) {
        const supplierPill = document.createElement('span');
        supplierPill.className = 'pill';
        supplierPill.textContent = 'PROVEEDOR';
        pillsContainer.appendChild(supplierPill);
        pillsAdded++;
        console.log('✅ Pill PROVEEDOR agregado');
    }
    
    console.log(`🏷️ Total de pills agregados: ${pillsAdded}`);
}

function updateCardsVisibility(hasLeadTime, hasSupplier, isLeadTimeManual = false) {
    const supplierCard = document.querySelector('#leadtime-form .card:has(#confirm-supplier-change)') || 
                        document.querySelector('.card:has(#confirm-supplier-change)');
    const leadtimeCard = document.getElementById('leadtime-change-card');
    
    console.log('🎴 updateCardsVisibility llamada con:', { hasLeadTime, hasSupplier, isLeadTimeManual });
    console.log('🎴 Cards encontradas:', { 
        supplierCard: !!supplierCard, 
        leadtimeCard: !!leadtimeCard 
    });
    
    // Lógica para mostrar/ocultar cards
    if (hasSupplier && hasLeadTime && !isLeadTimeManual) {
        // Solo cambio de proveedor (leadtime automático)
        console.log('🎴 CASO 1: Mostrando solo card de proveedor (leadtime automático)');
        if (supplierCard) {
            supplierCard.style.display = 'block';
            supplierCard.classList.remove('hidden');
        }
        if (leadtimeCard) {
            leadtimeCard.style.display = 'none';
            leadtimeCard.classList.add('hidden');
        }
    } else if (hasLeadTime && isLeadTimeManual && !hasSupplier) {
        // Solo cambio manual de leadtime
        console.log('🎴 CASO 2: Mostrando solo card de leadtime (manual)');
        if (supplierCard) {
            supplierCard.style.display = 'none';
            supplierCard.classList.add('hidden');
        }
        if (leadtimeCard) {
            leadtimeCard.style.display = 'block';
            leadtimeCard.classList.remove('hidden');
        }
    } else if (hasLeadTime && isLeadTimeManual && hasSupplier) {
        // Ambos cambios (proveedor Y leadtime manual) - FLUJO SECUENCIAL ACUMULATIVO
        console.log('🎴 CASO 3: Flujo secuencial acumulativo - Mostrando solo card de proveedor inicial');
        if (supplierCard) {
            supplierCard.style.display = 'block';
            supplierCard.classList.remove('hidden');
        }
        if (leadtimeCard) {
            leadtimeCard.style.display = 'none';
            leadtimeCard.classList.add('hidden');
        }
    } else if (hasSupplier && !hasLeadTime) {
        // Solo proveedor
        console.log('🎴 CASO 4: Solo proveedor');
        if (supplierCard) {
            supplierCard.style.display = 'block';
            supplierCard.classList.remove('hidden');
        }
        if (leadtimeCard) {
            leadtimeCard.style.display = 'none';
            leadtimeCard.classList.add('hidden');
        }
    } else {
        // Default: mostrar card de proveedor
        console.log('🎴 CASO DEFAULT: mostrando card de proveedor');
        if (supplierCard) {
            supplierCard.style.display = 'block';
            supplierCard.classList.remove('hidden');
        }
        if (leadtimeCard) {
            leadtimeCard.style.display = 'none';
            leadtimeCard.classList.add('hidden');
        }
    }
    
    // Debug final
    console.log('🎴 Estado final de cards:', {
        supplier: supplierCard ? `display: ${supplierCard.style.display}, hidden: ${supplierCard.classList.contains('hidden')}` : 'not found',
        leadtime: leadtimeCard ? `display: ${leadtimeCard.style.display}, hidden: ${leadtimeCard.classList.contains('hidden')}` : 'not found'
    });
}

function validateForm() {
    let isValid = true;
    const errorMessages = [];
    
    // Validar campo obligatorio de "Cambio de proveedor"
    const supplierChangeJustification = document.getElementById('supplier-change-justification');
    if (supplierChangeJustification && supplierChangeJustification.value.trim().length === 0) {
        isValid = false;
        errorMessages.push('La justificación del cambio de proveedor es obligatoria');
        showFieldError(supplierChangeJustification);
    }
    
    // Validar link de documentación si está visible y lleno
    const linkInput = document.getElementById('leadtime-analysis-link');
    const linkContainer = linkInput?.closest('.card');
    if (linkContainer && !linkContainer.classList.contains('hidden')) {
        if (linkInput.value.trim() && !isValidURL(linkInput.value)) {
            isValid = false;
            errorMessages.push('El link del simulador no es válido');
            showLinkError(linkInput);
        }
    }
    
    if (!isValid) {
        console.log('❌ Validación fallida:', errorMessages);
    } else {
        console.log('✅ Formulario válido');
    }
    
    return isValid;
}

function showFieldError(field) {
    const container = field.closest('.textarea-container');
    const justificationSection = field.closest('.justification-section');
    const errorMessage = container?.querySelector('.error-message');
    const textareaFooter = container?.querySelector('.textarea-footer');
    
    if (errorMessage) {
        errorMessage.style.display = 'flex';
    }
    if (justificationSection) {
        justificationSection.classList.add('error');
    }
    if (textareaFooter) {
        textareaFooter.classList.add('error');
    }
}

function hideFieldError(field) {
    const container = field.closest('.textarea-container');
    const justificationSection = field.closest('.justification-section');
    const errorMessage = container?.querySelector('.error-message');
    const textareaFooter = container?.querySelector('.textarea-footer');
    
    if (errorMessage) {
        errorMessage.style.display = 'none';
    }
    if (justificationSection) {
        justificationSection.classList.remove('error');
    }
    if (textareaFooter) {
        textareaFooter.classList.remove('error');
    }
}

function setupRealTimeValidation() {
    const requiredTextareas = document.querySelectorAll('#leadtime-justification, #supplier-justification, #supplier-change-justification, #leadtime-change-justification');
    
    requiredTextareas.forEach(textarea => {
        textarea.addEventListener('input', (e) => {
            if (e.target.value.trim().length > 0) {
                hideFieldError(e.target);
            }
        });
        
        textarea.addEventListener('blur', (e) => {
            if (e.target.value.trim().length === 0) {
                showFieldError(e.target);
            }
        });
    });
}

function setupCharacterCounters() {
    const textareas = document.querySelectorAll('textarea[maxlength]');
    
    textareas.forEach(textarea => {
        const container = textarea.closest('.textarea-container');
        const counter = container?.querySelector('.char-counter');
        
        if (counter) {
            textarea.addEventListener('input', (e) => {
                const current = e.target.value.length;
                const max = e.target.maxLength;
                counter.textContent = `${current}/${max}`;
                
                // Validación visual
                if (current > max * 0.9) {
                    counter.style.color = '#FF7733';
                } else {
                    counter.style.color = 'rgba(0, 0, 0, 0.55)';
                }
            });
        }
    });
}

// Funciones para actualizar información desde la tabla principal
function updateLeadTimeInfo(calculated, selected, isManualChange = false) {
    const calculatedElement = document.getElementById('calculated-leadtime');
    const selectedElement = document.getElementById('selected-leadtime');
    
    if (calculatedElement) calculatedElement.textContent = `${calculated} días`;
    if (selectedElement) selectedElement.textContent = `${selected} días`;
    
    // Actualizar el tracking de modificación manual
    if (isManualChange) {
        leadTimeModifiedManually = true;
        console.log(`⏱️ Lead Time actualizado MANUALMENTE: ${calculated} → ${selected} días`);
    } else {
        console.log(`⏱️ Lead Time actualizado AUTOMÁTICAMENTE: ${calculated} → ${selected} días`);
    }
    
    // Actualizar pills después del cambio
    detectChangesType();
}

function updateSupplierInfo(previous, selected) {
    const previousElement = document.getElementById('previous-supplier');
    const selectedElement = document.getElementById('selected-supplier');
    const headerElement = document.getElementById('provider-header-name');
    
    if (previousElement) previousElement.textContent = previous;
    if (selectedElement) selectedElement.textContent = selected;
    
    // Actualizar el header del proveedor con el nuevo proveedor seleccionado
    if (headerElement) {
        headerElement.textContent = selected;
        console.log(`📝 Header del proveedor actualizado a: ${selected}`);
    }
    
    console.log(`🏢 Proveedor actualizado: ${previous} → ${selected}`);
    
    // Actualizar pills después del cambio de proveedor
    detectChangesType();
}

// Funciones de utilidad
window.getLeadTimeFormData = function() {
    const leadtimeJustification = document.getElementById('leadtime-justification')?.value || '';
    const supplierJustification = document.getElementById('supplier-justification')?.value || '';
    const analysisLink = document.getElementById('leadtime-analysis-link')?.value || '';
    
    const selectedImpactFactors = Array.from(document.querySelectorAll('input[id^="impact"]:checked'))
        .map(cb => cb.nextElementSibling.textContent);
    
    const leadtimeInfo = {
        calculated: document.getElementById('calculated-leadtime')?.textContent || '',
        selected: document.getElementById('selected-leadtime')?.textContent || ''
    };
    
    const supplierInfo = {
        previous: document.getElementById('previous-supplier')?.textContent || '',
        selected: document.getElementById('selected-supplier')?.textContent || ''
    };
    
    return {
        leadtimeJustification,
        supplierJustification,
        analysisLink,
        impactFactors: selectedImpactFactors,
        leadtimeInfo,
        supplierInfo,
        formType: 'leadtime-supplier'
    };
};

// Función para reiniciar el tracking de modificaciones manuales
function resetLeadTimeTracking() {
    leadTimeModifiedManually = false;
    console.log('🔄 Tracking de leadtime manual reiniciado');
}

// Función de debugging para probar el sistema de pills y cards dinámicos
window.testLeadTimeFormDynamics = function() {
    console.log('🐛 DEBUG: Estado del formulario de leadtime');
    
    const urlParams = new URLSearchParams(window.location.search);
    const modificationType = urlParams.get('modificationType');
    const pillsContainer = document.querySelector('.pills');
    const currentPills = pillsContainer ? Array.from(pillsContainer.querySelectorAll('.pill')).map(p => p.textContent) : [];
    
    const supplierCard = document.querySelector('.card:has(#confirm-supplier-change)');
    const leadtimeCard = document.getElementById('leadtime-change-card');
    
    // Simular la lógica de detectChangesType para ver qué está pasando
    let hasLeadTimeChanges = false;
    let hasSupplierChanges = false;
    let isLeadTimeManual = false;
    
    if (modificationType === 'leadtime') {
        hasLeadTimeChanges = true;
        isLeadTimeManual = true;
        hasSupplierChanges = false;
    } else if (modificationType === 'supplier') {
        hasLeadTimeChanges = true;
        isLeadTimeManual = false;
        hasSupplierChanges = true;
    } else if (modificationType === 'both') {
        hasLeadTimeChanges = true;
        isLeadTimeManual = true;
        hasSupplierChanges = true;
    }
    
    console.log('📊 Parámetros URL:', {
        supplier: urlParams.get('supplier'),
        products: urlParams.get('products'),
        modificationType: modificationType
    });
    console.log('🏷️ Pills actuales:', currentPills);
    console.log('🎯 Lógica de detección:', {
        hasLeadTimeChanges,
        hasSupplierChanges,
        isLeadTimeManual,
        leadTimeModifiedManually
    });
    console.log('🎴 Estado de cards:', {
        supplierCard: {
            found: !!supplierCard,
            display: supplierCard ? supplierCard.style.display : 'not found',
            hidden: supplierCard ? supplierCard.classList.contains('hidden') : 'not found'
        },
        leadtimeCard: {
            found: !!leadtimeCard,
            display: leadtimeCard ? leadtimeCard.style.display : 'not found',
            hidden: leadtimeCard ? leadtimeCard.classList.contains('hidden') : 'not found'
        }
    });
    
    // Mostrar qué caso debería aplicarse
    let expectedCase = 'unknown';
    if (hasSupplierChanges && hasLeadTimeChanges && !isLeadTimeManual) {
        expectedCase = 'CASO 1: Solo proveedor (leadtime automático)';
    } else if (hasLeadTimeChanges && isLeadTimeManual && !hasSupplierChanges) {
        expectedCase = 'CASO 2: Solo leadtime (manual)';
    } else if (hasLeadTimeChanges && isLeadTimeManual && hasSupplierChanges) {
        expectedCase = 'CASO 3: Flujo secuencial acumulativo (proveedor + leadtime + documentación)';
    } else if (hasSupplierChanges && !hasLeadTimeChanges) {
        expectedCase = 'CASO 4: Solo proveedor';
    } else {
        expectedCase = 'CASO DEFAULT: proveedor';
    }
    console.log('🎯 Caso esperado:', expectedCase);
    
    return {
        urlParams: Object.fromEntries(urlParams),
        currentPills,
        logic: { hasLeadTimeChanges, hasSupplierChanges, isLeadTimeManual, leadTimeModifiedManually },
        expectedCase,
        cardVisibility: {
            supplier: supplierCard ? `display: ${supplierCard.style.display}, hidden: ${supplierCard.classList.contains('hidden')}` : 'not found',
            leadtime: leadtimeCard ? `display: ${leadtimeCard.style.display}, hidden: ${leadtimeCard.classList.contains('hidden')}` : 'not found'
        }
    };
};

// NOTA: Las funciones ya se exponen en el DOMContentLoaded para timing correcto

// FUNCIÓN DE TESTING - Prueba la actualización del header
function testSupplierHeaderUpdate() {
    console.log('🧪 Probando actualización del header del proveedor...');
    
    const headerElement = document.getElementById('provider-header-name');
    if (headerElement) {
        console.log('✅ Elemento header encontrado:', headerElement);
        console.log('📝 Texto actual:', headerElement.textContent);
        
        // Probar actualización
        updateSupplierInfo(
            'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina',
            'SOMOS SISTEMAS DE ENSINO S.A. | CD SJC'
        );
        
        console.log('📝 Texto después de la actualización:', headerElement.textContent);
    } else {
        console.error('❌ Elemento header NO encontrado!');
    }
}

// FUNCIÓN DE DEBUGGING COMPLETO
function debugLeadTimeForm() {
    console.log('🔍 === DEBUGGING COMPLETO DEL FORMULARIO LEADTIME ===');
    console.log('📊 Window functions available:');
    console.log('  - updateSupplierInfo:', typeof window.updateSupplierInfo);
    console.log('  - updateLeadTimeInfo:', typeof window.updateLeadTimeInfo);
    console.log('  - resetLeadTimeTracking:', typeof window.resetLeadTimeTracking);
    console.log('  - testSupplierHeaderUpdate:', typeof window.testSupplierHeaderUpdate);
    
    console.log('📊 DOM elements:');
    const headerElement = document.getElementById('provider-header-name');
    console.log('  - provider-header-name:', !!headerElement, headerElement?.textContent);
    
    const previousElement = document.getElementById('previous-supplier');
    console.log('  - previous-supplier:', !!previousElement, previousElement?.textContent);
    
    const selectedElement = document.getElementById('selected-supplier');
    console.log('  - selected-supplier:', !!selectedElement, selectedElement?.textContent);
    
    console.log('📊 Variables:');
    console.log('  - leadTimeModifiedManually:', leadTimeModifiedManually);
    
    console.log('🎯 Para testing manual, ejecuta:');
    console.log('  testSupplierHeaderUpdate()');
    console.log('🔍 === FIN DEBUGGING ===');
}

// Función para detectar cambios de proveedor via localStorage (comunicación cross-tab)
function setupSupplierPolling() {
    console.log('🔄 Configurando polling para detectar cambios de proveedor...');
    
    // Verificar cambios cada 500ms
    let lastSupplier = '';
    
    const checkForSupplierUpdates = () => {
        try {
            // Verificar si hay mensaje de actualización en localStorage
            const supplierUpdate = localStorage.getItem('leadtime-supplier-update');
            if (supplierUpdate) {
                const updateData = JSON.parse(supplierUpdate);
                console.log('🔔 Actualización de proveedor detectada via localStorage:', updateData);
                
                // Aplicar la actualización
                updateSupplierInfo(updateData.previous, updateData.selected);
                
                // Limpiar el mensaje
                localStorage.removeItem('leadtime-supplier-update');
                console.log('✅ Actualización aplicada y mensaje limpiado');
            }
        } catch (error) {
            // Ignorar errores de parsing, continuar polling
        }
    };
    
    // Iniciar polling
    setInterval(checkForSupplierUpdates, 500);
    console.log('✅ Polling configurado (cada 500ms)');
}

// NOTA: Las funciones ya se exponen en el DOMContentLoaded

// INSTRUCCIONES DE USO:
// - Para cambios MANUALES de leadtime: updateLeadTimeInfo(calculated, selected, true)
// - Para cambios AUTOMÁTICOS de leadtime: updateLeadTimeInfo(calculated, selected, false) o updateLeadTimeInfo(calculated, selected)
// - Para cambios de proveedor: updateSupplierInfo(previous, selected) 
//   → Actualiza la sección de cambios de proveedor Y el header del proveedor
// - Para reiniciar tracking: resetLeadTimeTracking()
// - Para probar la funcionalidad: testSupplierHeaderUpdate() en la consola del navegador

// Function to simulate processing with spinner
function processCardWithSpinner(card, callback, delay = 1200) {
    // Add processing state
    card.classList.add('processing');
    
    // Simulate processing time
    setTimeout(() => {
        // Remove processing state
        card.classList.remove('processing');
        
        // Execute callback function
        if (callback && typeof callback === 'function') {
            callback();
        }
    }, delay);
}

// Function for smooth scroll to next module
function scrollToNextModule(targetElement) {
    if (!targetElement) return;
    
    setTimeout(() => {
        const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 64;
        const cardRect = targetElement.getBoundingClientRect();
        const targetPosition = window.pageYOffset + cardRect.top - navbarHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }, 100);
}

// Footer logic for projection justification tracking
function initializeFooter() {
    const cancelBtn = document.getElementById('leadtime-cancel-btn');
    const createBtn = document.getElementById('leadtime-create-btn');
    const justifiedCount = document.getElementById('leadtime-justified-count');
    const totalCount = document.getElementById('leadtime-total-count');
    
    // Set initial values
    totalCount.textContent = '1';
    updateFooterProgress();
    
    // Cancel button functionality is handled by initializeCancelModal()
    
    // Create projection button functionality is handled by congrats-dimmer.js in the HTML
    // The button will be enabled/disabled by updateFooterProgress()
}

// Update footer progress based on form completion
function updateFooterProgress() {
    const createBtn = document.getElementById('leadtime-create-btn');
    const justifiedCount = document.getElementById('leadtime-justified-count');
    
    // Check if documentation module is visible and has URL
    const documentationCard = document.getElementById('leadtime-documentation-card');
    const analysisLinkInput = document.getElementById('leadtime-analysis-link');
    
    // Quick validation for specific documentation link
    const DOCS_LINK = 'https://docs.google.com/spreadsheets/d/1EKEshPd2JulvQ8csoPdtCmPOpYgMJ3EoeDoLRA0wHa0/edit?gid=970199002#gid=970199002';
    
    if (documentationCard && !documentationCard.classList.contains('hidden') && 
        analysisLinkInput && analysisLinkInput.value.trim() !== '') {
        
        // Fast-track validation for the specific docs link
        const inputValue = analysisLinkInput.value.trim();
        const isValidUrl = inputValue.startsWith('http') && inputValue.includes('.');
        const isSpecificDocsLink = inputValue === DOCS_LINK;
        
        if (isSpecificDocsLink || isValidUrl) {
            // Form is complete
            const count = 1;
            justifiedCount.textContent = count;
            
            // Update singular/plural text
            const justifiedTextSpan = document.getElementById('leadtime-justified-text');
            if (justifiedTextSpan) {
                const totalCountSpan = document.getElementById('leadtime-total-count');
                const total = parseInt(totalCountSpan?.textContent || '1');
                justifiedTextSpan.textContent = total === 1 ? 'justificada' : 'justificadas';
            }
            
            if (createBtn) {
                createBtn.disabled = false;
            }
            
            // Footer ya está siempre visible, no necesita mostrarse
            
            console.log('✅ Footer activated:', isSpecificDocsLink ? 'Docs link recognized' : 'Valid URL');
        } else {
            // Invalid URL
            const count = 0;
            justifiedCount.textContent = count;
            
            // Update singular/plural text
            const justifiedTextSpan = document.getElementById('leadtime-justified-text');
            if (justifiedTextSpan) {
                const totalCountSpan = document.getElementById('leadtime-total-count');
                const total = parseInt(totalCountSpan?.textContent || '1');
                justifiedTextSpan.textContent = total === 1 ? 'justificada' : 'justificadas';
            }
            
            if (createBtn) {
                createBtn.disabled = true;
            }
            
            // Footer permanece visible, solo se deshabilita el botón
        }
    } else {
        // Form is incomplete
        const count = 0;
        justifiedCount.textContent = count;
        
        // Update singular/plural text
        const justifiedTextSpan = document.getElementById('leadtime-justified-text');
        if (justifiedTextSpan) {
            const totalCountSpan = document.getElementById('leadtime-total-count');
                const total = parseInt(totalCountSpan?.textContent || '1');
                justifiedTextSpan.textContent = total === 1 ? 'justificada' : 'justificadas';
        }
        
        if (createBtn) {
            createBtn.disabled = true;
        }
        
        // Footer permanece visible, solo se deshabilita el botón
    }
}

// Monitor form completion
function monitorFormCompletion() {
    const analysisLinkInput = document.getElementById('leadtime-analysis-link');
    
    if (analysisLinkInput) {
        analysisLinkInput.addEventListener('input', updateFooterProgress);
        analysisLinkInput.addEventListener('blur', updateFooterProgress);
        
        // Add suggested link functionality
        setupSuggestedLink(analysisLinkInput);
    }
    
    // Also monitor when documentation card becomes visible
    const observer = new MutationObserver(() => {
        updateFooterProgress();
    });
    
    const documentationCard = document.getElementById('leadtime-documentation-card');
    if (documentationCard) {
        observer.observe(documentationCard, {
            attributes: true,
            attributeFilter: ['class']
        });
    }
}

// Setup suggested link tooltip functionality
function setupSuggestedLink(input) {
    const SUGGESTED_LINK = 'https://docs.google.com/spreadsheets/d/1EKEshPd2JulvQ8csoPdtCmPOpYgMJ3EoeDoLRA0wHa0/edit?gid=970199002#gid=970199002';
    
    // Create tooltip
    const inputContainer = input.parentElement;
    const tooltip = document.createElement('div');
    tooltip.className = 'link-tooltip';
    tooltip.innerHTML = `
        <div class="tooltip-content">
            <div class="tooltip-text">💡 Link recomendado del simulador:</div>
            <div class="tooltip-link" data-link="${SUGGESTED_LINK}">
                ${SUGGESTED_LINK}
            </div>
        </div>
    `;
    
    // Insert tooltip after input
    inputContainer.appendChild(tooltip);
    
    // Show tooltip on focus (only if field is empty)
    input.addEventListener('focus', () => {
        if (input.value.trim() === '') {
            tooltip.classList.add('show');
            console.log('💡 Tooltip mostrado - campo vacío');
        }
    });
    
    // Hide tooltip on blur
    input.addEventListener('blur', (e) => {
        // Small delay to allow click on tooltip
        setTimeout(() => {
            if (!tooltip.contains(e.relatedTarget)) {
                tooltip.classList.remove('show');
            }
        }, 150);
    });
    
    // Hide tooltip when user starts typing
    input.addEventListener('input', () => {
        if (input.value.trim() !== '') {
            tooltip.classList.remove('show');
        }
    });
    
    // Click handler for tooltip link
    const tooltipLink = tooltip.querySelector('.tooltip-link');
    tooltipLink.addEventListener('click', (e) => {
        e.preventDefault();
        const link = e.target.getAttribute('data-link');
        
        // Fill input with suggested link
        input.value = link;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        
        // Hide tooltip
        tooltip.classList.remove('show');
        
        // Focus input to show validation
        input.focus();
        
        console.log('✅ Link sugerido aplicado desde tooltip');
    });
}

// Function to show footer with smooth slide up animation
function showFooter() {
    const footer = document.querySelector('.page-footer');
    if (footer) {
        // Force a reflow to ensure the transition works properly
        footer.offsetHeight;
        
        footer.classList.remove('hidden');
        console.log('✅ Footer mostrado con animación');
    }
}

// Function to hide footer with smooth slide down animation
function hideFooter() {
    const footer = document.querySelector('.page-footer');
    if (footer) {
        footer.classList.add('hidden');
        console.log('🔒 Footer ocultado con animación');
    }
}

// =================== EXIT MODAL FUNCTIONALITY ===================

function initializeExitModal() {
    const backButton = document.getElementById('back-button');
    const exitModal = document.getElementById('exit-modal');
    const confirmExitButton = document.getElementById('confirm-exit');
    const cancelExitButton = document.getElementById('cancel-exit');

    if (backButton && exitModal) {
        backButton.addEventListener('click', (e) => {
            e.preventDefault();
            // Show the exit confirmation modal
            exitModal.classList.remove('hidden');
            console.log('💬 Modal de salida mostrado');
        });
    }

    if (confirmExitButton) {
        confirmExitButton.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            console.log('✅ Confirmado: Regresar a la página anterior');
            if (exitModal) exitModal.classList.add('hidden');
            
            // Detectar desde dónde vino el usuario
            const referrer = document.referrer;
            console.log('🔍 Referrer:', referrer);
            
            if (referrer && referrer.includes('Edicion_de_proyeccion_pendiente.html')) {
                window.location.href = 'Edicion_de_proyeccion_pendiente.html';
            } else if (referrer && referrer.includes('Proyector_de_ventas_y_compras.html')) {
                window.location.href = 'Proyector_de_ventas_y_compras.html';
            } else {
                window.history.length > 1 ? window.history.back() : window.location.href = 'Proyector_de_ventas_y_compras.html';
            }
        });
    }

    if (cancelExitButton) {
        cancelExitButton.addEventListener('click', () => {
            exitModal.classList.add('hidden');
            console.log('❌ Cancelado: Continuar en el formulario');
        });
    }

    console.log('✅ Modal de salida inicializado');
}

// =================== CANCEL MODAL FUNCTIONALITY ===================

function initializeCancelModal() {
    const cancelButton = document.getElementById('leadtime-cancel-btn');
    const cancelModal = document.getElementById('cancel-modal');
    const confirmCancelButton = document.getElementById('confirm-cancel');
    const cancelCancelButton = document.getElementById('cancel-cancel');

    if (cancelButton && cancelModal) {
        cancelButton.addEventListener('click', (e) => {
            e.preventDefault();
            // Show the cancel confirmation modal
            cancelModal.classList.remove('hidden');
            console.log('💬 Modal de cancelación mostrado');
        });
    }

    if (confirmCancelButton) {
        confirmCancelButton.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            console.log('✅ Confirmado: Cancelar y volver a la página anterior');
            if (cancelModal) cancelModal.classList.add('hidden');
            
            // Detectar desde dónde vino el usuario
            const referrer = document.referrer;
            console.log('🔍 Referrer:', referrer);
            
            if (referrer && referrer.includes('Edicion_de_proyeccion_pendiente.html')) {
                window.location.href = 'Edicion_de_proyeccion_pendiente.html';
            } else if (referrer && referrer.includes('Proyector_de_ventas_y_compras.html')) {
                window.location.href = 'Proyector_de_ventas_y_compras.html';
            } else {
                window.history.length > 1 ? window.history.back() : window.location.href = 'Proyector_de_ventas_y_compras.html';
            }
        });
    }

    if (cancelCancelButton) {
        cancelCancelButton.addEventListener('click', () => {
            cancelModal.classList.add('hidden');
            console.log('❌ Cancelado: Continuar en el formulario');
        });
    }

    console.log('✅ Modal de cancelación inicializado');
}

    console.log('📋 Formulario Simplificado de Variables Modificadas cargado completamente');

// Función para validar URLs
function isValidURL(string) {
    try {
        const url = new URL(string);
        return url.protocol === "http:" || url.protocol === "https:";
    } catch (_) {
        return false;
    }
}

// Función para configurar validación en tiempo real del link de documentación
function setupLinkValidation() {
    const analysisLinkInput = document.getElementById('leadtime-analysis-link');
    const inputContainer = analysisLinkInput?.closest('.input-container');
    
    if (analysisLinkInput && inputContainer) {
        console.log('🔗 Configurando validación en tiempo real para link de documentación');
        
        analysisLinkInput.addEventListener('input', () => {
            const value = analysisLinkInput.value.trim();
            
            if (value === '') {
                // Remove all states when empty
                inputContainer.classList.remove('error', 'valid-link');
                console.log('🔗 Link vacío - sin validación');
            } else if (!isValidURL(value)) {
                // Show error for invalid URL, hide caution
                inputContainer.classList.add('error');
                inputContainer.classList.remove('valid-link');
                console.log('🔗 Link inválido - mostrando error');
            } else {
                // Show caution for valid URL, hide error
                inputContainer.classList.remove('error');
                inputContainer.classList.add('valid-link');
                console.log('🔗 Link válido - mostrando mensaje de precaución');
            }
        });
        
        console.log('✅ Validación de link configurada correctamente');
    } else {
        console.log('❌ No se pudo configurar validación de link - elementos no encontrados');
    }
}

// Función de debugging para probar errores del campo "Justifica el cambio"
window.testSupplierChangeValidation = function() {
    console.log('🧪 Probando validación del campo "Justifica el cambio"...');
    const supplierChangeField = document.getElementById('supplier-change-justification');
    
    if (supplierChangeField) {
        // Simular campo vacío (mostrar error)
        supplierChangeField.value = '';
        showFieldError(supplierChangeField);
        console.log('✅ Error mostrado - Campo vacío');
        
        setTimeout(() => {
            // Simular campo lleno (ocultar error)
            supplierChangeField.value = 'Texto de prueba';
            hideFieldError(supplierChangeField);
            console.log('✅ Error ocultado - Campo con contenido');
        }, 3000);
    } else {
        console.log('❌ Campo #supplier-change-justification no encontrado');
    }
};

console.log('🧪 Función de test disponible: testSupplierChangeValidation()');
console.log('💡 Ejecuta testSupplierChangeValidation() en la consola para probar la validación');

// Función de debugging para probar el flujo completo: justificación + confirmación + documentación
window.testSupplierChangeFlow = function() {
    console.log('🧪 Probando flujo completo del cambio de proveedor...');
    const supplierChangeField = document.getElementById('supplier-change-justification');
    const confirmBtn = document.getElementById('confirm-supplier-change');
    const documentationCard = document.getElementById('leadtime-documentation-card');
    
    if (supplierChangeField && confirmBtn && documentationCard) {
        // Paso 1: Agregar justificación
        supplierChangeField.value = 'Cambio de proveedor para mejorar costos y tiempos de entrega.';
        console.log('✅ Paso 1: Justificación agregada');
        
        // Paso 2: Simular click en confirmar
        setTimeout(() => {
            confirmBtn.click();
            console.log('✅ Paso 2: Botón confirmar clickeado');
            
            // Paso 3: Verificar que aparece documentación
            setTimeout(() => {
                const isVisible = !documentationCard.classList.contains('hidden');
                if (isVisible) {
                    console.log('✅ Paso 3: Card de documentación mostrada correctamente');
                    console.log('🎉 ¡Flujo completo funcionando!');
                } else {
                    console.log('❌ Error: Card de documentación no se mostró');
                }
            }, 200);
        }, 1000);
    } else {
        console.log('❌ Algunos elementos no encontrados:', {
            supplierChangeField: !!supplierChangeField,
            confirmBtn: !!confirmBtn,
            documentationCard: !!documentationCard
        });
    }
};

console.log('🧪 Función de test completo disponible: testSupplierChangeFlow()');
console.log('💡 Ejecuta testSupplierChangeFlow() para probar todo el flujo');

// Función de debugging para verificar la generación de pills
window.debugPills = function() {
    console.log('🧪 Debuggeando generación de pills...');
    
    const pillsContainer = document.querySelector('.pills');
    console.log('📦 Contenedor pills:', pillsContainer);
    
    if (pillsContainer) {
        const currentPills = pillsContainer.querySelectorAll('.pill');
        console.log('🏷️ Pills actuales:', currentPills.length);
        currentPills.forEach((pill, index) => {
            console.log(`  ${index + 1}. ${pill.textContent}`);
        });
        
        console.log('🔧 Probando regeneración de pills...');
        updateVariablePills(true, true, false);
        
        setTimeout(() => {
            const newPills = pillsContainer.querySelectorAll('.pill');
            console.log('🏷️ Pills después de regenerar:', newPills.length);
            newPills.forEach((pill, index) => {
                console.log(`  ${index + 1}. ${pill.textContent}`);
            });
        }, 100);
    } else {
        console.log('❌ No se encontró el contenedor .pills');
        console.log('🔍 Buscando en todo el documento...');
        const allElements = document.querySelectorAll('*');
        const pillsElements = Array.from(allElements).filter(el => 
            el.className && el.className.includes('pill')
        );
        console.log('🔍 Elementos con clase "pill":', pillsElements);
    }
};

// Función para forzar regeneración de pills con diferentes parámetros
window.testPillsGeneration = function() {
    console.log('🧪 Probando diferentes combinaciones de pills...');
    
    console.log('1️⃣ Solo LEAD TIME:');
    updateVariablePills(true, false, false);
    
    setTimeout(() => {
        console.log('2️⃣ Solo PROVEEDOR:');
        updateVariablePills(false, true, false);
        
        setTimeout(() => {
            console.log('3️⃣ Ambos (manual):');
            updateVariablePills(true, true, true);
            
            setTimeout(() => {
                console.log('4️⃣ Ambos (automático - solo PROVEEDOR):');
                updateVariablePills(true, true, false);
            }, 1000);
        }, 1000);
    }, 1000);
};

console.log('🧪 Funciones de debugging disponibles:');
console.log('💡 debugPills() - Verificar estado actual');
console.log('💡 testPillsGeneration() - Probar diferentes combinaciones');

// Test simple para verificar si las pills aparecen
window.quickPillsTest = function() {
    console.log('⚡ Test rápido de pills...');
    const container = document.querySelector('.pills');
    if (!container) {
        console.log('❌ No se encontró .pills container');
        return;
    }
    
    console.log('✅ Container encontrado');
    console.log('🧹 Limpiando container...');
    container.innerHTML = '';
    
    console.log('🏷️ Agregando pill manual...');
    container.innerHTML = '<span class="pill">TEST MANUAL</span>';
    
    setTimeout(() => {
        const testPill = container.querySelector('.pill');
        if (testPill) {
            console.log('✅ Pill manual agregada exitosamente');
            console.log('🎨 Estilos aplicados:', getComputedStyle(testPill).backgroundColor);
            
            console.log('🔄 Probando función updateVariablePills...');
            updateVariablePills(false, true, false);
        } else {
            console.log('❌ Pill manual no encontrada');
        }
    }, 100);
};

console.log('💡 quickPillsTest() - Test manual simple');

// Función de testing para el comportamiento del link de documentación
window.testLinkValidation = function() {
    console.log('🧪 Probando validación del link de documentación...');
    const linkInput = document.getElementById('leadtime-analysis-link');
    const inputContainer = linkInput?.closest('.input-container');
    
    if (linkInput && inputContainer) {
        console.log('✅ Elementos encontrados');
        
        // Test 1: Link vacío
        console.log('1️⃣ Probando campo vacío...');
        linkInput.value = '';
        linkInput.dispatchEvent(new Event('input', { bubbles: true }));
        
        setTimeout(() => {
            console.log(`Estado: error=${inputContainer.classList.contains('error')}, valid-link=${inputContainer.classList.contains('valid-link')}`);
            
            // Test 2: Link inválido
            console.log('2️⃣ Probando link inválido...');
            linkInput.value = 'texto-invalido';
            linkInput.dispatchEvent(new Event('input', { bubbles: true }));
            
            setTimeout(() => {
                console.log(`Estado: error=${inputContainer.classList.contains('error')}, valid-link=${inputContainer.classList.contains('valid-link')}`);
                
                // Test 3: Link válido
                console.log('3️⃣ Probando link válido...');
                linkInput.value = 'https://docs.google.com/spreadsheets/d/1EKEshPd2JulvQ8csoPdtCmPOpYgMJ3EoeDoLRA0wHa0/edit';
                linkInput.dispatchEvent(new Event('input', { bubbles: true }));
                
                setTimeout(() => {
                    console.log(`Estado: error=${inputContainer.classList.contains('error')}, valid-link=${inputContainer.classList.contains('valid-link')}`);
                    console.log('🎉 Test de validación de link completado');
                }, 100);
            }, 100);
        }, 100);
    } else {
        console.log('❌ Elementos no encontrados');
    }
};

console.log('💡 testLinkValidation() - Probar validación de link de documentación');

// Función para mostrar automáticamente la documentación y probar el comportamiento
window.testFullDocumentationFlow = function() {
    console.log('🧪 Probando flujo completo: mostrar documentación + validación link...');
    
    const documentationCard = document.getElementById('leadtime-documentation-card');
    const supplierChangeField = document.getElementById('supplier-change-justification');
    const confirmBtn = document.getElementById('confirm-supplier-change');
    
    if (documentationCard && supplierChangeField && confirmBtn) {
        // Paso 1: Agregar justificación y confirmar para mostrar documentación
        supplierChangeField.value = 'Cambio para prueba de funcionalidad completa';
        console.log('✅ Paso 1: Justificación agregada');
        
        setTimeout(() => {
            confirmBtn.click();
            console.log('✅ Paso 2: Documentación mostrada');
            
            // Paso 3: Probar validación de link
            setTimeout(() => {
                if (!documentationCard.classList.contains('hidden')) {
                    console.log('✅ Paso 3: Documentación visible, probando validación...');
                    testLinkValidation();
                } else {
                    console.log('❌ Error: Documentación no se mostró');
                }
            }, 500);
        }, 1000);
    } else {
        console.log('❌ Algunos elementos no encontrados para test completo');
    }
};

console.log('💡 testFullDocumentationFlow() - Test completo del flujo documentación + validación');

// Función para verificar que el FAB esté presente y correctamente posicionado
window.testFABPresence = function() {
    console.log('🧪 Verificando presencia del FAB...');
    
    const fab = document.querySelector('.fab.with-footer');
    const footer = document.querySelector('.page-footer');
    
    if (fab) {
        const fabStyles = getComputedStyle(fab);
        const footerStyles = footer ? getComputedStyle(footer) : null;
        
        console.log('✅ FAB encontrado');
        console.log(`📐 Posición: ${fabStyles.position}`);
        console.log(`📐 Bottom: ${fabStyles.bottom}`);
        console.log(`📐 Right: ${fabStyles.right}`);
        console.log(`📐 Z-index: ${fabStyles.zIndex}`);
        console.log(`🎨 Background: ${fabStyles.backgroundColor}`);
        console.log(`📏 Tamaño: ${fabStyles.width} x ${fabStyles.height}`);
        
        if (footer) {
            console.log('✅ Footer encontrado');
            console.log(`📐 Footer bottom: ${footerStyles.bottom}`);
            console.log(`📏 Footer height: ${footerStyles.height}`);
        }
        
        // Verificar visibilidad
        const rect = fab.getBoundingClientRect();
        const isVisible = rect.width > 0 && rect.height > 0;
        console.log(`👁️ FAB visible: ${isVisible}`);
        
        if (isVisible) {
            console.log(`📍 Coordenadas en pantalla: x=${rect.left}, y=${rect.top}`);
        }
        
        console.log('🎉 FAB correctamente implementado');
    } else {
        console.log('❌ FAB no encontrado');
        console.log('🔍 Buscando FABs alternativos...');
        const allFabs = document.querySelectorAll('.fab');
        console.log(`📊 FABs encontrados: ${allFabs.length}`);
        allFabs.forEach((altFab, index) => {
            console.log(`  ${index + 1}. Clases: ${altFab.className}`);
        });
    }
};

console.log('💡 testFABPresence() - Verificar presencia y posicionamiento del FAB');

// Función para configurar la re-activación de botones cuando se modifican campos
function setupButtonReactivation() {
    console.log('🔄 Configurando re-activación de botones...');
    
    // MutationObserver para rastrear cambios en el atributo disabled
    function setupMutationObserver(button, buttonName) {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'disabled') {
                    const mutationInfo = {
                        oldValue: mutation.oldValue,
                        newValue: button.getAttribute('disabled'),
                        disabled: button.disabled,
                        timestamp: new Date().toISOString(),
                        stack: new Error().stack.split('\n').slice(1, 4).join('\n')
                    };
                    
                    console.log(`🔍 MutationObserver detectado en ${buttonName}:`, JSON.stringify(mutationInfo, null, 2));
                    
                    // Si el botón se está habilitando, rastrear quién lo hace
                    if (mutation.oldValue === 'disabled' && !button.disabled) {
                        console.log(`⚠️ ${buttonName} se está re-habilitando! Stack trace:`);
                        console.log(new Error().stack);
                    }
                }
            });
        });
        
        observer.observe(button, {
            attributes: true,
            attributeOldValue: true,
            attributeFilter: ['disabled']
        });
        
        console.log(`✅ MutationObserver configurado para ${buttonName}`);
        return observer;
    }
    
    // Re-activar botón de proveedor cuando se modifica la justificación
    const supplierChangeJustification = document.getElementById('supplier-change-justification');
    const confirmSupplierChangeBtn = document.getElementById('confirm-supplier-change');
    
    console.log('🔍 Elementos encontrados:', {
        supplierChangeJustification: !!supplierChangeJustification,
        confirmSupplierChangeBtn: !!confirmSupplierChangeBtn
    });
    
    if (supplierChangeJustification && confirmSupplierChangeBtn) {
        // Configurar MutationObserver para el botón de proveedor
        const supplierObserver = setupMutationObserver(confirmSupplierChangeBtn, 'botón de proveedor');
        // Agregar múltiples event listeners para asegurar que se capturen todos los cambios
        const events = ['input', 'keyup', 'change', 'paste'];
        events.forEach(eventType => {
            supplierChangeJustification.addEventListener(eventType, () => {
                console.log(`📝 ${eventType} detectado en supplier-change-justification`);
                console.log('🔍 Estado del botón antes:', confirmSupplierChangeBtn.disabled);
                            console.log('🔍 Estado del botón antes:', confirmSupplierChangeBtn.disabled);
            console.log('🔍 Atributo disabled:', confirmSupplierChangeBtn.getAttribute('disabled'));
            console.log('🔍 Clase disabled:', confirmSupplierChangeBtn.classList.contains('disabled'));
            
            // Verificar si el botón está realmente deshabilitado
            const isDisabled = confirmSupplierChangeBtn.disabled || 
                              confirmSupplierChangeBtn.getAttribute('disabled') !== null ||
                              confirmSupplierChangeBtn.classList.contains('disabled');
            
            if (isDisabled) {
                console.log('🔄 Re-activando botón de proveedor por modificación de campo');
                confirmSupplierChangeBtn.disabled = false;
                confirmSupplierChangeBtn.removeAttribute('disabled');
                confirmSupplierChangeBtn.classList.remove('disabled');
                console.log('🔍 Estado del botón después:', confirmSupplierChangeBtn.disabled);
            } else {
                console.log('ℹ️ Botón ya estaba habilitado');
            }
            });
        });
        console.log('✅ Event listeners agregados para re-activación de botón de proveedor');
    } else {
        console.log('❌ No se encontraron elementos para botón de proveedor');
    }
    
    // Re-activar botón de leadtime cuando se modifica la justificación
    const leadtimeChangeJustification = document.getElementById('leadtime-change-justification');
    const confirmLeadtimeChangeBtn = document.getElementById('confirm-leadtime-change');
    
    console.log('🔍 Elementos encontrados:', {
        leadtimeChangeJustification: !!leadtimeChangeJustification,
        confirmLeadtimeChangeBtn: !!confirmLeadtimeChangeBtn
    });
    
    if (leadtimeChangeJustification && confirmLeadtimeChangeBtn) {
        // Configurar MutationObserver para el botón de leadtime
        const leadtimeObserver = setupMutationObserver(confirmLeadtimeChangeBtn, 'botón de leadtime');
        // Agregar múltiples event listeners para asegurar que se capturen todos los cambios
        const events = ['input', 'keyup', 'change', 'paste'];
        events.forEach(eventType => {
            leadtimeChangeJustification.addEventListener(eventType, () => {
                console.log(`📝 ${eventType} detectado en leadtime-change-justification`);
                console.log('🔍 Estado del botón antes:', confirmLeadtimeChangeBtn.disabled);
                            console.log('🔍 Estado del botón antes:', confirmLeadtimeChangeBtn.disabled);
            console.log('🔍 Atributo disabled:', confirmLeadtimeChangeBtn.getAttribute('disabled'));
            console.log('🔍 Clase disabled:', confirmLeadtimeChangeBtn.classList.contains('disabled'));
            
            // Verificar si el botón está realmente deshabilitado
            const isDisabled = confirmLeadtimeChangeBtn.disabled || 
                              confirmLeadtimeChangeBtn.getAttribute('disabled') !== null ||
                              confirmLeadtimeChangeBtn.classList.contains('disabled');
            
            if (isDisabled) {
                console.log('🔄 Re-activando botón de leadtime por modificación de campo');
                confirmLeadtimeChangeBtn.disabled = false;
                confirmLeadtimeChangeBtn.removeAttribute('disabled');
                confirmLeadtimeChangeBtn.classList.remove('disabled');
                console.log('🔍 Estado del botón después:', confirmLeadtimeChangeBtn.disabled);
            } else {
                console.log('ℹ️ Botón ya estaba habilitado');
            }
            });
        });
        console.log('✅ Event listeners agregados para re-activación de botón de leadtime');
    } else {
        console.log('❌ No se encontraron elementos para botón de leadtime');
    }
    
    // Re-activar botón de documentación cuando se modifica el link
    const documentationLink = document.getElementById('leadtime-analysis-link');
    const confirmDocumentationBtn = document.getElementById('confirm-leadtime-changes');
    
    console.log('🔍 Elementos encontrados:', {
        documentationLink: !!documentationLink,
        confirmDocumentationBtn: !!confirmDocumentationBtn
    });
    
    if (documentationLink && confirmDocumentationBtn) {
        documentationLink.addEventListener('input', () => {
            console.log('📝 Input detectado en leadtime-analysis-link');
            console.log('🔍 Estado del botón antes:', confirmDocumentationBtn.disabled);
            if (confirmDocumentationBtn.disabled) {
                console.log('🔄 Re-activando botón de documentación por modificación de link');
                confirmDocumentationBtn.disabled = false;
                console.log('🔍 Estado del botón después:', confirmDocumentationBtn.disabled);
            }
        });
        console.log('✅ Event listener agregado para re-activación de botón de documentación');
    } else {
        console.log('❌ No se encontraron elementos para botón de documentación');
    }
    
    console.log('✅ Configuración de re-activación de botones completada');
    
    // Función de test para verificar manualmente la re-activación
    window.testButtonReactivation = function() {
        console.log('🧪 Test manual de re-activación de botones...');
        
        const confirmSupplierChangeBtn = document.getElementById('confirm-supplier-change');
        const confirmLeadtimeChangeBtn = document.getElementById('confirm-leadtime-change');
        
        if (confirmSupplierChangeBtn) {
            console.log('🔍 Estado actual del botón de proveedor:', confirmSupplierChangeBtn.disabled);
            console.log('🔍 Atributo disabled:', confirmSupplierChangeBtn.getAttribute('disabled'));
            console.log('🔍 Clase disabled:', confirmSupplierChangeBtn.classList.contains('disabled'));
            
            // Deshabilitar botón de múltiples formas
            confirmSupplierChangeBtn.disabled = true;
            confirmSupplierChangeBtn.setAttribute('disabled', 'disabled');
            confirmSupplierChangeBtn.classList.add('disabled');
            console.log('🔒 Botón de proveedor deshabilitado manualmente');
            console.log('🔍 Estado después de deshabilitar:', confirmSupplierChangeBtn.disabled);
            
            setTimeout(() => {
                const supplierChangeJustification = document.getElementById('supplier-change-justification');
                if (supplierChangeJustification) {
                    console.log('🔄 Simulando input en campo de proveedor...');
                    supplierChangeJustification.value = 'Test de re-activación';
                    supplierChangeJustification.dispatchEvent(new Event('input', { bubbles: true }));
                    console.log('🔍 Estado del botón después del input:', confirmSupplierChangeBtn.disabled);
                }
            }, 1000);
        }
        
        if (confirmLeadtimeChangeBtn) {
            console.log('🔍 Estado actual del botón de leadtime:', confirmLeadtimeChangeBtn.disabled);
            console.log('🔍 Atributo disabled:', confirmLeadtimeChangeBtn.getAttribute('disabled'));
            console.log('🔍 Clase disabled:', confirmLeadtimeChangeBtn.classList.contains('disabled'));
            
            // Deshabilitar botón de múltiples formas
            confirmLeadtimeChangeBtn.disabled = true;
            confirmLeadtimeChangeBtn.setAttribute('disabled', 'disabled');
            confirmLeadtimeChangeBtn.classList.add('disabled');
            console.log('🔒 Botón de leadtime deshabilitado manualmente');
            console.log('🔍 Estado después de deshabilitar:', confirmLeadtimeChangeBtn.disabled);
            
            setTimeout(() => {
                const leadtimeChangeJustification = document.getElementById('leadtime-change-justification');
                if (leadtimeChangeJustification) {
                    console.log('🔄 Simulando input en campo de leadtime...');
                    leadtimeChangeJustification.value = 'Test de re-activación';
                    leadtimeChangeJustification.dispatchEvent(new Event('input', { bubbles: true }));
                    console.log('🔍 Estado del botón después del input:', confirmLeadtimeChangeBtn.disabled);
                }
            }, 2000);
        }
    };
    
    console.log('💡 testButtonReactivation() - Test manual de re-activación de botones');
}
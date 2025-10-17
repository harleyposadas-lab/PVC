// Forecast Form Script - Manejo específico para modificaciones de forecast

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Forecast Form Script inicializado');
    
    // --- Overflow Tag Popover Creation ---
    const overflowPopover = document.createElement('div');
    overflowPopover.className = 'overflow-tag-popover';
    document.body.appendChild(overflowPopover);
    
    // Obtener parámetros de la URL
    updateFormWithURLParams();
    
    initializeForecastForm();
    initializeFooter();
    monitorFormCompletion();
    initializeTagSystem();
    initializeCommercialCampaignInteractions();
    initializeExitModal();
    initializeCancelModal();
});

// =================== SPINNER AND CARD MANAGEMENT ===================

// Function to simulate processing with spinner
function processCardWithSpinner(card, callback, delay = 1200) {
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
            const navbarHeight = document.querySelector('.navbar').offsetHeight || 64;
            const cardRect = targetElement.getBoundingClientRect();
            const targetPosition = window.pageYOffset + cardRect.top - navbarHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }, 100);
    }
}

// Function to apply alpha 50% to remaining cards immediately
function applyAlphaToRemainingCardsImmediately(removedMotiveValue) {
    console.log('Applying immediate alpha 50% - removing motive:', removedMotiveValue);
    
    // Get current state of all motives BEFORE the removal
    const allMotives = document.querySelectorAll('#forecast-motive-options-list input[type="checkbox"]');
    const currentSelected = Array.from(allMotives).filter(cb => cb.checked).map(cb => cb.value);
    
    // Calculate what will remain after removing this motive
    const remainingMotives = currentSelected.filter(value => value !== removedMotiveValue);
    console.log('Remaining motives after removal:', remainingMotives);
    
    // Determine what cards should remain visible
    const needsCommercialCampaign = remainingMotives.includes('Campaña comercial Tier 2');
    const needsConditions = checkIfNeedsConditionsForm(remainingMotives);
    
    console.log('Cards that should remain:', {
        commercialCampaign: needsCommercialCampaign,
        conditions: needsConditions
    });
    
    // Get card elements
    const commercialCampaignCard = document.getElementById('commercial-campaign-card');
    const conditionsCard = document.getElementById('forecast-conditions-card');
    const documentationCard = document.getElementById('forecast-documentation-card');
    
    // HIDE cards that should NOT remain visible based on remaining motives
    if (!needsCommercialCampaign && commercialCampaignCard && !commercialCampaignCard.classList.contains('hidden')) {
        console.log('Hiding commercial campaign card - no longer needed');
        commercialCampaignCard.classList.add('hidden');
        commercialCampaignCard.style.display = 'none';
        commercialCampaignCard.style.visibility = 'hidden';
    }
    
    if (!needsConditions && conditionsCard && !conditionsCard.classList.contains('hidden')) {
        console.log('Hiding conditions card - no longer needed');
        conditionsCard.classList.add('hidden');
        conditionsCard.style.display = 'none';
        conditionsCard.style.visibility = 'hidden';
    }
    
    // Hide documentation card if no conditions are needed
    if (!needsConditions && documentationCard && !documentationCard.classList.contains('hidden')) {
        console.log('Hiding documentation card - no conditions needed');
        documentationCard.classList.add('hidden');
        documentationCard.style.display = 'none';
        documentationCard.style.visibility = 'hidden';
    }
    
    // Apply alpha 50% to cards that will remain visible
    let hasRemainingCards = false;
    
    if (needsCommercialCampaign && commercialCampaignCard && !commercialCampaignCard.classList.contains('hidden')) {
        console.log('Applying alpha to commercial campaign card immediately');
        console.log('Before adding semi-transparent - classes:', commercialCampaignCard.className);
        commercialCampaignCard.classList.add('semi-transparent');
        // Force the style inline as backup with !important
        commercialCampaignCard.style.setProperty('opacity', '0.5', 'important');
        commercialCampaignCard.style.setProperty('pointer-events', 'none', 'important');
        console.log('After adding semi-transparent - classes:', commercialCampaignCard.className);
        console.log('Inline style opacity:', commercialCampaignCard.style.opacity);
        hasRemainingCards = true;
    }
    
    if (needsConditions && conditionsCard && !conditionsCard.classList.contains('hidden')) {
        console.log('Applying alpha to conditions card immediately');
        console.log('Before adding semi-transparent - classes:', conditionsCard.className);
        conditionsCard.classList.add('semi-transparent');
        // Force the style inline as backup with !important
        conditionsCard.style.setProperty('opacity', '0.5', 'important');
        conditionsCard.style.setProperty('pointer-events', 'none', 'important');
        console.log('After adding semi-transparent - classes:', conditionsCard.className);
        console.log('Inline style opacity:', conditionsCard.style.opacity);
        hasRemainingCards = true;
    }
    
    if (documentationCard && !documentationCard.classList.contains('hidden')) {
        console.log('Applying alpha to documentation card immediately');
        console.log('Before adding semi-transparent - classes:', documentationCard.className);
        documentationCard.classList.add('semi-transparent');
        // Force the style inline as backup with !important
        documentationCard.style.setProperty('opacity', '0.5', 'important');
        documentationCard.style.setProperty('pointer-events', 'none', 'important');
        console.log('After adding semi-transparent - classes:', documentationCard.className);
        console.log('Inline style opacity:', documentationCard.style.opacity);
        hasRemainingCards = true;
    }
    
    // Reactivate confirm button if there are still selected motives
    const confirmBtn = document.getElementById('confirm-forecast-motives');
    if (confirmBtn && remainingMotives.length > 0) {
        confirmBtn.disabled = false;
        console.log('✅ Confirm button reactivated - motives still selected');
    }
    
    console.log('Alpha 50% applied to remaining cards:', hasRemainingCards);
}

// Function to remove semi-transparent state
function removeSemiTransparent(card) {
    if (card) {
        card.classList.remove('semi-transparent');
        // Also remove inline styles
        card.style.opacity = '';
        card.style.pointerEvents = '';
    }
}

// Function to remove semi-transparent from all cards
function removeSemiTransparentFromAll() {
    const allCards = [
        document.getElementById('commercial-campaign-card'),
        document.getElementById('forecast-conditions-card'),
        document.getElementById('forecast-documentation-card')
    ];
    
    allCards.forEach(card => {
        if (card) {
            removeSemiTransparent(card);
        }
    });
}

// Actualizar formulario con parámetros de la URL
function updateFormWithURLParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const supplier = urlParams.get('supplier');
    const products = urlParams.get('products');
    
    console.log('📊 Parámetros recibidos:', { supplier, products });
    
    // Actualizar proveedor
    const providerHeader = document.querySelector('.provider-header h2');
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
    const forecastTotalCount = document.getElementById('forecast-total-count');
    if (forecastTotalCount && products) {
        forecastTotalCount.textContent = products;
    }
}

// Actualizar pills dinámicamente basado en el tipo de modificación
function updateVariablePills() {
    const pillsContainer = document.querySelector('.pills');
    if (!pillsContainer) return;
    
    // Limpiar pills existentes
    const existingPills = pillsContainer.querySelectorAll('.pill');
    existingPills.forEach(pill => pill.remove());
    
    // Como este es el formulario de forecast, siempre mostrar PROMEDIO
    const forecastPill = document.createElement('span');
    forecastPill.className = 'pill';
    forecastPill.textContent = 'PROMEDIO';
    pillsContainer.appendChild(forecastPill);
    
    console.log('✅ Pill actualizado: PROMEDIO');
}

function initializeForecastForm() {
    console.log('📋 Inicializando formulario de Forecast...');
    
    // Actualizar pills dinámicamente
    updateVariablePills();
    
    // Elementos principales
    const motiveSelector = document.getElementById('forecast-motive-selector-input');
    const motiveOptions = document.getElementById('forecast-motive-options-list');
    const confirmMotivesBtn = document.getElementById('confirm-forecast-motives');
    const commercialCampaignCard = document.getElementById('commercial-campaign-card');
    const conditionsCard = document.getElementById('forecast-conditions-card');
    const documentationCard = document.getElementById('forecast-documentation-card');
    const confirmConditionsBtn = document.getElementById('confirm-forecast-conditions');
    
    // Inicializar dropdown de motivos
    if (motiveSelector && motiveOptions) {
        initializeMotiveDropdown(motiveSelector, motiveOptions, confirmMotivesBtn);
    }
    
    // Inicializar botones de confirmación
    if (confirmMotivesBtn) {
        confirmMotivesBtn.addEventListener('click', () => {
            const selectedMotives = getSelectedMotives();
            const needsCommercialCampaign = checkIfNeedsCommercialCampaign(selectedMotives);
            const needsConditionsForm = checkIfNeedsConditionsForm(selectedMotives);
            
            console.log('🔍 Confirm motives debug:', {
                selectedMotives: selectedMotives,
                needsCommercialCampaign: needsCommercialCampaign,
                needsConditionsForm: needsConditionsForm
            });
            
            console.log('🔍 Cards state before processing:', {
                commercialCampaignCard: commercialCampaignCard,
                conditionsCard: conditionsCard,
                documentationCard: documentationCard
            });
            
            // Remove semi-transparent class AND inline styles from ALL existing modules when confirming new motives
            // This ensures all previously confirmed modules return to 100% opacity immediately
            removeSemiTransparent(commercialCampaignCard);
            removeSemiTransparent(conditionsCard);
            removeSemiTransparent(documentationCard);
            
            // CON SPINNER en todos los módulos - LÓGICA SECUENCIAL
            console.log('🔍 Evaluating conditions:', {
                needsCommercialCampaign: needsCommercialCampaign,
                needsConditionsForm: needsConditionsForm,
                both: needsCommercialCampaign && needsConditionsForm
            });
            
            if (needsCommercialCampaign && needsConditionsForm) {
                // Si necesita AMBAS cards, mostrar campaña comercial primero
                console.log('🎯 Showing commercial campaign card first (both needed)');
                if (commercialCampaignCard) {
                    processCardWithSpinner(commercialCampaignCard, () => {
                        console.log('✅ Motivos confirmados, mostrando campaña comercial (primera)');
                        scrollToNextModule(commercialCampaignCard);
                    }, 800); // Reducido de 1200ms a 800ms
                } else {
                    console.error('❌ commercialCampaignCard not found!');
                }
            } else if (needsCommercialCampaign) {
                // Solo necesita campaña comercial
                console.log('🎯 Showing commercial campaign card only');
                if (commercialCampaignCard) {
                    processCardWithSpinner(commercialCampaignCard, () => {
                        console.log('✅ Motivos confirmados, mostrando campaña comercial');
                        scrollToNextModule(commercialCampaignCard);
                    }, 800); // Reducido de 1200ms a 800ms
                } else {
                    console.error('❌ commercialCampaignCard not found!');
                }
            } else if (needsConditionsForm) {
                // Solo necesita condiciones
                console.log('🎯 Showing conditions card only');
                if (conditionsCard) {
                    processCardWithSpinner(conditionsCard, () => {
                        console.log('✅ Motivos confirmados, mostrando condiciones y riesgos');
                        scrollToNextModule(conditionsCard);
                    });
                } else {
                    console.error('❌ conditionsCard not found!');
                }
            } else {
                // No necesita ninguna card específica, ir directo a documentación
                console.log('🎯 Showing documentation card directly');
                if (documentationCard) {
                    processCardWithSpinner(documentationCard, () => {
                        console.log('✅ Motivos confirmados, mostrando documentación directa');
                        scrollToNextModule(documentationCard);
                    });
                } else {
                    console.error('❌ documentationCard not found!');
                }
            }
            confirmMotivesBtn.disabled = true;
        });
    }
    
    // Inicializar campaña comercial
    const confirmCommercialCampaignBtn = document.getElementById('confirm-commercial-campaign');
    if (confirmCommercialCampaignBtn) {
        confirmCommercialCampaignBtn.addEventListener('click', () => {
            console.log('🔍 Confirm commercial campaign button clicked');
            if (validateCommercialCampaignForm()) {
                console.log('✅ Commercial campaign form validated, showing conditions card');
                
                // Guardar datos de campaña en localStorage
                saveCampaignDataToLocalStorage();
                
                processCardWithSpinner(conditionsCard, () => {
                    console.log('✅ Campaña comercial confirmada, mostrando condiciones y riesgos');
                    scrollToNextModule(conditionsCard);
                    confirmCommercialCampaignBtn.disabled = true;
                    updateFooterProgress();
                }, 800); // Reducido de 1200ms a 800ms
            } else {
                console.log('❌ Commercial campaign form validation failed');
            }
        });
    }
    
    // Botón de confirmación de condiciones
    if (confirmConditionsBtn) {
        confirmConditionsBtn.addEventListener('click', () => {
            console.log('🔍 Confirm conditions button clicked');
            if (validateConditionsForm()) {
                console.log('✅ Conditions form validated, showing documentation card');
                
                // Guardar datos de justificaciones en localStorage
                saveJustificationDataToLocalStorage();
                
                processCardWithSpinner(documentationCard, () => {
                    console.log('✅ Condiciones confirmadas, mostrando documentación');
                    scrollToNextModule(documentationCard);
                    confirmConditionsBtn.disabled = true;
                }, 800); // Reducido de 1200ms a 800ms
            } else {
                console.log('❌ Conditions form validation failed');
            }
        });
    }
    

    
    // Contadores de caracteres
    setupCharacterCounters();
    
    // Inicializar funcionalidad de condiciones
    initializeConditionsForm();
    
    console.log('✅ Formulario de Forecast inicializado completamente');
}

function initializeMotiveDropdown(selector, options, confirmBtn) {
    let isOpen = false;
    
    // Toggle dropdown
    selector.addEventListener('click', () => {
        isOpen = !isOpen;
        options.style.display = isOpen ? 'block' : 'none';
        
        // Agregar/quitar clase open para rotación del chevron
        if (isOpen) {
            selector.classList.add('open');
            
            // Apply alpha 50% to existing cards when dropdown opens
            const commercialCampaignCard = document.getElementById('commercial-campaign-card');
            const conditionsCard = document.getElementById('forecast-conditions-card');
            const documentationCard = document.getElementById('forecast-documentation-card');
            
            console.log('🔍 Debugging cards state:', {
                commercialCampaignCard: !!commercialCampaignCard,
                commercialCampaignHidden: commercialCampaignCard?.classList.contains('hidden'),
                commercialCampaignDisplay: commercialCampaignCard?.style.display,
                commercialCampaignVisibility: commercialCampaignCard?.style.visibility,
                conditionsCard: !!conditionsCard,
                conditionsHidden: conditionsCard?.classList.contains('hidden'),
                conditionsDisplay: conditionsCard?.style.display,
                conditionsVisibility: conditionsCard?.style.visibility,
                documentationCard: !!documentationCard,
                documentationHidden: documentationCard?.classList.contains('hidden'),
                documentationDisplay: documentationCard?.style.display,
                documentationVisibility: documentationCard?.style.visibility
            });
            
            // Apply alpha 50% to ALL cards that are visible (not hidden)
            if (commercialCampaignCard && !commercialCampaignCard.classList.contains('hidden')) {
                console.log('Before adding semi-transparent - classes:', commercialCampaignCard.className);
                commercialCampaignCard.classList.add('semi-transparent');
                // Force the style inline as backup with !important
                commercialCampaignCard.style.setProperty('opacity', '0.5', 'important');
                commercialCampaignCard.style.setProperty('pointer-events', 'none', 'important');
                console.log('After adding semi-transparent - classes:', commercialCampaignCard.className);
                console.log('Inline style opacity:', commercialCampaignCard.style.opacity);
                console.log('Computed opacity:', window.getComputedStyle(commercialCampaignCard).opacity);
                console.log('✅ Alpha aplicado a commercial campaign card');
            }
            
            if (conditionsCard && !conditionsCard.classList.contains('hidden')) {
                console.log('Before adding semi-transparent - classes:', conditionsCard.className);
                conditionsCard.classList.add('semi-transparent');
                // Force the style inline as backup with !important
                conditionsCard.style.setProperty('opacity', '0.5', 'important');
                conditionsCard.style.setProperty('pointer-events', 'none', 'important');
                console.log('After adding semi-transparent - classes:', conditionsCard.className);
                console.log('Inline style opacity:', conditionsCard.style.opacity);
                console.log('Computed opacity:', window.getComputedStyle(conditionsCard).opacity);
                console.log('✅ Alpha aplicado a conditions card');
            }
            
            if (documentationCard && !documentationCard.classList.contains('hidden')) {
                console.log('Before adding semi-transparent - classes:', documentationCard.className);
                documentationCard.classList.add('semi-transparent');
                // Force the style inline as backup with !important
                documentationCard.style.setProperty('opacity', '0.5', 'important');
                documentationCard.style.setProperty('pointer-events', 'none', 'important');
                console.log('After adding semi-transparent - classes:', documentationCard.className);
                console.log('Inline style opacity:', documentationCard.style.opacity);
                console.log('Computed opacity:', window.getComputedStyle(documentationCard).opacity);
                console.log('✅ Alpha aplicado a documentation card');
            }
            
            // Also check if any cards are visible by checking their display style
            const visibleCards = [commercialCampaignCard, conditionsCard, documentationCard].filter(card => 
                card && (card.style.display !== 'none' && card.style.visibility !== 'hidden')
            );
            
            console.log('📊 Cards visibles encontradas:', visibleCards.length);
            if (visibleCards.length === 0) {
                console.log('⚠️ No hay cards visibles para aplicar alpha');
            }
            
            console.log('🎨 Alpha 50% aplicado a cards existentes al abrir dropdown');
        } else {
            selector.classList.remove('open');
            
            // Remove alpha 50% when dropdown closes
            removeSemiTransparentFromAll();
            console.log('🎨 Alpha 50% removido al cerrar dropdown');
        }
        
        console.log(`📋 Dropdown ${isOpen ? 'abierto' : 'cerrado'}`);
    });
    
    // Cerrar al hacer click fuera
    document.addEventListener('click', (e) => {
        if (!selector.contains(e.target) && !options.contains(e.target)) {
            isOpen = false;
            options.style.display = 'none';
            selector.classList.remove('open'); // Quitar clase open al cerrar
            
            // Remove alpha 50% when clicking outside
            removeSemiTransparentFromAll();
            console.log('🎨 Alpha 50% removido al hacer click fuera');
        }
    });
    
    // Manejar selección de motivos
    const checkboxes = options.querySelectorAll('input[type="checkbox"]');
    const tagsContainer = selector.querySelector('.tags');
    
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            updateSelectedTags(checkboxes, tagsContainer, confirmBtn);
            console.log(`📋 Motivo ${e.target.value}: ${e.target.checked ? 'seleccionado' : 'deseleccionado'}`);
        });
    });
}

function updateSelectedTags(checkboxes, tagsContainer, confirmBtn) {
    // Use the existing updateTags function instead
    updateTags();
    
    // Habilitar/deshabilitar botón de confirmación
    const selectedValues = Array.from(checkboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);
    
    if (confirmBtn) {
        confirmBtn.disabled = selectedValues.length === 0;
    }
    
    console.log(`📋 ${selectedValues.length} motivos seleccionados`);
}

function getSelectedMotives() {
    const checkboxes = document.querySelectorAll('#forecast-motive-options-list input[type="checkbox"]:checked');
    return Array.from(checkboxes).map(cb => cb.value);
}

function checkIfNeedsCommercialCampaign(selectedMotives) {
    const commercialCampaignMotives = [
        'Campaña comercial Tier 2'
    ];
    
    return selectedMotives.some(motive => commercialCampaignMotives.includes(motive));
}

function checkIfNeedsConditionsForm(selectedMotives) {
    const conditionsRequiredMotives = [
        'Escalamiento de nuevos proveedores, productos o reactivaciones',
        'Sobreestimación de Forecast',
        'Subestimación de Forecast'
    ];
    
    return selectedMotives.some(motive => conditionsRequiredMotives.includes(motive));
}

function validateCommercialCampaignForm() {
    let isValid = true;
    
    // Validar todas las campañas (inicial y dinámicas)
    const campaignRows = document.querySelectorAll('.campaign-row');
    
    campaignRows.forEach((row, index) => {
        // Buscar inputs en cada fila de campaña
        const campaignName = row.querySelector('[id^="campaign-name"]');
        const campaignValidity = row.querySelector('[id^="campaign-validity"]');
        
        // Validar nombre de campaña
        if (!campaignName || campaignName.value.trim() === '') {
            showInputError(campaignName, 'Este campo es obligatorio.');
            isValid = false;
        } else {
            hideInputError(campaignName);
        }
        
        // Validar vigencia
        if (!campaignValidity || campaignValidity.value.trim() === '') {
            showInputError(campaignValidity, 'Este campo es obligatorio.');
            isValid = false;
        } else {
            hideInputError(campaignValidity);
        }
    });
    
    return isValid;
}

function showInputError(input, message) {
    const field = input.closest('.campaign-field');
    if (field) {
        field.classList.add('error');
        
        // Usar el elemento de error existente en el HTML
        const errorElement = field.querySelector('.error-message');
        if (errorElement) {
            const spanElement = errorElement.querySelector('span');
            if (spanElement) {
                spanElement.textContent = message;
            }
            errorElement.classList.remove('hidden');
        }
        
        // Agregar borde rojo al input
        input.style.borderColor = '#F23D4F';
        input.style.borderWidth = '1px';
    }
}

function hideInputError(input) {
    const field = input.closest('.campaign-field');
    if (field) {
        field.classList.remove('error');
        const errorElement = field.querySelector('.error-message');
        if (errorElement) {
            errorElement.classList.add('hidden');
        }
        
        // Restaurar estilo normal del input
        input.style.borderColor = '';
        input.style.borderWidth = '';
    }
}

function validateConditionsForm() {
    const planComercial = document.getElementById('forecast-plan-comercial');
    const riesgosProyeccion = document.getElementById('forecast-riesgos-proyeccion');
    const planSalida = document.getElementById('forecast-plan-salida');
    
    let isValid = true;
    
    // Validar textareas obligatorios
    [planComercial, riesgosProyeccion, planSalida].forEach(textarea => {
        if (textarea && textarea.value.trim() === '') {
            showTextareaError(textarea, 'Este campo es obligatorio.');
            isValid = false;
        } else if (textarea) {
            hideTextareaError(textarea);
        }
    });
    
    return isValid;
}

function showTextareaError(textarea, message) {
    const justificationSection = textarea.closest('.justification-section');
    if (justificationSection) {
        justificationSection.classList.add('error');
        const errorElement = justificationSection.querySelector('.error-message span');
        if (errorElement) {
            errorElement.textContent = message;
        }
    }
}

function hideTextareaError(textarea) {
    const justificationSection = textarea.closest('.justification-section');
    if (justificationSection) {
        justificationSection.classList.remove('error');
    }
}

function initializeConditionsForm() {
    // Inicializar contadores de caracteres para los nuevos textareas
    const conditionsTextareas = [
        'forecast-plan-comercial',
        'forecast-riesgos-proyeccion', 
        'forecast-plan-salida'
    ];
    
    conditionsTextareas.forEach(id => {
        const textarea = document.getElementById(id);
        if (textarea) {
            setupTextareaValidation(textarea);
            // Asegurar que no hay clase error por defecto
            const justificationSection = textarea.closest('.justification-section');
            if (justificationSection) {
                justificationSection.classList.remove('error');
            }
        }
    });
    
    console.log('✅ Formulario de condiciones inicializado');
}

function setupTextareaValidation(textarea) {
    // Ocultar errores cuando el usuario escriba
    textarea.addEventListener('input', () => {
        hideTextareaError(textarea);
    });
    
    // Configurar contador de caracteres
    const container = textarea.closest('.textarea-container');
    const counter = container?.querySelector('.char-counter');
    
    if (counter) {
        textarea.addEventListener('input', (e) => {
            const current = e.target.value.length;
            const max = e.target.maxLength;
            counter.textContent = `${current}/${max}`;
            
            // Cambiar color cuando se acerque al límite
            if (current > max * 0.9) {
                counter.style.color = '#FF7733';
            } else {
                counter.style.color = 'rgba(0, 0, 0, 0.55)';
            }
        });
        
        // Inicializar contador
        const current = textarea.value.length;
        const max = textarea.maxLength;
        counter.textContent = `${current}/${max}`;
        counter.style.color = 'rgba(0, 0, 0, 0.55)';
    }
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

// Funciones de utilidad
window.getForecastFormData = function() {
    const selectedMotives = Array.from(document.querySelectorAll('#forecast-motive-options-list input[type="checkbox"]:checked'))
        .map(cb => cb.value);
    
    const justification = document.getElementById('forecast-justification')?.value || '';
    const analysis = document.getElementById('forecast-analysis')?.value || '';
    const analysisLink = document.getElementById('forecast-analysis-link')?.value || '';
    
    const selectedMarketFactors = Array.from(document.querySelectorAll('input[id^="market"]:checked'))
        .map(cb => cb.nextElementSibling.textContent);
    
    return {
        motives: selectedMotives,
        justification,
        analysis,
        analysisLink,
        marketFactors: selectedMarketFactors,
        formType: 'forecast'
    };
};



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
    const cancelBtn = document.getElementById('forecast-cancel-btn');
    const createBtn = document.getElementById('forecast-create-btn');
    const justifiedCount = document.getElementById('forecast-justified-count');
    const totalCount = document.getElementById('forecast-total-count');
    
    // Set initial values
    totalCount.textContent = '1';
    updateFooterProgress();
    
    // Cancel button functionality is handled by initializeCancelModal()
    
    // Create projection button functionality (will be enabled when form is complete)
    if (createBtn) {
        createBtn.addEventListener('click', () => {
            if (!createBtn.disabled) {
                // Form is complete, create projection
                showCongratsDimmer();
            }
        });
    }
}

// Update footer progress based on form completion
function updateFooterProgress() {
    const createBtn = document.getElementById('forecast-create-btn');
    const justifiedCount = document.getElementById('forecast-justified-count');
    
    // Check if documentation module is visible and has URL
    const documentationCard = document.getElementById('forecast-documentation-card');
    const analysisLinkInput = document.getElementById('forecast-analysis-link');
    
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
            const justifiedTextSpan = document.getElementById('forecast-justified-text');
            if (justifiedTextSpan) {
                const totalCountSpan = document.getElementById('forecast-total-count');
                const total = parseInt(totalCountSpan?.textContent || '1');
                justifiedTextSpan.textContent = total === 1 ? 'justificada' : 'justificadas';
            }
            
            if (createBtn) {
                createBtn.disabled = false;
            }
            console.log('✅ Footer activated:', isSpecificDocsLink ? 'Docs link recognized' : 'Valid URL');
        } else {
            // Invalid URL
            const count = 0;
            justifiedCount.textContent = count;
            
            // Update singular/plural text
            const justifiedTextSpan = document.getElementById('forecast-justified-text');
            if (justifiedTextSpan) {
                const totalCountSpan = document.getElementById('forecast-total-count');
                const total = parseInt(totalCountSpan?.textContent || '1');
                justifiedTextSpan.textContent = total === 1 ? 'justificada' : 'justificadas';
            }
            
            if (createBtn) {
                createBtn.disabled = true;
            }
        }
    } else {
        // Form is incomplete
        const count = 0;
        justifiedCount.textContent = count;
        
        // Update singular/plural text
        const justifiedTextSpan = document.getElementById('forecast-justified-text');
        if (justifiedTextSpan) {
            const totalCountSpan = document.getElementById('forecast-total-count');
                const total = parseInt(totalCountSpan?.textContent || '1');
                justifiedTextSpan.textContent = total === 1 ? 'justificada' : 'justificadas';
        }
        
        if (createBtn) {
            createBtn.disabled = true;
        }
    }
}

// Function to validate URL
function isValidURL(string) {
    try {
        const url = new URL(string);
        return url.protocol === "http:" || url.protocol === "https:";
    } catch (_) {
        return false;
    }
}

// Monitor form completion
function monitorFormCompletion() {
    const analysisLinkInput = document.getElementById('forecast-analysis-link');
    const inputContainer = analysisLinkInput?.closest('.input-container');
    
    if (analysisLinkInput && inputContainer) {
        // Real-time validation for analysis link
        analysisLinkInput.addEventListener('input', () => {
            const value = analysisLinkInput.value.trim();
            
            if (value === '') {
                // Remove all states when empty and disable final button
                inputContainer.classList.remove('error', 'valid-link');
                updateFooterProgress();
            } else if (!isValidURL(value)) {
                // Show error for invalid URL, hide caution, disable final button
                inputContainer.classList.add('error');
                inputContainer.classList.remove('valid-link');
                updateFooterProgress();
            } else {
                // Show caution for valid URL, hide error, enable final button
                inputContainer.classList.remove('error');
                inputContainer.classList.add('valid-link');
                updateFooterProgress();
            }
        });
        
        analysisLinkInput.addEventListener('blur', updateFooterProgress);
        
        // Add suggested link functionality
        setupSuggestedLink(analysisLinkInput);
    }
    
    // Also monitor when documentation card becomes visible
    const observer = new MutationObserver(() => {
        updateFooterProgress();
    });
    
    const documentationCard = document.getElementById('forecast-documentation-card');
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

// =================== TAG FUNCTIONALITY ===================

function createTagElement(option) {
    const tag = document.createElement('span');
    tag.className = 'tag';

    const text = document.createElement('span');
    text.textContent = getShortenedText(option.value);
    
    const closeBtn = document.createElement('button');
    closeBtn.className = 'close-tag';
    closeBtn.innerHTML = `<svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12.9485 11.5995L9.37116 8.02215L12.9485 4.39434L12.094 3.55178L8.52261 7.1736L4.90077 3.55176L4.05225 4.40029L7.68003 8.02807L4.15246 11.6054L5.00692 12.448L8.52858 8.87662L12.1 12.448L12.9485 11.5995Z" fill="black" fill-opacity="0.55"/>
</svg>`;
    
    // Capture the option ID to avoid closure issues
    const optionId = option.id;
    const optionValue = option.value;
    
    closeBtn.onclick = (e) => {
        e.stopPropagation();
        e.preventDefault();
        
        console.log('🔴 Tag close button clicked for:', optionValue);
        
        // Find the specific checkbox by ID to ensure we're targeting the right one
        const targetCheckbox = document.getElementById(optionId);
        console.log('🔍 Target checkbox found:', !!targetCheckbox, 'Checked:', targetCheckbox?.checked);
        
        if (targetCheckbox && targetCheckbox.checked) {
            console.log('✅ Proceeding with tag removal for:', optionValue);
            
            // IMMEDIATELY apply alpha 50% to remaining cards before any other logic
            applyAlphaToRemainingCardsImmediately(optionValue);
            
            // Use a more direct approach to avoid any event conflicts
            targetCheckbox.checked = false;
            console.log('✅ Checkbox unchecked');
            
            // Manually trigger the change event to ensure proper handling
            const changeEvent = new Event('change', { bubbles: true });
            targetCheckbox.dispatchEvent(changeEvent);
            console.log('✅ Change event dispatched');
            
            // Update tags immediately
            updateTags();
            console.log('✅ Tags updated');
        } else {
            console.log('❌ Checkbox not found or not checked');
        }
    };

    tag.appendChild(text);
    tag.appendChild(closeBtn);
    return tag;
}

function createOverflowTagContent(option) {
    // Main container with white background and shadow
    const container = document.createElement('div');
    container.className = 'overflow-tag-container';

    // Arrow pointing up
    const arrow = document.createElement('div');
    arrow.className = 'overflow-tag-arrow';

    // Inner tag that looks like the actual tags
    const tagInner = document.createElement('div');
    tagInner.className = 'overflow-tag-inner';

    const tagText = document.createElement('span');
    tagText.className = 'overflow-tag-text';
    tagText.textContent = getShortenedText(option.value);

    const closeBtn = document.createElement('button');
    closeBtn.className = 'overflow-tag-close';
    closeBtn.innerHTML = `<svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12.9485 11.5995L9.37116 8.02215L12.9485 4.39434L12.094 3.55178L8.52261 7.1736L4.90077 3.55176L4.05225 4.40029L7.68003 8.02807L4.15246 11.6054L5.00692 12.448L8.52858 8.87662L12.1 12.448L12.9485 11.5995Z" fill="black" fill-opacity="0.55"/>
</svg>`;

    // Capture the option ID to avoid closure issues
    const optionId = option.id;
    const optionValue = option.value;

    closeBtn.onclick = (e) => {
        e.stopPropagation();
        e.preventDefault();
        
        // Find the specific checkbox by ID to ensure we're targeting the right one
        const targetCheckbox = document.getElementById(optionId);
        if (targetCheckbox && targetCheckbox.checked) {
            // IMMEDIATELY apply alpha 50% to remaining cards before any other logic
            applyAlphaToRemainingCardsImmediately(optionValue);
            
            // Use a more direct approach to avoid any event conflicts
            targetCheckbox.checked = false;
            
            // Manually trigger the change event to ensure proper handling
            const changeEvent = new Event('change', { bubbles: true });
            targetCheckbox.dispatchEvent(changeEvent);
            
            // Hide popover
            const popover = document.querySelector('.overflow-tag-popover');
            if (popover) {
                popover.classList.remove('visible');
            }
        }
    };

    // Build structure: container > (arrow + tagInner > (text + closeBtn))
    tagInner.appendChild(tagText);
    tagInner.appendChild(closeBtn);
    container.appendChild(arrow);
    container.appendChild(tagInner);
    
    return container;
}

function getShortenedText(text, maxLength = 30) {
    // Personalizar texto para ciertos valores
    if (text === 'Campaña comercial Tier 2') {
        return 'Campaña comercial';
    }
    
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

let updateTagsTimeout = null;

function updateTags() {
    if (updateTagsTimeout) {
        clearTimeout(updateTagsTimeout);
    }
    
    updateTagsTimeout = setTimeout(() => {
        updateTagsInternal();
        updateTagsTimeout = null;
    }, 10);
}

function updateTagsInternal() {
    const tagsContainer = document.querySelector('.motive-selector .tags');
    const motiveInputs = document.querySelectorAll('#forecast-motive-options-list input[type="checkbox"]');
    
    if (!tagsContainer || !motiveInputs) return;

    // Give the browser a moment to render the container if it was hidden
    requestAnimationFrame(() => {
        tagsContainer.innerHTML = '';
        const selectedOptions = Array.from(motiveInputs)
            .filter(input => input.checked)
            .map(input => ({
                id: input.id,
                value: input.value,
                label: input.nextElementSibling ? input.nextElementSibling.textContent : input.value
            }));
        
        const containerWidth = tagsContainer.clientWidth;
        let totalWidth = 0;
        let visibleTagsCount = 0;

        const tempTag = document.createElement('span');
        tempTag.className = 'tag';
        tempTag.style.visibility = 'hidden';
        tempTag.style.position = 'absolute';
        document.body.appendChild(tempTag);

        const moreTagExample = document.createElement('span');
        moreTagExample.className = 'more-tags';
        moreTagExample.textContent = '+99'; // Use a wide example
        document.body.appendChild(moreTagExample);
        const moreTagWidth = moreTagExample.offsetWidth + 6; // with gap
        document.body.removeChild(moreTagExample);

        for (const option of selectedOptions) {
            const tag = createTagElement(option);
            const tempTagContainer = document.createElement('div');
            tempTagContainer.style.visibility = 'hidden';
            tempTagContainer.style.position = 'absolute';
            tempTagContainer.appendChild(tag);
            document.body.appendChild(tempTagContainer);
            const tagWidth = tempTagContainer.offsetWidth + 6;
            document.body.removeChild(tempTagContainer);

            // Force showing 3 tags before overflow for better UX
            if (visibleTagsCount < 3) {
                // Re-create the tag to append it for real
                tagsContainer.appendChild(createTagElement(option));
                totalWidth += tagWidth;
                visibleTagsCount++;
            } else {
                break; 
            }
        }
        
        document.body.removeChild(tempTag);

        const hiddenCount = selectedOptions.length - visibleTagsCount;
        console.log('🔍 Overflow debug:', {
            totalSelected: selectedOptions.length,
            visibleTagsCount: visibleTagsCount,
            hiddenCount: hiddenCount,
            containerWidth: containerWidth,
            totalWidth: totalWidth
        });
        
        if (hiddenCount > 0) {
            const moreTag = document.createElement('span');
            moreTag.className = 'more-tags';
            moreTag.textContent = `+${hiddenCount}`;
            
            console.log('✅ Creating more-tags element:', `+${hiddenCount}`);
            
            moreTag.addEventListener('mouseover', (e) => {
                console.log('🖱️ Mouse over more-tags detected');
                const hiddenOptions = selectedOptions.slice(visibleTagsCount);
                console.log('📋 Hidden options:', hiddenOptions.length);
                
                if (hiddenOptions.length > 0) {
                    // Show only the first hidden option
                    const firstHiddenOption = hiddenOptions[0];
                    console.log('🎯 First hidden option:', firstHiddenOption.value);
                    const overflowContent = createOverflowTagContent(firstHiddenOption);

                    const overflowPopover = document.querySelector('.overflow-tag-popover');
                    console.log('🎈 Overflow popover found:', !!overflowPopover);
                    
                    overflowPopover.innerHTML = '';
                    overflowPopover.appendChild(overflowContent);

                    const rect = moreTag.getBoundingClientRect();
                    overflowPopover.style.left = `${rect.left}px`;
                    overflowPopover.style.top = `${rect.bottom + 8}px`; // 8px spacing

                    overflowPopover.classList.add('visible');
                    console.log('✅ Popover made visible');
                }
            });

            moreTag.addEventListener('mouseout', (e) => {
                console.log('🖱️ Mouse out more-tags detected');
                // Use a small delay to allow moving mouse to the popover
                setTimeout(() => {
                    const overflowPopover = document.querySelector('.overflow-tag-popover');
                    if (!overflowPopover.matches(':hover') && !moreTag.matches(':hover')) {
                        overflowPopover.classList.remove('visible');
                        console.log('✅ Popover hidden');
                    }
                }, 100);
            });

            // Keep popover open when hovering over it
            const overflowPopover = document.querySelector('.overflow-tag-popover');
            overflowPopover.addEventListener('mouseenter', () => {
                overflowPopover.classList.add('visible');
            });

            overflowPopover.addEventListener('mouseleave', () => {
                overflowPopover.classList.remove('visible');
            });

            tagsContainer.appendChild(moreTag);
        }
        
        // Don't remove semi-transparent state when tags are updated
        // This was causing the alpha to be removed immediately after applying it
        console.log('🔄 Tags updated - keeping semi-transparent state');
    });
}

function initializeTagSystem() {
    const motiveInputs = document.querySelectorAll('#forecast-motive-options-list input[type="checkbox"]');
    const tagsContainer = document.querySelector('.motive-selector .tags');
    
    if (motiveInputs && tagsContainer) {
        // Add change event listeners to all checkboxes
        motiveInputs.forEach(checkbox => {
            checkbox.addEventListener('change', updateTags);
        });
        
        // Observe container resize for responsive behavior
        if (tagsContainer.parentElement) {
            new ResizeObserver(updateTags).observe(tagsContainer.parentElement);
        }
        
        // Initial update
        updateTags();
        
        console.log('✅ Tag system initialized for forecast form');
    }
}

// =================== EXIT MODAL FUNCTIONALITY ===================

function initializeExitModal() {
    const backButton = document.getElementById('back-button');
    const exitModal = document.getElementById('exit-modal');
    const confirmExitButton = document.getElementById('confirm-exit');
    const cancelExitButton = document.getElementById('cancel-exit');

    console.log('🔧 Inicializando modal de salida...');
    console.log('  - backButton:', backButton);
    console.log('  - exitModal:', exitModal);
    console.log('  - confirmExitButton:', confirmExitButton);
    console.log('  - cancelExitButton:', cancelExitButton);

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
            e.stopPropagation(); // Detener propagación para evitar otros listeners
            e.preventDefault(); // Prevenir comportamiento por defecto
            console.log('✅ CLICK DETECTADO en confirm-exit button');
            console.log('  - Event:', e);
            console.log('  - Cerrando modal y regresando...');
            
            // Cerrar el modal inmediatamente
            if (exitModal) {
                exitModal.classList.add('hidden');
            }
            
            // Detectar desde dónde vino el usuario
            const referrer = document.referrer;
            console.log('🔍 Referrer detectado:', referrer);
            
            if (referrer && referrer.includes('Edicion_de_proyeccion_pendiente.html')) {
                console.log('➡️ Regresando a: Edicion_de_proyeccion_pendiente.html');
                window.location.href = 'Edicion_de_proyeccion_pendiente.html';
            } else if (referrer && referrer.includes('Proyector_de_ventas_y_compras.html')) {
                console.log('➡️ Regresando a: Proyector_de_ventas_y_compras.html');
                window.location.href = 'Proyector_de_ventas_y_compras.html';
            } else {
                // Fallback: usar history.back() o ir al proyector por defecto
                console.log('➡️ Usando history.back() como fallback');
                if (window.history.length > 1) {
                    window.history.back();
                } else {
                    window.location.href = 'Proyector_de_ventas_y_compras.html';
                }
            }
        });
        console.log('✅ Event listener agregado a confirmExitButton');
    } else {
        console.error('❌ confirmExitButton NO encontrado');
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
    const cancelButton = document.getElementById('forecast-cancel-btn');
    const cancelModal = document.getElementById('cancel-modal');
    const confirmCancelButton = document.getElementById('confirm-cancel');
    const cancelCancelButton = document.getElementById('cancel-cancel');

    console.log('🔧 Inicializando modal de cancelación...');
    console.log('  - cancelButton:', cancelButton);
    console.log('  - cancelModal:', cancelModal);
    console.log('  - confirmCancelButton:', confirmCancelButton);
    console.log('  - cancelCancelButton:', cancelCancelButton);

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
            e.stopPropagation(); // Detener propagación para evitar otros listeners
            e.preventDefault(); // Prevenir comportamiento por defecto
            console.log('✅ CLICK DETECTADO en confirm-cancel button');
            console.log('  - Event:', e);
            console.log('  - Cerrando modal y regresando...');
            
            // Cerrar el modal inmediatamente
            if (cancelModal) {
                cancelModal.classList.add('hidden');
            }
            
            // Detectar desde dónde vino el usuario
            const referrer = document.referrer;
            console.log('🔍 Referrer detectado:', referrer);
            
            if (referrer && referrer.includes('Edicion_de_proyeccion_pendiente.html')) {
                console.log('➡️ Regresando a: Edicion_de_proyeccion_pendiente.html');
                window.location.href = 'Edicion_de_proyeccion_pendiente.html';
            } else if (referrer && referrer.includes('Proyector_de_ventas_y_compras.html')) {
                console.log('➡️ Regresando a: Proyector_de_ventas_y_compras.html');
                window.location.href = 'Proyector_de_ventas_y_compras.html';
            } else {
                // Fallback: usar history.back() o ir al proyector por defecto
                console.log('➡️ Usando history.back() como fallback');
                if (window.history.length > 1) {
                    window.history.back();
                } else {
                    window.location.href = 'Proyector_de_ventas_y_compras.html';
                }
            }
        });
        console.log('✅ Event listener agregado a confirmCancelButton');
    } else {
        console.error('❌ confirmCancelButton NO encontrado');
    }

    if (cancelCancelButton) {
        cancelCancelButton.addEventListener('click', () => {
            cancelModal.classList.add('hidden');
            console.log('❌ Cancelado: Continuar en el formulario');
        });
    }

    console.log('✅ Modal de cancelación inicializado');
}

// Inicializar interacciones específicas de Campaña Comercial
function initializeCommercialCampaignInteractions() {
    // Inicializar calendario
    initializeCampaignCalendar();
    
    // Botón "Agregar campaña"
    const addCampaignBtn = document.querySelector('.add-campaign-btn');
    if (addCampaignBtn) {
        addCampaignBtn.addEventListener('click', () => {
            addNewCampaign();
        });
    }
    
    // Validación en tiempo real para campaña inicial
    const campaignName = document.getElementById('campaign-name');
    const campaignValidity = document.getElementById('campaign-validity');
    
    if (campaignName) {
        campaignName.addEventListener('input', () => {
            if (campaignName.value.trim()) {
                hideInputError(campaignName);
            }
        });
    }
    
    if (campaignValidity) {
        campaignValidity.addEventListener('input', () => {
            if (campaignValidity.value.trim()) {
                hideInputError(campaignValidity);
            }
        });
    }
}

// Variables globales del calendario
let currentCalendarDate = new Date();
let baseDate = new Date(); // Fecha base para calcular límites
let calendarRange = { start: null, end: null };
let isSelectingRange = false;

// Función para parsear el rango de fechas del input
function parseDateRangeFromInput(inputValue) {
    try {
        // Formato esperado: "1 julio - 31 de julio 2025"
        const parts = inputValue.split(' - ');
        if (parts.length !== 2) return { start: null, end: null };
        
        const currentYear = new Date().getFullYear();
        const startPart = parts[0].trim();
        const endPart = parts[1].trim();
        
        // Parsear fecha de inicio (ej: "1 julio")
        const startMatch = startPart.match(/(\d+)\s+(\w+)/);
        if (!startMatch) return { start: null, end: null };
        
        const startDay = parseInt(startMatch[1]);
        const startMonthName = startMatch[2];
        
        // Parsear fecha de fin (ej: "31 de julio 2025")
        const endMatch = endPart.match(/(\d+)\s+de\s+(\w+)\s+(\d+)/);
        if (!endMatch) return { start: null, end: null };
        
        const endDay = parseInt(endMatch[1]);
        const endMonthName = endMatch[2];
        const endYear = parseInt(endMatch[3]);
        
        // Mapeo de nombres de meses en español
        const monthMap = {
            'enero': 0, 'febrero': 1, 'marzo': 2, 'abril': 3,
            'mayo': 4, 'junio': 5, 'julio': 6, 'agosto': 7,
            'septiembre': 8, 'octubre': 9, 'noviembre': 10, 'diciembre': 11
        };
        
        const startMonth = monthMap[startMonthName.toLowerCase()];
        const endMonth = monthMap[endMonthName.toLowerCase()];
        
        if (startMonth === undefined || endMonth === undefined) {
            return { start: null, end: null };
        }
        
        // Crear objetos Date
        const startDate = new Date(endYear, startMonth, startDay); // Usar el año del final
        const endDate = new Date(endYear, endMonth, endDay);
        
        console.log('📅 Rango parseado exitosamente:', { 
            input: inputValue,
            start: startDate, 
            end: endDate 
        });
        
        return { start: startDate, end: endDate };
        
    } catch (error) {
        console.warn('❌ Error parseando rango de fechas:', error);
        return { start: null, end: null };
    }
}

// Variables globales para campañas múltiples
let campaignCounter = 1; // Empieza en 1 porque ya hay una campaña inicial
const MAX_CAMPAIGNS = 3;

// Actualizar botón de eliminación en campaña inicial según el número total de campañas
function updateInitialCampaignDeleteButton() {
    const initialCampaignRow = document.getElementById('initial-campaign-row');
    if (!initialCampaignRow) return;

    const totalCampaigns = document.querySelectorAll('.campaign-row').length;
    const hasDeleteButton = initialCampaignRow.querySelector('.campaign-delete-field');

    if (totalCampaigns > 1) {
        // Debe tener botón eliminar
        if (!hasDeleteButton) {
            // Agregar botón eliminar
            const deleteField = document.createElement('div');
            deleteField.className = 'campaign-delete-field';
            deleteField.innerHTML = `
                <button type="button" class="campaign-delete-btn" data-campaign-index="0" title="Eliminar campaña">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2.5 5H4.16667H17.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M15.8333 5V16.6667C15.8333 17.1087 15.6577 17.5326 15.345 17.845C15.0326 18.1577 14.6087 18.3333 14.1667 18.3333H5.83333C5.39131 18.3333 4.96738 18.1577 4.65503 17.845C4.34267 17.5326 4.16667 17.1087 4.16667 16.6667V5M6.66667 5V3.33333C6.66667 2.89131 6.84267 2.46738 7.15503 2.15503C7.46738 1.84267 7.89131 1.66667 8.33333 1.66667H11.6667C12.1087 1.66667 12.5326 1.84267 12.845 2.15503C13.1577 2.46738 13.3333 2.89131 13.3333 3.33333V5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M8.33333 9.16666V14.1667" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M11.6667 9.16666V14.1667" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
            `;
            initialCampaignRow.appendChild(deleteField);
            initialCampaignRow.classList.add('has-delete-btn');
            
            // Inicializar evento de eliminación
            initializeCampaignDeleteEvents(initialCampaignRow);
        }
    } else {
        // No debe tener botón eliminar
        if (hasDeleteButton) {
            hasDeleteButton.remove();
            initialCampaignRow.classList.remove('has-delete-btn');
        }
    }
}

// Inicializar eventos de eliminación para una campaña
function initializeCampaignDeleteEvents(campaignRow) {
    const deleteBtn = campaignRow.querySelector('.campaign-delete-btn');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', () => {
            const campaignIndex = parseInt(deleteBtn.getAttribute('data-campaign-index'));
            deleteCampaign(campaignIndex);
        });
    }
}

// Inicializar validación en tiempo real para una campaña
function initializeCampaignValidation(campaignRow, index) {
    const campaignName = campaignRow.querySelector(`#campaign-name-${index}`);
    const campaignValidity = campaignRow.querySelector(`#campaign-validity-${index}`);
    
    if (campaignName) {
        campaignName.addEventListener('input', () => {
            if (campaignName.value.trim()) {
                hideInputError(campaignName);
            }
        });
    }
    
    if (campaignValidity) {
        campaignValidity.addEventListener('input', () => {
            if (campaignValidity.value.trim()) {
                hideInputError(campaignValidity);
            }
        });
    }
}

// Eliminar campaña
function deleteCampaign(index) {
    if (index === 0) {
        // Si es la campaña inicial, solo limpiar campos pero no eliminar
        const initialCampaignRow = document.getElementById('initial-campaign-row');
        if (initialCampaignRow) {
            // Limpiar campos de la campaña inicial
            const nameInput = initialCampaignRow.querySelector('#campaign-name');
            const validityInput = initialCampaignRow.querySelector('#campaign-validity');
            const helperText = initialCampaignRow.querySelector('#campaign-validity-helper');
            
            if (nameInput) nameInput.value = '';
            if (validityInput) {
                validityInput.value = '';
                validityInput.classList.remove('has-value');
            }
            if (helperText) {
                helperText.textContent = '';
                helperText.classList.add('hidden');
            }
        }
    } else {
        // Para campañas adicionales, eliminar completamente
        const campaignRow = document.querySelector(`[data-campaign-index="${index}"]`)?.closest('.campaign-row');
        if (campaignRow) {
            campaignRow.remove();
            campaignCounter--;
        }
    }
    
    // Actualizar botón de eliminación en campaña inicial
    updateInitialCampaignDeleteButton();
    
    // Habilitar botón "Agregar campaña" si estaba deshabilitado
    const addCampaignBtn = document.querySelector('.add-campaign-btn');
    if (addCampaignBtn && addCampaignBtn.disabled) {
        addCampaignBtn.disabled = false;
        addCampaignBtn.style.opacity = '';
        addCampaignBtn.style.cursor = '';
    }
    
    console.log('🗑️ Campaña eliminada. Total restante:', campaignCounter);
}

// Agregar nueva campaña
function addNewCampaign() {
    if (campaignCounter >= MAX_CAMPAIGNS) {
        console.log('⚠️ Máximo de campañas alcanzado:', MAX_CAMPAIGNS);
        return;
    }
    
    campaignCounter++;
    const campaignsSection = document.querySelector('.campaigns-section');
    const divider = document.getElementById('campaigns-divider');
    
    // Crear nueva campaign-row
    const newCampaignRow = createCampaignRow(campaignCounter);
    
    // Insertar antes del divider
    campaignsSection.insertBefore(newCampaignRow, divider);
    
    // Inicializar calendario para la nueva vigencia
    initializeCampaignCalendarForId(`campaign-validity-${campaignCounter}`, `campaign-calendar-${campaignCounter}`);
    
    // Inicializar evento de eliminación para la nueva campaña
    initializeCampaignDeleteEvents(newCampaignRow);
    
    // Inicializar validación en tiempo real para la nueva campaña
    initializeCampaignValidation(newCampaignRow, campaignCounter);
    
    // Actualizar botón de eliminación en campaña inicial
    updateInitialCampaignDeleteButton();
    
    // Deshabilitar botón si se alcanza el máximo
    if (campaignCounter >= MAX_CAMPAIGNS) {
        const addCampaignBtn = document.querySelector('.add-campaign-btn');
        if (addCampaignBtn) {
            addCampaignBtn.disabled = true;
            addCampaignBtn.style.opacity = '0.5';
            addCampaignBtn.style.cursor = 'not-allowed';
        }
    }
    
    console.log('➕ Nueva campaña agregada. Total:', campaignCounter);
}

// Crear nueva campaign-row con IDs únicos
function createCampaignRow(index) {
    const campaignRow = document.createElement('div');
    campaignRow.className = 'campaign-row has-delete-btn'; // Clase para navegadores sin soporte :has()
    campaignRow.innerHTML = `
        <div class="campaign-field">
            <label for="campaign-name-${index}" class="form-label">Nombre de la campaña</label>
            <input type="text" id="campaign-name-${index}" class="text-input" required>
            <div class="helper-text error-message hidden">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><rect y="3" width="12" height="12" rx="6" fill="#F23D4F"/><path d="M6.72725 5.90918H5.27271L5.45452 9.90918H6.54543L6.72725 5.90918Z" fill="white"/><path d="M5.99998 10.6365C6.40164 10.6365 6.72725 10.9621 6.72725 11.3637C6.72725 11.7654 6.40164 12.091 5.99998 12.091C5.59832 12.091 5.27271 11.7654 5.27271 11.3637C5.27271 10.9621 5.59832 10.6365 5.99998 10.6365Z" fill="white"/></svg>
                <span>Este campo es obligatorio.</span>
            </div>
        </div>
        <div class="campaign-field campaign-field-validity">
            <label for="campaign-validity-${index}" class="form-label">Vigencia</label>
            <div class="date-input-container">
                <input type="text" id="campaign-validity-${index}" class="text-input date-trigger" placeholder="Selecciona una vigencia" readonly>
                <svg class="calendar-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 2V5M14 2V5M3 8H17M5 3H15C16.1046 3 17 3.89543 17 5V16C17 17.1046 16.1046 18 15 18H5C3.89543 18 3 17.1046 3 16V5C3 3.89543 3.89543 3 5 3Z" stroke="rgba(0,0,0,0.55)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                
                <!-- Calendar Dropdown -->
                <div id="campaign-calendar-${index}" class="calendar-dropdown hidden">
                    <div class="calendar-header">
                        <button type="button" class="calendar-nav-btn" data-calendar="campaign-calendar-${index}" data-direction="prev">
                            <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7 1L1 7L7 13" stroke="rgba(0,0,0,0.9)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                        
                        <div class="calendar-month-year">
                            <span class="calendar-month-display">Agosto 2025</span>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4 6L8 10L12 6" stroke="rgba(0,0,0,0.9)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                        
                        <button type="button" class="calendar-nav-btn" data-calendar="campaign-calendar-${index}" data-direction="next">
                            <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 1L7 7L1 13" stroke="rgba(0,0,0,0.9)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                    </div>
                    
                    <div class="calendar-weekdays">
                        <div class="weekday">LUN</div>
                        <div class="weekday">MAR</div>
                        <div class="weekday">MIÉ</div>
                        <div class="weekday">JUE</div>
                        <div class="weekday">VIE</div>
                        <div class="weekday">SÁB</div>
                        <div class="weekday">DOM</div>
                    </div>
                    
                    <div class="calendar-grid">
                        <!-- Days will be generated by JavaScript -->
                    </div>
                </div>
            </div>
            <div id="campaign-validity-helper-${index}" class="date-helper-text hidden"></div>
            <div class="helper-text error-message hidden">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><rect y="3" width="12" height="12" rx="6" fill="#F23D4F"/><path d="M6.72725 5.90918H5.27271L5.45452 9.90918H6.54543L6.72725 5.90918Z" fill="white"/><path d="M5.99998 10.6365C6.40164 10.6365 6.72725 10.9621 6.72725 11.3637C6.72725 11.7654 6.40164 12.091 5.99998 12.091C5.59832 12.091 5.27271 11.7654 5.27271 11.3637C5.27271 10.9621 5.59832 10.6365 5.99998 10.6365Z" fill="white"/></svg>
                <span>Este campo es obligatorio.</span>
            </div>
        </div>
        <div class="campaign-delete-field">
            <button type="button" class="campaign-delete-btn" data-campaign-index="${index}" title="Eliminar campaña">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2.5 5H4.16667H17.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M15.8333 5V16.6667C15.8333 17.1087 15.6577 17.5326 15.345 17.845C15.0326 18.1577 14.6087 18.3333 14.1667 18.3333H5.83333C5.39131 18.3333 4.96738 18.1577 4.65503 17.845C4.34267 17.5326 4.16667 17.1087 4.16667 16.6667V5M6.66667 5V3.33333C6.66667 2.89131 6.84267 2.46738 7.15503 2.15503C7.46738 1.84267 7.89131 1.66667 8.33333 1.66667H11.6667C12.1087 1.66667 12.5326 1.84267 12.845 2.15503C13.1577 2.46738 13.3333 2.89131 13.3333 3.33333V5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M8.33333 9.16666V14.1667" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M11.6667 9.16666V14.1667" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </button>
        </div>
    `;
    
    return campaignRow;
}

// Inicializar calendario de campaña específico por ID
function initializeCampaignCalendarForId(validityId, calendarId) {
    const campaignValidity = document.getElementById(validityId);
    const calendar = document.getElementById(calendarId);
    
    if (!campaignValidity || !calendar) {
        console.warn('⚠️ No se encontraron elementos para calendario:', validityId, calendarId);
        return;
    }
    
    // Variables locales para este calendario específico (usando objeto para mantener referencias)
    const calendarState = {
        currentDate: new Date(),
        baseDate: new Date(),
        range: { start: null, end: null },
        isSelecting: false
    };
    
    // Event listeners específicos para este calendario
    setupCalendarEvents(campaignValidity, calendar, calendarState, validityId);
    
    console.log('📅 Calendario inicializado para:', validityId);
}

// Configurar eventos del calendario
function setupCalendarEvents(validityInput, calendar, calendarState, validityId) {
    // Focus event
    validityInput.addEventListener('focus', () => {
        // Verificar si ya hay un valor seleccionado en el input
        const currentValue = validityInput.value.trim();
        
        if (currentValue && currentValue !== '' && currentValue !== 'Selecciona una vigencia') {
            // Si hay un valor, parsearlo para mantener el rango seleccionado
            const parsedRange = parseDateRangeFromInput(currentValue);
            if (parsedRange.start && parsedRange.end) {
                calendarState.range.start = parsedRange.start;
                calendarState.range.end = parsedRange.end;
                calendarState.isSelecting = false; // Ya tenemos un rango completo
                
                // Navegar al mes de la fecha de inicio
                calendarState.currentDate = new Date(parsedRange.start.getFullYear(), parsedRange.start.getMonth(), 1);
                
                console.log('📅 Calendario campaña desplegado - Manteniendo rango existente:', currentValue);
                console.log('📍 Rango parseado:', { start: parsedRange.start, end: parsedRange.end });
                console.log('📅 Navegando al mes:', calendarState.currentDate);
            } else {
                // Si no se puede parsear, resetear
                calendarState.isSelecting = false;
                calendarState.range.start = null;
                calendarState.range.end = null;
                console.log('📅 Calendario campaña desplegado - No se pudo parsear el rango, reseteando');
            }
        } else {
            // No hay valor, resetear estado para nueva selección
            calendarState.isSelecting = false;
            calendarState.range.start = null;
            calendarState.range.end = null;
            
            // Quitar clase has-value al resetear (placeholder en gris tenue)
            validityInput.classList.remove('has-value');
            
            const helperText = document.getElementById(validityId.replace('validity', 'validity-helper'));
            if (helperText) {
                helperText.classList.add('hidden');
            }
            
            console.log('📅 Calendario campaña desplegado - Estado reseteado (sin valor previo)');
        }
        
        calendar.classList.remove('hidden');
        renderCalendarForElement(calendar, calendarState.currentDate, calendarState.range);
        console.log('🔄 calendarState.isSelecting:', calendarState.isSelecting);
    });
    
    // Click outside event
    document.addEventListener('click', (e) => {
        if (!calendar.contains(e.target) && !validityInput.contains(e.target)) {
            calendar.classList.add('hidden');
            validityInput.classList.remove('active');
            // Solo remover has-value si no hay contenido
            if (!validityInput.value.trim()) {
                validityInput.classList.remove('has-value');
            }
        }
    });
    
    // Navigation buttons
    const navButtons = calendar.querySelectorAll('.calendar-nav-btn');
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const direction = btn.getAttribute('data-direction');
            if (direction === 'prev') {
                const newDate = new Date(calendarState.currentDate.getFullYear(), calendarState.currentDate.getMonth() - 1, 1);
                if (isDateWithinRange(newDate)) {
                    calendarState.currentDate.setFullYear(newDate.getFullYear(), newDate.getMonth(), 1);
                    renderCalendarForElement(calendar, calendarState.currentDate, calendarState.range);
                }
            } else if (direction === 'next') {
                const newDate = new Date(calendarState.currentDate.getFullYear(), calendarState.currentDate.getMonth() + 1, 1);
                if (isDateWithinRange(newDate)) {
                    calendarState.currentDate.setFullYear(newDate.getFullYear(), newDate.getMonth(), 1);
                    renderCalendarForElement(calendar, calendarState.currentDate, calendarState.range);
                }
            }
        });
    });
}

// Renderizar calendario para elemento específico
function renderCalendarForElement(calendar, currentDate, range) {
    const monthDisplay = calendar.querySelector('.calendar-month-year span');
    const calendarGrid = calendar.querySelector('.calendar-grid');
    
    if (!monthDisplay || !calendarGrid) return;
    
    const months = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    
    monthDisplay.textContent = `${months[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    
    // Limpiar grid
    calendarGrid.innerHTML = '';
    
    // Generar días del calendario
    const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - ((firstDay.getDay() + 6) % 7));
    
    for (let i = 0; i < 42; i++) {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + i);
        
        const dayElement = createCalendarDayForElement(date, currentDate, range, calendar);
        calendarGrid.appendChild(dayElement);
    }
}

// Crear día del calendario para elemento específico
function createCalendarDayForElement(date, currentDate, range, calendar) {
    const dayElement = document.createElement('div');
    dayElement.className = 'calendar-day';
    dayElement.textContent = date.getDate();
    
    const isCurrentMonth = date.getMonth() === currentDate.getMonth();
    dayElement.classList.add(isCurrentMonth ? 'current-month' : 'other-month');
    
    // Aplicar estilos de rango
    if (range.start) {
        const dayTime = date.getTime();
        const startTime = range.start.getTime();
        
        if (dayTime === startTime) {
            dayElement.classList.add('range-start');
        }
        
        if (range.end) {
            const endTime = range.end.getTime();
            
            if (dayTime === endTime && dayTime !== startTime) {
                dayElement.classList.add('range-end');
            } else if (dayTime > startTime && dayTime < endTime) {
                dayElement.classList.add('in-range');
            }
        }
    }
    
    // Click handler para selección de rango
    dayElement.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        if (!range.start || (range.start && range.end)) {
            // Nuevo rango
            range.start = new Date(date);
            range.end = null;
            renderCalendarForElement(calendar, currentDate, range);
        } else {
            // Completar rango
            if (date < range.start) {
                range.end = range.start;
                range.start = new Date(date);
            } else {
                range.end = new Date(date);
            }
            
            updateValidityInput(calendar, range);
            renderCalendarForElement(calendar, currentDate, range);
            
            setTimeout(() => {
                calendar.classList.add('hidden');
            }, 200);
        }
    });
    
    return dayElement;
}

// Actualizar input de validez específico
function updateValidityInput(calendar, range) {
    const validityInput = calendar.parentElement.querySelector('.text-input');
    const helperId = validityInput.id.replace('validity', 'validity-helper');
    const helperText = document.getElementById(helperId);
    
    if (!validityInput || !range.start || !range.end) return;
    
    const startFormatted = formatDateInSpanish(range.start, false);
    const endFormatted = formatDateInSpanish(range.end, true);
    const rangeText = `${startFormatted} - ${endFormatted}`;
    
    const timeDiff = range.end.getTime() - range.start.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
    
    validityInput.value = rangeText;
    validityInput.classList.add('active');
    validityInput.classList.add('has-value'); /* Activar color al 90% */
    
    if (helperText) {
        helperText.textContent = `${daysDiff} día${daysDiff !== 1 ? 's' : ''}`;
        helperText.classList.remove('hidden');
    }
}

// Inicializar calendario de campaña (función original para la primera campaña)
function initializeCampaignCalendar() {
    const campaignValidity = document.getElementById('campaign-validity');
    const calendar = document.getElementById('campaign-calendar');
    const calendarGrid = document.getElementById('calendar-grid');
    const monthDisplay = document.getElementById('calendar-month-display');
    const prevBtn = document.getElementById('calendar-prev');
    const nextBtn = document.getElementById('calendar-next');
    
    if (!campaignValidity || !calendar) return;
    
    // Establecer fecha inicial (mes actual)
    baseDate = new Date();
    currentCalendarDate = new Date();
    
    // Mostrar/ocultar calendario
    campaignValidity.addEventListener('focus', () => {
        // Verificar si ya hay un valor seleccionado en el input
        const currentValue = campaignValidity.value.trim();
        
        if (currentValue && currentValue !== '' && currentValue !== 'Selecciona una vigencia') {
            // Si hay un valor, parsearlo para mantener el rango seleccionado
            const parsedRange = parseDateRangeFromInput(currentValue);
            if (parsedRange.start && parsedRange.end) {
                calendarRange.start = parsedRange.start;
                calendarRange.end = parsedRange.end;
                isSelectingRange = false; // Ya tenemos un rango completo
                
                // Navegar al mes de la fecha de inicio
                currentCalendarDate = new Date(parsedRange.start.getFullYear(), parsedRange.start.getMonth(), 1);
                
                console.log('📅 Calendario desplegado - Manteniendo rango existente:', currentValue);
                console.log('📍 Rango parseado:', { start: parsedRange.start, end: parsedRange.end });
                console.log('📅 Navegando al mes:', currentCalendarDate);
            } else {
                // Si no se puede parsear, resetear
                isSelectingRange = false;
                calendarRange.start = null;
                calendarRange.end = null;
                console.log('📅 Calendario desplegado - No se pudo parsear el rango, reseteando');
            }
        } else {
            // No hay valor, resetear estado para nueva selección
            isSelectingRange = false;
            calendarRange.start = null;
            calendarRange.end = null;
            
            // Quitar clase active al abrir calendario (para nueva selección)
            campaignValidity.classList.remove('active');
            
            // Quitar clase has-value al resetear (placeholder en gris tenue)
            campaignValidity.classList.remove('has-value');
            
            // Ocultar helper text al abrir calendario nuevamente
            const helperText = document.getElementById('campaign-validity-helper');
            if (helperText) {
                helperText.classList.add('hidden');
            }
            
            console.log('📅 Calendario desplegado - Estado reseteado (sin valor previo)');
        }
        
        calendar.classList.remove('hidden');
        renderCalendar();
        console.log('🔄 isSelectingRange:', isSelectingRange);
    });
    
    // Ocultar calendario al hacer click fuera
    document.addEventListener('click', (e) => {
        if (!calendar.contains(e.target) && !campaignValidity.contains(e.target)) {
            calendar.classList.add('hidden');
            // Quitar clase active del input al hacer click fuera
            campaignValidity.classList.remove('active');
            // Solo remover has-value si no hay contenido
            if (!campaignValidity.value.trim()) {
                campaignValidity.classList.remove('has-value');
            }
            console.log('🔲 Clase "active" removida del input (click fuera)');
        }
    });
    
    // Navegación del calendario
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            const newDate = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth() - 1, 1);
            if (isDateWithinRange(newDate)) {
                currentCalendarDate = newDate;
                renderCalendar();
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const newDate = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth() + 1, 1);
            if (isDateWithinRange(newDate)) {
                currentCalendarDate = newDate;
                renderCalendar();
            }
        });
    }
    
    console.log('📅 Calendario de campaña inicializado');
}

// Verificar si una fecha está dentro del rango permitido (24 meses)
function isDateWithinRange(date) {
    const minDate = new Date(baseDate.getFullYear(), baseDate.getMonth() - 12, 1);
    const maxDate = new Date(baseDate.getFullYear(), baseDate.getMonth() + 12, 1);
    
    return date >= minDate && date <= maxDate;
}

// Renderizar calendario
function renderCalendar() {
    const monthDisplay = document.getElementById('calendar-month-display');
    const calendarGrid = document.getElementById('calendar-grid');
    const prevBtn = document.getElementById('calendar-prev');
    const nextBtn = document.getElementById('calendar-next');
    
    if (!monthDisplay || !calendarGrid) return;
    
    // Actualizar display del mes
    const monthNames = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    
    monthDisplay.textContent = `${monthNames[currentCalendarDate.getMonth()]} ${currentCalendarDate.getFullYear()}`;
    
    // Habilitar/deshabilitar botones de navegación
    const prevDate = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth() - 1, 1);
    const nextDate = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth() + 1, 1);
    
    if (prevBtn) prevBtn.disabled = !isDateWithinRange(prevDate);
    if (nextBtn) nextBtn.disabled = !isDateWithinRange(nextDate);
    
    // Generar días del calendario
    calendarGrid.innerHTML = '';
    
    const firstDay = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth(), 1);
    const lastDay = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth() + 1, 0);
    const startDate = new Date(firstDay);
    
    // Ajustar al lunes (día 1 = lunes)
    const dayOfWeek = firstDay.getDay();
    const daysToSubtract = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
    startDate.setDate(startDate.getDate() - daysToSubtract);
    
    // Generar 6 semanas de días
    for (let week = 0; week < 6; week++) {
        for (let day = 0; day < 7; day++) {
            const currentDay = new Date(startDate);
            currentDay.setDate(startDate.getDate() + (week * 7) + day);
            
            const dayElement = createCalendarDay(currentDay);
            calendarGrid.appendChild(dayElement);
        }
    }
}

// Crear elemento de día del calendario
function createCalendarDay(date) {
    const dayElement = document.createElement('div');
    dayElement.className = 'calendar-day';
    dayElement.textContent = date.getDate();
    
    // Determinar clase del día
    const isCurrentMonth = date.getMonth() === currentCalendarDate.getMonth();
    dayElement.classList.add(isCurrentMonth ? 'current-month' : 'other-month');
    
    // Aplicar estilos de rango
    if (calendarRange.start) {
        const dayTime = date.getTime();
        const startTime = calendarRange.start.getTime();
        
        if (dayTime === startTime) {
            dayElement.classList.add('range-start');
            console.log('📅 Aplicando clase range-start a día:', date.getDate());
        }
        
        // Solo aplicar estilos de rango completo si hay fecha final
        if (calendarRange.end) {
            const endTime = calendarRange.end.getTime();
            
            if (dayTime === endTime && dayTime !== startTime) {
                dayElement.classList.add('range-end');
                console.log('📅 Aplicando clase range-end a día:', date.getDate());
            } else if (dayTime > startTime && dayTime < endTime) {
                dayElement.classList.add('in-range');
                console.log('📅 Aplicando clase in-range a día:', date.getDate());
            }
        }
    }
    
    // Event listener para selección
    dayElement.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        console.log('📅 Click en día:', date.getDate(), 'Mes actual:', isCurrentMonth);
        
        if (!isCurrentMonth) {
            console.log('❌ Día no es del mes actual, ignorando click');
            return;
        }
        
        console.log('✅ Procesando selección de fecha:', date.toLocaleDateString('es-ES'));
        selectCalendarDate(new Date(date));
    });
    
    return dayElement;
}

// Seleccionar fecha en el calendario
function selectCalendarDate(date) {
    console.log('🔄 selectCalendarDate llamada con:', date.toLocaleDateString('es-ES'));
    console.log('🔄 isSelectingRange actual:', isSelectingRange);
    console.log('🔄 calendarRange actual:', calendarRange);
    
    if (!isSelectingRange) {
        // Inicio de selección de rango
        calendarRange.start = new Date(date);
        calendarRange.end = null;
        isSelectingRange = true;
        console.log('✅ Inicio de rango seleccionado:', date.toLocaleDateString('es-ES'));
        console.log('🔄 isSelectingRange ahora es:', isSelectingRange);
        
        // Forzar re-renderizado inmediato para mostrar el primer día seleccionado
        renderCalendar();
    } else {
        // Fin de selección de rango
        console.log('✅ Seleccionando fecha final de rango');
        
        if (date < calendarRange.start) {
            // Si la fecha final es anterior, intercambiar
            console.log('🔄 Intercambiando fechas (final < inicio)');
            calendarRange.end = calendarRange.start;
            calendarRange.start = new Date(date);
        } else {
            calendarRange.end = new Date(date);
        }
        
        isSelectingRange = false;
        console.log('✅ Rango completo establecido');
        console.log('🔄 isSelectingRange ahora es:', isSelectingRange);
        
        // Actualizar input con el rango seleccionado
        updateCampaignValidityInput();
        
        // Ocultar calendario después de un pequeño delay para que se vea la selección
        setTimeout(() => {
            document.getElementById('campaign-calendar').classList.add('hidden');
        }, 200);
        
        console.log('📅 Rango completo seleccionado:', 
            calendarRange.start.toLocaleDateString('es-ES'), 
            'al', 
            calendarRange.end.toLocaleDateString('es-ES')
        );
    }
    
    // Solo renderizar si no se hizo antes (para el segundo día)
    if (calendarRange.end) {
        renderCalendar();
    }
}

// Actualizar input de vigencia con el rango seleccionado
function updateCampaignValidityInput() {
    const campaignValidity = document.getElementById('campaign-validity');
    const helperText = document.getElementById('campaign-validity-helper');
    
    if (!campaignValidity || !calendarRange.start || !calendarRange.end) return;
    
    // Formatear fechas en español
    const startFormatted = formatDateInSpanish(calendarRange.start, false); // Sin año, sin "de"
    const endFormatted = formatDateInSpanish(calendarRange.end, true); // Con año, con "de"
    const rangeText = `${startFormatted} - ${endFormatted}`;
    
    // Calcular diferencia en días
    const timeDiff = calendarRange.end.getTime() - calendarRange.start.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1; // +1 para incluir ambos días
    
    // Actualizar input
    campaignValidity.value = rangeText;
    
    // Agregar clase active para mantener borde azul después de selección
    campaignValidity.classList.add('active');
    
    // Agregar clase has-value para color al 90%
    campaignValidity.classList.add('has-value');
    
    // Mostrar helper text con cantidad de días
    if (helperText) {
        helperText.textContent = `${daysDiff} día${daysDiff !== 1 ? 's' : ''}`;
        helperText.classList.remove('hidden');
    }
    
    console.log('📅 Rango formateado:', rangeText);
    console.log('📅 Duración:', daysDiff, 'días');
    console.log('✅ Clase "active" agregada al input');
    
    // Remover error si existe
    hideInputError(campaignValidity);
}

// Formatear fecha en español con formato variable
function formatDateInSpanish(date, includeYearAndDe = true) {
    const months = [
        'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
        'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
    ];
    
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    
    if (includeYearAndDe) {
        // Formato completo: "31 de julio 2025"
        return `${day} de ${month} ${year}`;
    } else {
        // Formato reducido: "1 julio"
        return `${day} ${month}`;
    }
}

console.log('📋 Forecast Form Script cargado completamente');

// Función para mostrar el dimmer y redirigir a congrats.html
function showCongratsDimmer() {
    // Obtener la cantidad real de productos desde los parámetros URL
    const urlParams = new URLSearchParams(window.location.search);
    const productsCount = parseInt(urlParams.get('products')) || 1;
    
    // Crear array de SKUs basado en la cantidad real de productos
    const forecastSKUs = [];
    for (let i = 1; i <= productsCount; i++) {
        forecastSKUs.push(`forecast_${i}`);
    }
    
    // Guardar información del formulario forecast en sessionStorage
    const forecastData = {
        forecast: new Set(forecastSKUs), // SKUs reales modificados
        purchase: new Set(),
        supplier: new Set(),
        leadtime: new Set()
    };
    
    // Guardar en sessionStorage para que congrats.html pueda detectarlo
    sessionStorage.setItem('modificationTracker', JSON.stringify({
        forecast: Array.from(forecastData.forecast),
        purchase: Array.from(forecastData.purchase),
        supplier: Array.from(forecastData.supplier),
        leadtime: Array.from(forecastData.leadtime)
    }));
    
    console.log(`💾 Datos del formulario forecast guardados en sessionStorage: ${productsCount} productos`);
    console.log('📊 SKUs forecast:', Array.from(forecastData.forecast));
    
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
            width: 100%;
            height: 100%;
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
    
    // Redirigir después de 2 segundos
    setTimeout(() => {
        window.location.href = 'congrats.html';
    }, 2000);
}

// =================== LOCALSTORAGE FUNCTIONS ===================

// Función para guardar datos de campaña comercial en localStorage
function saveCampaignDataToLocalStorage() {
    console.log('💾 Guardando datos de campaña comercial...');
    
    const campaigns = [];
    
    // Buscar hasta 3 campañas
    for (let i = 0; i < 3; i++) {
        const campaignRow = i === 0 ? 
            document.getElementById('initial-campaign-row') : 
            document.querySelector(`[data-campaign="${i + 1}"]`);
            
        if (campaignRow) {
            const nameInput = i === 0 ? 
                document.getElementById('campaign-name') : 
                campaignRow.querySelector('[data-field="name"]');
            const validityInput = i === 0 ? 
                document.getElementById('campaign-validity') : 
                campaignRow.querySelector('[data-field="validity"]');
                
            if (nameInput && validityInput && nameInput.value.trim() && validityInput.value.trim()) {
                campaigns.push({
                    name: nameInput.value.trim(),
                    validity: validityInput.value.trim()
                });
            }
        }
    }
    
    const campaignData = {
        campaigns: campaigns,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('campaignData', JSON.stringify(campaignData));
    console.log('✅ Datos de campaña guardados:', campaignData);
}

// Función para guardar datos de justificaciones generales en localStorage
function saveJustificationDataToLocalStorage() {
    console.log('💾 Guardando datos de justificaciones...');
    
    // Obtener checkboxes seleccionados de plan comercial
    const selectedOptions = [];
    const planComercialCheckboxes = document.querySelectorAll('#forecast-conditions-card input[type="checkbox"]:checked');
    planComercialCheckboxes.forEach(checkbox => {
        selectedOptions.push(checkbox.nextElementSibling.textContent.trim());
    });
    
    // Obtener textos de justificación
    const planComercialText = document.getElementById('forecast-plan-comercial')?.value || '';
    const riesgosText = document.getElementById('forecast-riesgos-proyeccion')?.value || '';
    const planSalidaText = document.getElementById('forecast-plan-salida')?.value || '';
    
    // Obtener checkboxes de riesgos
    const riskOptions = [];
    const riskCheckboxes = document.querySelectorAll('#forecast-conditions-card input[id^="forecast-risk"]:checked');
    riskCheckboxes.forEach(checkbox => {
        riskOptions.push(checkbox.nextElementSibling.textContent.trim());
    });
    
    // Obtener checkboxes de plan de salida
    const exitOptions = [];
    const exitCheckboxes = document.querySelectorAll('#forecast-conditions-card input[id^="forecast-exit"]:checked');
    exitCheckboxes.forEach(checkbox => {
        exitOptions.push(checkbox.nextElementSibling.textContent.trim());
    });
    
    const justificationData = {
        selectedOptions: selectedOptions,
        planComercial: planComercialText,
        riesgosProyeccion: riesgosText,
        planSalida: planSalidaText,
        riskOptions: riskOptions,
        exitOptions: exitOptions,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('justificationData', JSON.stringify(justificationData));
    console.log('✅ Datos de justificaciones guardados:', justificationData);
}
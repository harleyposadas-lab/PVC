// Mixer Form Script - Copia completa del comportamiento de Forecast

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Mixer Form Script inicializado');
    
    // --- Overflow Tag Popover Creation ---
    const overflowPopover = document.createElement('div');
    overflowPopover.className = 'overflow-tag-popover';
    document.body.appendChild(overflowPopover);
    
    // Obtener parámetros de la URL
    updateFormWithURLParams();
    
    initializeMixerForm();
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
    
    // Show the card first
    card.classList.remove('hidden');
    console.log('✅ Removed hidden class from card');
    
    // Add processing state
    card.classList.add('processing');
    console.log('✅ Added processing class to card');
    
    // Simulate processing time
    setTimeout(() => {
        console.log('⏰ Spinner timeout completed');
        
        // Remove processing state
        card.classList.remove('processing');
        console.log('✅ Removed processing class from card');
        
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
    const allMotives = document.querySelectorAll('#mixer-motive-options-list input[type="checkbox"]');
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
    const commercialCampaignCard = document.getElementById('mixer-commercial-campaign-card');
    const conditionsCard = document.getElementById('mixer-conditions-card');
    const documentationCard = document.getElementById('mixer-documentation-card');
    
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
    const confirmBtn = document.getElementById('confirm-mixer-motives');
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
        document.getElementById('mixer-commercial-campaign-card'),
        document.getElementById('mixer-conditions-card'),
        document.getElementById('mixer-documentation-card')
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
    console.log('🔍 DEBUG - URL completa:', window.location.href);
    console.log('🔍 DEBUG - Search params:', window.location.search);
    console.log('🔍 DEBUG - sessionStorage completo:', {
        mixerModificationData: sessionStorage.getItem('mixerModificationData'),
        mixerSeparatedData: sessionStorage.getItem('mixerSeparatedData'),
        formType: sessionStorage.getItem('formType'),
        modifiedSKUs: sessionStorage.getItem('modifiedSKUs')
    });
    
    // Actualizar proveedor
    const providerHeader = document.querySelector('.provider-main-info h2');
    if (providerHeader) {
        const finalSupplier = supplier || 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina';
        providerHeader.textContent = finalSupplier;
        console.log('✅ Proveedor actualizado:', finalSupplier);
    } else {
        console.log('❌ No se encontró el elemento .provider-main-info h2');
    }
    
    // Actualizar cantidad de productos usando información separada
    const productsSpan = document.querySelector('.provider-main-info span');
    if (productsSpan) {
        let productCount = products ? parseInt(products) : 1;
        
        // Intentar usar información separada por proveedor desde sessionStorage
        const separatedDataStr = sessionStorage.getItem('mixerSeparatedData');
        if (separatedDataStr) {
            try {
                const separatedData = JSON.parse(separatedDataStr);
                console.log('🔍 DEBUG - Datos separados por proveedor:', separatedData);
                
                // Para el formulario 1 (JCS), usar los productos JCS
                productCount = separatedData.jcsProducts || 1;
                console.log('🔍 DEBUG - Productos JCS para formulario 1:', productCount);
            } catch (e) {
                console.log('❌ Error leyendo datos separados:', e);
                // Fallback al método anterior
                if (!products || products === '0') {
                    const mixerData = sessionStorage.getItem('mixerModificationData');
                    if (mixerData) {
                        try {
                            const data = JSON.parse(mixerData);
                            productCount = data.products ? data.products.length : 1;
                        } catch (e) {
                            console.log('❌ Error leyendo sessionStorage:', e);
                        }
                    }
                }
            }
        }
        
        const productText = `Productos ${productCount}`;
        console.log('🔍 DEBUG - Texto original del span:', productsSpan.textContent);
        console.log('🔍 DEBUG - Nuevo texto a aplicar:', productText);
        productsSpan.textContent = productText;
        console.log('✅ Productos actualizados:', productText);
    } else {
        console.log('❌ No se encontró el elemento .provider-main-info span');
    }
    
    // Actualizar footer también
    const mixerTotalCount = document.getElementById('mixer-total-count');
    if (mixerTotalCount && products) {
        mixerTotalCount.textContent = products;
    }
}

// Actualizar pills dinámicamente basado en el tipo de modificación
function updateVariablePills() {
    const pillsContainer = document.querySelector('.pills');
    if (!pillsContainer) return;
    
    // Limpiar pills existentes
    const existingPills = pillsContainer.querySelectorAll('.pill');
    existingPills.forEach(pill => pill.remove());
    
    // Mostrar diferentes variables según el momento
    if (currentMoment === 1) {
        // Momento 1: Forecast + Proyección de compra
        const forecastPill = document.createElement('span');
        forecastPill.className = 'pill';
        forecastPill.textContent = 'PROMEDIO';
        pillsContainer.appendChild(forecastPill);
        
        const projectionPill = document.createElement('span');
        projectionPill.className = 'pill';
        projectionPill.textContent = 'COMPRA SUGERIDA';
        pillsContainer.appendChild(projectionPill);
        
        console.log('✅ Pills actualizados para momento 1: PROMEDIO + COMPRA SUGERIDA');
    } else {
        // Momento 2: Leadtime + Proveedor
        if (hasLeadtimeChanges) {
            const leadtimePill = document.createElement('span');
            leadtimePill.className = 'pill';
            leadtimePill.textContent = 'LEAD TIME';
            pillsContainer.appendChild(leadtimePill);
        }
        
        if (hasSupplierChanges) {
            const supplierPill = document.createElement('span');
            supplierPill.className = 'pill';
            supplierPill.textContent = 'PROVEEDOR';
            pillsContainer.appendChild(supplierPill);
        }
        
        console.log('✅ Pills actualizados para momento 2: LEAD TIME + PROVEEDOR');
    }
}

function initializeMixerForm() {
    console.log('📋 Inicializando formulario de Mixer...');
    
    // Detectar si hay cambios de proveedor o leadtime
    detectSupplierAndLeadtimeChanges();
    
    // Actualizar pills dinámicamente
    updateVariablePills();
    
    // Elementos principales
    const forecastMotiveSelector = document.getElementById('mixer-forecast-motive-selector-input');
    const forecastMotiveOptions = document.getElementById('mixer-forecast-motive-options-list');
    const projectionMotiveSelector = document.getElementById('mixer-projection-motive-selector-input');
    const projectionMotiveOptions = document.getElementById('mixer-projection-motive-options-list');
    const confirmMotivesBtn = document.getElementById('confirm-mixer-motives');
    
    console.log('🔍 Elementos encontrados:', {
        forecastMotiveSelector: !!forecastMotiveSelector,
        forecastMotiveOptions: !!forecastMotiveOptions,
        projectionMotiveSelector: !!projectionMotiveSelector,
        projectionMotiveOptions: !!projectionMotiveOptions,
        confirmMotivesBtn: !!confirmMotivesBtn
    });
    
    const commercialCampaignCard = document.getElementById('mixer-commercial-campaign-card');
    const opportunityPurchaseCard = document.getElementById('mixer-opportunity-purchase-card');
    const conditionsCard = document.getElementById('mixer-conditions-card');
    const correctionOrderCard = document.getElementById('mixer-correction-order-card');
    const documentationCard = document.getElementById('mixer-documentation-card');
    const confirmConditionsBtn = document.getElementById('confirm-mixer-conditions');
    
    // Inicializar dropdowns de motivos
    if (forecastMotiveSelector && forecastMotiveOptions) {
        console.log('✅ Inicializando dropdown de forecast...');
        initializeMotiveDropdown(forecastMotiveSelector, forecastMotiveOptions, confirmMotivesBtn, 'forecast');
    } else {
        console.error('❌ No se encontraron elementos del dropdown de forecast');
    }
    
    if (projectionMotiveSelector && projectionMotiveOptions) {
        console.log('✅ Inicializando dropdown de proyección...');
        initializeMotiveDropdown(projectionMotiveSelector, projectionMotiveOptions, confirmMotivesBtn, 'projection');
    } else {
        console.error('❌ No se encontraron elementos del dropdown de proyección');
    }
    
    // Inicializar botones de confirmación
    if (confirmMotivesBtn) {
        confirmMotivesBtn.addEventListener('click', () => {
            const selectedForecastMotives = getSelectedForecastMotives();
            const selectedProjectionMotives = getSelectedProjectionMotives();
            
            console.log('🔍 Confirm motives debug:', {
                selectedForecastMotives: selectedForecastMotives,
                selectedProjectionMotives: selectedProjectionMotives
            });
            
            // Determinar qué cards mostrar basado en los motivos seleccionados
            const needsCommercialCampaign = checkIfNeedsCommercialCampaign(selectedForecastMotives);
            const needsOpportunityPurchase = checkIfNeedsOpportunityPurchase(selectedProjectionMotives);
            const needsConditionsForm = checkIfNeedsConditionsForm(selectedForecastMotives) || checkIfNeedsConditionsForm(selectedProjectionMotives);
            const needsCorrectionOrder = checkIfNeedsCorrectionOrderForm(selectedProjectionMotives);
            
            console.log('🔍 Cards needed:', {
                commercialCampaign: needsCommercialCampaign,
                opportunityPurchase: needsOpportunityPurchase,
                conditions: needsConditionsForm,
                correctionOrder: needsCorrectionOrder
            });
            
            // Remove semi-transparent class from ALL existing modules
            removeSemiTransparent(commercialCampaignCard);
            removeSemiTransparent(opportunityPurchaseCard);
            removeSemiTransparent(conditionsCard);
            removeSemiTransparent(correctionOrderCard);
            removeSemiTransparent(documentationCard);
            
            // Ocultar todas las cards primero
            if (commercialCampaignCard) commercialCampaignCard.classList.add('hidden');
            if (opportunityPurchaseCard) opportunityPurchaseCard.classList.add('hidden');
            if (conditionsCard) conditionsCard.classList.add('hidden');
            if (correctionOrderCard) correctionOrderCard.classList.add('hidden');
            if (documentationCard) documentationCard.classList.add('hidden');
            
            // Inicializar la secuencia global de cards
            globalCardSequence = [];
            
            // 1. Cards independientes (específicas de cada tipo)
            if (needsCommercialCampaign) {
                globalCardSequence.push('commercial-campaign');
            }
            if (needsOpportunityPurchase) {
                globalCardSequence.push('opportunity-purchase');
            }
            
            // 2. Cards compartidas (si se necesita)
            if (needsConditionsForm) {
                globalCardSequence.push('conditions');
            }
            if (needsCorrectionOrder) {
                globalCardSequence.push('correction-order');
            }
            
            // 3. Documentación (siempre al final si hay otras cards)
            if (globalCardSequence.length > 0) {
                globalCardSequence.push('documentation');
            }
            
            // 4. Cards de leadtime y proveedor (solo si hay cambios)
            // IMPORTANTE: En momento 2, primero proveedor, luego leadtime
            if (hasSupplierChanges) {
                globalCardSequence.push('supplier-change');
            }
            if (hasLeadtimeChanges) {
                globalCardSequence.push('leadtime-change');
            }
            // Agregar documentación de leadtime/proveedor al final si hay cambios de proveedor
            if (hasSupplierChanges) {
                globalCardSequence.push('leadtime-documentation');
            }
            
            console.log('🎯 Cards sequence:', globalCardSequence);
            
            // Mostrar solo la primera card
            if (globalCardSequence.length > 0) {
                const firstCardType = globalCardSequence[0];
                const cardMap = {
                    'commercial-campaign': commercialCampaignCard,
                    'opportunity-purchase': opportunityPurchaseCard,
                    'conditions': conditionsCard,
                    'correction-order': correctionOrderCard,
                    'documentation': documentationCard,
                    'leadtime-change': document.getElementById('mixer-leadtime-change-card'),
                    'supplier-change': document.getElementById('mixer-supplier-change-card'),
                    'leadtime-documentation': document.getElementById('mixer-leadtime-documentation-card')
                };
                const firstCard = cardMap[firstCardType];
                
                console.log(`🎯 Mostrando primera card: ${firstCardType}`);
                processCardWithSpinner(firstCard, () => {
                    console.log(`✅ Primera card ${firstCardType} mostrada`);
                    scrollToNextModule(firstCard);
                }, 800);
            }
            
            confirmMotivesBtn.disabled = true;
        });
    }
    
    // Inicializar campaña comercial
    const confirmCommercialCampaignBtn = document.getElementById('confirm-mixer-commercial-campaign');
    if (confirmCommercialCampaignBtn) {
        confirmCommercialCampaignBtn.addEventListener('click', () => {
            console.log('🔍 Confirm commercial campaign button clicked');
            if (validateCommercialCampaignForm()) {
                console.log('✅ Commercial campaign form validated');
                processCardWithSpinner(commercialCampaignCard, () => {
                    console.log('✅ Campaña comercial confirmada');
                    confirmCommercialCampaignBtn.disabled = true;
                    updateFooterProgress();
                    
                    // Buscar y mostrar la siguiente card en la secuencia
                    const nextCard = findNextCardInSequence('commercial-campaign');
                    if (nextCard) {
                        setTimeout(() => {
                            showNextCard(nextCard);
                        }, 500);
                    }
                }, 800);
            } else {
                console.log('❌ Commercial campaign form validation failed');
            }
        });
    }
    
    // Inicializar compra de oportunidad
    const confirmOpportunityPurchaseBtn = document.getElementById('confirm-mixer-opportunity-purchase');
    if (confirmOpportunityPurchaseBtn) {
        confirmOpportunityPurchaseBtn.addEventListener('click', () => {
            console.log('🔍 Confirm opportunity purchase button clicked');
            if (validateOpportunityPurchaseForm()) {
                console.log('✅ Opportunity purchase form validated');
                processCardWithSpinner(opportunityPurchaseCard, () => {
                    console.log('✅ Compra de oportunidad confirmada');
                    confirmOpportunityPurchaseBtn.disabled = true;
                    updateFooterProgress();
                    
                    // Buscar y mostrar la siguiente card en la secuencia
                    const nextCard = findNextCardInSequence('opportunity-purchase');
                    if (nextCard) {
                        setTimeout(() => {
                            showNextCard(nextCard);
                        }, 500);
                    }
                }, 800);
            } else {
                console.log('❌ Opportunity purchase form validation failed');
            }
        });
    }
    
    // Botón de confirmación de condiciones
    if (confirmConditionsBtn) {
        confirmConditionsBtn.addEventListener('click', () => {
            console.log('🔍 Confirm conditions button clicked');
            if (validateConditionsForm()) {
                console.log('✅ Conditions form validated, showing documentation card');
                processCardWithSpinner(conditionsCard, () => {
                    console.log('✅ Condiciones confirmadas');
                    confirmConditionsBtn.disabled = true;
                    updateFooterProgress();
                    
                    // Buscar y mostrar la siguiente card en la secuencia
                    const nextCard = findNextCardInSequence('conditions');
                    if (nextCard) {
                        setTimeout(() => {
                            showNextCard(nextCard);
                        }, 500);
                    }
                }, 800);
            } else {
                console.log('❌ Conditions form validation failed');
            }
        });
    }
    
    // Botón de confirmación de corrección de orden
    const confirmCorrectionBtn = document.getElementById('confirm-mixer-correction');
    if (confirmCorrectionBtn) {
        confirmCorrectionBtn.addEventListener('click', () => {
            console.log('🔍 Confirm correction button clicked');
            if (validateCorrectionForm()) {
                console.log('✅ Correction form validated');
                processCardWithSpinner(correctionOrderCard, () => {
                    console.log('✅ Corrección confirmada');
                    confirmCorrectionBtn.disabled = true;
                    updateFooterProgress();
                    
                    // Buscar y mostrar la siguiente card en la secuencia
                    const nextCard = findNextCardInSequence('correction-order');
                    if (nextCard) {
                        setTimeout(() => {
                            showNextCard(nextCard);
                        }, 500);
                    }
                }, 800);
            } else {
                console.log('❌ Correction form validation failed');
            }
        });
    }
    
    // Contadores de caracteres
    setupCharacterCounters();
    
    // Inicializar funcionalidad de condiciones
    initializeConditionsForm();
    
    // Inicializar funcionalidad de compra de oportunidad
    initializeOpportunityPurchaseForm();
    
    // Inicializar funcionalidad de corrección de orden
    initializeCorrectionForm();
    
    // Inicializar funcionalidad de leadtime y proveedor
    initializeLeadtimeAndSupplierForms();
    
    // Inicializar sistema de tags
    initializeTagSystem();
    
    console.log('✅ Formulario de Mixer inicializado completamente');
}

function initializeMotiveDropdown(selector, options, confirmBtn, type) {
    console.log(`🔧 Inicializando dropdown ${type}...`);
    let isOpen = false;
    
    // Configurar eventos para el selector
    selector.addEventListener('click', (e) => {
        console.log(`🖱️ Click en selector ${type}`);
        e.stopPropagation();
        isOpen = !isOpen;
        options.style.display = isOpen ? 'block' : 'none';
        console.log(`📋 Dropdown ${type} ${isOpen ? 'abierto' : 'cerrado'}`);
        
        // Agregar/quitar clase open para rotación del chevron
        if (isOpen) {
            selector.classList.add('open');
            applyAlphaToRemainingCardsImmediately();
        } else {
            selector.classList.remove('open');
            removeSemiTransparentFromAll();
        }
    });
    
    // Cerrar dropdown al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!selector.contains(e.target) && !options.contains(e.target)) {
            isOpen = false;
            options.style.display = 'none';
            selector.classList.remove('open'); // Quitar clase open para volver chevron a posición normal
            removeSemiTransparentFromAll();
        }
    });
    
    // Configurar checkboxes
    const checkboxes = options.querySelectorAll('input[type="checkbox"]');
    console.log(`📋 Encontrados ${checkboxes.length} checkboxes para ${type}`);
    
    checkboxes.forEach((checkbox, index) => {
        checkbox.addEventListener('change', (e) => {
            console.log(`✅ Checkbox ${index} ${type} cambiado:`, e.target.checked, e.target.value);
            updateTagsInternal(type);
            updateFooterProgress();
        });
    });
    
    // Inicializar tags
    updateTagsInternal(type);
    console.log(`✅ Dropdown ${type} inicializado completamente`);
}

let updateTagsTimeout = null;

function updateTagsInternal(type) {
    if (updateTagsTimeout) {
        clearTimeout(updateTagsTimeout);
    }
    
    updateTagsTimeout = setTimeout(() => {
        updateTagsInternalActual(type);
        updateTagsTimeout = null;
    }, 10);
}

function updateTagsInternalActual(type) {
    const selector = document.getElementById(`mixer-${type}-motive-selector-input`);
    const options = document.getElementById(`mixer-${type}-motive-options-list`);
    const confirmBtn = document.getElementById('confirm-mixer-motives');
    
    if (!selector || !options) return;
    
    const tagsContainer = selector.querySelector('.tags');
    const selectedOptions = Array.from(options.querySelectorAll('input[type="checkbox"]:checked'))
        .map(input => ({
            id: input.id,
            value: input.value,
            label: input.nextElementSibling ? input.nextElementSibling.textContent : input.value
        }));
    
    // Limpiar tags existentes
    tagsContainer.innerHTML = '';
    
    // Give the browser a moment to render the container if it was hidden
    requestAnimationFrame(() => {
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
            const tag = createTagElement(option.value, type);
            const tempTagContainer = document.createElement('div');
            tempTagContainer.style.visibility = 'hidden';
            tempTagContainer.style.position = 'absolute';
            tempTagContainer.appendChild(tag);
            document.body.appendChild(tempTagContainer);
            const tagWidth = tempTagContainer.offsetWidth + 6;
            document.body.removeChild(tempTagContainer);

            // Force showing 2 tags before overflow for better UX (reduced from 3 to 2 for testing)
            if (visibleTagsCount < 2) {
                // Re-create the tag to append it for real
                tagsContainer.appendChild(createTagElement(option.value, type));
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
            totalWidth: totalWidth,
            type: type
        });
        
        console.log('🔍 Selected options:', selectedOptions.map(opt => opt.value));
        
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
                    
                    try {
                        const overflowContent = createOverflowTagContent(firstHiddenOption);
                        console.log('✅ Overflow content created');

                        const overflowPopover = document.querySelector('.overflow-tag-popover');
                        console.log('🎈 Overflow popover found:', !!overflowPopover);
                        
                        if (overflowPopover) {
                            overflowPopover.innerHTML = '';
                            overflowPopover.appendChild(overflowContent);

                            const rect = moreTag.getBoundingClientRect();
                            overflowPopover.style.left = `${rect.left}px`;
                            overflowPopover.style.top = `${rect.bottom + 8}px`; // 8px spacing

                            overflowPopover.classList.add('visible');
                            console.log('✅ Popover made visible');
                        } else {
                            console.error('❌ Overflow popover not found');
                        }
                    } catch (error) {
                        console.error('❌ Error creating overflow content:', error);
                    }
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
        
        // Habilitar/deshabilitar botón de confirmación
        if (confirmBtn) {
            const forecastSelected = getSelectedForecastMotives().length;
            const projectionSelected = getSelectedProjectionMotives().length;
            
            // Solo habilitar si hay al menos un motivo seleccionado en AMBOS dropdowns
            confirmBtn.disabled = forecastSelected === 0 || projectionSelected === 0;
        }
        
        console.log(`✅ Tags actualizados para ${type}:`, selectedOptions.length, 'seleccionados');
    });
}

function createTagElement(text, type) {
    const tag = document.createElement('span');
    tag.className = 'tag';
    
    // Siempre truncar texto largo para mejor UX
    const displayText = getShortenedText(text);
    
    tag.innerHTML = `
        <span class="tag-text">${displayText}</span>
        <svg class="tag-close" width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12.9485 11.5995L9.37116 8.02215L12.9485 4.39434L12.094 3.55178L8.52261 7.1736L4.90077 3.55176L4.05225 4.40029L7.68003 8.02807L4.15246 11.6054L5.00692 12.448L8.52858 8.87662L12.1 12.448L12.9485 11.5995Z" fill="black" fill-opacity="0.55"/>
        </svg>
    `;
    
    // Configurar evento para eliminar tag
    const closeBtn = tag.querySelector('.tag-close');
    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Encontrar y desmarcar el checkbox correspondiente
        const checkboxes = document.querySelectorAll(`#mixer-${type}-motive-options-list input[type="checkbox"]`);
        checkboxes.forEach(checkbox => {
            if (checkbox.value === text) {
                checkbox.checked = false;
            }
        });
        
        // Actualizar tags y footer
        updateTagsInternal(type);
        updateFooterProgress();
        
        // Ocultar cards que ya no son relevantes
        applyAlphaToRemainingCardsImmediately();
    });
    
    return tag;
}

function applyAlphaToRemainingCardsImmediately() {
    console.log('🔍 Aplicando transparencia a cards restantes...');
    
    const commercialCampaignCard = document.getElementById('mixer-commercial-campaign-card');
    const opportunityPurchaseCard = document.getElementById('mixer-opportunity-purchase-card');
    const conditionsCard = document.getElementById('mixer-conditions-card');
    const documentationCard = document.getElementById('mixer-documentation-card');
    
    // Obtener motivos seleccionados
    const selectedForecastMotives = getSelectedForecastMotives();
    const selectedProjectionMotives = getSelectedProjectionMotives();
    
    // Determinar qué cards deberían estar visibles
    const needsCommercialCampaign = checkIfNeedsCommercialCampaign(selectedForecastMotives);
    const needsOpportunityPurchase = checkIfNeedsOpportunityPurchase(selectedProjectionMotives);
    const needsConditionsForm = checkIfNeedsConditionsForm(selectedForecastMotives) || checkIfNeedsConditionsForm(selectedProjectionMotives);
    
    // Aplicar transparencia a cards que no deberían estar visibles
    if (commercialCampaignCard && !needsCommercialCampaign) {
        commercialCampaignCard.classList.add('semi-transparent');
        commercialCampaignCard.style.opacity = '0.5';
    }
    
    if (opportunityPurchaseCard && !needsOpportunityPurchase) {
        opportunityPurchaseCard.classList.add('semi-transparent');
        opportunityPurchaseCard.style.opacity = '0.5';
    }
    
    if (conditionsCard && !needsConditionsForm) {
        conditionsCard.classList.add('semi-transparent');
        conditionsCard.style.opacity = '0.5';
    }
    
    if (documentationCard && (!needsCommercialCampaign && !needsOpportunityPurchase && !needsConditionsForm)) {
        documentationCard.classList.add('semi-transparent');
        documentationCard.style.opacity = '0.5';
    }
    
    console.log('✅ Transparencia aplicada a cards no relevantes');
}

function removeSemiTransparentFromAll() {
    console.log('🔍 Removiendo transparencia de todas las cards...');
    
    const cards = [
        document.getElementById('mixer-commercial-campaign-card'),
        document.getElementById('mixer-opportunity-purchase-card'),
        document.getElementById('mixer-conditions-card'),
        document.getElementById('mixer-documentation-card')
    ];
    
    cards.forEach(card => {
        if (card) {
            card.classList.remove('semi-transparent');
            card.style.opacity = '';
        }
    });
    
    console.log('✅ Transparencia removida de todas las cards');
}

function getShortenedText(text, maxLength = 30) {
    // Personalizar texto para ciertos valores
    if (text === 'Campaña comercial Tier 2') {
        return 'Campaña comercial';
    }
    
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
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
    const checkboxes = document.querySelectorAll('#mixer-motive-options-list input[type="checkbox"]:checked');
    return Array.from(checkboxes).map(cb => cb.value);
}

function getSelectedForecastMotives() {
    const checkboxes = document.querySelectorAll('#mixer-forecast-motive-options-list input[type="checkbox"]:checked');
    return Array.from(checkboxes).map(cb => cb.value);
}

function getSelectedProjectionMotives() {
    const checkboxes = document.querySelectorAll('#mixer-projection-motive-options-list input[type="checkbox"]:checked');
    return Array.from(checkboxes).map(cb => cb.value);
}

function checkIfNeedsCommercialCampaign(selectedMotives) {
    const commercialCampaignMotives = [
        'Campaña comercial'
    ];
    
    return selectedMotives.some(motive => commercialCampaignMotives.includes(motive));
}

function checkIfNeedsOpportunityPurchase(selectedMotives) {
    const opportunityPurchaseMotives = [
        'Compra de oportunidad'
    ];
    return selectedMotives.some(motive => opportunityPurchaseMotives.includes(motive));
}

function checkIfNeedsConditionsForm(selectedMotives) {
    const conditionsRequiredMotives = [
        'Escalamiento de nuevos proveedores, productos o reactivaciones',
        'Sobreestimación de Forecast',
        'Subestimación de Forecast',
        'Campaña comercial',
        'Compra de oportunidad'
    ];
    
    return selectedMotives.some(motive => conditionsRequiredMotives.includes(motive));
}

function checkIfNeedsCorrectionOrderForm(selectedMotives) {
    const correctionRequiredMotives = [
        'Corrección órdenes de compra automáticas'
    ];
    
    return selectedMotives.some(motive => correctionRequiredMotives.includes(motive));
}

function validateCommercialCampaignForm() {
    let isValid = true;
    
    // Validar todas las campañas (inicial y dinámicas)
    const campaignRows = document.querySelectorAll('.campaign-row');
    
    campaignRows.forEach((row, index) => {
        // Buscar inputs en cada fila de campaña
        const campaignName = row.querySelector('[id^="mixer-campaign-name"]');
        const campaignValidity = row.querySelector('[id^="mixer-campaign-validity"]');
        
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

function validateOpportunityPurchaseForm() {
    const oppCheckboxes = document.querySelectorAll('#mixer-opportunity-purchase-card input[type="checkbox"]');
    const opportunitySection = document.querySelector('#mixer-opportunity-purchase-card .justification-section');
    const otherConditionCheckbox = document.getElementById('mixer-opp9');
    const otherConditionInput = document.getElementById('mixer-other-condition-text');
    const otherConditionContainer = document.querySelector('#mixer-opportunity-purchase-card .other-condition-input');
    const confirmBtn = document.getElementById('confirm-mixer-opportunity-purchase');
    
    const hasSelection = Array.from(oppCheckboxes).some(checkbox => checkbox.checked);
    
    // ALWAYS clear the other condition error first to ensure clean state
    if (otherConditionContainer) {
        otherConditionContainer.classList.remove('error');
    }
    
    // Validate checkbox selection
    if (!hasSelection) {
        if (opportunitySection) {
            opportunitySection.classList.add('error');
            
            // Apply error SVG to all checkboxes
            setTimeout(() => {
                const errorCheckboxes = document.querySelectorAll('#mixer-opportunity-purchase-card input[type="checkbox"]');
                const errorSvg = `url("data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='1' y='1' width='14' height='14' rx='2' fill='white'/%3E%3Crect x='1' y='1' width='14' height='14' rx='2' stroke='%23F23D4F' stroke-width='2'/%3E%3C/svg%3E")`;
                
                errorCheckboxes.forEach((checkbox) => {
                    checkbox.style.backgroundImage = errorSvg;
                    checkbox.style.backgroundSize = '16px 16px';
                    checkbox.style.backgroundRepeat = 'no-repeat';
                    checkbox.style.backgroundPosition = 'center';
                    checkbox.style.border = 'none';
                    checkbox.style.appearance = 'none';
                    checkbox.style.webkitAppearance = 'none';
                    checkbox.style.mozAppearance = 'none';
                    checkbox.classList.add('checkbox-error');
                });
            }, 50);
        }
        
        // Deshabilitar botón cuando no hay selecciones
        if (confirmBtn) {
            confirmBtn.disabled = true;
        }
        
        // Ensure other condition error is NOT shown when no checkboxes are selected
        if (otherConditionContainer) {
            otherConditionContainer.classList.remove('error');
        }
        
        return false; // No continuar
    } else {
        if (opportunitySection) {
            opportunitySection.classList.remove('error');
            
            // Clean up checkbox error styles
            const allCheckboxes = document.querySelectorAll('#mixer-opportunity-purchase-card input[type="checkbox"]');
            allCheckboxes.forEach((checkbox) => {
                checkbox.style.backgroundImage = '';
                checkbox.style.backgroundSize = '';
                checkbox.style.backgroundRepeat = '';
                checkbox.style.backgroundPosition = '';
                checkbox.style.border = '';
                checkbox.style.appearance = '';
                checkbox.style.webkitAppearance = '';
                checkbox.style.mozAppearance = '';
                checkbox.classList.remove('checkbox-error');
            });
        }
        
        // ONLY validate "other condition" field if checkbox 9 is specifically selected
        if (otherConditionCheckbox && otherConditionCheckbox.checked && otherConditionInput && otherConditionContainer) {
            const otherConditionValue = otherConditionInput.value.trim();
            
            if (otherConditionValue === '') {
                // Show error for empty other condition field
                otherConditionContainer.classList.add('error');
                // No deshabilitar el botón aquí, solo mostrar el error
                return false; // No continuar
            }
        }
        
        return true; // Continuar
    }
}

function showInputError(input, message) {
    const field = input.closest('.campaign-field');
    if (field) {
        field.classList.add('error');
        
        // También agregar clase error al input para mayor compatibilidad
        input.classList.add('error');
        
        // Usar el elemento de error existente en el HTML
        const errorElement = field.querySelector('.error-message');
        if (errorElement) {
            const spanElement = errorElement.querySelector('span');
            if (spanElement) {
                spanElement.textContent = message;
            }
            errorElement.classList.remove('hidden');
        }
        
        // Agregar borde rojo al input (respaldado por CSS)
        input.style.borderColor = '#F23D4F';
        input.style.borderWidth = '1px';
    }
}

function hideInputError(input) {
    const field = input.closest('.campaign-field');
    if (field) {
        field.classList.remove('error');
        
        // También quitar clase error del input
        input.classList.remove('error');
        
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
    const planComercial = document.getElementById('mixer-plan-comercial');
    const riesgosProyeccion = document.getElementById('mixer-riesgos-proyeccion');
    const planSalida = document.getElementById('mixer-plan-salida');
    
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

function validateCorrectionForm() {
    const correctionJustification = document.getElementById('mixer-correction-justification');
    
    let isValid = true;
    
    // Validar textarea obligatorio
    if (correctionJustification && correctionJustification.value.trim() === '') {
        showTextareaError(correctionJustification, 'Este campo es obligatorio.');
        isValid = false;
    } else if (correctionJustification) {
        hideTextareaError(correctionJustification);
    }
    
    return isValid;
}

function validateLeadtimeForm() {
    const leadtimeJustification = document.getElementById('mixer-leadtime-change-justification');
    
    let isValid = true;
    
    if (leadtimeJustification && leadtimeJustification.value.trim() === '') {
        showTextareaError(leadtimeJustification, 'Este campo es obligatorio.');
        isValid = false;
    } else if (leadtimeJustification) {
        hideTextareaError(leadtimeJustification);
    }
    
    return isValid;
}

function validateSupplierForm() {
    const supplierJustification = document.getElementById('mixer-supplier-change-justification');
    
    let isValid = true;
    
    if (supplierJustification && supplierJustification.value.trim() === '') {
        showTextareaError(supplierJustification, 'Este campo es obligatorio.');
        isValid = false;
    } else if (supplierJustification) {
        hideTextareaError(supplierJustification);
    }
    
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
        'mixer-plan-comercial',
        'mixer-riesgos-proyeccion', 
        'mixer-plan-salida'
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

function initializeCorrectionForm() {
    console.log('🔧 Inicializando formulario de corrección de orden...');
    
    // Configurar textarea de justificación de corrección
    const correctionJustification = document.getElementById('mixer-correction-justification');
    if (correctionJustification) {
        // Configurar contador de caracteres
        setupTextareaValidation(correctionJustification);
        
        // Limpiar error cuando el usuario comienza a escribir
        correctionJustification.addEventListener('input', () => {
            const justificationSection = correctionJustification.closest('.justification-section');
            if (justificationSection && justificationSection.classList.contains('error')) {
                justificationSection.classList.remove('error');
            }
        });
        
        // Asegurar que no hay clase error por defecto
        const justificationSection = correctionJustification.closest('.justification-section');
        if (justificationSection) {
            justificationSection.classList.remove('error');
        }
    }
    
    console.log('✅ Formulario de corrección inicializado');
}

function initializeLeadtimeAndSupplierForms() {
    console.log('🔧 Inicializando formularios de leadtime y proveedor...');
    
    // Inicializar formulario de leadtime
    const leadtimeJustification = document.getElementById('mixer-leadtime-change-justification');
    if (leadtimeJustification) {
        setupTextareaValidation(leadtimeJustification);
        
        leadtimeJustification.addEventListener('input', () => {
            const justificationSection = leadtimeJustification.closest('.justification-section');
            if (justificationSection && justificationSection.classList.contains('error')) {
                justificationSection.classList.remove('error');
            }
        });
    }
    
    // Inicializar formulario de proveedor
    const supplierJustification = document.getElementById('mixer-supplier-change-justification');
    if (supplierJustification) {
        setupTextareaValidation(supplierJustification);
        
        supplierJustification.addEventListener('input', () => {
            const justificationSection = supplierJustification.closest('.justification-section');
            if (justificationSection && justificationSection.classList.contains('error')) {
                justificationSection.classList.remove('error');
            }
        });
    }
    
    // Configurar botones de confirmación
    const confirmLeadtimeBtn = document.getElementById('confirm-mixer-leadtime-change');
    if (confirmLeadtimeBtn) {
        confirmLeadtimeBtn.addEventListener('click', () => {
            if (validateLeadtimeForm()) {
                processCardWithSpinner(document.getElementById('mixer-leadtime-change-card'), () => {
                    confirmLeadtimeBtn.disabled = true;
                    updateFooterProgress();
                    
                    // En formulario 2 de 2, después de leadtime viene documentación (si hay cambios de proveedor)
                    if (currentMoment === 2 && hasSupplierChanges) {
                        const documentationCard = document.getElementById('mixer-leadtime-documentation-card');
                        if (documentationCard) {
                            setTimeout(() => {
                                console.log('🎯 Mostrando card de documentación después de leadtime en formulario 2 de 2');
                                documentationCard.classList.remove('hidden');
                                processCardWithSpinner(documentationCard, () => {
                                    console.log('✅ Card de documentación mostrada en formulario 2 de 2');
                                    scrollToNextModule(documentationCard);
                                }, 800);
                            }, 500);
                        }
                    } else {
                        // Lógica original para otros casos
                        const nextCard = findNextCardInSequence('leadtime-change');
                        if (nextCard) {
                            setTimeout(() => {
                                showNextCard(nextCard);
                            }, 500);
                        }
                    }
                }, 800);
            }
        });
    }
    
    const confirmSupplierBtn = document.getElementById('confirm-mixer-supplier-change');
    if (confirmSupplierBtn) {
        confirmSupplierBtn.addEventListener('click', () => {
            if (validateSupplierForm()) {
                processCardWithSpinner(document.getElementById('mixer-supplier-change-card'), () => {
                    confirmSupplierBtn.disabled = true;
                    updateFooterProgress();
                    
                    // En formulario 2 de 2, después de proveedor viene leadtime (si existe)
                    if (currentMoment === 2 && hasLeadtimeChanges) {
                        const leadtimeCard = document.getElementById('mixer-leadtime-change-card');
                        if (leadtimeCard) {
                            setTimeout(() => {
                                console.log('🎯 Mostrando card de leadtime después de proveedor en formulario 2 de 2');
                                leadtimeCard.classList.remove('hidden');
                                processCardWithSpinner(leadtimeCard, () => {
                                    console.log('✅ Card de leadtime mostrada en formulario 2 de 2');
                                    scrollToNextModule(leadtimeCard);
                                }, 800);
                            }, 500);
                        }
                    } else {
                        // Lógica original para otros casos
                        const nextCard = findNextCardInSequence('supplier-change');
                        if (nextCard) {
                            setTimeout(() => {
                                showNextCard(nextCard);
                            }, 500);
                        }
                    }
                }, 800);
            }
        });
    }
    
    // Inicializar formulario de documentación de leadtime/proveedor
    const leadtimeAnalysisLink = document.getElementById('mixer-leadtime-analysis-link');
    if (leadtimeAnalysisLink) {
        setupTextareaValidation(leadtimeAnalysisLink);
        
        // Monitorear cambios en el link para activar el footer
        leadtimeAnalysisLink.addEventListener('input', () => {
            const inputContainer = leadtimeAnalysisLink.closest('.input-container');
            if (inputContainer && inputContainer.classList.contains('error')) {
                inputContainer.classList.remove('error');
            }
            
            // Validar y actualizar el footer en tiempo real
            const value = leadtimeAnalysisLink.value.trim();
            if (value === '') {
                inputContainer.classList.remove('error', 'valid-link');
            } else if (!isValidURL(value)) {
                inputContainer.classList.add('error');
                inputContainer.classList.remove('valid-link');
            } else {
                inputContainer.classList.remove('error');
                inputContainer.classList.add('valid-link');
            }
            
            // Actualizar el progreso del footer
            updateFooterProgress();
        });
        
        leadtimeAnalysisLink.addEventListener('blur', updateFooterProgress);
        
            // Configurar link recomendado
    setupSuggestedLink(leadtimeAnalysisLink);
}
    
    console.log('✅ Formularios de leadtime y proveedor inicializados');
}

// Función para ocultar cards del primer momento
function hideFirstMomentCards() {
    console.log('🔒 Ocultando cards del primer momento...');
    
    const firstMomentCards = [
        'mixer-commercial-campaign-card',
        'mixer-opportunity-purchase-card',
        'mixer-conditions-card',
        'mixer-correction-order-card',
        'mixer-documentation-card'
    ];
    
    firstMomentCards.forEach(cardId => {
        const card = document.getElementById(cardId);
        if (card) {
            card.classList.add('hidden');
        }
    });
    
    // Ocultar también los dropdowns de motivos
    const forecastDropdown = document.getElementById('mixer-forecast-motive-selector-input');
    const projectionDropdown = document.getElementById('mixer-projection-motive-selector-input');
    const confirmMotivesBtn = document.getElementById('confirm-mixer-motives');
    
    if (forecastDropdown) {
        forecastDropdown.closest('.dropdown-section').classList.add('hidden');
    }
    if (projectionDropdown) {
        projectionDropdown.closest('.dropdown-section').classList.add('hidden');
    }
    if (confirmMotivesBtn) {
        confirmMotivesBtn.closest('.card-footer').classList.add('hidden');
    }
    
    // Actualizar variables proyectadas para el segundo momento
    updateVariablePills();
}

// Función para mostrar cards del segundo momento
function showSecondMomentCards() {
    console.log('🔓 Mostrando cards del segundo momento...');
    
    const secondMomentCards = [];
    
    // IMPORTANTE: En momento 2, primero proveedor, luego leadtime
    if (hasSupplierChanges) {
        secondMomentCards.push('mixer-supplier-change-card');
    }
    
    if (hasLeadtimeChanges) {
        secondMomentCards.push('mixer-leadtime-change-card');
    }
    
    if (secondMomentCards.length > 0) {
        const firstCard = document.getElementById(secondMomentCards[0]);
        if (firstCard) {
            firstCard.classList.remove('hidden');
            processCardWithSpinner(firstCard, () => {
                console.log(`✅ Primera card del segundo momento mostrada: ${secondMomentCards[0]}`);
                scrollToNextModule(firstCard);
            }, 800);
        }
    }
    
    // Actualizar variables proyectadas para el segundo momento
    updateVariablePills();
    
    // Actualizar el header del proveedor si hay cambios de proveedor
    if (hasSupplierChanges) {
        updateProviderHeader();
    }
    
    // Actualizar estado del formulario
    currentMoment = 2;
    updateFooterForTwoMoments();
    
    console.log('✅ Segundo momento activado');
}

// Función para mostrar cards del primer momento
function showFirstMomentCards() {
    console.log('🔄 Mostrando cards del primer momento');
    
    // Mostrar dropdowns de motivos
    const forecastDropdown = document.getElementById('mixer-forecast-motive-selector-input');
    const projectionDropdown = document.getElementById('mixer-projection-motive-selector-input');
    const confirmMotivesBtn = document.getElementById('confirm-mixer-motives');
    
    if (forecastDropdown) {
        forecastDropdown.closest('.dropdown-section').classList.remove('hidden');
    }
    if (projectionDropdown) {
        projectionDropdown.closest('.dropdown-section').classList.remove('hidden');
    }
    if (confirmMotivesBtn) {
        confirmMotivesBtn.closest('.card-footer').classList.remove('hidden');
    }
    
    // Mostrar cards que estaban activas antes (usar variables globales o recalculadas)
    const selectedForecastMotives = getSelectedForecastMotives();
    const selectedProjectionMotives = getSelectedProjectionMotives();
    
    const needsCommercialCampaign = checkIfNeedsCommercialCampaign(selectedForecastMotives);
    const needsOpportunityPurchase = checkIfNeedsOpportunityPurchase(selectedProjectionMotives);
    const needsConditionsForm = checkIfNeedsConditionsForm(selectedForecastMotives, selectedProjectionMotives);
    const needsCorrectionOrder = checkIfNeedsCorrectionOrderForm(selectedProjectionMotives);
    
    if (needsCommercialCampaign) {
        const commercialCampaignCard = document.getElementById('mixer-commercial-campaign-card');
        if (commercialCampaignCard) {
            commercialCampaignCard.classList.remove('hidden');
        }
    }
    
    if (needsOpportunityPurchase) {
        const opportunityPurchaseCard = document.getElementById('mixer-opportunity-purchase-card');
        if (opportunityPurchaseCard) {
            opportunityPurchaseCard.classList.remove('hidden');
        }
    }
    
    if (needsConditionsForm) {
        const conditionsCard = document.getElementById('mixer-conditions-card');
        if (conditionsCard) {
            conditionsCard.classList.remove('hidden');
        }
    }
    
    if (needsCorrectionOrder) {
        const correctionOrderCard = document.getElementById('mixer-correction-order-card');
        if (correctionOrderCard) {
            correctionOrderCard.classList.remove('hidden');
        }
    }
    
    // Mostrar card de documentación
    const documentationCard = document.getElementById('mixer-documentation-card');
    if (documentationCard) {
        documentationCard.classList.remove('hidden');
    }
    
    console.log('✅ Cards del primer momento mostradas');
}

// Función para regresar al primer momento
function goBackToFirstMoment() {
    console.log('🔄 Regresando al primer momento');
    
    // Ocultar cards del segundo momento
    if (hasLeadtimeChanges) {
        const leadtimeChangeCard = document.getElementById('mixer-leadtime-change-card');
        if (leadtimeChangeCard) {
            leadtimeChangeCard.classList.add('hidden');
        }
    }
    
    if (hasSupplierChanges) {
        const supplierChangeCard = document.getElementById('mixer-supplier-change-card');
        const leadtimeDocumentationCard = document.getElementById('mixer-leadtime-documentation-card');
        if (supplierChangeCard) {
            supplierChangeCard.classList.add('hidden');
        }
        if (leadtimeDocumentationCard) {
            leadtimeDocumentationCard.classList.add('hidden');
        }
    }
    
    // Mostrar cards del primer momento
    showFirstMomentCards();
    
    // Actualizar estado del formulario
    currentMoment = 1;
    updateFooterForTwoMoments();
    updateVariablePills();
    updateProviderHeader();
    
    console.log('✅ Primer momento reactivado');
}

function initializeOpportunityPurchaseForm() {
    console.log('🔧 Inicializando formulario de compra de oportunidad...');
    
    // Configurar evento para "Otra condición"
    const otherConditionCheckbox = document.getElementById('mixer-opp9');
    const otherConditionInput = document.getElementById('mixer-other-condition-text');
    
    if (otherConditionCheckbox && otherConditionInput) {
        otherConditionCheckbox.addEventListener('change', () => {
            const otherConditionContainer = document.querySelector('#mixer-opportunity-purchase-card .other-condition-input');
            
            if (otherConditionCheckbox.checked) {
                otherConditionInput.disabled = false;
                otherConditionInput.required = true;
                // Agregar clase enabled para cambiar el color del label
                if (otherConditionContainer) {
                    otherConditionContainer.classList.add('enabled');
                }
            } else {
                otherConditionInput.disabled = true;
                otherConditionInput.required = false;
                otherConditionInput.value = '';
                // Remover clases para resetear el estado
                if (otherConditionContainer) {
                    otherConditionContainer.classList.remove('error', 'enabled');
                }
            }
        });
    }
    
    // Add listeners to opportunity purchase checkboxes
    const oppCheckboxes = document.querySelectorAll('#mixer-opportunity-purchase-card input[type="checkbox"]');
    const confirmBtn = document.getElementById('confirm-mixer-opportunity-purchase');
    
    oppCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const anySelected = Array.from(oppCheckboxes).some(cb => cb.checked);
            
            if (anySelected) {
                // Clear error state when user makes a selection
                const opportunitySection = document.querySelector('#mixer-opportunity-purchase-card .justification-section');
                if (opportunitySection) {
                    opportunitySection.classList.remove('error');
                    
                    // Clean up inline styles
                    const allCheckboxes = document.querySelectorAll('#mixer-opportunity-purchase-card input[type="checkbox"]');
                    allCheckboxes.forEach((cb) => {
                        cb.style.backgroundImage = '';
                        cb.style.backgroundSize = '';
                        cb.style.backgroundRepeat = '';
                        cb.style.backgroundPosition = '';
                        cb.style.border = '';
                        cb.style.appearance = '';
                        cb.style.webkitAppearance = '';
                        cb.style.mozAppearance = '';
                        cb.classList.remove('checkbox-error');
                    });
                    
                    // Clear other condition field error if not selected
                    const otherConditionCheckbox = document.getElementById('mixer-opp9');
                    if (!otherConditionCheckbox?.checked) {
                        const otherConditionContainer = document.querySelector('#mixer-opportunity-purchase-card .other-condition-input');
                        if (otherConditionContainer) {
                            otherConditionContainer.classList.remove('error');
                        }
                    }
                }
                
                // Habilitar botón cuando hay selecciones
                if (confirmBtn) {
                    confirmBtn.disabled = false;
                }
            } else {
                // Solo deshabilitar botón si hay errores activos que requieren selección
                const opportunitySection = document.querySelector('#mixer-opportunity-purchase-card .justification-section');
                const hasActiveErrors = opportunitySection && opportunitySection.classList.contains('error');
                if (hasActiveErrors) {
                    if (confirmBtn) {
                        confirmBtn.disabled = true;
                    }
                } else {
                    // Si no hay errores activos, mantener botón habilitado
                    if (confirmBtn) {
                        confirmBtn.disabled = false;
                    }
                }
            }
        });
    });
    
    // Add listener to "other condition" input to clear error when typing
    if (otherConditionInput) {
        otherConditionInput.addEventListener('input', () => {
            // Clear error when user starts typing
            const otherConditionContainer = document.querySelector('#mixer-opportunity-purchase-card .other-condition-input');
            if (otherConditionContainer) {
                otherConditionContainer.classList.remove('error');
                // Asegurar que la clase enabled esté presente cuando se escribe
                if (otherConditionInput.value.trim() !== '') {
                    otherConditionContainer.classList.add('enabled');
                }
            }
        });
    }
    
    // Button starts enabled by default, no initialization needed
    
    console.log('✅ Formulario de compra de oportunidad inicializado');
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

// =================== TAG FUNCTIONALITY ===================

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





function initializeTagSystem() {
    // Inicializar sistema de tags para ambos dropdowns
    const forecastMotiveInputs = document.querySelectorAll('#mixer-forecast-motive-options-list input[type="checkbox"]');
    const projectionMotiveInputs = document.querySelectorAll('#mixer-projection-motive-options-list input[type="checkbox"]');
    
    // Configurar eventos para forecast
    forecastMotiveInputs.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            updateTagsInternal('forecast');
            updateFooterProgress();
        });
    });
    
    // Configurar eventos para proyección
    projectionMotiveInputs.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            updateTagsInternal('projection');
            updateFooterProgress();
        });
    });
    
    // Observe container resize for responsive behavior
    const forecastTagsContainer = document.querySelector('#mixer-forecast-motive-selector-input .tags');
    const projectionTagsContainer = document.querySelector('#mixer-projection-motive-selector-input .tags');
    
    if (forecastTagsContainer && forecastTagsContainer.parentElement) {
        new ResizeObserver(() => updateTagsInternal('forecast')).observe(forecastTagsContainer.parentElement);
    }
    
    if (projectionTagsContainer && projectionTagsContainer.parentElement) {
        new ResizeObserver(() => updateTagsInternal('projection')).observe(projectionTagsContainer.parentElement);
    }
    
    // Inicializar tags para ambos
    updateTagsInternal('forecast');
    updateTagsInternal('projection');
    
    console.log('✅ Tag system initialized for mixer form (both dropdowns)');
}

// =================== FOOTER AND MODAL FUNCTIONALITY ===================

// Footer logic for projection justification tracking
function initializeFooter() {
    console.log('🔧 Inicializando footer...');
    const cancelBtn = document.getElementById('mixer-cancel-btn');
    const createBtn = document.getElementById('mixer-create-btn');
    const justifiedCount = document.getElementById('mixer-justified-count');
    const totalCount = document.getElementById('mixer-total-count');
    
    console.log('📊 Elementos del footer encontrados:', {
        cancelBtn: !!cancelBtn,
        createBtn: !!createBtn,
        justifiedCount: !!justifiedCount,
        totalCount: !!totalCount
    });
    
    // Set initial values
    if (totalCount) {
        totalCount.textContent = '1';
    }
    if (justifiedCount) {
        justifiedCount.textContent = '0';
    }
    updateFooterProgress();
    
    // Cancel button functionality is handled by initializeCancelModal()
    
    // Create projection button functionality (will be enabled when form is complete)
    if (createBtn) {
        createBtn.addEventListener('click', () => {
            if (!createBtn.disabled) {
                if (hasSupplierChanges && currentMoment === 1) {
                    // Completar primer momento, pasar al segundo
                    console.log('🔄 Pasando al momento 2...');
                    currentMoment = 2;
                    updateFooterForTwoMoments();
                    
                    // Ocultar cards del primer momento
                    hideFirstMomentCards();
                    
                    // Mostrar cards del segundo momento
                    showSecondMomentCards();
                    
                    // Actualizar progreso
                    updateFooterProgress();
                } else {
                    // Form is complete - verificar si debe mostrar dimmer o ir a index
                    if (createBtn.textContent === 'Crear proyecciones') {
                        // Mostrar dimmer y redirigir a congrats.html
                        showCongratsDimmer();
                    } else {
                        // Comportamiento original para otros casos
                        alert('Proyección creada exitosamente');
                        window.location.href = 'index.html';
                    }
                }
            }
        });
    }
}

// Update footer progress based on form completion
function updateFooterProgress() {
    console.log('🔍 Actualizando progreso del footer...');
    
    const justifiedCountElement = document.getElementById('mixer-justified-count');
    const totalCountElement = document.getElementById('mixer-total-count');
    const justifiedTextElement = document.getElementById('mixer-justified-text');
    const createBtn = document.getElementById('mixer-create-btn');
    
    console.log('📊 Elementos del footer en updateFooterProgress:', {
        justifiedCountElement: !!justifiedCountElement,
        totalCountElement: !!totalCountElement,
        justifiedTextElement: !!justifiedTextElement,
        createBtn: !!createBtn
    });
    
    if (!justifiedCountElement || !totalCountElement || !justifiedTextElement || !createBtn) {
        console.warn('❌ Elementos del footer no encontrados');
        return;
    }
    
    // Si hay cambios de proveedor, manejar dos momentos
    if (hasSupplierChanges) {
        updateFooterForTwoMoments();
        
        if (currentMoment === 1) {
            // Momento 1: Forecast/Proyección
            const totalProjections = 1;
            let isProjectionJustified = false;
            
            // Obtener motivos seleccionados
            const selectedForecastMotives = getSelectedForecastMotives();
            const selectedProjectionMotives = getSelectedProjectionMotives();
            
            // Determinar qué cards deberían estar visibles
            const needsCommercialCampaign = checkIfNeedsCommercialCampaign(selectedForecastMotives);
            const needsOpportunityPurchase = checkIfNeedsOpportunityPurchase(selectedProjectionMotives);
            const needsConditionsForm = checkIfNeedsConditionsForm(selectedForecastMotives) || checkIfNeedsConditionsForm(selectedProjectionMotives);
            const needsCorrectionOrder = checkIfNeedsCorrectionOrderForm(selectedProjectionMotives);
            
            // Verificar si todas las cards necesarias están completadas
            let allRequiredCardsCompleted = true;
            
            // Verificar campaña comercial
            if (needsCommercialCampaign) {
                const commercialCampaignCard = document.getElementById('mixer-commercial-campaign-card');
                const confirmCommercialBtn = document.getElementById('confirm-mixer-commercial-campaign');
                if (!(commercialCampaignCard && !commercialCampaignCard.classList.contains('hidden') && confirmCommercialBtn && confirmCommercialBtn.disabled)) {
                    allRequiredCardsCompleted = false;
                }
            }
            
            // Verificar compra de oportunidad
            if (needsOpportunityPurchase) {
                const opportunityPurchaseCard = document.getElementById('mixer-opportunity-purchase-card');
                const confirmOpportunityBtn = document.getElementById('confirm-mixer-opportunity-purchase');
                if (!(opportunityPurchaseCard && !opportunityPurchaseCard.classList.contains('hidden') && confirmOpportunityBtn && confirmOpportunityBtn.disabled)) {
                    allRequiredCardsCompleted = false;
                }
            }
            
            // Verificar condiciones
            if (needsConditionsForm) {
                const conditionsCard = document.getElementById('mixer-conditions-card');
                const confirmConditionsBtn = document.getElementById('confirm-mixer-conditions');
                if (!(conditionsCard && !conditionsCard.classList.contains('hidden') && confirmConditionsBtn && confirmConditionsBtn.disabled)) {
                    allRequiredCardsCompleted = false;
                }
            }
            
            // Verificar corrección de orden
            if (needsCorrectionOrder) {
                const correctionOrderCard = document.getElementById('mixer-correction-order-card');
                const confirmCorrectionBtn = document.getElementById('confirm-mixer-correction');
                if (!(correctionOrderCard && !correctionOrderCard.classList.contains('hidden') && confirmCorrectionBtn && confirmCorrectionBtn.disabled)) {
                    allRequiredCardsCompleted = false;
                }
            }
            
            // Verificar documentación - SOLO se considera completa si está visible Y tiene link válido
            const documentationCard = document.getElementById('mixer-documentation-card');
            const analysisLinkInput = document.getElementById('mixer-analysis-link');
            if (documentationCard && !documentationCard.classList.contains('hidden')) {
                // La documentación está visible, debe estar completa para considerar todo justificado
                if (!(analysisLinkInput && analysisLinkInput.value.trim() !== '' && isValidURL(analysisLinkInput.value.trim()))) {
                    allRequiredCardsCompleted = false;
                }
            } else if (needsCommercialCampaign || needsOpportunityPurchase || needsConditionsForm || needsCorrectionOrder) {
                // Si hay cards que requieren documentación pero la documentación no está visible, no está completo
                allRequiredCardsCompleted = false;
            }
            
            // Determinar si la proyección está justificada
            isProjectionJustified = allRequiredCardsCompleted && (needsCommercialCampaign || needsOpportunityPurchase || needsConditionsForm || needsCorrectionOrder);
            
            // Actualizar contadores para momento 1
            const justifiedCount = isProjectionJustified ? 1 : 0;
            justifiedCountElement.textContent = justifiedCount;
            totalCountElement.textContent = '2';
            justifiedTextElement.textContent = 'justificadas';
            
            // Habilitar/deshabilitar botón
            createBtn.disabled = !isProjectionJustified;
            
        } else {
            // Momento 2: Leadtime/Proveedor
            let allRequiredCardsCompleted = true;
            
            // Verificar leadtime
            if (hasLeadtimeChanges) {
                const leadtimeCard = document.getElementById('mixer-leadtime-change-card');
                const confirmLeadtimeBtn = document.getElementById('confirm-mixer-leadtime-change');
                if (!(leadtimeCard && !leadtimeCard.classList.contains('hidden') && confirmLeadtimeBtn && confirmLeadtimeBtn.disabled)) {
                    allRequiredCardsCompleted = false;
                }
            }
            
            // Verificar proveedor
            if (hasSupplierChanges) {
                const supplierCard = document.getElementById('mixer-supplier-change-card');
                const confirmSupplierBtn = document.getElementById('confirm-mixer-supplier-change');
                if (!(supplierCard && !supplierCard.classList.contains('hidden') && confirmSupplierBtn && confirmSupplierBtn.disabled)) {
                    allRequiredCardsCompleted = false;
                }
            }
            
            // Verificar documentación de leadtime/proveedor - SOLO se considera completa si está visible Y tiene link válido
            const leadtimeDocumentationCard = document.getElementById('mixer-leadtime-documentation-card');
            const leadtimeAnalysisLink = document.getElementById('mixer-leadtime-analysis-link');
            if (leadtimeDocumentationCard && !leadtimeDocumentationCard.classList.contains('hidden')) {
                // La documentación está visible, debe estar completa para considerar todo justificado
                if (!(leadtimeAnalysisLink && leadtimeAnalysisLink.value.trim() !== '' && isValidURL(leadtimeAnalysisLink.value.trim()))) {
                    allRequiredCardsCompleted = false;
                }
            } else if (hasLeadtimeChanges || hasSupplierChanges) {
                // Si hay cards que requieren documentación pero la documentación no está visible, no está completo
                allRequiredCardsCompleted = false;
            }
            
            // Actualizar contadores para momento 2
            const justifiedCount = allRequiredCardsCompleted ? 2 : 1;
            justifiedCountElement.textContent = justifiedCount;
            totalCountElement.textContent = '2';
            justifiedTextElement.textContent = 'justificadas';
            
            // Habilitar/deshabilitar botón
            createBtn.disabled = !allRequiredCardsCompleted;
        }
        
    } else {
        // Sin cambios de proveedor - lógica original
        const totalProjections = 1;
        let isProjectionJustified = false;
        
        // Obtener motivos seleccionados
        const selectedForecastMotives = getSelectedForecastMotives();
        const selectedProjectionMotives = getSelectedProjectionMotives();
        
        // Determinar qué cards deberían estar visibles
        const needsCommercialCampaign = checkIfNeedsCommercialCampaign(selectedForecastMotives);
        const needsOpportunityPurchase = checkIfNeedsOpportunityPurchase(selectedProjectionMotives);
        const needsConditionsForm = checkIfNeedsConditionsForm(selectedForecastMotives) || checkIfNeedsConditionsForm(selectedProjectionMotives);
        const needsCorrectionOrder = checkIfNeedsCorrectionOrderForm(selectedProjectionMotives);
        
        // Verificar si todas las cards necesarias están completadas
        let allRequiredCardsCompleted = true;
        
        // Verificar campaña comercial
        if (needsCommercialCampaign) {
            const commercialCampaignCard = document.getElementById('mixer-commercial-campaign-card');
            const confirmCommercialBtn = document.getElementById('confirm-mixer-commercial-campaign');
            if (!(commercialCampaignCard && !commercialCampaignCard.classList.contains('hidden') && confirmCommercialBtn && confirmCommercialBtn.disabled)) {
                allRequiredCardsCompleted = false;
            }
        }
        
        // Verificar compra de oportunidad
        if (needsOpportunityPurchase) {
            const opportunityPurchaseCard = document.getElementById('mixer-opportunity-purchase-card');
            const confirmOpportunityBtn = document.getElementById('confirm-mixer-opportunity-purchase');
            if (!(opportunityPurchaseCard && !opportunityPurchaseCard.classList.contains('hidden') && confirmOpportunityBtn && confirmOpportunityBtn.disabled)) {
                allRequiredCardsCompleted = false;
            }
        }
        
        // Verificar condiciones
        if (needsConditionsForm) {
            const conditionsCard = document.getElementById('mixer-conditions-card');
            const confirmConditionsBtn = document.getElementById('confirm-mixer-conditions');
            if (!(conditionsCard && !conditionsCard.classList.contains('hidden') && confirmConditionsBtn && confirmConditionsBtn.disabled)) {
                allRequiredCardsCompleted = false;
            }
        }
        
        // Verificar corrección de orden
        if (needsCorrectionOrder) {
            const correctionOrderCard = document.getElementById('mixer-correction-order-card');
            const confirmCorrectionBtn = document.getElementById('confirm-mixer-correction');
            if (!(correctionOrderCard && !correctionOrderCard.classList.contains('hidden') && confirmCorrectionBtn && confirmCorrectionBtn.disabled)) {
                allRequiredCardsCompleted = false;
            }
        }
        
        // Verificar documentación - SOLO se considera completa si está visible Y tiene link válido
        const documentationCard = document.getElementById('mixer-documentation-card');
        const analysisLinkInput = document.getElementById('mixer-analysis-link');
        if (documentationCard && !documentationCard.classList.contains('hidden')) {
            // La documentación está visible, debe estar completa para considerar todo justificado
            if (!(analysisLinkInput && analysisLinkInput.value.trim() !== '' && isValidURL(analysisLinkInput.value.trim()))) {
                allRequiredCardsCompleted = false;
            }
        } else if (needsCommercialCampaign || needsOpportunityPurchase || needsConditionsForm || needsCorrectionOrder) {
            // Si hay cards que requieren documentación pero la documentación no está visible, no está completo
            allRequiredCardsCompleted = false;
        }
        
        // Determinar si la proyección está justificada
        isProjectionJustified = allRequiredCardsCompleted && (needsCommercialCampaign || needsOpportunityPurchase || needsConditionsForm || needsCorrectionOrder);
        
        // Actualizar contadores
        const justifiedCount = isProjectionJustified ? 1 : 0;
        justifiedCountElement.textContent = justifiedCount;
        totalCountElement.textContent = totalProjections;
        justifiedTextElement.textContent = 'justificada';
        
        // Habilitar/deshabilitar botón
        createBtn.disabled = !isProjectionJustified;
    }
    
    console.log('✅ Footer actualizado');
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
    const analysisLinkInput = document.getElementById('mixer-analysis-link');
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
    
    const documentationCard = document.getElementById('mixer-documentation-card');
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
    
    // Find existing tooltip in the input container
    const inputContainer = input.parentElement;
    const existingTooltip = inputContainer.querySelector('.link-tooltip');
    
    if (existingTooltip) {
        // Use existing tooltip
        const tooltipLink = existingTooltip.querySelector('.tooltip-link');
        
        // Show tooltip on focus (only if field is empty)
        input.addEventListener('focus', () => {
            if (input.value.trim() === '') {
                existingTooltip.classList.add('show');
                console.log('💡 Tooltip existente mostrado - campo vacío');
            }
        });
        
        // Hide tooltip on blur
        input.addEventListener('blur', (e) => {
            // Small delay to allow click on tooltip
            setTimeout(() => {
                if (!existingTooltip.contains(e.relatedTarget)) {
                    existingTooltip.classList.remove('show');
                }
            }, 150);
        });
        
        // Hide tooltip when user starts typing
        input.addEventListener('input', () => {
            if (input.value.trim() !== '') {
                existingTooltip.classList.remove('show');
            }
        });
        
        // Click handler for tooltip link
        if (tooltipLink) {
            tooltipLink.addEventListener('click', (e) => {
                e.preventDefault();
                const link = e.target.getAttribute('data-link');
                
                // Fill input with suggested link
                input.value = link;
                input.dispatchEvent(new Event('input', { bubbles: true }));
                
                // Hide tooltip
                existingTooltip.classList.remove('show');
                
                // Focus input to show validation
                input.focus();
                
                console.log('✅ Link sugerido aplicado desde tooltip existente');
            });
        }
    } else {
        // Fallback: create tooltip if none exists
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
                console.log('💡 Tooltip creado mostrado - campo vacío');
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
            
            console.log('✅ Link sugerido aplicado desde tooltip creado');
        });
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
            
            // Solo mostrar modal si estamos en el formulario 1 de 2
            if (currentMoment === 1) {
                exitModal.classList.remove('hidden');
                console.log('💬 Modal de salida mostrado - formulario 1 de 2');
            } else {
                // Si estamos en formulario 2 de 2, regresar al formulario 1 sin modal
                console.log('🔄 Botón volver presionado desde formulario 2 - regresando a formulario 1');
                goBackToFirstMoment();
            }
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
    const cancelButton = document.getElementById('mixer-cancel-btn');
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

// =================== COMMERCIAL CAMPAIGN INTERACTIONS ===================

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
    const campaignName = document.getElementById('mixer-campaign-name');
    const campaignValidity = document.getElementById('mixer-campaign-validity');
    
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

// Inicializar calendario de campaña (función original para la primera campaña)
function initializeCampaignCalendar() {
    const campaignValidity = document.getElementById('mixer-campaign-validity');
    const calendar = document.getElementById('mixer-campaign-calendar');
    const calendarGrid = document.getElementById('mixer-calendar-grid');
    const monthDisplay = document.getElementById('mixer-calendar-month-display');
    const prevBtn = document.getElementById('mixer-calendar-prev');
    const nextBtn = document.getElementById('mixer-calendar-next');
    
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
            const helperText = document.getElementById('mixer-campaign-validity-helper');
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
    const monthDisplay = document.getElementById('mixer-calendar-month-display');
    const calendarGrid = document.getElementById('mixer-calendar-grid');
    const prevBtn = document.getElementById('mixer-calendar-prev');
    const nextBtn = document.getElementById('mixer-calendar-next');
    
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
            document.getElementById('mixer-campaign-calendar').classList.add('hidden');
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
    const campaignValidity = document.getElementById('mixer-campaign-validity');
    const helperText = document.getElementById('mixer-campaign-validity-helper');
    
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

// Función para mostrar cards secuencialmente
function showCardsSequentially(cardsToShow, index) {
    if (index >= cardsToShow.length) {
        console.log('✅ All cards shown');
        return;
    }
    
    const currentCard = cardsToShow[index];
    const nextIndex = index + 1;
    
    console.log(`🎯 Showing card ${index + 1}/${cardsToShow.length}:`, currentCard.type);
    
    processCardWithSpinner(currentCard.card, () => {
        console.log(`✅ Card ${currentCard.type} shown`);
        scrollToNextModule(currentCard.card);
        
        // Mostrar la siguiente card después de un delay
        setTimeout(() => {
            showCardsSequentially(cardsToShow, nextIndex);
        }, 500);
    }, 800);
}

// Variable global para mantener la secuencia de cards
let globalCardSequence = [];
let currentMoment = 1; // 1: Forecast/Proyección, 2: Leadtime/Proveedor
let hasSupplierChanges = false;
let hasLeadtimeChanges = false;

// Función para actualizar el header del proveedor según el momento del formulario
function updateProviderHeader(supplierModifications) {
    console.log('🏢 Actualizando header del proveedor con:', supplierModifications);
    
    const providerHeaderName = document.getElementById('provider-header-name');
    const productsSpan = document.querySelector('.provider-main-info span');
    
    if (!providerHeaderName) return;
    
    try {
        if (currentMoment === 1) {
            // Formulario 1 de 2: Mostrar proveedor original y productos JCS
            providerHeaderName.textContent = 'JCS BRASIL ELECTRODOMESTICOS S.A. | Santa Catarina';
            console.log('✅ Header del proveedor actualizado para Formulario 1: JCS BRASIL ELECTRODOMESTICOS S.A.');
            
            // Actualizar conteo de productos JCS
            if (productsSpan) {
                const separatedDataStr = sessionStorage.getItem('mixerSeparatedData');
                if (separatedDataStr) {
                    try {
                        const separatedData = JSON.parse(separatedDataStr);
                        const jcsProductCount = separatedData.jcsProducts || 1;
                        productsSpan.textContent = `Productos ${jcsProductCount}`;
                        console.log('✅ Productos JCS actualizados para Formulario 1:', jcsProductCount);
                    } catch (e) {
                        console.log('❌ Error leyendo datos separados en updateProviderHeader:', e);
                    }
                }
            }
            
        } else if (currentMoment === 2) {
            // Formulario 2 de 2: Mostrar nuevo proveedor y productos del otro proveedor
            providerHeaderName.textContent = 'SOMOS SISTEMAS DE ENSINO S.A. | CD SJC';
            console.log('✅ Header del proveedor actualizado para Formulario 2: SOMOS SISTEMAS DE ENSINO S.A.');
            
            // Actualizar conteo de productos del otro proveedor
            if (productsSpan) {
                const separatedDataStr = sessionStorage.getItem('mixerSeparatedData');
                if (separatedDataStr) {
                    try {
                        const separatedData = JSON.parse(separatedDataStr);
                        const otherSupplierProductCount = separatedData.otherSupplierProducts || 1;
                        productsSpan.textContent = `Productos ${otherSupplierProductCount}`;
                        console.log('✅ Productos otro proveedor actualizados para Formulario 2:', otherSupplierProductCount);
                    } catch (e) {
                        console.log('❌ Error leyendo datos separados en updateProviderHeader:', e);
                    }
                }
            }
        }
    } catch (error) {
        console.error('❌ Error actualizando header del proveedor:', error);
    }
}

// Función para detectar cambios de proveedor y leadtime
function detectSupplierAndLeadtimeChanges() {
    console.log('🔍 Detectando cambios de proveedor y leadtime...');
    
    try {
        const modificationData = JSON.parse(sessionStorage.getItem('mixerModificationData') || '{}');
        
        hasSupplierChanges = modificationData.supplier && modificationData.supplier.length > 0;
        hasLeadtimeChanges = modificationData.leadtime && modificationData.leadtime.length > 0;
        
        console.log('📊 Cambios detectados:', {
            supplier: hasSupplierChanges,
            leadtime: hasLeadtimeChanges
        });
        
        // Mostrar/ocultar indicador de formulario según las modificaciones
        const formIndicator = document.getElementById('mixer-form-indicator');
        if (formIndicator) {
            if (hasSupplierChanges || hasLeadtimeChanges) {
                formIndicator.style.display = 'block';
                console.log('✅ Indicador de formulario mostrado');
            } else {
                formIndicator.style.display = 'none';
                console.log('❌ Indicador de formulario oculto');
            }
        }
        
        // Actualizar el nombre del proveedor si hay cambios
        if (hasSupplierChanges) {
            updateProviderHeader();
        }
        
        // Si hay cambios de proveedor, configurar para dos momentos
        if (hasSupplierChanges) {
            console.log('🏢 Cambios de proveedor detectados - Configurando dos momentos');
            currentMoment = 1;
            updateFooterForTwoMoments();
        } else {
            // Si no hay cambios de proveedor, es un mixer simple (sin formulario 1 de 2)
            currentMoment = 0; // 0 = mixer simple, 1 = formulario 1 de 2, 2 = formulario 2 de 2
            console.log('✅ Mixer simple activado (sin formulario 1 de 2)');
        }
        
    } catch (error) {
        console.error('❌ Error detectando cambios:', error);
    }
}

// Función para actualizar footer para dos momentos
function updateFooterForTwoMoments() {
    const createBtn = document.getElementById('mixer-create-btn');
    const justifiedText = document.getElementById('mixer-justified-text');
    const formIndicator = document.getElementById('mixer-form-indicator');
    
    if (createBtn) {
        if (currentMoment === 0) {
            // Mixer simple (sin formulario 1 de 2)
            createBtn.textContent = 'Crear proyecciones';
        } else if (currentMoment === 1) {
            createBtn.textContent = 'Continuar';
        } else {
            createBtn.textContent = 'Crear proyecciones';
        }
    }
    
    if (justifiedText) {
        justifiedText.textContent = 'justificadas';
    }
    
    if (formIndicator) {
        // Solo mostrar el indicador si hay cambios de proveedor o leadtime
        if (hasSupplierChanges || hasLeadtimeChanges) {
            formIndicator.style.display = 'block';
            const indicatorText = formIndicator.querySelector('span');
            if (indicatorText) {
                if (currentMoment === 1) {
                    indicatorText.textContent = 'Formulario 1 de 2';
                } else {
                    indicatorText.textContent = 'Formulario 2 de 2';
                }
            }
        } else {
            formIndicator.style.display = 'none';
        }
    }
    
    // Actualizar el header del proveedor según el momento
    if (hasSupplierChanges) {
        updateProviderHeader();
    }
}

// Función para encontrar la siguiente card en la secuencia
function findNextCardInSequence(currentCardType) {
    // Si no hay secuencia global, calcularla
    if (globalCardSequence.length === 0) {
        const selectedForecastMotives = getSelectedForecastMotives();
        const selectedProjectionMotives = getSelectedProjectionMotives();
        
        const needsCommercialCampaign = checkIfNeedsCommercialCampaign(selectedForecastMotives);
        const needsOpportunityPurchase = checkIfNeedsOpportunityPurchase(selectedProjectionMotives);
        const needsConditionsForm = checkIfNeedsConditionsForm(selectedForecastMotives) || checkIfNeedsConditionsForm(selectedProjectionMotives);
        const needsCorrectionOrder = checkIfNeedsCorrectionOrderForm(selectedProjectionMotives);
        
        // Definir el orden de las cards
        if (needsCommercialCampaign) globalCardSequence.push('commercial-campaign');
        if (needsOpportunityPurchase) globalCardSequence.push('opportunity-purchase');
        if (needsConditionsForm) globalCardSequence.push('conditions');
        if (needsCorrectionOrder) globalCardSequence.push('correction-order');
        if (globalCardSequence.length > 0) globalCardSequence.push('documentation');
    }
    
    // Encontrar el índice de la card actual
    const currentIndex = globalCardSequence.indexOf(currentCardType);
    if (currentIndex === -1 || currentIndex >= globalCardSequence.length - 1) {
        return null; // No hay siguiente card
    }
    
    // Obtener la siguiente card
    const nextCardType = globalCardSequence[currentIndex + 1];
    const cardMap = {
        'commercial-campaign': document.getElementById('mixer-commercial-campaign-card'),
        'opportunity-purchase': document.getElementById('mixer-opportunity-purchase-card'),
        'conditions': document.getElementById('mixer-conditions-card'),
        'correction-order': document.getElementById('mixer-correction-order-card'),
        'documentation': document.getElementById('mixer-documentation-card'),
        'leadtime-change': document.getElementById('mixer-leadtime-change-card'),
        'supplier-change': document.getElementById('mixer-supplier-change-card'),
        'leadtime-documentation': document.getElementById('mixer-leadtime-documentation-card')
    };
    
    return { card: cardMap[nextCardType], type: nextCardType };
}

// Función para mostrar la siguiente card
function showNextCard(nextCardInfo) {
    if (!nextCardInfo || !nextCardInfo.card) {
        console.log('❌ No hay siguiente card para mostrar');
        return;
    }
    
    console.log(`🎯 Mostrando siguiente card: ${nextCardInfo.type}`);
    processCardWithSpinner(nextCardInfo.card, () => {
        console.log(`✅ Card ${nextCardInfo.type} mostrada`);
        scrollToNextModule(nextCardInfo.card);
    }, 800);
}

// Función para validar formulario de documentación de leadtime/proveedor
function validateLeadtimeDocumentationForm() {
    const leadtimeAnalysisLink = document.getElementById('mixer-leadtime-analysis-link');
    let isValid = true;
    
    if (leadtimeAnalysisLink && leadtimeAnalysisLink.value.trim() === '') {
        showTextareaError(leadtimeAnalysisLink, 'Este campo es obligatorio.');
        isValid = false;
    } else if (leadtimeAnalysisLink && !isValidURL(leadtimeAnalysisLink.value.trim())) {
        showTextareaError(leadtimeAnalysisLink, 'Link inválido');
        isValid = false;
    } else if (leadtimeAnalysisLink) {
        hideTextareaError(leadtimeAnalysisLink);
    }
    
    return isValid;
}

// =================== FUNCIONES PARA MÚLTIPLES CAMPAÑAS ===================

// Variables globales para campañas múltiples
let campaignCounter = 1; // Empieza en 1 porque ya hay una campaña inicial
const MAX_CAMPAIGNS = 3;

// Actualizar botón de eliminación en campaña inicial según el número total de campañas
function updateInitialCampaignDeleteButton() {
    const initialCampaignRow = document.getElementById('mixer-initial-campaign-row');
    if (!initialCampaignRow) return;

    if (campaignCounter > 1) {
        // Hay más de una campaña, mostrar botón de eliminar en la inicial
        if (!initialCampaignRow.querySelector('.campaign-delete-field')) {
            const deleteField = document.createElement('div');
            deleteField.className = 'campaign-delete-field';
            deleteField.innerHTML = `
                <button type="button" class="campaign-delete-btn" onclick="removeCampaign(0)" title="Eliminar campaña">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2.5 5H4.16667H17.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M15.8333 5V16.6667C15.8333 17.1087 15.6577 17.5326 15.345 17.845C15.0326 18.1577 14.6087 18.3333 14.1667 18.3333H5.83333C5.39131 18.3333 4.96738 18.1577 4.65503 17.845C4.34267 17.5326 4.16667 17.1087 4.16667 16.6667V5M6.66667 5V3.33333C6.66667 2.89131 6.84267 2.46738 7.15503 2.15503C7.46738 1.84267 7.89131 1.66667 8.33333 1.66667H11.6667C12.1087 1.66667 12.5326 1.84267 12.845 2.15503C13.1577 2.46738 13.3333 2.89131 13.3333 3.33333V5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M8.33333 9.16666V14.1667" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M11.6667 9.16666V14.1667" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
            `;
            initialCampaignRow.appendChild(deleteField);
            // Agregar clase para navegadores sin soporte :has()
            initialCampaignRow.classList.add('has-delete-btn');
        }
    } else {
        // Solo hay una campaña, ocultar botón de eliminar
        const deleteField = initialCampaignRow.querySelector('.campaign-delete-field');
        if (deleteField) {
            deleteField.remove();
            initialCampaignRow.classList.remove('has-delete-btn');
        }
    }
}

// Inicializar validación en tiempo real para una campaña
function initializeCampaignValidation(campaignRow, index) {
    const campaignName = campaignRow.querySelector(`#mixer-campaign-name-${index}`);
    const campaignValidity = campaignRow.querySelector(`#mixer-campaign-validity-${index}`);
    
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
function removeCampaign(index) {
    if (index === 0) {
        // Si es la campaña inicial, solo limpiar campos pero no eliminar
        const initialCampaignRow = document.getElementById('mixer-initial-campaign-row');
        if (initialCampaignRow) {
            // Limpiar campos de la campaña inicial
            const nameInput = initialCampaignRow.querySelector('#mixer-campaign-name');
            const validityInput = initialCampaignRow.querySelector('#mixer-campaign-validity');
            const helperText = initialCampaignRow.querySelector('#mixer-campaign-validity-helper');
            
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
        // Eliminar campaña dinámica
        const campaignRow = document.querySelector(`[data-campaign-index="${index}"]`);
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
    const divider = document.getElementById('mixer-campaigns-divider');
    
    // Crear nueva campaign-row
    const newCampaignRow = createCampaignRow(campaignCounter);
    
    // Insertar antes del divider
    campaignsSection.insertBefore(newCampaignRow, divider);
    
    // Inicializar calendario para la nueva vigencia (versión simplificada)
    initializeSimpleCampaignCalendar(`mixer-campaign-validity-${campaignCounter}`, `mixer-campaign-calendar-${campaignCounter}`);
    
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
    campaignRow.setAttribute('data-campaign-index', index);
    campaignRow.innerHTML = `
        <div class="campaign-field">
            <label for="mixer-campaign-name-${index}" class="form-label">Nombre de la campaña</label>
            <input type="text" id="mixer-campaign-name-${index}" class="text-input" required>
            <div class="helper-text error-message hidden">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><rect y="3" width="12" height="12" rx="6" fill="#F23D4F"/><path d="M6.72725 5.90918H5.27271L5.45452 9.90918H6.54543L6.72725 5.90918Z" fill="white"/><path d="M5.99998 10.6365C6.40164 10.6365 6.72725 10.9621 6.72725 11.3637C6.72725 11.7654 6.40164 12.091 5.99998 12.091C5.59832 12.091 5.27271 11.7654 5.27271 11.3637C5.27271 10.9621 5.59832 10.6365 5.99998 10.6365Z" fill="white"/></svg>
                <span>Este campo es obligatorio.</span>
            </div>
        </div>
        <div class="campaign-field campaign-field-validity">
            <label for="mixer-campaign-validity-${index}" class="form-label">Vigencia</label>
            <div class="date-input-container">
                <input type="text" id="mixer-campaign-validity-${index}" class="text-input date-trigger" placeholder="Selecciona una vigencia" readonly>
                <svg class="calendar-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 2V5M14 2V5M3 8H17M5 3H15C16.1046 3 17 3.89543 17 5V16C17 17.1046 16.1046 18 15 18H5C3.89543 18 3 17.1046 3 16V5C3 3.89543 3.89543 3 5 3Z" stroke="rgba(0,0,0,0.55)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                
                <!-- Calendar Dropdown -->
                <div id="mixer-campaign-calendar-${index}" class="calendar-dropdown hidden">
                    <div class="calendar-header">
                        <button type="button" class="calendar-nav-btn" id="mixer-calendar-prev-${index}">
                            <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7 1L1 7L7 13" stroke="rgba(0,0,0,0.9)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                        <span class="calendar-month-year" id="mixer-calendar-month-year-${index}"></span>
                        <button type="button" class="calendar-nav-btn" id="mixer-calendar-next-${index}">
                            <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 1L7 7L1 13" stroke="rgba(0,0,0,0.9)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                    </div>
                    <div class="calendar-weekdays">
                        <div class="calendar-weekday">D</div>
                        <div class="calendar-weekday">L</div>
                        <div class="calendar-weekday">M</div>
                        <div class="calendar-weekday">M</div>
                        <div class="calendar-weekday">J</div>
                        <div class="calendar-weekday">V</div>
                        <div class="calendar-weekday">S</div>
                    </div>
                    <div class="calendar-grid" id="mixer-calendar-grid-${index}">
                        <!-- Days will be generated by JavaScript -->
                    </div>
                </div>
            </div>
            <div id="mixer-campaign-validity-helper-${index}" class="date-helper-text hidden"></div>
            <div class="helper-text error-message hidden">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><rect y="3" width="12" height="12" rx="6" fill="#F23D4F"/><path d="M6.72725 5.90918H5.27271L5.45452 9.90918H6.54543L6.72725 5.90918Z" fill="white"/><path d="M5.99998 10.6365C6.40164 10.6365 6.72725 10.9621 6.72725 11.3637C6.72725 11.7654 6.40164 12.091 5.99998 12.091C5.59832 12.091 5.27271 11.7654 5.27271 11.3637C5.27271 10.9621 5.59832 10.6365 5.99998 10.6365Z" fill="white"/></svg>
                <span>Este campo es obligatorio.</span>
            </div>
        </div>
        
        <div class="campaign-delete-field">
            <button type="button" class="campaign-delete-btn" onclick="removeCampaign(${index})" title="Eliminar campaña">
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

// Inicializar eventos de eliminación para una campaña
function initializeCampaignDeleteEvents(campaignRow) {
    const deleteBtn = campaignRow.querySelector('.campaign-delete-btn');
    if (deleteBtn) {
        const index = campaignRow.getAttribute('data-campaign-index');
        deleteBtn.addEventListener('click', () => removeCampaign(parseInt(index)));
    }
}

// Inicializar calendario simplificado para campañas dinámicas
function initializeSimpleCampaignCalendar(validityId, calendarId) {
    const validityInput = document.getElementById(validityId);
    const calendar = document.getElementById(calendarId);
    
    if (!validityInput || !calendar) {
        console.warn('⚠️ No se encontraron elementos para calendario:', validityId, calendarId);
        return;
    }
    
    // Por simplicidad, usar el mismo sistema que el calendario principal
    // pero con IDs específicos para cada campaña dinámica
    validityInput.addEventListener('focus', () => {
        // Ocultar otros calendarios abiertos
        document.querySelectorAll('.calendar-dropdown:not(.hidden)').forEach(cal => {
            if (cal.id !== calendarId) {
                cal.classList.add('hidden');
            }
        });
        
        calendar.classList.remove('hidden');
        
        // Usar las funciones existentes del calendario principal
        // adaptándolas para este calendario específico
        renderSimpleCalendar(calendar, validityId);
    });
    
    // Cerrar calendario al hacer click fuera
    document.addEventListener('click', (e) => {
        if (!validityInput.contains(e.target) && !calendar.contains(e.target)) {
            calendar.classList.add('hidden');
        }
    });
    
    console.log('📅 Calendario simplificado inicializado para:', validityId);
}

// Renderizar calendario simplificado
function renderSimpleCalendar(calendar, validityId) {
    // Esta es una versión simplificada que reutiliza la lógica existente
    // pero adaptada para calendarios dinámicos
    const monthYear = calendar.querySelector('.calendar-month-year');
    const grid = calendar.querySelector('.calendar-grid');
    
    if (monthYear && grid) {
        const today = new Date();
        const currentMonth = today.getMonth();
        const currentYear = today.getFullYear();
        
        // Actualizar header
        const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                           'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
        monthYear.textContent = `${monthNames[currentMonth]} ${currentYear}`;
        
        // Generar días (versión básica)
        grid.innerHTML = '';
        const firstDay = new Date(currentYear, currentMonth, 1);
        const lastDay = new Date(currentYear, currentMonth + 1, 0);
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - firstDay.getDay());
        
        for (let i = 0; i < 42; i++) { // 6 semanas x 7 días
            const date = new Date(startDate);
            date.setDate(startDate.getDate() + i);
            
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            dayElement.textContent = date.getDate();
            
            if (date.getMonth() !== currentMonth) {
                dayElement.classList.add('other-month');
            }
            
            // Click handler básico
            dayElement.addEventListener('click', () => {
                const validityInput = document.getElementById(validityId);
                if (validityInput) {
                    const formattedDate = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
                    validityInput.value = formattedDate;
                    validityInput.classList.add('has-value');
                    calendar.classList.add('hidden');
                }
            });
            
            grid.appendChild(dayElement);
        }
    }
}

// =================== FIN FUNCIONES MÚLTIPLES CAMPAÑAS ===================

console.log('📋 Mixer Form Script cargado completamente');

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
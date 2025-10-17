document.addEventListener('DOMContentLoaded', function() {

    // --- Update Provider Header with URL Parameters ---
    updateFormWithURLParams();
    
    // --- Setup Suggested Link for Documentation ---
    setupSuggestedLinkOriginal();
    
    // --- Setup Cancel Modal ---
    setupCancelModal();

    // --- Overflow Tag Popover Creation ---
    const overflowPopover = document.createElement('div');
    overflowPopover.className = 'overflow-tag-popover';
    document.body.appendChild(overflowPopover);

    // --- Exit Modal Logic ---
    const backButton = document.getElementById('back-button');
    const exitModal = document.getElementById('exit-modal');
    const confirmExitButton = document.getElementById('confirm-exit');
    const cancelExitButton = document.getElementById('cancel-exit');

    if(backButton && exitModal) {
        backButton.addEventListener('click', (e) => {
            e.preventDefault();
            // Show the exit confirmation modal
            exitModal.classList.remove('hidden');
        });
    }

    if(confirmExitButton) {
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

    if(cancelExitButton) {
        cancelExitButton.addEventListener('click', () => {
            // User cancelled - hide modal
            exitModal.classList.add('hidden');
        });
    }

    // Close modal when clicking outside of it
    if(exitModal) {
        exitModal.addEventListener('click', (e) => {
            if (e.target === exitModal) {
                exitModal.classList.add('hidden');
            }
        });
    }

    // --- Update Form with URL Parameters Function ---
    function updateFormWithURLParams() {
        console.log('📊 Actualizando formulario con parámetros URL...');
        
        // Obtener parámetros de la URL
        const urlParams = new URLSearchParams(window.location.search);
        const supplier = urlParams.get('supplier');
        const products = urlParams.get('products');
        const modificationType = urlParams.get('modificationType');
        
        console.log('📊 Parámetros URL:', { supplier, products, modificationType });
        
        // Actualizar proveedor
        const supplierElement = document.querySelector('.provider-header h2');
        if (supplierElement) {
            const finalSupplier = supplier || 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina';
            supplierElement.textContent = finalSupplier;
            console.log('✅ Proveedor actualizado:', finalSupplier);
        }
        
        // Actualizar cantidad de productos
        const productsElement = document.querySelector('.provider-header span');
        if (productsElement) {
            const productCount = products ? parseInt(products) : 1;
            const text = `Productos ${productCount}`;
            productsElement.textContent = text;
            console.log('✅ Cantidad de productos actualizada:', text);
        }
        
        // Actualizar pills según el tipo de modificación
        updateVariablePills(modificationType);
        
        // Debug logging
        console.log('🐛 DEBUG: updateFormWithURLParams completo');
        
        // Si no hay parámetros, mantener valores por defecto
        if (!supplier && !products) {
            console.log('📝 No hay parámetros URL - manteniendo valores por defecto');
        }
    }

    // --- Update Variable Pills Function ---
    function updateVariablePills(modificationType) {
        console.log('🏷️ Actualizando pills, tipo de modificación:', modificationType);
        
        const pillsContainer = document.querySelector('.pills');
        if (!pillsContainer) {
            console.log('❌ No se encontró el contenedor .pills');
            return;
        }
        
        // Limpiar pills existentes
        const existingPills = pillsContainer.querySelectorAll('.pill');
        console.log('🗑️ Eliminando pills existentes:', existingPills.length);
        existingPills.forEach(pill => pill.remove());
        
        // Determinar qué pill mostrar según el tipo de modificación
        let pillText = 'COMPRA SUGERIDA'; // Default
        
        if (modificationType === 'days') {
            pillText = 'PERÍODO DE COBERTURA';
        } else if (modificationType === 'suggested') {
            pillText = 'COMPRA SUGERIDA';
        }
        
        // Crear y agregar el pill correcto
        const pill = document.createElement('span');
        pill.className = 'pill';
        pill.textContent = pillText;
        pillsContainer.appendChild(pill);
        
        console.log('✅ Pill agregado:', pillText);
    }

    // Función de debugging global
    window.debugFormState = function() {
        const urlParams = new URLSearchParams(window.location.search);
        const pillsContainer = document.querySelector('.pills');
        const currentPills = pillsContainer ? Array.from(pillsContainer.querySelectorAll('.pill')).map(p => p.textContent) : [];
        
        console.log('🐛 DEBUG: Estado actual del formulario');
        console.log('📊 Parámetros URL:', {
            supplier: urlParams.get('supplier'),
            products: urlParams.get('products'),
            modificationType: urlParams.get('modificationType')
        });
        console.log('🏷️ Pills actuales:', currentPills);
        
        return {
            urlParams: Object.fromEntries(urlParams),
            currentPills
        };
    };

    // --- Motive Selector ---
    const motiveSelectorInput = document.getElementById('motive-selector-input');
    const motiveOptionsList = document.getElementById('motive-options-list');
    const tagsContainer = document.querySelector('.motive-selector .tags');

    function getShortenedText(text) {
        if (text === 'Corrección órdenes de compra automáticas') {
            return 'Corrección órdenes';
        }
        return text;
    }

    function removeSemiTransparent(element) {
        if (element) {
            element.classList.remove('semi-transparent');
            element.style.opacity = '';
            element.style.pointerEvents = '';
        }
    }

    function applyAlphaToRemainingCardsImmediately(removedMotiveValue) {
        console.log('Applying immediate alpha 50% - removing motive:', removedMotiveValue);
        
        // Get current state of all motives BEFORE the removal
        const allMotives = document.querySelectorAll('input[name="motivos"]');
        const currentSelected = Array.from(allMotives).filter(cb => cb.checked).map(cb => cb.value);
        
        // Calculate what will remain after removing this motive
        const remainingMotives = currentSelected.filter(value => value !== removedMotiveValue);
        console.log('Remaining motives after removal:', remainingMotives);
        
        // Determine what cards should remain visible
        const hasOpportunityPurchase = remainingMotives.includes('Compra de oportunidad');
        const hasCorrectionMotive = remainingMotives.includes('Corrección órdenes de compra automáticas');
        const hasOtherMotives = remainingMotives.some(value => 
            value !== 'Corrección órdenes de compra automáticas' && 
            value !== 'Compra de oportunidad'
        );
        const needsJustification = hasOpportunityPurchase || hasOtherMotives;
        
        console.log('Cards that should remain:', {
            opportunity: hasOpportunityPurchase,
            justification: needsJustification,
            correction: hasCorrectionMotive
        });
        
        // Get card elements
        const opportunityPurchaseCard = document.getElementById('opportunity-purchase-card');
        const justificationCard = document.getElementById('justification-card');
        const correctionOrderCard = document.getElementById('correction-order-card');
        const documentationCard = document.getElementById('documentation-card');
        
        // Apply alpha 50% to cards that will remain visible
        let hasRemainingCards = false;
        
        if (hasOpportunityPurchase && opportunityPurchaseCard && !opportunityPurchaseCard.classList.contains('hidden')) {
            console.log('Applying alpha to opportunity card immediately');
            console.log('Before adding semi-transparent - classes:', opportunityPurchaseCard.className);
            opportunityPurchaseCard.classList.add('semi-transparent');
            // Force the style inline as backup
            opportunityPurchaseCard.style.opacity = '0.5';
            opportunityPurchaseCard.style.pointerEvents = 'none';
            console.log('After adding semi-transparent - classes:', opportunityPurchaseCard.className);
            console.log('Inline style opacity:', opportunityPurchaseCard.style.opacity);
            hasRemainingCards = true;
        }
        
        if (needsJustification && justificationCard && !justificationCard.classList.contains('hidden')) {
            console.log('Applying alpha to justification card immediately');
            console.log('Before adding semi-transparent - classes:', justificationCard.className);
            justificationCard.classList.add('semi-transparent');
            // Force the style inline as backup
            justificationCard.style.opacity = '0.5';
            justificationCard.style.pointerEvents = 'none';
            console.log('After adding semi-transparent - classes:', justificationCard.className);
            console.log('Inline style opacity:', justificationCard.style.opacity);
            hasRemainingCards = true;
        }
        
        if (hasCorrectionMotive && correctionOrderCard && !correctionOrderCard.classList.contains('hidden')) {
            console.log('Applying alpha to correction card immediately');
            console.log('Before adding semi-transparent - classes:', correctionOrderCard.className);
            correctionOrderCard.classList.add('semi-transparent');
            // Force the style inline as backup
            correctionOrderCard.style.opacity = '0.5';
            correctionOrderCard.style.pointerEvents = 'none';
            console.log('After adding semi-transparent - classes:', correctionOrderCard.className);
            console.log('Inline style opacity:', correctionOrderCard.style.opacity);
            hasRemainingCards = true;
        }
        
        // Documentation card if it has content
        if (documentationCard && !documentationCard.classList.contains('hidden')) {
            const analysisLinkInput = document.getElementById('analysis-link');
            const hasContent = analysisLinkInput && analysisLinkInput.value.trim() !== '';
            console.log('Documentation card check - visible:', !documentationCard.classList.contains('hidden'), 'hasContent:', hasContent);
            if (hasContent) {
                console.log('Applying alpha to documentation card immediately');
                console.log('Before adding semi-transparent - classes:', documentationCard.className);
                documentationCard.classList.add('semi-transparent');
                // Force the style inline as backup
                documentationCard.style.opacity = '0.5';
                documentationCard.style.pointerEvents = 'none';
                console.log('After adding semi-transparent - classes:', documentationCard.className);
                console.log('Inline style opacity:', documentationCard.style.opacity);
                hasRemainingCards = true;
            }
        }
        
        // Immediately reactivate the confirm button if there are remaining cards
        if (hasRemainingCards && remainingMotives.length > 0) {
            const confirmMotivesButton = document.getElementById('confirm-motives');
            if (confirmMotivesButton) {
                console.log('Reactivating confirm button immediately');
                confirmMotivesButton.disabled = false;
            }
        }
        
        console.log('Immediate alpha application completed');
    }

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
        tagText.textContent = option.value;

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

    let updateTagsTimeout = null;
    
    function updateTags() {
        // Debounce to prevent multiple rapid calls
        if (updateTagsTimeout) {
            clearTimeout(updateTagsTimeout);
        }
        
        updateTagsTimeout = setTimeout(() => {
            updateTagsInternal();
            updateTagsTimeout = null;
        }, 10);
    }
    
    function updateTagsInternal() {
        const motiveInputs = document.querySelectorAll('input[name="motivos"]');
        if (!tagsContainer || !motiveInputs) return;

        // Give the browser a moment to render the container if it was hidden
        requestAnimationFrame(() => {
            tagsContainer.innerHTML = '';
            const selectedOptions = Array.from(motiveInputs).filter(cb => cb.checked);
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

                if (totalWidth + tagWidth < containerWidth - (selectedOptions.length > visibleTagsCount + 1 ? moreTagWidth : 0)) {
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
            if (hiddenCount > 0) {
                const moreTag = document.createElement('span');
                moreTag.className = 'more-tags';
                moreTag.textContent = `+${hiddenCount}`;
                
                moreTag.addEventListener('mouseover', (e) => {
                    const hiddenOptions = selectedOptions.slice(visibleTagsCount);
                    if (hiddenOptions.length > 0) {
                        // Show only the first hidden option
                        const firstHiddenOption = hiddenOptions[0];
                        const overflowContent = createOverflowTagContent(firstHiddenOption);

                        overflowPopover.innerHTML = '';
                        overflowPopover.appendChild(overflowContent);

                        const rect = moreTag.getBoundingClientRect();
                        overflowPopover.style.left = `${rect.left}px`;
                        overflowPopover.style.top = `${rect.bottom + 8}px`; // 8px spacing

                        overflowPopover.classList.add('visible');
                    }
                });

                moreTag.addEventListener('mouseout', (e) => {
                    // Use a small delay to allow moving mouse to the popover
                    setTimeout(() => {
                        if (!overflowPopover.matches(':hover') && !moreTag.matches(':hover')) {
                            overflowPopover.classList.remove('visible');
                        }
                    }, 100);
                });

                // Keep popover open when hovering over it
                overflowPopover.addEventListener('mouseenter', () => {
                    overflowPopover.classList.add('visible');
                });

                overflowPopover.addEventListener('mouseleave', () => {
                    overflowPopover.classList.remove('visible');
                });

                tagsContainer.appendChild(moreTag);
            }

            const confirmMotivesButton = document.getElementById('confirm-motives');
            if(confirmMotivesButton) {
                confirmMotivesButton.disabled = selectedOptions.length === 0;
            }

            // Manage card visibility based on selected motives
            const opportunityPurchaseCard = document.getElementById('opportunity-purchase-card');
            const justificationCard = document.getElementById('justification-card');
            const correctionOrderCard = document.getElementById('correction-order-card');
            const documentationCard = document.getElementById('documentation-card');
            
            // Manage card visibility based on selected motives
            const selectedValues = selectedOptions.map(option => option.value);
            const hasOpportunityPurchase = selectedValues.includes('Compra de oportunidad');
            const hasCorrectionMotive = selectedValues.includes('Corrección órdenes de compra automáticas');
            const hasOtherMotives = selectedValues.some(value => 
                value !== 'Corrección órdenes de compra automáticas' && 
                value !== 'Compra de oportunidad'
            );
            
            if (selectedOptions.length === 0) {
                // Hide all cards completely if no motives are selected
                if (opportunityPurchaseCard) {
                    opportunityPurchaseCard.classList.add('hidden');
                    opportunityPurchaseCard.classList.remove('semi-transparent');
                    opportunityPurchaseCard.style.display = 'none';
                }
                if (justificationCard) {
                    justificationCard.classList.add('hidden');
                    justificationCard.classList.remove('semi-transparent');
                    justificationCard.style.display = 'none';
                }
                if (correctionOrderCard) {
                    correctionOrderCard.classList.add('hidden');
                    correctionOrderCard.classList.remove('semi-transparent');
                    correctionOrderCard.style.display = 'none';
                }
                if (documentationCard) {
                    documentationCard.classList.add('hidden');
                    documentationCard.classList.remove('semi-transparent');
                    documentationCard.style.display = 'none';
                }
                // Reset footer state
                updateFooterCounter();
            } else {
                // Only hide cards when their corresponding motives are removed
                // Don't show cards automatically - wait for confirmation
                
                // Handle specific motive removals 
                
                if (!hasOpportunityPurchase) {
                    // Opportunity purchase motive removed - this card is exclusive to opportunity purchase
                    // Hide the card completely when motive is removed
                    if (opportunityPurchaseCard) {
                        opportunityPurchaseCard.classList.add('hidden');
                        opportunityPurchaseCard.classList.remove('semi-transparent');
                        opportunityPurchaseCard.style.display = 'none';
                    }
                }
                
                if (!hasCorrectionMotive) {
                    // Correction motive removed - this card is exclusive to correction
                    // Hide the card completely when motive is removed
                    if (correctionOrderCard) {
                        correctionOrderCard.classList.add('hidden');
                        correctionOrderCard.classList.remove('semi-transparent');
                        correctionOrderCard.style.display = 'none';
                    }
                }
                
                // Handle justification card - only hide if NO motives require it
                // Justification is shared: needed for opportunity purchase AND other motives
                const needsJustification = hasOpportunityPurchase || hasOtherMotives;
                if (!needsJustification) {
                    // Hide the card completely when no motives require it
                    if (justificationCard) {
                        justificationCard.classList.add('hidden');
                        justificationCard.classList.remove('semi-transparent');
                        justificationCard.style.display = 'none';
                    }
                }
                
                // The immediate alpha 50% application is now handled in the tag click event
                // This section can be simplified since reactivity is already handled
                
                // Check if any cards were previously shown (meaning user had confirmed before)
                const wasAnyCardVisible = (opportunityPurchaseCard && !opportunityPurchaseCard.classList.contains('hidden')) ||
                                         (justificationCard && !justificationCard.classList.contains('hidden')) ||
                                         (correctionOrderCard && !correctionOrderCard.classList.contains('hidden')) ||
                                         (documentationCard && !documentationCard.classList.contains('hidden'));
                
                // Don't remove semi-transparent if we're adding new motives to an already confirmed form
                const isAddingNewMotives = wasAnyCardVisible && selectedOptions.length > 0;
                
                // Remove semi-transparent class when corresponding motives are re-selected (only if not adding new motives)
                if (!isAddingNewMotives) {
                    if (hasOpportunityPurchase && opportunityPurchaseCard && opportunityPurchaseCard.classList.contains('semi-transparent')) {
                        removeSemiTransparent(opportunityPurchaseCard);
                    }
                    if (hasOtherMotives && justificationCard && justificationCard.classList.contains('semi-transparent')) {
                        removeSemiTransparent(justificationCard);
                    }
                    if (hasCorrectionMotive && correctionOrderCard && correctionOrderCard.classList.contains('semi-transparent')) {
                        removeSemiTransparent(correctionOrderCard);
                    }
                    
                    // Remove semi-transparent from documentation card when any motives are selected (since it appears at the end)
                    if (selectedOptions.length > 0 && documentationCard && documentationCard.classList.contains('semi-transparent')) {
                        removeSemiTransparent(documentationCard);
                    }
                }
                
                // If there are new motives added to an already confirmed form, put existing cards in alpha 50%
                if (isAddingNewMotives) {
                    console.log('Detected new motives added to confirmed form - applying alpha 50% to existing cards');
                    
                    // Apply alpha 50% to existing visible cards
                    if (hasOpportunityPurchase && opportunityPurchaseCard && !opportunityPurchaseCard.classList.contains('hidden')) {
                        opportunityPurchaseCard.classList.add('semi-transparent');
                        opportunityPurchaseCard.style.opacity = '0.5';
                        opportunityPurchaseCard.style.pointerEvents = 'none';
                    }
                    
                    if (needsJustification && justificationCard && !justificationCard.classList.contains('hidden')) {
                        justificationCard.classList.add('semi-transparent');
                        justificationCard.style.opacity = '0.5';
                        justificationCard.style.pointerEvents = 'none';
                    }
                    
                    if (hasCorrectionMotive && correctionOrderCard && !correctionOrderCard.classList.contains('hidden')) {
                        correctionOrderCard.classList.add('semi-transparent');
                        correctionOrderCard.style.opacity = '0.5';
                        correctionOrderCard.style.pointerEvents = 'none';
                    }
                    
                    if (documentationCard && !documentationCard.classList.contains('hidden')) {
                        const analysisLinkInput = document.getElementById('analysis-link');
                        const hasContent = analysisLinkInput && analysisLinkInput.value.trim() !== '';
                        if (hasContent) {
                            documentationCard.classList.add('semi-transparent');
                            documentationCard.style.opacity = '0.5';
                            documentationCard.style.pointerEvents = 'none';
                        }
                    }
                    
                    // Reactivate the confirm motives button
                    const confirmMotivesButton = document.getElementById('confirm-motives');
                    if (confirmMotivesButton) {
                        confirmMotivesButton.disabled = false;
                    }
                }
                
                // Handle dynamic card management when motives change after confirmation
                handleMotiveChangesAfterConfirmation();
                
                // Update footer counter when motives change
                updateFooterCounter();
            }
        });
    }

    if (motiveSelectorInput && motiveOptionsList) {
        motiveSelectorInput.addEventListener('click', () => {
            const isDisplayed = motiveOptionsList.style.display === 'block';
            const willBeOpen = !isDisplayed;
            motiveOptionsList.style.display = willBeOpen ? 'block' : 'none';
            
            // Agregar/quitar clase open para rotación del chevron
            if (willBeOpen) {
                motiveSelectorInput.classList.add('open');
            } else {
                motiveSelectorInput.classList.remove('open');
            }
        });

        document.addEventListener('click', (e) => {
            if (!motiveSelectorInput.contains(e.target) && !motiveOptionsList.contains(e.target)) {
                motiveOptionsList.style.display = 'none';
                motiveSelectorInput.classList.remove('open'); // Quitar clase open al cerrar
            }
        });

        const motiveInputs = document.querySelectorAll('input[name="motivos"]');
        motiveInputs.forEach(checkbox => {
            checkbox.addEventListener('change', updateTags);
        });

        new ResizeObserver(updateTags).observe(tagsContainer.parentElement);
        updateTags();
    }

    // Define card elements at this scope level for use across functions
    const opportunityPurchaseCard = document.getElementById('opportunity-purchase-card');
    const justificationCard = document.getElementById('justification-card');
    const correctionOrderCard = document.getElementById('correction-order-card');
    const documentationCard = document.getElementById('documentation-card');
    
    // Define other elements
    const motiveCheckboxes = document.querySelectorAll('input[name="motivos"]');
    const createProjectionsButton = document.querySelector('.footer-actions .button.primary');
    const justifiedCountSpan = document.getElementById('justified-count');
    
    // --- Opportunity Purchase Card Logic ---
    const otherConditionCheckbox = document.getElementById('opp9');
    const otherConditionInput = document.getElementById('other-condition-text');
    const otherConditionContainer = document.querySelector('.other-condition-input');
    
    if (otherConditionCheckbox && otherConditionInput && otherConditionContainer) {
        otherConditionCheckbox.addEventListener('change', () => {
            if (otherConditionCheckbox.checked) {
                otherConditionInput.disabled = false;
                otherConditionContainer.classList.add('enabled');
                // No auto-focus, let user click to focus
            } else {
                otherConditionInput.disabled = true;
                otherConditionContainer.classList.remove('enabled');
                otherConditionInput.value = '';
                // Limpiar error del campo de texto completamente
                otherConditionContainer.classList.remove('error');
            }
            
            // Clear error state when user makes a selection
            if (otherConditionCheckbox.checked) {
                const opportunitySection = document.querySelector('#opportunity-purchase-card .justification-section');
                if (opportunitySection) {
                    opportunitySection.classList.remove('error');
                    
                    // Clean up inline styles
                    const allCheckboxes = document.querySelectorAll('#opportunity-purchase-card input[type="checkbox"]');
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
                    
                    // Clear other condition field error
                    const otherConditionContainer = document.querySelector('.other-condition-input');
                    if (otherConditionContainer) {
                        otherConditionContainer.classList.remove('error');
                    }
                }
            }
            
            // Reactivate button if this was previously confirmed
            if (opportunityPurchaseCard && opportunityPurchaseCard.classList.contains('confirmed')) {
                reactivateButtons(0);
            }
        });
        
        // Event listener para limpiar error cuando se escribe en el input
        otherConditionInput.addEventListener('input', () => {
            // Limpiar error del campo de texto cuando se escribe
            otherConditionContainer.classList.remove('error');
        });
    }

    // --- Justification Card Logic ---
    const confirmMotivesButton = document.getElementById('confirm-motives');

    if (confirmMotivesButton && opportunityPurchaseCard && justificationCard && correctionOrderCard) {
        confirmMotivesButton.addEventListener('click', () => {
            // Check current state of cards to determine scroll behavior
            const opportunityWasVisible = !opportunityPurchaseCard.classList.contains('hidden');
            const justificationWasVisible = !justificationCard.classList.contains('hidden');
            const correctionWasVisible = !correctionOrderCard.classList.contains('hidden');
            const documentationWasVisible = documentationCard && !documentationCard.classList.contains('hidden');
            
            // Remove semi-transparent class AND inline styles from ALL existing modules when confirming new motives
            // This ensures all previously confirmed modules return to 100% opacity immediately
            removeSemiTransparent(opportunityPurchaseCard);
            removeSemiTransparent(justificationCard);
            removeSemiTransparent(correctionOrderCard);
            removeSemiTransparent(documentationCard);
            
            // Check which motives are selected
            const opportunityCheckbox = document.getElementById('motivo1');
            const correccionOrdenesCheckbox = document.getElementById('motivo2');
            const isOpportunitySelected = opportunityCheckbox && opportunityCheckbox.checked;
            const isCorreccionOrdenesSelected = correccionOrdenesCheckbox && correccionOrdenesCheckbox.checked;
            
            // Check if there are other motives selected besides correction and opportunity
            const allMotiveCheckboxes = document.querySelectorAll('input[name="motivos"]');
            const otherMotivesSelected = Array.from(allMotiveCheckboxes).some(checkbox => 
                checkbox.checked && checkbox.id !== 'motivo2' && checkbox.id !== 'motivo1'
            );
            
            let scrollTarget = null;
            
            // Don't restore all cards at once - maintain sequential loading
            
            // Sequential loading: Always show only the FIRST card in the sequence
            // Priority order: Opportunity Purchase > Justification > Correction
            if (isOpportunitySelected) {
                // Show opportunity purchase card first if selected - this is the start of sequence
                // Check if it was previously hidden and restore it
                const wasOpportunityHidden = opportunityPurchaseCard.classList.contains('hidden');
                if (wasOpportunityHidden) {
                    console.log('Restoring opportunity purchase card in sequential order');
                }
                
                opportunityPurchaseCard.classList.remove('hidden', 'semi-transparent');
                removeSemiTransparent(opportunityPurchaseCard);
                opportunityPurchaseCard.style.display = 'block';
                opportunityPurchaseCard.style.visibility = 'visible';
                
                if (!opportunityWasVisible || wasOpportunityHidden) {
                    scrollTarget = opportunityPurchaseCard;
                }
            } else if (otherMotivesSelected) {
                // If other motives selected but NO opportunity purchase: show justification first
                // (correction will be shown later when justification is completed)
                const wasJustificationHidden = justificationCard.classList.contains('hidden');
                if (wasJustificationHidden) {
                    console.log('Restoring justification card in sequential order');
                }
                
                justificationCard.classList.remove('hidden', 'semi-transparent');
                removeSemiTransparent(justificationCard);
                justificationCard.style.display = 'block';
                justificationCard.style.visibility = 'visible';
                
                if (!scrollTarget && (!justificationWasVisible || wasJustificationHidden)) {
                    scrollTarget = justificationCard;
                }
            } else if (isCorreccionOrdenesSelected && !otherMotivesSelected) {
                // If ONLY correction motive: show correction card directly
                const wasCorrectionHidden = correctionOrderCard.classList.contains('hidden');
                if (wasCorrectionHidden) {
                    console.log('Restoring correction card in sequential order');
                }
                
                correctionOrderCard.classList.remove('hidden', 'semi-transparent');
                removeSemiTransparent(correctionOrderCard);
                correctionOrderCard.style.display = 'block';
                correctionOrderCard.style.visibility = 'visible';
                
                if (!scrollTarget && (!correctionWasVisible || wasCorrectionHidden)) {
                    scrollTarget = correctionOrderCard;
                }
            }
            
            // Note: Opportunity Purchase card is shown above and its confirmation handles showing justification
            
            // Intelligent scroll behavior
            setTimeout(() => {
                const navbarHeight = document.querySelector('.navbar').offsetHeight || 64;
                
                if (scrollTarget) {
                    // New card appeared - scroll to the new card
                    const cardRect = scrollTarget.getBoundingClientRect();
                    const targetPosition = window.pageYOffset + cardRect.top - navbarHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                } else {
                    // No new cards (only motives were removed) - scroll to bottom (footer area)
                    const footer = document.querySelector('.footer-actions');
                    if (footer) {
                        const footerRect = footer.getBoundingClientRect();
                        const targetPosition = window.pageYOffset + footerRect.top - navbarHeight - 100;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    } else {
                        // Fallback: scroll to bottom of page
                        window.scrollTo({
                            top: document.body.scrollHeight,
                            behavior: 'smooth'
                        });
                    }
                }
            }, 100);
            
            // Disable the confirm button after processing
            confirmMotivesButton.disabled = true;
        });
    }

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

    // --- Opportunity Purchase Confirmation Logic ---
    const confirmOpportunityPurchaseButton = document.getElementById('confirm-opportunity-purchase');
    
    // Function to validate opportunity purchase selections
    function validateOpportunityPurchase() {
        const oppCheckboxes = document.querySelectorAll('#opportunity-purchase-card input[type="checkbox"]');
        const opportunitySection = document.querySelector('#opportunity-purchase-card .justification-section');
        const otherConditionCheckbox = document.getElementById('opp9');
        const otherConditionInput = document.getElementById('other-condition-text');
        const otherConditionContainer = document.querySelector('.other-condition-input');
        const confirmBtn = document.getElementById('confirm-opportunity-purchase');
        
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
                    const errorCheckboxes = document.querySelectorAll('#opportunity-purchase-card input[type="checkbox"]');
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
                const allCheckboxes = document.querySelectorAll('#opportunity-purchase-card input[type="checkbox"]');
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
    
    // No need for button state management function - button stays enabled by default
    
    // Add listeners to opportunity purchase checkboxes
    const oppCheckboxes = document.querySelectorAll('#opportunity-purchase-card input[type="checkbox"]');
    const confirmBtn = document.getElementById('confirm-opportunity-purchase');
    
    oppCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const anySelected = Array.from(oppCheckboxes).some(cb => cb.checked);
            
            if (anySelected) {
                // Clear error state when user makes a selection
                const opportunitySection = document.querySelector('#opportunity-purchase-card .justification-section');
                if (opportunitySection) {
                    opportunitySection.classList.remove('error');
                    
                    // Clean up inline styles
                    const allCheckboxes = document.querySelectorAll('#opportunity-purchase-card input[type="checkbox"]');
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
                    const otherConditionCheckbox = document.getElementById('opp9');
                    if (!otherConditionCheckbox?.checked) {
                        const otherConditionContainer = document.querySelector('.other-condition-input');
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
                const opportunitySection = document.querySelector('#opportunity-purchase-card .justification-section');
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
            
            // Reactivate button if this was previously confirmed
            if (opportunityPurchaseCard && opportunityPurchaseCard.classList.contains('confirmed')) {
                reactivateButtons(0); // Opportunity purchase is the first step
            }
        });
    });
    
    // Button starts enabled by default, no initialization needed
    
    if (confirmOpportunityPurchaseButton && opportunityPurchaseCard) {
        confirmOpportunityPurchaseButton.addEventListener('click', () => {
            // Validate before proceeding
            if (!validateOpportunityPurchase()) {
                // Keep button enabled to allow retry after error
                return; // Stop if validation fails
            }
            
            // Process card with spinner, then execute confirmation logic
            processCardWithSpinner(opportunityPurchaseCard, () => {
                // Mark opportunity purchase card as confirmed
                opportunityPurchaseCard.classList.add('confirmed');
                
                // Disable button only after successful confirmation
                confirmOpportunityPurchaseButton.disabled = true;
                
                // Always show justification card (Condiciones y riesgos de la proyección) after opportunity purchase
                // This maintains sequential loading - only show the next card in sequence
                console.log('Showing justification card after opportunity confirmation');
                justificationCard.classList.remove('hidden', 'semi-transparent');
                removeSemiTransparent(justificationCard);
                justificationCard.style.display = 'block';
                justificationCard.style.visibility = 'visible';
                const scrollTarget = justificationCard;
                
                // Update footer counter
                updateFooterCounter();
                
                // Scroll to next card
                if (scrollTarget) {
                    setTimeout(() => {
                        const navbarHeight = document.querySelector('.navbar').offsetHeight || 64;
                        const cardRect = scrollTarget.getBoundingClientRect();
                        const targetPosition = window.pageYOffset + cardRect.top - navbarHeight - 20;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }, 100);
                }
            });
        });
    }
    


    // --- Character Counter for Textareas ---
    const textareas = document.querySelectorAll('.textarea-container textarea');
    textareas.forEach(textarea => {
        const counter = textarea.parentElement.querySelector('.char-counter');
        
        function updateHeight() {
            // Reset height to calculate actual content height
            textarea.style.height = 'auto';
            const scrollHeight = textarea.scrollHeight;
            
            // Always maintain minimum 48px for single line content
            if (scrollHeight <= 48) {
                textarea.style.height = '48px';
                textarea.classList.remove('content-overflow');
                return;
            }
            
            if (document.activeElement === textarea) {
                // During focus: always auto-grow (but minimum 48px)
                textarea.style.height = scrollHeight + 'px';
                textarea.classList.remove('content-overflow');
            } else {
                // When idle: check if content exceeds 176px
                if (scrollHeight > 176) {
                    textarea.style.height = '176px';
                    textarea.classList.add('content-overflow');
                } else {
                    textarea.style.height = scrollHeight + 'px';
                    textarea.classList.remove('content-overflow');
                }
            }
        }

        textarea.addEventListener('input', () => {
            const currentLength = textarea.value.length;
            if (counter) {
                counter.textContent = `${currentLength}/${textarea.maxLength}`;
            }
            updateHeight();
        });

        textarea.addEventListener('focus', () => {
            updateHeight();
        });

        textarea.addEventListener('blur', () => {
            updateHeight();
        });

        // Initial height calculation
        updateHeight();
    });

    // --- Footer Logic ---
    const confirmJustificationButton = document.getElementById('confirm-justification');
    const confirmCorrectionButton = document.getElementById('confirm-correction');
    const requiredTextareas = document.querySelectorAll('textarea[required]');

    // Function to validate all textareas
    function validateTextareas() {
        let allValid = true;
        
        requiredTextareas.forEach(textarea => {
            const section = textarea.closest('.justification-section');
            if (textarea.value.trim() === '') {
                section.classList.add('error');
                allValid = false;
            } else {
                section.classList.remove('error');
            }
        });

        return allValid;
    }

    // Function to validate only justification card textareas (not correction card)
    function validateJustificationTextareas() {
        let allValid = true;
        const justificationTextareas = document.querySelectorAll('#justification-card textarea[required]');
        
        justificationTextareas.forEach(textarea => {
            const section = textarea.closest('.justification-section');
            if (textarea.value.trim() === '') {
                section.classList.add('error');
                allValid = false;
            } else {
                section.classList.remove('error');
            }
        });

        return allValid;
    }

    if (confirmJustificationButton) {
         confirmJustificationButton.addEventListener('click', () => {
            // Check if "Corrección órdenes de compra automáticas" is selected to determine if we need correction card
            const correccionCheckbox = document.getElementById('motivo2');
            const needsCorrection = correccionCheckbox && correccionCheckbox.checked;
            
            if (needsCorrection) {
                // Validate only the justification card textareas (not correction card)
                if (validateJustificationTextareas()) {
                    // Process card with spinner, then execute confirmation logic
                    processCardWithSpinner(justificationCard, () => {
                        // Mark justification card as confirmed
                        justificationCard.classList.add('confirmed');
                        
                        // Show correction card
                        const correctionCard = document.getElementById('correction-order-card');
                        if (correctionCard) {
                            console.log('Showing correction card after justification confirmation');
                            correctionCard.classList.remove('hidden', 'semi-transparent');
                            removeSemiTransparent(correctionCard);
                            correctionCard.style.display = 'block';
                            correctionCard.style.visibility = 'visible';
                            
                            // Disable this button
                            confirmJustificationButton.disabled = true;
                            
                            // Update footer counter
                            updateFooterCounter();
                            
                            // Scroll to correction card
                            setTimeout(() => {
                                const navbarHeight = document.querySelector('.navbar').offsetHeight || 64;
                                const cardRect = correctionCard.getBoundingClientRect();
                                const targetPosition = window.pageYOffset + cardRect.top - navbarHeight - 20;
                                
                                window.scrollTo({
                                    top: targetPosition,
                                    behavior: 'smooth'
                                });
                            }, 100);
                        }
                    });
                }
            } else {
                // Standard flow: validate and show documentation
                if (validateJustificationTextareas()) {
                    // Process card with spinner, then execute confirmation logic
                    processCardWithSpinner(justificationCard, () => {
                        // Mark justification card as confirmed
                        justificationCard.classList.add('confirmed');
                        
                        // Show documentation card
                        if (documentationCard) {
                            console.log('Showing documentation card after justification confirmation (no correction needed)');
                            documentationCard.classList.remove('hidden', 'semi-transparent');
                            removeSemiTransparent(documentationCard);
                            documentationCard.style.display = 'block';
                            documentationCard.style.visibility = 'visible';
                            
                            // Disable this button
                            confirmJustificationButton.disabled = true;
                            
                            // Update footer counter
                            updateFooterCounter();
                            
                            // Scroll to documentation card
                            setTimeout(() => {
                                const navbarHeight = document.querySelector('.navbar').offsetHeight || 64;
                                const cardRect = documentationCard.getBoundingClientRect();
                                const targetPosition = window.pageYOffset + cardRect.top - navbarHeight - 20;
                                
                                window.scrollTo({
                                    top: targetPosition,
                                    behavior: 'smooth'
                                });
                            }, 100);
                        }
                    });
                }
            }
        });
    }

    if (confirmCorrectionButton) {
         confirmCorrectionButton.addEventListener('click', () => {
            // Validate only the correction textarea, not all textareas
            const correctionTextarea = document.getElementById('correction-justification');
            const isValid = correctionTextarea && correctionTextarea.value.trim() !== '';
            
            if (isValid) {
                // Clear any error states
                const correctionSection = correctionTextarea.closest('.justification-section');
                if (correctionSection) {
                    correctionSection.classList.remove('error');
                }
                // Process card with spinner, then execute confirmation logic
                processCardWithSpinner(correctionOrderCard, () => {
                    // Mark correction card as confirmed
                    correctionOrderCard.classList.add('confirmed');
                    
                    // Show documentation card after correction confirmation
                    if (documentationCard) {
                        console.log('Showing documentation card after correction confirmation');
                        documentationCard.classList.remove('hidden', 'semi-transparent');
                        removeSemiTransparent(documentationCard);
                        documentationCard.style.display = 'block';
                        documentationCard.style.visibility = 'visible';
                        
                        // Disable this button
                        confirmCorrectionButton.disabled = true;
                        
                        // Update footer counter
                        updateFooterCounter();
                        
                        // Scroll to documentation card
                        setTimeout(() => {
                            const navbarHeight = document.querySelector('.navbar').offsetHeight || 64;
                            const cardRect = documentationCard.getBoundingClientRect();
                            const targetPosition = window.pageYOffset + cardRect.top - navbarHeight - 20;
                            
                            window.scrollTo({
                                top: targetPosition,
                                behavior: 'smooth'
                            });
                        }, 100);
                    }
                });
            } else {
                // Show error state for correction textarea
                const correctionSection = correctionTextarea.closest('.justification-section');
                if (correctionSection) {
                    correctionSection.classList.add('error');
                }
            }
        });
    }

    // --- Documentation Card Logic ---
    const analysisLinkInput = document.getElementById('analysis-link');
    const inputContainer = analysisLinkInput ? analysisLinkInput.closest('.input-container') : null;
    
    // Function to validate URL
    function isValidURL(string) {
        try {
            const url = new URL(string);
            return url.protocol === "http:" || url.protocol === "https:";
        } catch (_) {
            return false;
        }
    }
    
    // Real-time validation for analysis link
    if (analysisLinkInput && inputContainer) {
        analysisLinkInput.addEventListener('input', () => {
            const value = analysisLinkInput.value.trim();
            
            if (value === '') {
                // Remove all states when empty and disable final button
                inputContainer.classList.remove('error', 'valid-link');
                updateFooterCounter();
            } else if (!isValidURL(value)) {
                // Show error for invalid URL, hide caution, disable final button
                inputContainer.classList.add('error');
                inputContainer.classList.remove('valid-link');
                updateFooterCounter();
            } else {
                // Show caution for valid URL, hide error, enable final button
                inputContainer.classList.remove('error');
                inputContainer.classList.add('valid-link');
                updateFooterCounter();
            }
        });
    }
    

    if (requiredTextareas.length > 0) {
        requiredTextareas.forEach(textarea => {
            textarea.addEventListener('input', () => {
                if (textarea.value.trim() !== '') {
                    textarea.closest('.justification-section').classList.remove('error');
                }
            });
        });
    }

    // Function to reactivate buttons when previous steps are modified
    function reactivateButtons(fromStep) {
        if (fromStep <= 0) {
            // Reset from opportunity purchase step - reactivate opportunity button and reset footer
            if (confirmOpportunityPurchaseButton) confirmOpportunityPurchaseButton.disabled = false;
            
            // Remove confirmed state from opportunity purchase card
            if (opportunityPurchaseCard) opportunityPurchaseCard.classList.remove('confirmed');
            
            // Reset footer since opportunity purchase needs to be reconfirmed
            updateFooterCounter();
        } else if (fromStep <= 1) {
            // Reset from justification step - reactivate justification button and reset footer
            const confirmJustificationButton = document.getElementById('confirm-justification');
            if (confirmJustificationButton) confirmJustificationButton.disabled = false;
            
            // Remove confirmed state from justification card
            if (justificationCard) justificationCard.classList.remove('confirmed');
            
            // Reset footer since justification needs to be reconfirmed
            updateFooterCounter();
        } else if (fromStep <= 2) {
            // Reset from correction step - reactivate correction button and reset footer
            const confirmCorrectionButton = document.getElementById('confirm-correction');
            if (confirmCorrectionButton) confirmCorrectionButton.disabled = false;
            
            // Remove confirmed state from correction card
            if (correctionOrderCard) correctionOrderCard.classList.remove('confirmed');
            
            // Reset footer since correction needs to be reconfirmed
            updateFooterCounter();
        }
    }

    // Add listeners to justification textareas to reactivate button when modified
    const justificationTextareas = document.querySelectorAll('#justification-card textarea[required]');
    justificationTextareas.forEach(textarea => {
        textarea.addEventListener('input', () => {
            reactivateButtons(1);
        });
    });

    // Add listeners to justification checkboxes to reactivate button when modified  
    const justificationCheckboxes = document.querySelectorAll('#justification-card input[type="checkbox"]');
    justificationCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            reactivateButtons(1);
        });
    });

    // Add listeners to correction textareas to reactivate button when modified
    const correctionTextareas = document.querySelectorAll('#correction-order-card textarea[required]');
    correctionTextareas.forEach(textarea => {
        textarea.addEventListener('input', () => {
            reactivateButtons(2);
        });
    });

    // Add listeners to correction checkboxes to reactivate button when modified
    const correctionCheckboxes = document.querySelectorAll('#correction-order-card input[type="checkbox"]');
    correctionCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            reactivateButtons(2);
        });
    });

    // Add listener to opportunity input to reactivate button when modified and clear errors
    const opportunityInput = document.getElementById('other-condition-text');
    if (opportunityInput) {
        opportunityInput.addEventListener('input', () => {
            // Clear error state when user starts typing
            const otherConditionContainer = document.querySelector('.other-condition-input');
            if (otherConditionContainer && otherConditionContainer.classList.contains('error')) {
                if (opportunityInput.value.trim() !== '') {
                    otherConditionContainer.classList.remove('error');
                }
            }
            
            // Only reactivate if this was previously confirmed
            if (opportunityPurchaseCard && opportunityPurchaseCard.classList.contains('confirmed')) {
                reactivateButtons(0);
            }
        });
    }


    
    // Function to handle motive changes after confirmation
    function handleMotiveChangesAfterConfirmation() {
        const opportunityPurchaseCard = document.getElementById('opportunity-purchase-card');
        const justificationCard = document.getElementById('justification-card');
        const correctionOrderCard = document.getElementById('correction-order-card');
        const documentationCard = document.getElementById('documentation-card');
        const confirmMotivesButton = document.getElementById('confirm-motives');
        
        // Check what motives are currently selected
        const motiveInputs = document.querySelectorAll('input[name="motivos"]');
        const selectedOptions = Array.from(motiveInputs).filter(cb => cb.checked);
        const selectedValues = selectedOptions.map(option => option.value);
        const hasOpportunityPurchase = selectedValues.includes('Compra de oportunidad');
        const hasCorrectionMotive = selectedValues.includes('Corrección órdenes de compra automáticas');
        const hasOtherMotives = selectedValues.some(value => 
            value !== 'Corrección órdenes de compra automáticas' && 
            value !== 'Compra de oportunidad'
        );
        
        // Check if any cards were previously shown (meaning user had confirmed before)
        const wasAnyCardVisible = (opportunityPurchaseCard && !opportunityPurchaseCard.classList.contains('hidden')) ||
                                 (justificationCard && !justificationCard.classList.contains('hidden')) ||
                                 (correctionOrderCard && !correctionOrderCard.classList.contains('hidden')) ||
                                 (documentationCard && !documentationCard.classList.contains('hidden'));
        
        // This function now only handles resetting individual card buttons when needed
        // The main reconfirmation logic is handled in updateTagsInternal
        
        // Reset individual card confirmation buttons if their motives were removed
        const confirmOpportunityPurchaseButton = document.getElementById('confirm-opportunity-purchase');
        const confirmJustificationButton = document.getElementById('confirm-justification');
        const confirmCorrectionButton = document.getElementById('confirm-correction');
        
        if (!hasOpportunityPurchase && opportunityPurchaseCard && opportunityPurchaseCard.classList.contains('confirmed')) {
            if (confirmOpportunityPurchaseButton) confirmOpportunityPurchaseButton.disabled = false;
            opportunityPurchaseCard.classList.remove('confirmed');
        }
        
        if (!hasCorrectionMotive && correctionOrderCard && correctionOrderCard.classList.contains('confirmed')) {
            if (confirmCorrectionButton) confirmCorrectionButton.disabled = false;
            correctionOrderCard.classList.remove('confirmed');
        }
        
        if (!(hasOpportunityPurchase || hasOtherMotives) && justificationCard && justificationCard.classList.contains('confirmed')) {
            if (confirmJustificationButton) confirmJustificationButton.disabled = false;
            justificationCard.classList.remove('confirmed');
        }
    }

    // Function to update footer counter based on visible cards
    function updateFooterCounter() {
        const justifiedCountSpan = document.getElementById('justified-count');
        const totalCountSpan = document.getElementById('total-count');
        const createProjectionsButton = document.querySelector('.footer-actions .button.primary');
        
        if (!justifiedCountSpan || !totalCountSpan) return;
        
        const opportunityPurchaseCard = document.getElementById('opportunity-purchase-card');
        const justificationCard = document.getElementById('justification-card');
        const correctionOrderCard = document.getElementById('correction-order-card');
        const documentationCard = document.getElementById('documentation-card');
        
        // Always show "X de 1" since we're justifying 1 projection
        totalCountSpan.textContent = "1";
        
        // Check if the projection is fully justified
        let isProjectionJustified = false;
        
        // Get visible cards that need to be completed
        const visibleCards = [];
        if (opportunityPurchaseCard && !opportunityPurchaseCard.classList.contains('hidden')) {
            visibleCards.push({
                element: opportunityPurchaseCard,
                isCompleted: opportunityPurchaseCard.classList.contains('confirmed')
            });
        }
        
        if (justificationCard && !justificationCard.classList.contains('hidden')) {
            visibleCards.push({
                element: justificationCard,
                isCompleted: justificationCard.classList.contains('confirmed')
            });
        }
        
        if (correctionOrderCard && !correctionOrderCard.classList.contains('hidden')) {
            visibleCards.push({
                element: correctionOrderCard,
                isCompleted: correctionOrderCard.classList.contains('confirmed')
            });
        }
        
        if (documentationCard && !documentationCard.classList.contains('hidden')) {
            const analysisLinkInput = document.getElementById('analysis-link');
            const hasValidLink = analysisLinkInput && analysisLinkInput.value.trim() && isValidURL(analysisLinkInput.value.trim());
            
            visibleCards.push({
                element: documentationCard,
                isCompleted: hasValidLink
            });
        }
        
        // If no cards are visible, projection is not justified
        if (visibleCards.length === 0) {
            isProjectionJustified = false;
        } else {
            // All visible cards must be completed for the projection to be justified
            isProjectionJustified = visibleCards.every(card => card.isCompleted);
        }
        
        // Update counter display
        const justifiedCount = isProjectionJustified ? 1 : 0;
        justifiedCountSpan.textContent = justifiedCount;
        
        // Update singular/plural text
        const justifiedTextSpan = document.getElementById('justified-text');
        const totalSpan = document.getElementById('total-count');
        const total = parseInt(totalSpan?.textContent || '1');
        if (justifiedTextSpan) {
            justifiedTextSpan.textContent = total === 1 ? 'justificada' : 'justificadas';
        }
        
        // Enable/disable create projections button
        if (createProjectionsButton) {
            createProjectionsButton.disabled = !isProjectionJustified;
            
            // Add event listener for the dimmer when button is enabled
            if (isProjectionJustified) {
                // Remove any existing event listeners to avoid duplicates
                createProjectionsButton.removeEventListener('click', handleCreateProjection);
                createProjectionsButton.addEventListener('click', handleCreateProjection);
            }
        }
    }
});

// Function to handle create projection button click
function handleCreateProjection() {
    // Guardar información del formulario de proyección de compra en sessionStorage
    const urlParams = new URLSearchParams(window.location.search);
    const productsCount = parseInt(urlParams.get('products')) || 1;
    
    // Crear array de SKUs basado en la cantidad real de productos
    const purchaseSKUs = [];
    for (let i = 1; i <= productsCount; i++) {
        purchaseSKUs.push(`purchase_${i}`);
    }
    
    // Guardar en sessionStorage para que congrats.html pueda detectarlo
    sessionStorage.setItem('modificationTracker', JSON.stringify({
        forecast: [],
        purchase: purchaseSKUs, // SKUs reales modificados
        supplier: [],
        leadtime: []
    }));
    
    console.log(`💾 Datos del formulario de proyección de compra guardados en sessionStorage: ${productsCount} productos`);
    console.log('📊 SKUs purchase:', purchaseSKUs);
    
    // Mostrar el dimmer
    showCongratsDimmer();
}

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

// Setup suggested link tooltip functionality for original form
function setupSuggestedLinkOriginal() {
    const analysisLinkInput = document.getElementById('analysis-link');
    
    if (analysisLinkInput) {
        const SUGGESTED_LINK = 'https://docs.google.com/spreadsheets/d/1EKEshPd2JulvQ8csoPdtCmPOpYgMJ3EoeDoLRA0wHa0/edit?gid=970199002#gid=970199002';
        
        // Create tooltip
        const inputContainer = analysisLinkInput.parentElement;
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
        analysisLinkInput.addEventListener('focus', () => {
            if (analysisLinkInput.value.trim() === '') {
                tooltip.classList.add('show');
                console.log('💡 Tooltip mostrado - campo vacío');
            }
        });
        
        // Hide tooltip on blur
        analysisLinkInput.addEventListener('blur', (e) => {
            // Small delay to allow click on tooltip
            setTimeout(() => {
                if (!tooltip.contains(e.relatedTarget)) {
                    tooltip.classList.remove('show');
                }
            }, 150);
        });
        
        // Hide tooltip when user starts typing
        analysisLinkInput.addEventListener('input', () => {
            if (analysisLinkInput.value.trim() !== '') {
                tooltip.classList.remove('show');
            }
        });
        
        // Click handler for tooltip link
        const tooltipLink = tooltip.querySelector('.tooltip-link');
        tooltipLink.addEventListener('click', (e) => {
            e.preventDefault();
            const link = e.target.getAttribute('data-link');
            
            // Fill input with suggested link
            analysisLinkInput.value = link;
            analysisLinkInput.dispatchEvent(new Event('input', { bubbles: true }));
            
            // Hide tooltip
            tooltip.classList.remove('show');
            
            // Focus input to show validation
            analysisLinkInput.focus();
            
            console.log('✅ Link sugerido aplicado desde tooltip');
        });
    }
}

// Setup cancel modal functionality for original form
function setupCancelModal() {
    const cancelButton = document.querySelector('.footer-actions .button.secondary');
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

    console.log('✅ Modal de cancelación inicializado en formulario original');
}

console.log('📋 Script.js cargado completamente'); 
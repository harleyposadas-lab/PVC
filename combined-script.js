document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Combined form initialized...');

    // --- Update Variable Pills Function ---
    function updateVariablePills() {
        console.log('🏷️ Actualizando pills para formulario combinado...');
        
        const pillsContainer = document.querySelector('.pills');
        if (!pillsContainer) {
            console.log('❌ No se encontró el contenedor .pills');
            return;
        }
        
        // Limpiar pills existentes
        const existingPills = pillsContainer.querySelectorAll('.pill');
        console.log('🗑️ Eliminando pills existentes:', existingPills.length);
        existingPills.forEach(pill => pill.remove());
        
        // Para el formulario combinado, mostrar ambos tipos de pills
        const pills = [
            'FORECAST',
            'COMPRA SUGERIDA'
        ];
        
        // Crear y agregar los pills
        pills.forEach(pillText => {
            const pill = document.createElement('span');
            pill.className = 'pill';
            pill.textContent = pillText;
            pillsContainer.appendChild(pill);
            console.log('✅ Pill agregado:', pillText);
        });
    }

    // --- Motive Selector ---
    const motiveSelectorInput = document.getElementById('combined-motive-selector-input');
    const motiveOptionsList = document.getElementById('combined-motive-options-list');
    const tagsContainer = document.querySelector('.motive-selector .tags');

    function getShortenedText(text) {
        // Get the number of selected motives
        const motiveInputs = document.querySelectorAll('input[name="combined-motivos"]');
        const selectedCount = Array.from(motiveInputs).filter(cb => cb.checked).length;
        
        // Only truncate if there are 2 motives selected
        if (selectedCount === 2) {
            if (text === 'Compra de productos con aging con incremento de ventas') {
                return 'Compra de productos con aging con incr...';
            }
            if (text === 'Compra de oportunidad con incremento en las ventas') {
                return 'Compra de oportunidad con incr...';
            }
        }
        
        // Return full text for single selection or other cases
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
        const allMotives = document.querySelectorAll('input[name="combined-motivos"]');
        const currentSelected = Array.from(allMotives).filter(cb => cb.checked).map(cb => cb.value);
        
        // Calculate what will remain after removing this motive
        const remainingMotives = currentSelected.filter(value => value !== removedMotiveValue);
        console.log('Remaining motives after removal:', remainingMotives);
        
        // Determine what cards should remain visible
        const hasOpportunityPurchase = remainingMotives.includes('Compra de oportunidad con incremento en las ventas');
        const hasCorrectionMotive = remainingMotives.includes('Compra de productos con aging con incremento de ventas');
        
        console.log('Cards that should remain:', {
            opportunity: hasOpportunityPurchase,
            correction: hasCorrectionMotive
        });
        
        // Get card elements
        const opportunityPurchaseCard = document.getElementById('combined-opportunity-card');
        const conditionsCard = document.getElementById('combined-conditions-card');
        const documentationCard = document.getElementById('combined-documentation-card');
        
        // Hide cards that are no longer needed
        if (!hasOpportunityPurchase && opportunityPurchaseCard && !opportunityPurchaseCard.classList.contains('hidden')) {
            console.log('Hiding opportunity card - motive removed');
            opportunityPurchaseCard.classList.add('hidden');
            opportunityPurchaseCard.classList.remove('confirmed');
            // Reactivate the opportunity button
            const confirmBtn = document.getElementById('confirm-combined-opportunity');
            if (confirmBtn) {
                confirmBtn.disabled = false;
            }
        }
        
        // Conditions card is shared between both motives, so only hide if no motives remain
        if (!hasOpportunityPurchase && !hasCorrectionMotive && conditionsCard && !conditionsCard.classList.contains('hidden')) {
            console.log('Hiding conditions card - no motives remain');
            conditionsCard.classList.add('hidden');
            conditionsCard.classList.remove('confirmed');
            // Reactivate the conditions button
            const confirmBtn = document.getElementById('confirm-combined-conditions');
            if (confirmBtn) {
                confirmBtn.disabled = false;
            }
        }
        
        // Documentation card is always shown when any card is visible, so hide if no cards remain
        const hasAnyVisibleCards = (hasOpportunityPurchase && opportunityPurchaseCard && !opportunityPurchaseCard.classList.contains('hidden')) ||
                                 (hasCorrectionMotive && conditionsCard && !conditionsCard.classList.contains('hidden'));
        
        if (!hasAnyVisibleCards && documentationCard && !documentationCard.classList.contains('hidden')) {
            console.log('Hiding documentation card - no cards remain');
            documentationCard.classList.add('hidden');
        }
        
        // Apply alpha 50% to cards that will remain visible
        let hasRemainingCards = false;
        
        if (hasOpportunityPurchase && opportunityPurchaseCard && !opportunityPurchaseCard.classList.contains('hidden')) {
            console.log('Applying alpha to opportunity card immediately');
            opportunityPurchaseCard.classList.add('semi-transparent');
            opportunityPurchaseCard.style.opacity = '0.5';
            opportunityPurchaseCard.style.pointerEvents = 'none';
            hasRemainingCards = true;
        }
        
        if ((hasOpportunityPurchase || hasCorrectionMotive) && conditionsCard && !conditionsCard.classList.contains('hidden')) {
            console.log('Applying alpha to conditions card immediately');
            conditionsCard.classList.add('semi-transparent');
            conditionsCard.style.opacity = '0.5';
            conditionsCard.style.pointerEvents = 'none';
            hasRemainingCards = true;
        }
        
        return hasRemainingCards;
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
                const hasRemainingCards = applyAlphaToRemainingCardsImmediately(optionValue);
                
                // Uncheck the checkbox
                targetCheckbox.checked = false;
                
                // Update tags and card visibility
                updateTags();
                updateCardVisibility();
                updateFooterCounter();
            }
        };
        
        tag.appendChild(text);
        tag.appendChild(closeBtn);
        return tag;
    }

    function createOverflowTagContent(option) {
        const content = document.createElement('div');
        content.className = 'overflow-tag-content';
        content.textContent = option.value;
        return content;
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
        const motiveInputs = document.querySelectorAll('input[name="combined-motivos"]');
        if (!tagsContainer || !motiveInputs) return;

        // Give the browser a moment to render the container if it was hidden
        requestAnimationFrame(() => {
            tagsContainer.innerHTML = '';
            const selectedOptions = Array.from(motiveInputs).filter(cb => cb.checked);
            
            // For combined form, always show all selected tags (max 2)
            // No need for overflow logic since there are only 2 possible motives
            selectedOptions.forEach(option => {
                tagsContainer.appendChild(createTagElement(option));
            });

            // Enable/disable confirm button based on selected motives
            const confirmMotivesButton = document.getElementById('confirm-combined-motives');
            if (confirmMotivesButton) {
                confirmMotivesButton.disabled = selectedOptions.length === 0;
            }
        });
    }

    function updateCardVisibility() {
        const motiveInputs = document.querySelectorAll('input[name="combined-motivos"]');
        const selectedMotives = Array.from(motiveInputs).filter(cb => cb.checked).map(cb => cb.value);
        
        console.log('Selected motives:', selectedMotives);
        
        // Determine which cards to show
        const hasOpportunityPurchase = selectedMotives.includes('Compra de oportunidad con incremento en las ventas');
        const hasCorrectionMotive = selectedMotives.includes('Compra de productos con aging con incremento de ventas');
        
        // Get card elements
        const opportunityPurchaseCard = document.getElementById('combined-opportunity-card');
        const conditionsCard = document.getElementById('combined-conditions-card');
        const documentationCard = document.getElementById('combined-documentation-card');
        
        // Hide all cards initially - they will be shown only after confirmation
        if (opportunityPurchaseCard) {
            opportunityPurchaseCard.classList.add('hidden');
        }
        
        if (conditionsCard) {
            conditionsCard.classList.add('hidden');
        }
        
        if (documentationCard) {
            documentationCard.classList.add('hidden');
        }
        
        updateFooterCounter();
    }

    function updateFooterCounter() {
        const justifiedCountSpan = document.getElementById('combined-justified-count');
        const totalCountSpan = document.getElementById('combined-total-count');
        const justifiedTextSpan = document.getElementById('combined-justified-text');
        const createButton = document.getElementById('combined-create-btn');
        
        if (!justifiedCountSpan || !totalCountSpan || !justifiedTextSpan || !createButton) return;
        
        // Always show "X de 1" since we're justifying 1 combined modification
        totalCountSpan.textContent = "1";
        
        // Check if the combined modification is fully justified
        let isCombinedModificationJustified = false;
        
        // Get visible cards that need to be completed
        const visibleCards = [];
        
        const opportunityCard = document.getElementById('combined-opportunity-card');
        if (opportunityCard && !opportunityCard.classList.contains('hidden')) {
            visibleCards.push({
                element: opportunityCard,
                isCompleted: opportunityCard.classList.contains('confirmed')
            });
        }
        
        const conditionsCard = document.getElementById('combined-conditions-card');
        if (conditionsCard && !conditionsCard.classList.contains('hidden')) {
            visibleCards.push({
                element: conditionsCard,
                isCompleted: conditionsCard.classList.contains('confirmed')
            });
        }
        
        const documentationCard = document.getElementById('combined-documentation-card');
        if (documentationCard && !documentationCard.classList.contains('hidden')) {
            const analysisLinkInput = document.getElementById('combined-analysis-link');
            const hasValidLink = analysisLinkInput && analysisLinkInput.value.trim() && isValidURL(analysisLinkInput.value.trim());
            
            visibleCards.push({
                element: documentationCard,
                isCompleted: hasValidLink
            });
        }
        
        // If no cards are visible, modification is not justified
        if (visibleCards.length === 0) {
            isCombinedModificationJustified = false;
        } else {
            // All visible cards must be completed for the modification to be justified
            isCombinedModificationJustified = visibleCards.every(card => card.isCompleted);
        }
        
        // Update counter display
        const justifiedCount = isCombinedModificationJustified ? 1 : 0;
        justifiedCountSpan.textContent = justifiedCount;
        
        // Update singular/plural text
        justifiedTextSpan.textContent = 'justificada';
        
        // Enable/disable create button
        if (createButton) {
            createButton.disabled = !isCombinedModificationJustified;
        }
    }

    // Initialize motive selector
    if (motiveSelectorInput && motiveOptionsList) {
        motiveSelectorInput.addEventListener('click', () => {
            const isDisplayed = motiveOptionsList.style.display === 'block';
            const willBeOpen = !isDisplayed;
            motiveOptionsList.style.display = willBeOpen ? 'block' : 'none';
            
            // Agregar/quitar clase open para rotación del chevron
            if (willBeOpen) {
                motiveSelectorInput.classList.add('open');
                
                // Apply semi-transparent to visible cards when dropdown opens
                const opportunityCard = document.getElementById('combined-opportunity-card');
                const conditionsCard = document.getElementById('combined-conditions-card');
                const documentationCard = document.getElementById('combined-documentation-card');
                
                if (opportunityCard && !opportunityCard.classList.contains('hidden')) {
                    opportunityCard.classList.add('semi-transparent');
                    opportunityCard.style.opacity = '0.5';
                    opportunityCard.style.pointerEvents = 'none';
                }
                
                if (conditionsCard && !conditionsCard.classList.contains('hidden')) {
                    conditionsCard.classList.add('semi-transparent');
                    conditionsCard.style.opacity = '0.5';
                    conditionsCard.style.pointerEvents = 'none';
                }
                
                if (documentationCard && !documentationCard.classList.contains('hidden')) {
                    documentationCard.classList.add('semi-transparent');
                    documentationCard.style.opacity = '0.5';
                    documentationCard.style.pointerEvents = 'none';
                }
            } else {
                motiveSelectorInput.classList.remove('open');
                
                // Remove semi-transparent from cards when dropdown closes
                const opportunityCard = document.getElementById('combined-opportunity-card');
                const conditionsCard = document.getElementById('combined-conditions-card');
                const documentationCard = document.getElementById('combined-documentation-card');
                
                if (opportunityCard) {
                    opportunityCard.classList.remove('semi-transparent');
                    opportunityCard.style.opacity = '';
                    opportunityCard.style.pointerEvents = '';
                }
                
                if (conditionsCard) {
                    conditionsCard.classList.remove('semi-transparent');
                    conditionsCard.style.opacity = '';
                    conditionsCard.style.pointerEvents = '';
                }
                
                if (documentationCard) {
                    documentationCard.classList.remove('semi-transparent');
                    documentationCard.style.opacity = '';
                    documentationCard.style.pointerEvents = '';
                }
            }
        });

        document.addEventListener('click', (e) => {
            if (!motiveSelectorInput.contains(e.target) && !motiveOptionsList.contains(e.target)) {
                motiveOptionsList.style.display = 'none';
                motiveSelectorInput.classList.remove('open');
                
                // Remove semi-transparent from cards when dropdown closes
                const opportunityCard = document.getElementById('combined-opportunity-card');
                const conditionsCard = document.getElementById('combined-conditions-card');
                const documentationCard = document.getElementById('combined-documentation-card');
                
                if (opportunityCard) {
                    opportunityCard.classList.remove('semi-transparent');
                    opportunityCard.style.opacity = '';
                    opportunityCard.style.pointerEvents = '';
                }
                
                if (conditionsCard) {
                    conditionsCard.classList.remove('semi-transparent');
                    conditionsCard.style.opacity = '';
                    conditionsCard.style.pointerEvents = '';
                }
                
                if (documentationCard) {
                    documentationCard.classList.remove('semi-transparent');
                    documentationCard.style.opacity = '';
                    documentationCard.style.pointerEvents = '';
                }
            }
        });

        const motiveInputs = document.querySelectorAll('input[name="combined-motivos"]');
        motiveInputs.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                updateTags();
                // No llamar updateCardVisibility aquí - las tarjetas se mostrarán solo después de confirmar
            });
        });

        if (tagsContainer && tagsContainer.parentElement) {
            new ResizeObserver(updateTags).observe(tagsContainer.parentElement);
        }
        updateTags();
    }

    // --- Opportunity Purchase Card Logic ---
    const otherConditionCheckbox = document.getElementById('comb-opp9');
    const otherConditionInput = document.getElementById('combined-other-condition-text');
    const otherConditionContainer = document.querySelector('.other-condition-input');
    
    // Function to validate opportunity purchase selections
    function validateOpportunityPurchase() {
        const oppCheckboxes = document.querySelectorAll('#combined-opportunity-card input[type="checkbox"]');
        const opportunitySection = document.querySelector('#combined-opportunity-card .justification-section');
        const otherConditionCheckbox = document.getElementById('comb-opp9');
        const otherConditionInput = document.getElementById('combined-other-condition-text');
        const otherConditionContainer = document.querySelector('.other-condition-input');
        const confirmBtn = document.getElementById('confirm-combined-opportunity');
        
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
                    const errorCheckboxes = document.querySelectorAll('#combined-opportunity-card input[type="checkbox"]');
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
                const allCheckboxes = document.querySelectorAll('#combined-opportunity-card input[type="checkbox"]');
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
                const opportunitySection = document.querySelector('#combined-opportunity-card .justification-section');
                if (opportunitySection) {
                    opportunitySection.classList.remove('error');
                    
                    // Clean up inline styles
                    const allCheckboxes = document.querySelectorAll('#combined-opportunity-card input[type="checkbox"]');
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
            const opportunityCard = document.getElementById('combined-opportunity-card');
            if (opportunityCard && opportunityCard.classList.contains('confirmed')) {
                // Reactivate the opportunity button
                const confirmBtn = document.getElementById('confirm-combined-opportunity');
                if (confirmBtn) {
                    confirmBtn.disabled = false;
                }
                opportunityCard.classList.remove('confirmed');
                updateFooterCounter();
            }
        });
        
        // Event listener para limpiar error cuando se escribe en el input
        otherConditionInput.addEventListener('input', () => {
            // Limpiar error del campo de texto cuando se escribe
            otherConditionContainer.classList.remove('error');
        });
    }
    
    // Add listeners to opportunity purchase checkboxes
    const oppCheckboxes = document.querySelectorAll('#combined-opportunity-card input[type="checkbox"]');
    const confirmBtn = document.getElementById('confirm-combined-opportunity');
    
    oppCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const anySelected = Array.from(oppCheckboxes).some(cb => cb.checked);
            
            if (anySelected) {
                // Clear error state when user makes a selection
                const opportunitySection = document.querySelector('#combined-opportunity-card .justification-section');
                if (opportunitySection) {
                    opportunitySection.classList.remove('error');
                    
                    // Clean up inline styles
                    const allCheckboxes = document.querySelectorAll('#combined-opportunity-card input[type="checkbox"]');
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
                    const otherConditionCheckbox = document.getElementById('comb-opp9');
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
                const opportunitySection = document.querySelector('#combined-opportunity-card .justification-section');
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
            const opportunityCard = document.getElementById('combined-opportunity-card');
            if (opportunityCard && opportunityCard.classList.contains('confirmed')) {
                // Reactivate the opportunity button
                const confirmBtn = document.getElementById('confirm-combined-opportunity');
                if (confirmBtn) {
                    confirmBtn.disabled = false;
                }
                opportunityCard.classList.remove('confirmed');
                updateFooterCounter();
            }
        });
    });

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

    // --- Confirm Buttons Logic ---
    const confirmMotivesButton = document.getElementById('confirm-combined-motives');
    const confirmOpportunityButton = document.getElementById('confirm-combined-opportunity');
    const confirmConditionsButton = document.getElementById('confirm-combined-conditions');
    
    if (confirmMotivesButton) {
        confirmMotivesButton.addEventListener('click', () => {
            const motiveInputs = document.querySelectorAll('input[name="combined-motivos"]');
            const selectedMotives = Array.from(motiveInputs).filter(cb => cb.checked).map(cb => cb.value);
            
            if (selectedMotives.length === 0) {
                alert('Por favor, selecciona al menos un motivo.');
                return;
            }
            
            // Keep the motive selector visible but disable the confirm button
            const confirmMotivesButton = document.getElementById('confirm-combined-motives');
            if (confirmMotivesButton) {
                confirmMotivesButton.disabled = true;
            }
            
            // Show appropriate cards based on selected motives AFTER confirmation
            const hasOpportunityPurchase = selectedMotives.includes('Compra de oportunidad con incremento en las ventas');
            const hasCorrectionMotive = selectedMotives.includes('Compra de productos con aging con incremento de ventas');
            
            // Get card elements
            const opportunityPurchaseCard = document.getElementById('combined-opportunity-card');
            const conditionsCard = document.getElementById('combined-conditions-card');
            const documentationCard = document.getElementById('combined-documentation-card');
            
            // Sequential loading: Show only the FIRST card in the sequence
            let scrollTarget = null;
            
            if (hasOpportunityPurchase && opportunityPurchaseCard) {
                // Show opportunity purchase card first if selected
                console.log('Showing opportunity purchase card in sequential order');
                opportunityPurchaseCard.classList.remove('hidden', 'semi-transparent');
                removeSemiTransparent(opportunityPurchaseCard);
                opportunityPurchaseCard.style.display = 'block';
                opportunityPurchaseCard.style.visibility = 'visible';
                scrollTarget = opportunityPurchaseCard;
            } else if (hasCorrectionMotive && conditionsCard) {
                // If only correction motive: show conditions card directly
                console.log('Showing conditions card in sequential order');
                conditionsCard.classList.remove('hidden', 'semi-transparent');
                removeSemiTransparent(conditionsCard);
                conditionsCard.style.display = 'block';
                conditionsCard.style.visibility = 'visible';
                scrollTarget = conditionsCard;
            }
            
            // Update footer counter
            updateFooterCounter();
            
            // Scroll to the first card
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
    }
    
    if (confirmOpportunityButton) {
        confirmOpportunityButton.addEventListener('click', () => {
            // Validate before proceeding
            if (!validateOpportunityPurchase()) {
                // Keep button enabled to allow retry after error
                return; // Stop if validation fails
            }
            
            const opportunityCard = document.getElementById('combined-opportunity-card');
            if (opportunityCard) {
                // Process card with spinner, then execute confirmation logic
                processCardWithSpinner(opportunityCard, () => {
                    // Mark opportunity purchase card as confirmed
                    opportunityCard.classList.add('confirmed');
                    
                    // Disable button only after successful confirmation
                    confirmOpportunityButton.disabled = true;
                    
                    // Always show conditions card after opportunity purchase
                    const conditionsCard = document.getElementById('combined-conditions-card');
                    if (conditionsCard) {
                        console.log('Showing conditions card after opportunity confirmation');
                        conditionsCard.classList.remove('hidden', 'semi-transparent');
                        removeSemiTransparent(conditionsCard);
                        conditionsCard.style.display = 'block';
                        conditionsCard.style.visibility = 'visible';
                        
                        // Update footer counter
                        updateFooterCounter();
                        
                        // Scroll to conditions card
                        setTimeout(() => {
                            const navbarHeight = document.querySelector('.navbar').offsetHeight || 64;
                            const cardRect = conditionsCard.getBoundingClientRect();
                            const targetPosition = window.pageYOffset + cardRect.top - navbarHeight - 20;
                            
                            window.scrollTo({
                                top: targetPosition,
                                behavior: 'smooth'
                            });
                        }, 100);
                    }
                });
            }
        });
    }
    
    // Function to validate conditions card textareas
    function validateConditionsTextareas() {
        let allValid = true;
        const conditionsTextareas = document.querySelectorAll('#combined-conditions-card textarea[required]');
        
        conditionsTextareas.forEach(textarea => {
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

    if (confirmConditionsButton) {
        confirmConditionsButton.addEventListener('click', () => {
            // Validate before proceeding
            if (!validateConditionsTextareas()) {
                // Keep button enabled to allow retry after error
                return; // Stop if validation fails
            }
            
            const conditionsCard = document.getElementById('combined-conditions-card');
            if (conditionsCard) {
                // Process card with spinner, then execute confirmation logic
                processCardWithSpinner(conditionsCard, () => {
                    // Mark conditions card as confirmed
                    conditionsCard.classList.add('confirmed');
                    
                    // Disable button only after successful confirmation
                    confirmConditionsButton.disabled = true;
                    
                    // Show documentation card after conditions confirmation
                    const documentationCard = document.getElementById('combined-documentation-card');
                    if (documentationCard) {
                        console.log('Showing documentation card after conditions confirmation');
                        documentationCard.classList.remove('hidden', 'semi-transparent');
                        removeSemiTransparent(documentationCard);
                        documentationCard.style.display = 'block';
                        documentationCard.style.visibility = 'visible';
                        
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
        });
    }

    // --- Footer Actions ---
    const cancelButton = document.getElementById('combined-cancel-btn');
    const createButton = document.getElementById('combined-create-btn');
    
    if (cancelButton) {
        cancelButton.addEventListener('click', () => {
            if (confirm('¿Estás seguro de que quieres cancelar? Se perderán todos los datos ingresados.')) {
                window.location.href = 'index.html';
            }
        });
    }
    
    if (createButton) {
        createButton.addEventListener('click', () => {
            console.log('📤 Enviando formulario combinado...');
            
            // Guardar información del formulario combinado en sessionStorage
            const urlParams = new URLSearchParams(window.location.search);
            const productsCount = parseInt(urlParams.get('products')) || 1;
            
            console.log('🔍 Parámetros URL del formulario combinado:', {
                products: urlParams.get('products'),
                productsCount: productsCount
            });
            
            // Crear array de SKUs basado en la cantidad real de productos
            const forecastSKUs = [];
            const purchaseSKUs = [];
            for (let i = 1; i <= productsCount; i++) {
                forecastSKUs.push(`forecast_${i}`);
                purchaseSKUs.push(`purchase_${i}`);
            }
            
            // Preparar datos para sessionStorage
            const modificationData = {
                forecast: forecastSKUs, // SKUs de forecast modificados
                purchase: purchaseSKUs, // SKUs de proyección de compra modificados
                supplier: [],
                leadtime: []
            };
            
            console.log('📊 Datos preparados para sessionStorage:', modificationData);
            
            // Guardar en sessionStorage para que congrats.html pueda detectarlo
            sessionStorage.setItem('modificationTracker', JSON.stringify(modificationData));
            
            // Verificar que se guardó correctamente
            const savedData = sessionStorage.getItem('modificationTracker');
            console.log('💾 Verificación de datos guardados en sessionStorage:', savedData);
            
            console.log(`💾 Datos del formulario combinado guardados en sessionStorage: ${productsCount} productos`);
            console.log('📊 SKUs forecast:', forecastSKUs);
            console.log('📊 SKUs purchase:', purchaseSKUs);
            
            // Mostrar el dimmer
            showCongratsDimmer();
        });
    }

    // Add listeners to conditions textareas to clear errors when typing
    const conditionsTextareas = document.querySelectorAll('#combined-conditions-card textarea[required]');
    conditionsTextareas.forEach(textarea => {
        textarea.addEventListener('input', () => {
            if (textarea.value.trim() !== '') {
                textarea.closest('.justification-section').classList.remove('error');
            }
            
            // Reactivate button if this was previously confirmed
            const conditionsCard = document.getElementById('combined-conditions-card');
            if (conditionsCard && conditionsCard.classList.contains('confirmed')) {
                // Reactivate the conditions button
                const confirmBtn = document.getElementById('confirm-combined-conditions');
                if (confirmBtn) {
                    confirmBtn.disabled = false;
                }
                conditionsCard.classList.remove('confirmed');
                updateFooterCounter();
            }
        });
    });

    // --- Documentation Card Logic ---
    const analysisLinkInput = document.getElementById('combined-analysis-link');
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
    
    // Setup suggested link tooltip functionality for combined form
    function setupSuggestedLinkCombined() {
        if (analysisLinkInput && inputContainer) {
            const SUGGESTED_LINK = 'https://docs.google.com/spreadsheets/d/1EKEshPd2JulvQ8csoPdtCmPOpYgMJ3EoeDoLRA0wHa0/edit?gid=970199002#gid=970199002';
            
            // Create tooltip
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
    
    // Initialize suggested link tooltip
    setupSuggestedLinkCombined();
    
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

    // Initialize
    updateCardVisibility();
    updateFooterCounter();
    updateVariablePills(); // Agregar esta línea para mostrar los pills
    
    console.log('✅ Combined form setup complete');
});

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
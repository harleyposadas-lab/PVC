document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 DOMContentLoaded fired - starting initialization...');
    const confirmButton = document.getElementById('confirm-projections');
    if (confirmButton) {
        confirmButton.addEventListener('click', () => {
            // Detectar automáticamente qué tipo de formulario abrir
            const footer = document.querySelector('.page-footer');
            const reactiveFormType = footer?.getAttribute('data-reactive-form-type');
            
            if (reactiveFormType) {
                // Hay modificaciones reactivas - abrir formulario específico
                console.log('🎯 Abriendo formulario reactivo:', reactiveFormType);
                confirmModificationsAndShowForm();
            } else {
                // Modificaciones tradicionales - abrir formulario original
                console.log('🎯 Abriendo formulario tradicional');
                window.location.href = 'form.html';
            }
        });
    }

    const tableContainer = document.querySelector('.table-container');
    
    // Initialize preset tags functionality
    initializePresetTags();

    const productData = [
        {
            new: true,
            name: 'Aquecedor Ambiente Oster Elétrico Portátil Cerâmico Oaqc600 Voltagem 110v',
            sku: 'SKU: 563311 | Cód. universal: 07898700210903',
            vertical: 'Electrodomésticos',
            domain: 'Climatización',
            category: 'Calefacción',
            materialHTT: 'No aplica',
            buyBoxStatus: 'Ganando',
            lostBuyBox7d: '0%',
            lostBuyBox30d: '2%',
            aging: '32',
            stock: 48,
            inTransit: 12,
            forecast: [
                { avg: '-', min: '-', max: '-' }, { avg: 20, min: 15, max: 25 }, { avg: 20, min: 15, max: 25 }, { avg: 20, min: 15, max: 25 },
                { avg: 20, min: 15, max: 25 }, { avg: 25, min: 15, max: 25 }, { avg: 25, min: 15, max: 25 }, { avg: 20, min: 15, max: 25 },
                { avg: 20, min: 15, max: 25 }, { avg: 20, min: 15, max: 25 }, { avg: 20, min: 15, max: 25 }, { avg: 20, min: 15, max: 25 }
            ],
            purchaseProjection: [
                { week: "1 sept - 7 sept", suggested: 80, from: '8 sept', to: '6 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 15, block: 'No hubo orden porque falta información del forecast' },
                { week: "8 sept - 14 sept", suggested: 80, from: '15 sept', to: '13 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 12 },
                { week: "15 sept - 21 sept", suggested: 80, from: '22 sept', to: '20 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 18 },
                { week: "22 sept - 28 sept", suggested: 80, from: '29 sept', to: '27 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 20 }
            ]
        },
        {
            new: false,
            reactivated: true,
            name: 'Batedeira Planetária Digital Oster Bowl Inox 5L vermelha 220 V - OBAT911',
            sku: 'SKU: 710772 | Cód. universal: 07898615987983',
            vertical: 'Consumer Electronics Pesados',
            domain: 'Batedeiras',
            category: 'Batedeiras',
            materialHTT: 'Torso',
            buyBoxStatus: 'Perdiendo',
            lostBuyBox7d: '15%',
            lostBuyBox30d: '28%',
            aging: '45',
            stock: 23,
            inTransit: 8,
            forecast: [
                { avg: 0, min: 0, max: 0 }, { avg: 0, min: 0, max: 0 }, { avg: 11, min: 7, max: 16 }, { avg: 13, min: 9, max: 19 },
                { avg: 10, min: 6, max: 15 }, { avg: 15, min: 11, max: 22 }, { avg: 12, min: 8, max: 17 }, { avg: 9, min: 5, max: 14 },
                { avg: 16, min: 12, max: 23 }, { avg: 11, min: 7, max: 16 }, { avg: 13, min: 9, max: 18 }, { avg: 8, min: 4, max: 13 }
            ],
            purchaseProjection: [
                { week: "1 sept - 7 sept", suggested: 45, from: '8 sept', to: '6 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 18, block: 'Orden' },
                { week: "8 sept - 14 sept", suggested: 50, from: '15 sept', to: '13 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 18 },
                { week: "15 sept - 21 sept", suggested: 42, from: '22 sept', to: '20 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 25 },
                { week: "22 sept - 28 sept", suggested: 38, from: '29 sept', to: '27 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 18 }
            ]
        },
        {
            new: false,
            name: 'Cafeteira Elétrica Desperta Contrast Caf338 Cadence Cor Preto 220V',
            sku: 'SKU: 829392 | Cód. universal: 7898700214987',
            vertical: 'Consumer Electronics Pesados',
            domain: 'Cafeteiras elétricas',
            category: 'Cafeteiras',
            materialHTT: 'Torso',
            buyBoxStatus: 'Sin curva',
            lostBuyBox7d: '0%',
            lostBuyBox30d: '5%',
            aging: '28',
            stock: 35,
            inTransit: 15,
            forecast: [
                { avg: 18, min: 12, max: 24 }, { avg: 16, min: 11, max: 22 }, { avg: 19, min: 14, max: 26 }, { avg: 17, min: 12, max: 23 },
                { avg: 15, min: 10, max: 21 }, { avg: 20, min: 16, max: 28 }, { avg: 14, min: 9, max: 19 }, { avg: 22, min: 18, max: 30 },
                { avg: 16, min: 11, max: 22 }, { avg: 18, min: 13, max: 25 }, { avg: 13, min: 8, max: 18 }, { avg: 21, min: 17, max: 29 }
            ],
            purchaseProjection: [
                { week: "1 sept - 7 sept", suggested: 65, from: '8 sept', to: '6 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 22, block: 'No hubo orden por aging alto' },
                { week: "8 sept - 14 sept", suggested: 60, from: '15 sept', to: '13 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 22 },
                { week: "15 sept - 21 sept", suggested: 70, from: '22 sept', to: '20 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 30 },
                { week: "22 sept - 28 sept", suggested: 55, from: '29 sept', to: '27 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 22 }
            ]
        },
        {
            new: false,
            name: 'FRITADEIRA CADENCE PRATIC FRYER FRT515 3L',
            sku: 'SKU: 608055 | Cód. universal: 7898700210002',
            vertical: 'Consumer Electronics Pesados',
            domain: 'Fritadeiras de óleo',
            category: 'De Óleo',
            materialHTT: 'Torso',
            buyBoxStatus: 'Ganando',
            lostBuyBox7d: '0%',
            lostBuyBox30d: '1%',
            aging: '22',
            stock: 40,
            inTransit: 18,
            forecast: [
                { avg: 14, min: 10, max: 19 }, { avg: 16, min: 12, max: 22 }, { avg: 15, min: 11, max: 20 }, { avg: 17, min: 13, max: 24 },
                { avg: 13, min: 9, max: 18 }, { avg: 19, min: 15, max: 26 }, { avg: 14, min: 10, max: 19 }, { avg: 12, min: 8, max: 17 },
                { avg: 18, min: 14, max: 25 }, { avg: 15, min: 11, max: 20 }, { avg: 16, min: 12, max: 22 }, { avg: 11, min: 7, max: 16 }
            ],
            purchaseProjection: [
                { week: "1 sept - 7 sept", suggested: 70, from: '8 sept', to: '6 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 20, block: 'No hubo orden porque falta información del forecast' },
                { week: "8 sept - 14 sept", suggested: 65, from: '15 sept', to: '13 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 20 },
                { week: "15 sept - 21 sept", suggested: 62, from: '22 sept', to: '20 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 25 },
                { week: "22 sept - 28 sept", suggested: 58, from: '29 sept', to: '27 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 20 }
            ]
        },
        {
            new: false,
            name: 'Kit Beauty Trip Secador E Prancha Cadence Kit570 Bivolt',
            sku: 'SKU: 48537 | Cód. universal: 7898615984449',
            vertical: 'Beauty And Health Non CPG',
            domain: 'Secadores de cabelo',
            category: 'Secadores de Cabelo',
            materialHTT: 'Sin curva',
            buyBoxStatus: 'Ganando',
            lostBuyBox7d: '0%',
            lostBuyBox30d: '2%',
            aging: '15',
            stock: 32,
            inTransit: 12,
            forecast: [
                { avg: 8, min: 5, max: 12 }, { avg: 10, min: 7, max: 14 }, { avg: 9, min: 6, max: 13 }, { avg: 11, min: 8, max: 15 },
                { avg: 7, min: 4, max: 11 }, { avg: 12, min: 9, max: 16 }, { avg: 8, min: 5, max: 12 }, { avg: 6, min: 3, max: 10 },
                { avg: 13, min: 10, max: 17 }, { avg: 9, min: 6, max: 13 }, { avg: 10, min: 7, max: 14 }, { avg: 5, min: 2, max: 9 }
            ],
            purchaseProjection: [
                { week: "1 sept - 7 sept", suggested: 45, from: '8 sept', to: '6 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 18, block: 'No hubo orden porque falta información del forecast' },
                { week: "8 sept - 14 sept", suggested: 40, from: '15 sept', to: '13 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 18 },
                { week: "15 sept - 21 sept", suggested: 38, from: '22 sept', to: '20 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 22 },
                { week: "22 sept - 28 sept", suggested: 35, from: '29 sept', to: '27 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 18 }
            ]
        },
        {
            new: false,
            name: 'Liquidificador Power Oster Vermelho 1,7L OLIQ501',
            sku: 'SKU: 829394 | Cód. universal: 7898700210347',
            vertical: 'Toys & Babies',
            domain: 'Liquidificadores de brinquedo',
            category: 'Liquidificadores',
            materialHTT: 'Sin curva',
            buyBoxStatus: 'Ganando',
            lostBuyBox7d: '0%',
            lostBuyBox30d: '1%',
            aging: '8',
            stock: 45,
            inTransit: 15,
            forecast: [
                { avg: 12, min: 8, max: 17 }, { avg: 15, min: 11, max: 20 }, { avg: 11, min: 7, max: 16 }, { avg: 14, min: 10, max: 19 },
                { avg: 9, min: 5, max: 14 }, { avg: 18, min: 13, max: 23 }, { avg: 22, min: 9, max: 18 }, { avg: 8, min: 4, max: 13 },
                { avg: 19, min: 15, max: 26 }, { avg: 12, min: 8, max: 17 }, { avg: 16, min: 12, max: 22 }, { avg: 7, min: 3, max: 12 }
            ],
            purchaseProjection: [
                { week: "1 sept - 7 sept", suggested: 55, from: '8 sept', to: '6 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 20, block: 'Orden' },
                { week: "8 sept - 14 sept", suggested: 50, from: '15 sept', to: '13 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 20 },
                { week: "15 sept - 21 sept", suggested: 48, from: '22 sept', to: '20 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 24 },
                { week: "22 sept - 28 sept", suggested: 45, from: '29 sept', to: '27 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 20 }
            ]
        },
        {
            new: false,
            name: 'Máquina de Cortar Cabelo Cadence Fresh Cut CAB182',
            sku: 'SKU: 908391 | Cód. universal: 7898700216387',
            vertical: 'Beauty And Health Non CPG',
            domain: 'Maquinas de cortar cabelo, barbeadores',
            category: 'Máquinas de Cortar Cabelo',
            materialHTT: 'Head',
            buyBoxStatus: 'Perdiendo',
            lostBuyBox7d: '18%',
            lostBuyBox30d: '35%',
            aging: '62',
            stock: 28,
            inTransit: 5,
            forecast: [
                { avg: 6, min: 3, max: 10 }, { avg: 8, min: 5, max: 12 }, { avg: 7, min: 4, max: 11 }, { avg: 9, min: 6, max: 13 },
                { avg: 5, min: 2, max: 9 }, { avg: 11, min: 8, max: 15 }, { avg: 8, min: 5, max: 12 }, { avg: 4, min: 1, max: 8 },
                { avg: 12, min: 9, max: 16 }, { avg: 7, min: 4, max: 11 }, { avg: 10, min: 7, max: 14 }, { avg: 3, min: 1, max: 6 }
            ],
            purchaseProjection: [
                { week: "1 sept - 7 sept", suggested: 32, from: '8 sept', to: '6 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 22, block: 'No hubo orden por aging alto' },
                { week: "8 sept - 14 sept", suggested: 32, from: '15 sept', to: '13 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 22 },
                { week: "15 sept - 21 sept", suggested: 40, from: '22 sept', to: '20 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 26 },
                { week: "22 sept - 28 sept", suggested: 32, from: '29 sept', to: '27 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 22 }
            ]
        },
        {
            new: false,
            name: 'Prancha Alisadora De Cabelo Pac281 Quartzo Hair Cadence Cor Branco 110V/220V',
            sku: 'SKU: 627614 | Cód. universal: 07898700211047',
            vertical: 'Beauty And Health Non CPG',
            domain: 'Pranchas de cabelo',
            category: 'Pranchas de cabelo',
            materialHTT: 'Head',
            buyBoxStatus: 'Ganando',
            lostBuyBox7d: '0%',
            lostBuyBox30d: '3%',
            aging: '22',
            stock: 65,
            inTransit: 18,
            forecast: [
                { avg: 18, min: 14, max: 24 }, { avg: 22, min: 18, max: 28 }, { avg: 19, min: 15, max: 25 }, { avg: 25, min: 21, max: 31 },
                { avg: 16, min: 12, max: 21 }, { avg: 28, min: 24, max: 34 }, { avg: 20, min: 16, max: 26 }, { avg: 14, min: 10, max: 19 },
                { avg: 30, min: 26, max: 36 }, { avg: 21, min: 17, max: 27 }, { avg: 24, min: 20, max: 30 }, { avg: 13, min: 9, max: 18 }
            ],
            purchaseProjection: [
                { week: "1 sept - 7 sept", suggested: 72, from: '8 sept', to: '6 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 19, block: 'No hubo orden porque falta información del forecast' },
                { week: "8 sept - 14 sept", suggested: 72, from: '15 sept', to: '13 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 19 },
                { week: "15 sept - 21 sept", suggested: 80, from: '22 sept', to: '20 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 21 },
                { week: "22 sept - 28 sept", suggested: 72, from: '29 sept', to: '27 oct', days: 28, supplier: { name: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina', id: '9600020559' }, leadtime: 19 }
            ]
        }
    ];

    // Products Counter Functionality (moved inside scope to access productData)
    function updateProductsCounter() {
        const productCountElement = document.getElementById('products-count');
        if (!productCountElement) return;
        
        // Count products from productData array
        const productCount = productData.length;
        
        // Update text based on count (singular/plural - plural starting from 2)
        const text = productCount === 1 ? `${productCount} resultado` : `${productCount} resultados`;
        productCountElement.textContent = text;
    }

    // Initialize products counter after productData is defined
    console.log('🔢 Initializing products counter...');
    // Will call updateProductsCounter() after table is created to ensure element exists

    // Function to determine if a supplier cell should have chevron (specific to Cafeteira product, weeks 2,3,4)
    function shouldHaveSupplierChevron(rowIndex, columnIndex) {
        // Product "Cafeteira Elétrica Desperta Contrast Caf338" is at index 1
        const targetProduct = 1;
        // Weeks 2, 3, and 4 (column indices 1, 2, and 3)
        const targetWeeks = [1, 2, 3];
        
        return rowIndex === targetProduct && targetWeeks.includes(columnIndex);
    }

    function createTable() {
        if (!tableContainer) return;

        const table = document.createElement('table');
        table.classList.add('projections-table');
        
        // Apply first-party-table-container class to tableContainer
        tableContainer.classList.add('first-party-table-container');

        const purchaseWeekHeaders = productData[0].purchaseProjection.map((p, i) => {
             return `<th colspan="4">Semana ${i + 1}<br><span class="header-date">${p.week}</span></th>`;
        }).join('');

        // Generate forecast week headers (dates only, no "Semana")
        const forecastWeekHeaders = productData[0].forecast.map((f, i) => {
            // Create date ranges for each week starting Sept 1, 2024
            const baseDate = new Date(2024, 8, 1); // Sept 1, 2024 (month 8 = September)
            const weekStart = new Date(baseDate.getTime() + (i * 7 * 24 * 60 * 60 * 1000));
            const weekEnd = new Date(baseDate.getTime() + ((i * 7 + 6) * 24 * 60 * 60 * 1000));
            
            const startStr = weekStart.toLocaleDateString('es', { day: 'numeric', month: 'short' });
            const endStr = weekEnd.toLocaleDateString('es', { day: 'numeric', month: 'short' });
            return `<th colspan="3" class="forecast-week">${startStr} - ${endStr}</th>`;
        }).join('');

        table.innerHTML = `
            <thead class="custom-head --sticky">
                <tr>
                    <th class="sticky-header dark-background-color-head --border product-header">
                        <div class="header-content">
                            <span>Producto</span>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M14.8434 4.40787L13.9949 5.2564L12.1999 3.4614V13.9927H10.9999V3.4374L9.18992 5.2474L8.34139 4.39887L11.5879 1.15234L14.8434 4.40787Z" fill="black" fill-opacity="0.55"/>
                                <path d="M7.65245 11.5998L6.80392 10.7513L5.00892 12.5463V1.93506H3.80892V12.5703L1.99892 10.7603L1.15039 11.6088L4.39692 14.8553L7.65245 11.5998Z" fill="black" fill-opacity="0.55"/>
                            </svg>
                        </div>
                    </th>
                    <th class="dark-background-color-head --border basic-header vertical-header">Vertical</th>
                    <th class="dark-background-color-head --border basic-header domain-header">Dominio</th>
                    <th class="dark-background-color-head --border basic-header category-header">Categoría</th>
                    <th class="dark-background-color-head --border basic-header material-htt-header">Material HTT</th>
                    <th class="dark-background-color-head --border basic-header-with-sub buybox-status-header">
                        <div class="main-header">Buy Box</div>
                        <div class="sub-header">Estado</div>
                    </th>
                    <th class="dark-background-color-head --border basic-header-with-sub lost-buybox-7d-header" colspan="2">
                        <div class="main-header">Lost Buy Box</div>
                        <div class="sub-headers-row">
                            <div class="sub-header">% Últimos<br>7 días</div>
                            <div class="sub-header">% Últimos<br>30 días</div>
                        </div>
                    </th>
                    <th class="dark-background-color-head --border basic-header aging-header">Aging</th>
                    <th class="dark-background-color-head --border header-with-sub unidades-disponibles unidades-stock-header" colspan="3">
                        <div class="main-header">Unidades disponibles</div>
                        <div class="sub-headers-row">
                            <div class="sub-header">En stock</div>
                            <div class="sub-header">En tránsito<br>con envío</div>
                            <div class="sub-header">Solicitadas<br>sin envío</div>
                        </div>
                    </th>
                    <th class="dark-background-color-head --border header-with-sub forecast-group" colspan="36">
                        <div class="main-header">Forecast de venta</div>
                        <div class="sub-headers-row">
                            ${productData[0].forecast.map((f, i) => {
                                const baseDate = new Date(2024, 8, 1); // Sept 1, 2024 (month 8 = September)
                                const weekStart = new Date(baseDate.getTime() + (i * 7 * 24 * 60 * 60 * 1000));
                                const weekEnd = new Date(baseDate.getTime() + ((i * 7 + 6) * 24 * 60 * 60 * 1000));
                                const startStr = weekStart.toLocaleDateString('es', { day: 'numeric', month: 'short' });
                                const endStr = weekEnd.toLocaleDateString('es', { day: 'numeric', month: 'short' });
                                return `<div class="sub-header forecast-week">
                                    <div class="week-date">${startStr} - ${endStr}</div>
                                    <div class="week-metrics">
                                        <span class="metric">
                                            Promedio
                                            <div class="tooltip-container">
                                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" class="forecast-info-icon">
                                                    <path d="M7.08245 8.67599C7.08245 7.81271 7.69545 7.37086 8.25058 6.97071L8.26545 6.95999L8.27238 6.95512C8.75057 6.61911 9.17545 6.32056 9.17545 5.81599C9.17545 5.30899 8.78545 4.87999 7.94045 4.87999C7.14745 4.87999 6.57545 5.24399 6.13345 5.78999L5.26245 4.81499C5.92545 4.00899 6.92645 3.52799 8.09645 3.52799C9.73445 3.52799 10.7355 4.39899 10.7355 5.56899C10.7355 6.64799 10.0075 7.16799 9.35745 7.62299L9.29654 7.6678C8.82668 8.01309 8.40845 8.32045 8.40845 8.81899C8.40845 9.02699 8.52545 9.26099 8.69445 9.40399L7.55045 9.78099C7.23845 9.48199 7.08245 9.10499 7.08245 8.67599Z" fill="black" fill-opacity="0.55"/>
                                                    <path d="M7.10845 11.562C7.10845 11.068 7.52445 10.652 8.01845 10.652C8.51245 10.652 8.92845 11.068 8.92845 11.562C8.92845 12.056 8.51245 12.472 8.01845 12.472C7.52445 12.472 7.10845 12.056 7.10845 11.562Z" fill="black" fill-opacity="0.55"/>
                                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M8.00002 15.8C12.3079 15.8 15.8001 12.3078 15.8001 7.99993C15.8001 3.69207 12.3079 0.19986 8.00002 0.19986C3.69216 0.19986 0.199951 3.69207 0.199951 7.99993C0.199951 12.3078 3.69216 15.8 8.00002 15.8ZM8.00002 14.6C4.3549 14.6 1.39995 11.645 1.39995 7.99993C1.39995 4.35481 4.3549 1.39986 8.00002 1.39986C11.6451 1.39986 14.6001 4.35481 14.6001 7.99993C14.6001 11.645 11.6451 14.6 8.00002 14.6Z" fill="black" fill-opacity="0.55"/>
                                                </svg>
                                                <div class="tooltip">
                                                    <p>El promedio es la cantidad esperada de unidades a vender para esta semana.</p>
                                                </div>
                                            </div>
                                        </span>
                                        <span class="metric">Mínimo</span>
                                        <span class="metric">Máximo</span>
                                    </div>
                                </div>`;
                            }).join('')}
                        </div>
                    </th>
                    <th class="dark-background-color-head --border header-with-sub doc-column">
                        <div class="main-header">Días de cobertura<br>actual (DOC)</div>
                    </th>
                    ${productData[0].purchaseProjection.map((p, i) => {
                        // Get forecast dates for each purchase projection (first 4 forecast periods)
                        const forecastIndex = i; // Use index to get corresponding forecast period
                        const baseDate = new Date(2024, 8, 1); // Sept 1, 2024 (month 8 = September)
                        const weekStart = new Date(baseDate.getTime() + (forecastIndex * 7 * 24 * 60 * 60 * 1000));
                        const weekEnd = new Date(baseDate.getTime() + ((forecastIndex * 7 + 6) * 24 * 60 * 60 * 1000));
                        const startStr = weekStart.toLocaleDateString('es', { day: 'numeric', month: 'short' });
                        const endStr = weekEnd.toLocaleDateString('es', { day: 'numeric', month: 'short' });
                        
                        // Calculate colspan: 153px + (3×153px) + 160px + 153px = 1075px for first block, 919px for others
                        const baseColspan = 6; // Compra sugerida(1) + Periodo cobertura(3) + Proveedor(1) + Leadtime(1)
                        const totalColspan = i === 0 ? baseColspan + 1 : baseColspan; // Add Bloqueo only for first block
                        
                        return `<th class="dark-background-color-head --border header-with-sub purchase-projection-group" colspan="${totalColspan}">
                            <div class="main-header">Proyección de compra</div>
                            <div class="date-header">${startStr} - ${endStr}</div>
                            <div class="sub-headers-row">
                                <div class="sub-header purchase-suggested">
                                    <span class="purchase-label">
                                        Compra<br>sugerida
                                        <div class="tooltip-container">
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" class="purchase-info-icon">
                                                <path d="M7.08172 8.67633C7.08172 7.81304 7.69471 7.37119 8.24985 6.97105L8.26472 6.96033L8.27165 6.95546C8.74983 6.61945 9.17472 6.32089 9.17472 5.81633C9.17472 5.30933 8.78472 4.88033 7.93972 4.88033C7.14672 4.88033 6.57472 5.24433 6.13272 5.79033L5.26172 4.81533C5.92472 4.00933 6.92572 3.52833 8.09572 3.52833C9.73372 3.52833 10.7347 4.39933 10.7347 5.56933C10.7347 6.64833 10.0067 7.16833 9.35672 7.62333L9.29581 7.66813C8.82595 8.01343 8.40772 8.32078 8.40772 8.81933C8.40772 9.02733 8.52472 9.26133 8.69372 9.40433L7.54972 9.78133C7.23772 9.48233 7.08172 9.10533 7.08172 8.67633Z" fill="black" fill-opacity="0.55"/>
                                                <path d="M7.10772 11.5623C7.10772 11.0683 7.52372 10.6523 8.01772 10.6523C8.51172 10.6523 8.92772 11.0683 8.92772 11.5623C8.92772 12.0563 8.51172 12.4723 8.01772 12.4723C7.52372 12.4723 7.10772 12.0563 7.10772 11.5623Z" fill="black" fill-opacity="0.55"/>
                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M7.99929 15.8003C12.3071 15.8003 15.7994 12.3081 15.7994 8.00026C15.7994 3.6924 12.3071 0.200195 7.99929 0.200195C3.69143 0.200195 0.199219 3.6924 0.199219 8.00026C0.199219 12.3081 3.69143 15.8003 7.99929 15.8003ZM7.99929 14.6003C4.35417 14.6003 1.39922 11.6454 1.39922 8.00026C1.39922 4.35515 4.35417 1.4002 7.99929 1.4002C11.6444 1.4002 14.5994 4.35515 14.5994 8.00026C14.5994 11.6454 11.6444 14.6003 7.99929 14.6003Z" fill="black" fill-opacity="0.55"/>
                                            </svg>
                                            <div class="tooltip purchase-info-tooltip ${i === 0 ? 'purchase-info-tooltip-week1' : 'purchase-info-tooltip-other'}">
                                                ${i === 0 ? 
                                                    '<p><strong>Compra sugerida</strong> es la cantidad exacta que se comprará esta semana.</p>' :
                                                    '<p><strong>Compra sugerida</strong> es la cantidad exacta que se comprará esta semana. Al modificarla, ingresa:</p><p>· Un dato igual o mayor a la cantidad mínima de compra y su múltiplo.</p><p>· Cero si no necesitas hacer una compra esta semana.</p>'
                                                }
                                            </div>
                                        </div>
                                    </span>
                                </div>
                                <div class="sub-header periodo-cobertura-group">
                                    <div class="periodo-title">
                                        Periodo de cobertura
                                        <div class="tooltip-container">
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" class="periodo-info-icon">
                                                <path d="M7.08172 8.67633C7.08172 7.81304 7.69471 7.37119 8.24985 6.97105L8.26472 6.96033L8.27165 6.95546C8.74983 6.61945 9.17472 6.32089 9.17472 5.81633C9.17472 5.30933 8.78472 4.88033 7.93972 4.88033C7.14672 4.88033 6.57472 5.24433 6.13272 5.79033L5.26172 4.81533C5.92472 4.00933 6.92572 3.52833 8.09572 3.52833C9.73372 3.52833 10.7347 4.39933 10.7347 5.56933C10.7347 6.64833 10.0067 7.16833 9.35672 7.62333L9.29581 7.66813C8.82595 8.01343 8.40772 8.32078 8.40772 8.81933C8.40772 9.02733 8.52472 9.26133 8.69372 9.40433L7.54972 9.78133C7.23772 9.48233 7.08172 9.10533 7.08172 8.67633Z" fill="black" fill-opacity="0.55"/>
                                                <path d="M7.10772 11.5623C7.10772 11.0683 7.52372 10.6523 8.01772 10.6523C8.51172 10.6523 8.92772 11.0683 8.92772 11.5623C8.92772 12.0563 8.51172 12.4723 8.01772 12.4723C7.52372 12.4723 7.10772 12.0563 7.10772 11.5623Z" fill="black" fill-opacity="0.55"/>
                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M7.99929 15.8003C12.3071 15.8003 15.7994 12.3081 15.7994 8.00026C15.7994 3.6924 12.3071 0.200195 7.99929 0.200195C3.69143 0.200195 0.199219 3.6924 0.199219 8.00026C0.199219 12.3081 3.69143 15.8003 7.99929 15.8003ZM7.99929 14.6003C4.35417 14.6003 1.39922 11.6454 1.39922 8.00026C1.39922 4.35515 4.35417 1.4002 7.99929 1.4002C11.6444 1.4002 14.5994 4.35515 14.5994 8.00026C14.5994 11.6454 11.6444 14.6003 7.99929 14.6003Z" fill="black" fill-opacity="0.55"/>
                                            </svg>
                                            <div class="tooltip">
                                                <p><strong>Periodo de cobertura</strong> es el rango de tiempo en el que las ventas se pueden sostener con la compra sugerida de esta semana.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="periodo-subheaders">
                                        <span class="periodo-metric">Desde</span>
                                        <span class="periodo-metric">Hasta</span>
                                        <span class="periodo-metric">Días</span>
                                    </div>
                                </div>
                                <div class="sub-header purchase-supplier">Proveedor</div>
                                <div class="sub-header purchase-leadtime">Leadtime</div>
                                ${i === 0 ? '<div class="sub-header purchase-block">Bloqueo de compra</div>' : ''}
                            </div>
                        </th>`;
                    }).join('')}
                    <th class="sticky-header-right dark-background-color-head --border overflow-menu-header">
                        <!-- Empty header - only background color -->
                    </th>
                </tr>
            </thead>
        `;

        const tbody = document.createElement('tbody');
        productData.forEach((product, rowIndex) => {
            console.log(`🏷️ Procesando producto: rowIndex=${rowIndex}, SKU=${product.sku}, name=${product.name}`);
            
            // Solo mostrar productos que están visibles (no ocultos por la funcionalidad de 2 SKUs)
            const isVisible = !document.querySelector(`tbody tr[data-row="${rowIndex}"]`)?.style.display || 
                             document.querySelector(`tbody tr[data-row="${rowIndex}"]`)?.style.display !== 'none';
            
            if (!isVisible) {
                console.log(`❌ Producto oculto, saltando: rowIndex=${rowIndex}`);
                return;
            }
            const row = document.createElement('tr');
            row.className = 'table-row';

            let cells = `
                <td class="sticky-cell --border product-cell">
                    <div class="product-container">
                        <div class="--error-border" style="display: none;"></div>
                        <div class="product-content">
                            ${product.new ? '<span class="product-new">NUEVO</span>' : ''}
                            ${product.reactivated ? '<span class="product-reactivated">REACTIVADO</span>' : ''}
                            <div class="product-name-tooltip-container">
                                <span class="product-name">${product.name}</span>
                                <div class="product-name-tooltip">${product.name}</div>
                            </div>
                            <span class="product-sku">${product.sku}</span>
                        </div>
                    </div>
                </td>
                <td class="--border vertical-cell">${product.vertical}</td>
                <td class="--border domain-cell">${product.domain}</td>
                <td class="--border category-cell">${product.category}</td>
                <td class="--border material-htt-cell">${product.materialHTT}</td>
                <td class="--border buybox-status-cell ${!product.buyBoxStatus || product.buyBoxStatus.trim() === '' ? 'status-empty' : product.buyBoxStatus.toLowerCase() === 'ganando' ? 'status-ganando' : product.buyBoxStatus.toLowerCase() === 'perdiendo' ? 'status-perdiendo' : ''}">${!product.buyBoxStatus || product.buyBoxStatus.trim() === '' ? '–' : product.buyBoxStatus}</td>
                <td class="--border lost-buybox-7d-cell">${product.lostBuyBox7d}</td>
                <td class="--border lost-buybox-30d-cell">${product.lostBuyBox30d}</td>
                <td class="--border aging-cell">${product.aging}</td>
                <td class="--border unidades-stock-cell">${product.stock}</td>
                <td class="--border unidades-transit-cell">${product.inTransit}</td>
                <td class="--border unidades-solicitadas-cell">0</td>
            `;

            product.forecast.forEach((f, index) => {
                // Debug: Mostrar información de cada celda para SKUs relevantes
                if ((product.sku.includes('563311') || product.sku.includes('829394')) && (index === 5 || index === 6)) {
                    console.log(`🔍 Debug celda: SKU=${product.sku}, rowIndex=${rowIndex}, index=${index}, f.avg=${f.avg}`);
                }
                
                // Detectar si esta celda específica debe mostrarse como modificada
                // Usar SKU en lugar de rowIndex para mayor precisión
                const isSKU563311 = product.sku.includes('563311');
                const isSKU829394 = product.sku.includes('829394');
                
                const isModified = (isSKU563311 && index === 5 && f.avg === 25) || 
                                 (isSKU563311 && index === 6 && f.avg === 25) ||  // Nueva modificación: Aquecedor semana 13 oct - 19 oct
                                 (isSKU829394 && index === 5 && f.avg === 18) ||  // Usar valor real de los logs
                                 (isSKU829394 && index === 6 && f.avg === 22);   // Usar valor real de los logs
                
                if (isModified) {
                    console.log(`✅ Celda modificada detectada: SKU=${product.sku}, rowIndex=${rowIndex}, index=${index}, f.avg=${f.avg}`);
                }
                
                let originalValue = f.avg;
                if (isModified) {
                    if (isSKU563311 && index === 5) originalValue = 20; // Aquecedor: original 20, nuevo 25 (semana 6 oct - 12 oct)
                    else if (isSKU563311 && index === 6) originalValue = 20; // Aquecedor: original 20, nuevo 25 (semana 13 oct - 19 oct)
                    else if (isSKU829394 && index === 5) originalValue = 15; // Liquidificador: original 15, nuevo 18 (modificado hacia arriba)
                    else if (isSKU829394 && index === 6) originalValue = 13; // Liquidificador: original 13, nuevo 22 (modificado hacia arriba)
                }
                
                cells += `
                    <td class="--border forecast-cell-editable ${isModified ? 'modified' : ''}">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" class="edit-icon">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M14.8476 4.40076L11.6002 1.15234L1.39905 11.3513V14.5996H4.64552L11.5993 7.64804L11.6001 7.64888L14.8476 4.40076ZM11.5989 5.9507L13.15 4.40022L11.599 2.84922L10.048 4.39996L11.5989 5.9507ZM9.19934 5.2484L2.59905 11.8472V13.3992H4.14705L10.7502 6.79904L9.19934 5.2484Z" fill="#000000" fill-opacity="0.25"/>
                    </svg>
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg" class="modified-dot" style="display: ${isModified ? 'block' : 'none'};">
                        <rect width="8" height="8" rx="4" fill="#3483FA"/>
                    </svg>
                    <div class="input-wrapper">
                        <input type="number" class="forecast-input editable${isModified ? ' modified' : ''}" ${f.avg === '-' ? 'placeholder="-" data-original-value="-"' : `value="${f.avg}"`} data-row="${rowIndex}" data-col="${index}" data-type="avg"${isModified ? ` style="border-color: rgb(224, 224, 224);" data-original-value="${originalValue}"` : ''}>
                        <div class="original-value" style="display: ${isModified ? 'block' : 'none'};">${isModified ? originalValue : ''}</div>
                    </div>
                </td>
                    <td class="--border">
                        ${f.min === '-' ? 
                            `<input type="text" class="forecast-input non-editable" value="-" data-row="${rowIndex}" data-col="${index}" data-type="min" readonly>` :
                            `<input type="number" class="forecast-input non-editable" value="${f.min}" data-row="${rowIndex}" data-col="${index}" data-type="min">`
                        }
                    </td>
                    <td class="--border forecast-max-separator">
                        ${f.max === '-' ? 
                            `<input type="text" class="forecast-input non-editable" value="-" data-row="${rowIndex}" data-col="${index}" data-type="max" readonly>` :
                            `<input type="number" class="forecast-input non-editable" value="${f.max}" data-row="${rowIndex}" data-col="${index}" data-type="max">`
                        }
                    </td>
                `;
            });

            // Add DOC (Días de cobertura actual) cell - non-editable
            cells += `<td class="--border doc-cell"><input type="number" class="doc-input non-editable" value="15" data-row="${rowIndex}"></td>`;

            product.purchaseProjection.forEach((p, index) => {
                const isFirstWeek = index === 0;
                const isEditable = !isFirstWeek;
                const daysValue = (typeof p.days === 'number' && !isNaN(p.days)) ? p.days : 28;
                
                cells += `
                    <td class="--border ${isEditable ? 'purchase-suggested-cell-editable' : 'purchase-suggested-cell'}">
                        ${isEditable ? `
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" class="edit-icon">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M14.8476 4.40076L11.6002 1.15234L1.39905 11.3513V14.5996H4.64552L11.5993 7.64804L11.6001 7.64888L14.8476 4.40076ZM11.5989 5.9507L13.15 4.40022L11.599 2.84922L10.048 4.39996L11.5989 5.9507ZM9.19934 5.2484L2.59905 11.8472V13.3992H4.14705L10.7502 6.79904L9.19934 5.2484Z" fill="#000000" fill-opacity="0.25"/>
                            </svg>
                            <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg" class="modified-dot" style="display: none;">
                                <rect width="8" height="8" rx="4" fill="#3483FA"/>
                            </svg>
                            <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg" class="error-icon">
                                <rect x="0.414062" width="16" height="16" rx="8" fill="#F23D4F"/>
                                <path d="M9.38471 3.87891H7.44531L7.68774 9.21224H9.14228L9.38471 3.87891Z" fill="white"/>
                                <path d="M8.41501 10.1819C8.95056 10.1819 9.38471 10.6161 9.38471 11.1516C9.38471 11.6872 8.95056 12.1213 8.41501 12.1213C7.87946 12.1213 7.44531 11.6872 7.44531 11.1516C7.44531 10.6161 7.87946 10.1819 8.41501 10.1819Z" fill="white"/>
                            </svg>
                            <div class="input-wrapper">
                                <input type="number" class="purchase-input editable" value="${p.suggested}" data-row="${rowIndex}" data-col="${index}" data-field="suggested" data-min="32" data-multiple="8">
                                <div class="original-value" style="display: none;"></div>
                            </div>` :
                            `<input type="number" class="purchase-input non-editable" value="${p.suggested}" data-row="${rowIndex}" data-col="${index}">`
                        }
                    </td>
                    <td class="--border purchase-from-cell">${formatDateToPurchaseFormat(p.from)}</td>
                    <td class="--border purchase-to-cell">${formatDateToPurchaseFormat(p.to)}</td>
                    <td class="--border ${isEditable ? 'purchase-days-cell-editable' : 'purchase-days-cell'}">
                        ${isEditable ? `
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" class="edit-icon">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M14.8476 4.40076L11.6002 1.15234L1.39905 11.3513V14.5996H4.64552L11.5993 7.64804L11.6001 7.64888L14.8476 4.40076ZM11.5989 5.9507L13.15 4.40022L11.599 2.84922L10.048 4.39996L11.5989 5.9507ZM9.19934 5.2484L2.59905 11.8472V13.3992H4.14705L10.7502 6.79904L9.19934 5.2484Z" fill="#000000" fill-opacity="0.25"/>
                            </svg>
                            <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg" class="modified-dot" style="display: none;">
                                <rect width="8" height="8" rx="4" fill="#3483FA"/>
                            </svg>
                            <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg" class="error-icon">
                                <rect x="0.414062" width="16" height="16" rx="8" fill="#F23D4F"/>
                                <path d="M9.38471 3.87891H7.44531L7.68774 9.21224H9.14228L9.38471 3.87891Z" fill="white"/>
                                <path d="M8.41501 10.1819C8.95056 10.1819 9.38471 10.6161 9.38471 11.1516C9.38471 11.6872 8.95056 12.1213 8.41501 12.1213C7.87946 12.1213 7.44531 11.6872 7.44531 11.1516C7.44531 10.6161 7.87946 10.1819 8.41501 10.1819Z" fill="white"/>
                            </svg>
                            <div class="input-wrapper">
                                <input type="number" class="purchase-input editable" value="${daysValue}" data-row="${rowIndex}" data-col="${index}" data-field="days">
                                <div class="original-value" style="display: none;"></div>
                            </div>` :
                            `${index === 0 ? `${daysValue} días` : daysValue}`
                        }
                    </td>
                    <td class="--border purchase-supplier-cell ${shouldHaveSupplierChevron(rowIndex, index) ? 'supplier-with-chevron' : ''}" ${shouldHaveSupplierChevron(rowIndex, index) ? 'tabindex="0"' : ''}>
                        <div class="supplier-content">
                            <div class="supplier-name">${p.supplier.name}</div>
                            <div class="supplier-id">${p.supplier.id}</div>
                            ${shouldHaveSupplierChevron(rowIndex, index) ? `
                                <div class="original-supplier-value" style="display: none;">${p.supplier.name}|${p.supplier.id}</div>
                            ` : ''}
                        </div>
                        ${shouldHaveSupplierChevron(rowIndex, index) ? `
                            <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg" class="modified-dot" style="display: none;">
                                <circle cx="4" cy="4" r="4" fill="#007BFF"/>
                            </svg>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" class="supplier-chevron">
                                <path d="M4.40175 5.35513L7.99814 8.95151L11.5983 5.35138L12.4468 6.19991L7.99814 10.6486L3.55322 6.20365L4.40175 5.35513Z" fill="black" fill-opacity="0.25"/>
                            </svg>
                        ` : ''}
                    </td>
                    <td class="--border ${isEditable ? 'purchase-leadtime-cell-editable' : 'purchase-leadtime-cell'}">
                        ${isEditable ? `
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" class="edit-icon">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M14.8476 4.40076L11.6002 1.15234L1.39905 11.3513V14.5996H4.64552L11.5993 7.64804L11.6001 7.64888L14.8476 4.40076ZM11.5989 5.9507L13.15 4.40022L11.599 2.84922L10.048 4.39996L11.5989 5.9507ZM9.19934 5.2484L2.59905 11.8472V13.3992H4.14705L10.7502 6.79904L9.19934 5.2484Z" fill="#000000" fill-opacity="0.25"/>
                            </svg>
                            <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg" class="modified-dot" style="display: none;">
                                <rect width="8" height="8" rx="4" fill="#3483FA"/>
                            </svg>
                            <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg" class="error-icon">
                                <rect x="0.414062" width="16" height="16" rx="8" fill="#F23D4F"/>
                                <path d="M9.38471 3.87891H7.44531L7.68774 9.21224H9.14228L9.38471 3.87891Z" fill="white"/>
                                <path d="M8.41501 10.1819C8.95056 10.1819 9.38471 10.6161 9.38471 11.1516C9.38471 11.6872 8.95056 12.1213 8.41501 12.1213C7.87946 12.1213 7.44531 11.6872 7.44531 11.1516C7.44531 10.6161 7.87946 10.1819 8.41501 10.1819Z" fill="white"/>
                            </svg>
                            <div class="input-wrapper">
                                <input type="number" class="purchase-input editable" value="${p.leadtime}" data-row="${rowIndex}" data-col="${index}" data-field="leadtime" data-original-value="${p.leadtime}">
                                <div class="original-value" style="display: none;"></div>
                            </div>` :
                            `${p.leadtime} días`
                        }
                    </td>
                    ${index === 0 ? `<td class="--border purchase-block-cell">${p.block}</td>` : ''}
                `;
            });

            // Add overflow menu cell
            cells += `
                <td class="sticky-cell-right --border overflow-menu-cell">
                    <div class="overflow-menu-container">
                        <button class="overflow-menu-btn" data-row="${rowIndex}">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="8" cy="3" r="1.5" fill="rgba(0,0,0,0.25)"/>
                                <circle cx="8" cy="8" r="1.5" fill="rgba(0,0,0,0.25)"/>
                                <circle cx="8" cy="13" r="1.5" fill="rgba(0,0,0,0.25)"/>
                            </svg>
                        </button>
                        <!-- Dropdown comentado temporalmente - no desplegar opciones
                        <div class="overflow-menu-dropdown" style="display: none;">
                            <div class="overflow-menu-item" data-action="view">Ver detalles</div>
                            <div class="overflow-menu-item" data-action="edit">Editar</div>
                            <div class="overflow-menu-item" data-action="duplicate">Duplicar</div>
                            <div class="overflow-menu-divider"></div>
                            <div class="overflow-menu-item overflow-menu-item--danger" data-action="delete">Eliminar</div>
                        </div>
                        -->
                    </div>
                </td>
            `;

            row.innerHTML = cells;
            tbody.appendChild(row);
        });

        table.appendChild(tbody);
        tableContainer.innerHTML = '';
        tableContainer.appendChild(table);

        // Initialize products counter after table is created
        console.log('🔢 Calling updateProductsCounter after table creation...');
        updateProductsCounter();

        addEventListeners();
            setupProductNameTooltips();
    setupPurchaseTooltips();
    setupPurchaseFocusTooltips();
    setupSupplierDropdowns();
    // setupOverflowMenus(); // Desactivado temporalmente - no desplegar opciones
    }

    function setupOverflowMenus() {
        const overflowBtns = document.querySelectorAll('.overflow-menu-btn');
        
        overflowBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const dropdown = btn.nextElementSibling;
                const isVisible = dropdown.classList.contains('show');
                
                // Close all other dropdowns
                document.querySelectorAll('.overflow-menu-dropdown.show').forEach(d => {
                    d.classList.remove('show');
                });
                
                // Toggle current dropdown
                if (!isVisible) {
                    dropdown.classList.add('show');
                }
            });
        });
        
        // Handle menu item clicks
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('overflow-menu-item')) {
                const action = e.target.getAttribute('data-action');
                const row = e.target.closest('.overflow-menu-container').querySelector('.overflow-menu-btn').getAttribute('data-row');
                
                console.log(`Overflow menu action: ${action} for row ${row}`);
                
                // Close dropdown
                e.target.closest('.overflow-menu-dropdown').classList.remove('show');
                
                // Handle actions
                switch(action) {
                    case 'view':
                        console.log(`Ver detalles del producto en fila ${row}`);
                        break;
                    case 'edit':
                        console.log(`Editar producto en fila ${row}`);
                        break;
                    case 'duplicate':
                        console.log(`Duplicar producto en fila ${row}`);
                        break;
                    case 'delete':
                        console.log(`Eliminar producto en fila ${row}`);
                        break;
                }
            }
            
            // Close dropdowns when clicking outside
            if (!e.target.closest('.overflow-menu-container')) {
                document.querySelectorAll('.overflow-menu-dropdown.show').forEach(dropdown => {
                    dropdown.classList.remove('show');
                });
            }
        });
    }

    function addEventListeners() {
        const forecastInputs = document.querySelectorAll('.forecast-input');
        const purchaseInputs = document.querySelectorAll('.purchase-input');

        // Enhanced forecast input handlers
        forecastInputs.forEach(input => {
            // Skip event listeners for non-editable inputs
            if (input.classList.contains('non-editable')) {
                return;
            }

            // Professional input validation
            input.addEventListener('input', (e) => {
                const value = e.target.value;
                if (value < 0) {
                    e.target.style.borderColor = '#dc3545';
                } else {
                    e.target.style.borderColor = '#e0e0e0';
                }
            });

            input.addEventListener('change', (e) => {
                const row = e.target.dataset.row;
                const col = e.target.dataset.col;
                const type = e.target.dataset.type;
                let newValue = e.target.value;
                const originalValue = e.target.getAttribute('data-original-value') || e.target.defaultValue;
                
                console.log(`Forecast Change: Row ${row}, Col ${col}, Type: ${type}, New Value: ${newValue}`);
                
                // Guardar valor original si no existe
                if (!e.target.hasAttribute('data-original-value')) {
                    e.target.setAttribute('data-original-value', originalValue);
                }
                
                // Ensure field is not empty - restore original if needed
                if (newValue.trim() === '') {
                    e.target.value = originalValue;
                    newValue = originalValue;
                }
                
                // Update underlying data
                productData[row].forecast[col][type] = parseInt(newValue, 10);
                
                // Marcar como modificado si el valor cambió
                if (newValue !== originalValue) {
                    e.target.classList.add('modified');
                    // Mostrar el dot azul
                    const dot = e.target.parentElement.parentElement.querySelector('.modified-dot');
                    if (dot) dot.style.display = 'block';
                    // Mostrar valor original
                    const originalValueDiv = e.target.parentElement.querySelector('.original-value');
                    if (originalValueDiv) {
                        originalValueDiv.textContent = originalValue;
                        originalValueDiv.style.display = 'block';
                    }
                } else {
                    e.target.classList.remove('modified');
                    // Ocultar el dot azul
                    const dot = e.target.parentElement.parentElement.querySelector('.modified-dot');
                    if (dot) dot.style.display = 'none';
                    // Ocultar valor original
                    const originalValueDiv = e.target.parentElement.querySelector('.original-value');
                    if (originalValueDiv) {
                        originalValueDiv.style.display = 'none';
                    }
                }
                
                // Update footer count
                updateFooter();
            });

            // Professional focus handling - cursor inmediato al final
            input.addEventListener('focus', (e) => {
                // Hide the "días" label while editing the numeric value
                if ((e.target.dataset.field || '') === 'days') {
                    const td = e.target.closest('td');
                    const daysLabel = td && td.querySelector('.days-label');
                    if (daysLabel) {
                        daysLabel.style.visibility = 'hidden';
                    }
                }

                // Safely move cursor to end if supported
                try {
                    if (typeof e.target.setSelectionRange === 'function') {
                        const length = String(e.target.value).length;
                        e.target.setSelectionRange(length, length);
                    }
                } catch (_) {
                    // Ignore if not supported (e.g., input type="number")
                }
            });

            // Asegurar cursor al final en click también
            input.addEventListener('click', (e) => {
                setTimeout(() => {
                    try {
                        if (typeof e.target.setSelectionRange === 'function') {
                            const length = String(e.target.value).length;
                            e.target.setSelectionRange(length, length);
                        }
                    } catch (_) {
                        // Ignore if not supported
                    }
                }, 1);
            });

            // Restore the "días" label when focus is lost and ensure field has value
            input.addEventListener('blur', (e) => {
                if ((e.target.dataset.field || '') === 'days') {
                    const td = e.target.closest('td');
                    const daysLabel = td && td.querySelector('.days-label');
                    if (daysLabel) {
                        daysLabel.style.visibility = '';
                    }
                }
                
                // Ensure field is not empty on blur - restore original if needed
                if (e.target.value.trim() === '') {
                    const originalValue = e.target.getAttribute('data-original-value') || e.target.defaultValue;
                    e.target.value = originalValue;
                    
                    // Remove modified state if reverting to original
                    e.target.classList.remove('modified');
                    const dot = e.target.parentElement.parentElement.querySelector('.modified-dot');
                    if (dot) dot.style.display = 'none';
                    const originalValueDiv = e.target.parentElement.querySelector('.original-value');
                    if (originalValueDiv) originalValueDiv.style.display = 'none';
                    
                    // Update footer count
                    updateFooter();
                }
            });
        });

        // Enhanced purchase input handlers
        purchaseInputs.forEach(input => {
            // Skip event listeners for non-editable inputs
            if (input.classList.contains('non-editable')) {
                return;
            }

            input.addEventListener('input', (e) => {
                const value = e.target.value;
                if (value < 0) {
                    e.target.style.borderColor = '#dc3545';
                } else {
                    e.target.style.borderColor = '#e0e0e0';
                }
            });

            input.addEventListener('change', (e) => {
                const row = e.target.dataset.row;
                const col = e.target.dataset.col;
                const field = e.target.dataset.field || 'suggested';
                const newValue = e.target.value;
                const originalValue = e.target.getAttribute('data-original-value') || e.target.defaultValue;
                
                console.log(`Purchase Change: Row ${row}, Col ${col}, Field: ${field}, New Value: ${newValue}`);
                
                // Persist original value (once)
                if (!e.target.hasAttribute('data-original-value')) {
                    e.target.setAttribute('data-original-value', originalValue);
                }

                // Update underlying data
                const parsedValue = parseInt(newValue, 10);
                if (field === 'days') {
                    productData[row].purchaseProjection[col].days = parsedValue;
                } else if (field === 'leadtime') {
                    productData[row].purchaseProjection[col].leadtime = parsedValue;
                } else {
                    productData[row].purchaseProjection[col].suggested = parsedValue;
                }

                // Ensure field is not empty - restore original if needed
                if (newValue.trim() === '') {
                    e.target.value = originalValue;
                    newValue = originalValue;
                }

                // Validate purchase suggested values (this will also update footer)
                if (field === 'suggested' || !field) {
                    validatePurchaseInput(e.target);
                }

                // Mark as modified ONLY if changed AND no error (Opción A behavior)
                const hasError = e.target.classList.contains('error');
                const isValueChanged = newValue !== originalValue;
                
                if (isValueChanged && !hasError) {
                    // Changed and valid - mark as modified
                    e.target.classList.add('modified');
                    const dot = e.target.parentElement.parentElement.querySelector('.modified-dot');
                    if (dot) dot.style.display = 'block';
                    const originalValueDiv = e.target.parentElement.querySelector('.original-value');
                    if (originalValueDiv) {
                        originalValueDiv.textContent = originalValue;
                        originalValueDiv.style.display = 'block';
                    }
                } else {
                    // Either not changed OR has error - don't mark as modified
                    e.target.classList.remove('modified');
                    const dot = e.target.parentElement.parentElement.querySelector('.modified-dot');
                    if (dot) dot.style.display = 'none';
                    const originalValueDiv = e.target.parentElement.querySelector('.original-value');
                    if (originalValueDiv) {
                        originalValueDiv.style.display = 'none';
                    }
                }
                
                // Track modification for reactive forms
                if (isValueChanged && !hasError) {
                    console.log(`🔔 Tracking modificación de purchase: Field="${field}", Row=${row}, Col=${col}`);
                    if (field === 'leadtime') {
                        trackLeadTimeModification(parseInt(row), parseInt(col));
                    } else {
                        trackPurchaseModification(parseInt(row), parseInt(col), field);
                    }
                }
                
                // Update footer count
                updateFooter();

                // Subtle visual feedback
                e.target.style.backgroundColor = '#e8f5e8';
                setTimeout(() => {
                    e.target.style.backgroundColor = '#fff';
                }, 300);
            });

            input.addEventListener('focus', (e) => {
                const length = e.target.value.length;
                e.target.setSelectionRange(length, length);
            });

            // Asegurar cursor al final en click también
            input.addEventListener('click', (e) => {
                const length = e.target.value.length;
                setTimeout(() => {
                    e.target.setSelectionRange(length, length);
                }, 1);
            });
        });

        // Professional action buttons handling
        const moreOptionsButtons = document.querySelectorAll('.more-options-button');
        moreOptionsButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const row = e.target.closest('.table-row');
                const rowIndex = Array.from(row.parentElement.children).indexOf(row);
                // More options clicked for row: ${rowIndex}
                
                // Professional action menu (placeholder)
                button.style.backgroundColor = '#dee2e6';
                setTimeout(() => {
                    button.style.backgroundColor = '';
                }, 150);
            });
        });
    }

    console.log('📊 Creating table...');
    createTable();
    console.log('🔍 Initializing bulk search...');
    initializeBulkSearch();
    console.log('👁️ Showing all rows...');
    // Asegurar que todas las filas estén visibles al cargar
    showAllRows();
    console.log('✅ Main initialization complete');
    
    // Initialize footer cancel button
    const cancelButton = document.querySelector('.page-footer .button.secondary');
    if (cancelButton) {
        cancelButton.addEventListener('click', () => {
            cancelAllModifications();
        });
    }
    
    // Setup product name tooltips with dynamic positioning
    function setupProductNameTooltips() {
        const tooltipContainers = document.querySelectorAll('.product-name-tooltip-container');
        
        tooltipContainers.forEach((container, index) => {
            const tooltip = container.querySelector('.product-name-tooltip');
            const productName = container.querySelector('.product-name');
            
            container.addEventListener('mouseenter', (e) => {
                // Position tooltip using fixed positioning
                const rect = productName.getBoundingClientRect();
                const viewportWidth = window.innerWidth;
                const viewportHeight = window.innerHeight;
                
                // Reset classes
                tooltip.classList.remove('tooltip-left');
                
                // Default position: right of the element
                let left = rect.right + 16; // space for triangle
                let top = rect.top + (rect.height / 2);
                let isLeftPosition = false;
                
                // If tooltip would overflow right edge, position it to the left
                if (left + 305 > viewportWidth - 20) {
                    left = rect.left - 321; // tooltip width + 16px for triangle
                    isLeftPosition = true;
                    tooltip.classList.add('tooltip-left');
                }
                
                // Prevent vertical overflow
                if (top + 40 > viewportHeight) { // Approximate tooltip height
                    top = viewportHeight - 80;
                }
                if (top < 20) {
                    top = 20;
                }
                
                // Apply positioning
                tooltip.style.left = left + 'px';
                tooltip.style.top = top + 'px';
                tooltip.style.transform = 'translateY(-50%)';
                
                // Show tooltip with proper display type for 2-line text
                tooltip.classList.add('show');
            });
            
            container.addEventListener('mouseleave', () => {
                tooltip.classList.remove('show');
                tooltip.classList.remove('tooltip-left');
            });
        });
    }

    // Setup purchase tooltips - simple CSS approach
    function setupPurchaseTooltips() {
        console.log('🔧 Setting up purchase tooltips...');
        
        // Find all tooltip containers
        const allTooltipContainers = document.querySelectorAll('.tooltip-container');
        console.log(`📋 Found ${allTooltipContainers.length} total tooltip containers`);
        
        // Just ensure tooltips are found and ready - CSS handles the rest
        allTooltipContainers.forEach((container, index) => {
            const tooltip = container.querySelector('.tooltip');
            
            if (tooltip) {
                console.log(`🔧 Found tooltip ${index} - ready for CSS hover`);
                
                // Reset any inline styles that might interfere
                tooltip.style.left = '';
                tooltip.style.top = '';
                tooltip.style.transform = '';
                tooltip.style.visibility = '';
                tooltip.style.opacity = '';
                
                // Remove any classes that might interfere
                tooltip.classList.remove('tooltip-left');
                
                // Special handling for last forecast tooltip (ensure it's above DOC header)
                const parentHeader = container.closest('th');
                if (parentHeader && parentHeader.classList.contains('forecast-week')) {
                    const allForecastHeaders = document.querySelectorAll('th.forecast-week');
                    const parentIndex = Array.from(allForecastHeaders).indexOf(parentHeader);
                    const isLastTwoHeaders = parentIndex >= allForecastHeaders.length - 2;
                    
                    if (isLastTwoHeaders) {
                        tooltip.style.zIndex = '10000';
                        console.log(`🎯 Applied high z-index to tooltip in forecast header ${parentIndex} (last forecast)`);
                    }
                }
            }
        });
        
        console.log('✅ Purchase tooltips setup complete - using CSS hover');
    }

    // Setup purchase focus tooltips and validation
    function setupPurchaseFocusTooltips() {
        const purchaseInputs = document.querySelectorAll('.purchase-input.editable[data-min], .purchase-input.editable[data-field="days"], .purchase-input.editable[data-field="leadtime"]');
        // Create single tooltip that we'll reuse
        let globalTooltip = document.getElementById('purchase-focus-tooltip');
        if (!globalTooltip) {
            globalTooltip = document.createElement('div');
            globalTooltip.id = 'purchase-focus-tooltip';
            globalTooltip.className = 'purchase-focus-tooltip';
            globalTooltip.innerHTML = `
                <ul>
                    <li>Ingresa un dato igual o mayor a la cantidad mínima de compra <strong>32</strong> y su múltiplo <strong>8</strong>.</li>
                    <li>Ingresa <strong>0</strong> si no necesitas hacer una compra esta semana.</li>
                </ul>
            `;
            document.body.appendChild(globalTooltip);
        }
        
        purchaseInputs.forEach((input) => {
            const fieldType = input.getAttribute('data-field');
            let cell;
            if (fieldType === 'days') {
                cell = input.closest('.purchase-days-cell-editable');
            } else if (fieldType === 'leadtime') {
                cell = input.closest('.purchase-leadtime-cell-editable');
            } else {
                cell = input.closest('.purchase-suggested-cell-editable');
            }
            
            // Show tooltip on focus (only if no error and not in last 3 products, and only for suggested fields)
            input.addEventListener('focus', () => {
                const rowIndex = parseInt(input.getAttribute('data-row'), 10);
                const totalProducts = productData.length;
                const isLastThreeProducts = rowIndex >= (totalProducts - 3);
                
                if (!input.classList.contains('error') && !isLastThreeProducts && fieldType === 'suggested') {
                    positionPurchaseFocusTooltip(input, globalTooltip);
                    globalTooltip.classList.add('show');
                }
            });
            
            // Hide tooltip on blur and ensure field has value
            input.addEventListener('blur', () => {
                globalTooltip.classList.remove('show');
                hideErrorTooltip();
                
                // Ensure field is not empty on blur
                if (input.value.trim() === '') {
                    const originalValue = input.getAttribute('data-original-value') || input.defaultValue;
                    input.value = originalValue;
                    // Remove modified state if reverting to original
                    const originalVal = input.getAttribute('data-original-value') || input.defaultValue;
                    if (input.value === originalVal) {
                        input.classList.remove('modified');
                        const dot = input.parentElement.parentElement.querySelector('.modified-dot');
                        if (dot) dot.style.display = 'none';
                        const originalValueDiv = input.parentElement.querySelector('.original-value');
                        if (originalValueDiv) originalValueDiv.style.display = 'none';
                    }
                    
                    // Validate after restoring original value to update error states
                    validatePurchaseInput(input);
                }
            });
            
            // Show error tooltip on hover (only if has error and not focused)
            cell.addEventListener('mouseenter', () => {
                const errorMessage = input.getAttribute('data-error-message');
                if (errorMessage && document.activeElement !== input) {
                    showErrorTooltip(input, errorMessage);
                }
            });
            
            // Hide error tooltip on mouse leave
            cell.addEventListener('mouseleave', () => {
                hideErrorTooltip();
            });
            
                            // Validate on input
                input.addEventListener('input', () => {
                    validatePurchaseInput(input);
                    
                    // Hide focus tooltip if error appears while typing
                    if (input.classList.contains('error')) {
                        globalTooltip.classList.remove('show');
                    }
                    
                    // Footer will be updated by validatePurchaseInput
                });
        });
    }

    // Position purchase focus tooltip dynamically
    function positionPurchaseFocusTooltip(input, tooltip) {
        const inputRect = input.getBoundingClientRect();
        const tooltipWidth = 324;
        const tooltipHeight = 80; // Approximate height
        const gap = 8;
        
        // Calculate position above the input, 20px higher to align with cell data
        let top = inputRect.top - tooltipHeight - gap - 20;
        let left = inputRect.left + (inputRect.width / 2) - (tooltipWidth / 2);
        
        // Ensure tooltip doesn't go off-screen horizontally
        const viewportWidth = window.innerWidth;
        if (left < 10) {
            left = 10;
        } else if (left + tooltipWidth > viewportWidth - 10) {
            left = viewportWidth - tooltipWidth - 10;
        }
        
        // Ensure tooltip doesn't go off-screen vertically
        if (top < 10) {
            // If no space above, show below
            top = inputRect.bottom + gap;
        }
        
        tooltip.style.top = `${top}px`;
        tooltip.style.left = `${left}px`;
    }

    // Validate purchase input values
    function validatePurchaseInput(input) {
        const inputValue = input.value.trim();
        const value = parseInt(inputValue, 10);
        const min = parseInt(input.getAttribute('data-min'), 10);
        const multiple = parseInt(input.getAttribute('data-multiple'), 10);
        const rowIndex = parseInt(input.getAttribute('data-row'), 10);
        const fieldType = input.getAttribute('data-field');
        const colIndex = parseInt(input.getAttribute('data-col'), 10);
        
        // Remove error state and error type first
        input.classList.remove('error', 'error-minimum', 'error-multiple', 'error-days-limit', 'error-leadtime-limit');
        hideErrorTooltip();
        
        // If field is empty, restore original value
        if (inputValue === '' || isNaN(value)) {
            const originalValue = input.getAttribute('data-original-value') || input.defaultValue;
            input.value = originalValue;
            updateFooter();
            return;
        }
        
        if (value === 0) {
            // 0 is always valid
            input.removeAttribute('data-error-message');
            updateFooter();
            return;
        }
        
        // Special validation for days field in weeks 2, 3, 4 (colIndex > 0)
        if (fieldType === 'days' && colIndex > 0 && value >= 300) {
            console.log(`🚨 Days validation error: ${value} >= 300 for field ${fieldType} in col ${colIndex}, row ${rowIndex}`);
            input.classList.add('error', 'error-days-limit');
            input.setAttribute('data-error-message', 'Ingresa un dato menor a 300 días.');
            updateFooter();
            return;
        }
        
        // Special validation for leadtime field in weeks 2, 3, 4 (colIndex > 0)
        if (fieldType === 'leadtime' && colIndex > 0 && value >= 200) {
            console.log(`🚨 Leadtime validation error: ${value} >= 200 for field ${fieldType} in col ${colIndex}, row ${rowIndex}`);
            input.classList.add('error', 'error-leadtime-limit');
            input.setAttribute('data-error-message', 'Ingresa un dato menor a 200 días.');
            updateFooter();
            return;
        }
        
        // For days or leadtime fields, if no error above, clear any error and exit (no multiple/minimum rules)
        if (fieldType === 'days' || fieldType === 'leadtime') {
            input.removeAttribute('data-error-message');
            updateFooter();
            return;
        }
        
        // Check if this is one of the last 3 products (skip validation for suggested fields)
        const totalProducts = productData.length;
        const isLastThreeProducts = rowIndex >= (totalProducts - 3);
        
        if (isLastThreeProducts) {
            // No validation rules apply for last 3 products
            input.removeAttribute('data-error-message');
            updateFooter();
            return;
        }
        
        // Check specific error types and store error message (only for "suggested" fields in non-last-3 products)
        const isBelowMinimum = value < min;
        const isNotMultiple = value % multiple !== 0;
        
        if (isBelowMinimum && isNotMultiple) {
            // Both errors - prioritize minimum error
            input.classList.add('error', 'error-minimum');
            input.setAttribute('data-error-message', `El dato ingresado debe ser mínimo de <strong>${min}</strong>.`);
        } else if (isBelowMinimum) {
            // Only minimum error
            input.classList.add('error', 'error-minimum');
            input.setAttribute('data-error-message', `El dato ingresado debe ser mínimo de <strong>${min}</strong>.`);
        } else if (isNotMultiple) {
            // Only multiple error
            input.classList.add('error', 'error-multiple');
            input.setAttribute('data-error-message', `El dato ingresado debe ser múltiplo de <strong>${multiple}</strong>.`);
        } else {
            // No error - clear error message
            input.removeAttribute('data-error-message');
        }
        
        // Always update footer after validation to reflect error count changes
        updateFooter();
        
        // Update product row error border based on errors in the row
        updateProductRowErrorBorder(rowIndex);
    }

    // Update product row error border based on errors in the row
    function updateProductRowErrorBorder(rowIndex) {
        console.log(`🔍 updateProductRowErrorBorder called for row ${rowIndex}`);
        
        const table = document.querySelector('.projections-table tbody');
        if (!table) {
            console.log('❌ Table not found');
            return;
        }
        
        const rows = table.querySelectorAll('tr');
        if (!rows[rowIndex]) {
            console.log(`❌ Row ${rowIndex} not found. Total rows: ${rows.length}`);
            return;
        }
        
        const row = rows[rowIndex];
        const errorBorder = row.querySelector('.product-container .--error-border');
        if (!errorBorder) {
            console.log(`❌ Error border element not found in row ${rowIndex}`);
            const productContainer = row.querySelector('.product-container');
            console.log('Product container found:', !!productContainer);
            return;
        }
        
        // Check if there are any error inputs in this row
        const errorInputs = row.querySelectorAll('input.error');
        console.log(`📊 Row ${rowIndex}: Found ${errorInputs.length} error inputs`);
        
        if (errorInputs.length > 0) {
            // Show error border if there are errors
            console.log(`✅ Showing error border for row ${rowIndex}`);
            errorBorder.classList.add('show');
        } else {
            // Hide error border if there are no errors
            console.log(`❌ Hiding error border for row ${rowIndex}`);
            errorBorder.classList.remove('show');
        }
    }

    // Test function to manually show error border (for debugging)
    window.testErrorBorder = function(rowIndex) {
        console.log(`🧪 Testing error border for row ${rowIndex}`);
        const table = document.querySelector('.projections-table tbody');
        const rows = table.querySelectorAll('tr');
        const row = rows[rowIndex];
        const errorBorder = row.querySelector('.product-container .--error-border');
        
        if (errorBorder) {
            errorBorder.classList.toggle('show');
            console.log(`🔄 Error border toggled. Now visible: ${errorBorder.classList.contains('show')}`);
        } else {
            console.log('❌ Error border element not found');
        }
    };
    
    // Test function to check all error borders
    window.testAllErrorBorders = function() {
        console.log('🧪 Testing all error borders...');
        const errorBorders = document.querySelectorAll('.product-container .--error-border');
        console.log(`Found ${errorBorders.length} error border elements`);
        errorBorders.forEach((border, index) => {
            border.classList.add('show');
            console.log(`✅ Showing error border ${index}`);
        });
    };

    // Show error tooltip with specific message
    function showErrorTooltip(input, message) {
        let errorTooltip = document.getElementById('purchase-error-tooltip');
        if (!errorTooltip) {
            errorTooltip = document.createElement('div');
            errorTooltip.id = 'purchase-error-tooltip';
            errorTooltip.className = 'purchase-error-tooltip';
            document.body.appendChild(errorTooltip);
        }
        
        errorTooltip.innerHTML = message;
        positionErrorTooltip(input, errorTooltip);
        errorTooltip.classList.add('show');
    }

    // Hide error tooltip
    function hideErrorTooltip() {
        const errorTooltip = document.getElementById('purchase-error-tooltip');
        if (errorTooltip) {
            errorTooltip.classList.remove('show');
        }
    }

    // Position error tooltip above the error icon
    function positionErrorTooltip(input, tooltip) {
        const fieldType = input.getAttribute('data-field');
        let cell;
        if (fieldType === 'days') {
            cell = input.closest('.purchase-days-cell-editable');
        } else if (fieldType === 'leadtime') {
            cell = input.closest('.purchase-leadtime-cell-editable');
        } else {
            cell = input.closest('.purchase-suggested-cell-editable');
        }
        const errorIcon = cell.querySelector('.error-icon');
        
        if (!errorIcon) return;
        
        const iconRect = errorIcon.getBoundingClientRect();
        const tooltipWidth = 324;
        const tooltipHeight = 60; // Smaller for error messages
        const gap = 8;
        
        // Calculate position above the error icon
        let top = iconRect.top - tooltipHeight - gap;
        let left = iconRect.left + (iconRect.width / 2) - (tooltipWidth / 2);
        
        // Ensure tooltip doesn't go off-screen horizontally
        const viewportWidth = window.innerWidth;
        if (left < 10) {
            left = 10;
        } else if (left + tooltipWidth > viewportWidth - 10) {
            left = viewportWidth - tooltipWidth - 10;
        }
        
        // Ensure tooltip doesn't go off-screen vertically
        if (top < 10) {
            // If no space above, show below the icon
            top = iconRect.bottom + gap;
        }
        
        tooltip.style.top = `${top}px`;
        tooltip.style.left = `${left}px`;
    }
    
    // Tooltips are now handled via CSS
    
    // Initialize columns dropdown
    setTimeout(() => {
        initializeColumnsDropdown();
    }, 100);
    
    // Initialize tracking system for reactive forms
    initializeTrackingSystem();
    
    // Initialize supplier dropdowns
    setupSupplierDropdowns();
});

// Fallback: Ensure initialization on window load
window.addEventListener('load', () => {
    setTimeout(() => {
        const button = document.querySelector('.columns-button');
        if (button && !button._columnsListenerAttached) {
            initializeColumnsDropdown();
        }
    }, 100);
});

// Initialize columns dropdown functionality
function initializeColumnsDropdown() {
    const columnsButton = document.querySelector('.columns-button');
    const columnsDropdown = document.querySelector('.columns-dropdown');
    const columnsSearchField = document.querySelector('.columns-search-field');
    const columnCheckboxes = document.querySelectorAll('.column-checkbox input[type="checkbox"]');
    
    if (!columnsButton || !columnsDropdown) {
        console.error('❌ Columns dropdown elements not found');
        return;
    }
    
    console.log('✅ Columns dropdown initialized with', columnCheckboxes.length, 'columns');
    
    // Test: Log all checkbox data-column values
    console.log('🔍 Available checkbox data-column values:');
    columnCheckboxes.forEach((cb, i) => {
        console.log(`  ${i + 1}. "${cb.getAttribute('data-column')}"`);
    });
    
    // Toggle dropdown on button click
    columnsButton.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Simple toggle using computed style
        const computedStyle = window.getComputedStyle(columnsDropdown);
        const isHidden = computedStyle.display === 'none';
        
        if (isHidden) {
            columnsDropdown.style.display = 'flex';
            columnsDropdown.style.visibility = 'visible';
            columnsButton.classList.add('dropdown-open'); // Add class for chevron rotation
            // Focus search field when opening
            setTimeout(() => {
                if (columnsSearchField) {
                    columnsSearchField.focus();
                }
            }, 100);
        } else {
            columnsDropdown.style.display = 'none';
            columnsDropdown.style.visibility = 'hidden';
            columnsButton.classList.remove('dropdown-open'); // Remove class for chevron rotation
        }
    });
    
    // Mark button as having listener attached
    columnsButton._columnsListenerAttached = true;
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!columnsDropdown.contains(e.target) && !columnsButton.contains(e.target)) {
            columnsDropdown.style.display = 'none';
            columnsDropdown.style.visibility = 'hidden';
            columnsButton.classList.remove('dropdown-open'); // Remove class for chevron rotation
        }
    });
    
    // Prevent dropdown from closing when clicking inside
    columnsDropdown.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    
    // Search functionality
    if (columnsSearchField) {
        columnsSearchField.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const columnItems = document.querySelectorAll('.column-item');
            
            columnItems.forEach(item => {
                const columnName = item.querySelector('.column-name').textContent.toLowerCase();
                const isMatch = columnName.includes(searchTerm);
                item.style.display = isMatch ? 'block' : 'none';
            });
        });
    }
    
    // Handle checkbox changes
    columnCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const columnType = e.target.getAttribute('data-column');
            const isChecked = e.target.checked;
            
            console.log(`📋 Checkbox changed: ${columnType} = ${isChecked ? 'SHOW' : 'HIDE'}`);
            
            // Call existing column visibility functions
            if (isChecked) {
                showColumnByType(columnType);
            } else {
                hideColumnByType(columnType);
            }
        });
    });
}

// Column visibility functions for dropdown integration
function showColumnByType(columnType) {
    switch (columnType) {
        case 'product':
            // Product column is always visible (sticky)
            break;
        case 'vertical':
            console.log('🟢 SHOWING vertical column...');
            showColumn('vertical');
            // Debug: Check if it worked
            setTimeout(() => {
                const header = document.querySelector('.vertical-header');
                const cells = document.querySelectorAll('.vertical-cell');
                console.log(`✅ After SHOW: Header display="${header?.style.display}", Cells hidden=${cells.length > 0 ? cells[0].style.display : 'none'}`);
            }, 100);
            break;
        case 'domain':
            showColumn('domain');
            break;
        case 'category':
            showColumn('category');
            break;
        case 'material-htt':
            showColumn('material-htt');
            break;
        case 'buybox-status':
            showColumn('buybox-status');
            break;
        case 'lost-buybox':
            // Show Lost Buy Box header (covers both columns)
            const lostBuyBoxHeader = document.querySelector('.lost-buybox-7d-header');
            if (lostBuyBoxHeader) lostBuyBoxHeader.style.display = '';
            
            // Show both Lost Buy Box cells
            const lostBuyBox7dCells = document.querySelectorAll('.lost-buybox-7d-cell');
            const lostBuyBox30dCells = document.querySelectorAll('.lost-buybox-30d-cell');
            lostBuyBox7dCells.forEach(cell => cell.style.display = '');
            lostBuyBox30dCells.forEach(cell => cell.style.display = '');
            break;
        case 'aging':
            showColumn('aging');
            break;
        case 'unidades-disponibles':
            // Show Unidades disponibles header (covers all three columns)
            const unidadesHeader = document.querySelector('.unidades-stock-header');
            if (unidadesHeader) unidadesHeader.style.display = '';
            
            // Show all three Unidades disponibles cells
            const stockCells = document.querySelectorAll('.unidades-stock-cell');
            const transitCells = document.querySelectorAll('.unidades-transit-cell');
            const solicitadasCells = document.querySelectorAll('.unidades-solicitadas-cell');
            stockCells.forEach(cell => cell.style.display = '');
            transitCells.forEach(cell => cell.style.display = '');
            solicitadasCells.forEach(cell => cell.style.display = '');
            break;
        case 'forecast':
            showForecastColumns();
            break;
        case 'doc':
            showColumn('doc');
            break;
        case 'purchase-projection':
            showPurchaseProjectionColumns();
            break;
        // Individual forecast weeks
        case 'forecast-week-1':
        case 'forecast-week-2':
        case 'forecast-week-3':
        case 'forecast-week-4':
        case 'forecast-week-5':
        case 'forecast-week-6':
        case 'forecast-week-7':
        case 'forecast-week-8':
        case 'forecast-week-9':
        case 'forecast-week-10':
        case 'forecast-week-11':
        case 'forecast-week-12':
            showForecastWeek(columnType);
            break;
        // Individual purchase projection weeks
        case 'purchase-week-1':
        case 'purchase-week-2':
        case 'purchase-week-3':
        case 'purchase-week-4':
            showPurchaseWeek(columnType);
            break;
    }
}

function hideColumnByType(columnType) {
    switch (columnType) {
        case 'product':
            // Product column cannot be hidden (always visible)
            break;
        case 'vertical':
            console.log('🔴 HIDING vertical column...');
            hideColumn('vertical');
            // Debug: Check if it worked
            setTimeout(() => {
                const header = document.querySelector('.vertical-header');
                const cells = document.querySelectorAll('.vertical-cell');
                console.log('🔍 DEBUGGING VERTICAL HIDE:');
                console.log(`  📋 Header found: ${header ? 'YES' : 'NO'}`);
                if (header) {
                    console.log(`  📋 Header classes: "${header.className}"`);
                    console.log(`  📋 Header style.display: "${header.style.display}"`);
                    console.log(`  📋 Header computed display: "${getComputedStyle(header).display}"`);
                    console.log(`  📋 Header visible: ${header.offsetWidth > 0 && header.offsetHeight > 0}`);
                }
                console.log(`  📋 Cells found: ${cells.length}`);
                if (cells.length > 0) {
                    console.log(`  📋 First cell display: "${cells[0].style.display}"`);
                    console.log(`  📋 First cell visible: ${cells[0].offsetWidth > 0 && cells[0].offsetHeight > 0}`);
                }
            }, 100);
            break;
        case 'domain':
            hideColumn('domain');
            break;
        case 'category':
            hideColumn('category');
            break;
        case 'material-htt':
            hideColumn('material-htt');
            break;
        case 'buybox-status':
            hideColumn('buybox-status');
            break;
        case 'lost-buybox':
            // Hide Lost Buy Box header (covers both columns)
            const lostBuyBoxHeaderHide = document.querySelector('.lost-buybox-7d-header');
            if (lostBuyBoxHeaderHide) lostBuyBoxHeaderHide.style.display = 'none';
            
            // Hide both Lost Buy Box cells
            const lostBuyBox7dCellsHide = document.querySelectorAll('.lost-buybox-7d-cell');
            const lostBuyBox30dCellsHide = document.querySelectorAll('.lost-buybox-30d-cell');
            lostBuyBox7dCellsHide.forEach(cell => cell.style.display = 'none');
            lostBuyBox30dCellsHide.forEach(cell => cell.style.display = 'none');
            break;
        case 'aging':
            hideColumn('aging');
            break;
        case 'unidades-disponibles':
            // Hide Unidades disponibles header (covers all three columns)
            const unidadesHeaderHide = document.querySelector('.unidades-stock-header');
            if (unidadesHeaderHide) unidadesHeaderHide.style.display = 'none';
            
            // Hide all three Unidades disponibles cells
            const stockCellsHide = document.querySelectorAll('.unidades-stock-cell');
            const transitCellsHide = document.querySelectorAll('.unidades-transit-cell');
            const solicitadasCellsHide = document.querySelectorAll('.unidades-solicitadas-cell');
            stockCellsHide.forEach(cell => cell.style.display = 'none');
            transitCellsHide.forEach(cell => cell.style.display = 'none');
            solicitadasCellsHide.forEach(cell => cell.style.display = 'none');
            break;
        case 'forecast':
            hideForecastColumns();
            break;
        case 'doc':
            hideColumn('doc');
            break;
        case 'purchase-projection':
            hidePurchaseProjectionColumns();
            break;
        // Individual forecast weeks
        case 'forecast-week-1':
        case 'forecast-week-2':
        case 'forecast-week-3':
        case 'forecast-week-4':
        case 'forecast-week-5':
        case 'forecast-week-6':
        case 'forecast-week-7':
        case 'forecast-week-8':
        case 'forecast-week-9':
        case 'forecast-week-10':
        case 'forecast-week-11':
        case 'forecast-week-12':
            hideForecastWeek(columnType);
            break;
        // Individual purchase projection weeks
        case 'purchase-week-1':
        case 'purchase-week-2':
        case 'purchase-week-3':
        case 'purchase-week-4':
            hidePurchaseWeek(columnType);
            break;
    }
}

// Helper function to show forecast columns
function hideForecastColumns() {
    // Hide all forecast-related elements
    const forecastHeaders = document.querySelectorAll('.forecast-group, .forecast-week');
    const forecastCells = document.querySelectorAll('.forecast-cell-editable');
    
    forecastHeaders.forEach(header => {
        header.style.display = 'none';
    });
    
    forecastCells.forEach(cell => {
        cell.style.display = 'none';
    });
}

function initializeBulkSearch() {
    const bulkSearchInput = document.querySelector('.bulk-search-input');
    const searchField = document.querySelector('.bulk-search-field');
    const closeButton = document.querySelector('.close-button');
    const skuDropdown = document.querySelector('.sku-dropdown');

    if (!bulkSearchInput || !searchField || !closeButton) return;

    // Estado Focus - Inmediato con múltiples eventos
    const setFocusState = () => {
        bulkSearchInput.setAttribute('data-state', 'focus');
    };
    
    // Capturar focus inmediatamente
    searchField.addEventListener('focusin', setFocusState);
    searchField.addEventListener('focus', setFocusState);
    
    // También capturar click en el contenedor (todo el área del buscador)
    bulkSearchInput.addEventListener('click', (e) => {
        setFocusState();
        searchField.focus();
        e.stopPropagation(); // Evitar que se propague al document click
    });

    // Estado Typing o Default
    searchField.addEventListener('input', (e) => {
        if (e.target.value.trim().length > 0) {
            bulkSearchInput.setAttribute('data-state', 'typing');
            filterTable(e.target.value);
        } else {
            bulkSearchInput.setAttribute('data-state', 'focus');
            showAllRows();
        }
    });

    // Volver a Default cuando pierde el focus y está vacío
    searchField.addEventListener('blur', () => {
        if (searchField.value.trim().length === 0) {
            bulkSearchInput.setAttribute('data-state', 'default');
        } else {
            bulkSearchInput.setAttribute('data-state', 'typing');
        }
    });

    // Función del botón close
    closeButton.addEventListener('click', (e) => {
        e.stopPropagation(); // Evitar que se propague al document click
        searchField.value = '';
        bulkSearchInput.setAttribute('data-state', 'default');
        showAllRows();
        searchField.focus();
    });

    // Dropdown SKU también debe activar focus state
    if (skuDropdown) {
        skuDropdown.addEventListener('click', (e) => {
            e.stopPropagation(); // Evitar que se propague al document click
            setFocusState();
            searchField.focus();
        });
    }

    // Cambiar placeholder según el estado
    const updatePlaceholder = () => {
        const state = bulkSearchInput.getAttribute('data-state');
        if (state === 'default') {
            searchField.placeholder = 'Buscar por SKU';
        } else if (state === 'focus' || state === 'typing') {
            searchField.placeholder = 'Ej: 563311, 710773, 829392';
        }
    };

    // Observer para cambios en data-state
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && mutation.attributeName === 'data-state') {
                updatePlaceholder();
            }
        });
    });

    observer.observe(bulkSearchInput, { attributes: true });

    // Detectar clicks fuera del buscador
    document.addEventListener('click', (e) => {
        // Verificar si el click fue fuera del área del buscador
        if (!bulkSearchInput.contains(e.target) && !searchField.contains(e.target)) {
            // Si el campo está vacío, volver a estado default
            if (searchField.value.trim().length === 0) {
                bulkSearchInput.setAttribute('data-state', 'default');
            } else {
                // Si tiene contenido, mantener estado typing
                bulkSearchInput.setAttribute('data-state', 'typing');
            }
        }
    });
}

// Función para formatear fecha al formato "14 jul 2025"
function formatDateToPurchaseFormat(dateStr) {
    // Extraer día y mes de formatos como "14 jul", "4 ago", etc.
    const parts = dateStr.trim().split(' ');
    if (parts.length === 2) {
        const day = parts[0];
        const monthAbbr = parts[1]; // Mantener la abreviación original
        
        // Agregar año 2025 manteniendo la abreviación
        return `${day} ${monthAbbr} 2025`;
    }
    
    return dateStr; // Retornar original si no se puede parsear
}

function filterTable(searchTerm) {
    const tbody = document.querySelector('.projections-table tbody');
    const rows = tbody.querySelectorAll('tr');
    
    searchTerm = searchTerm.toLowerCase();
    
    rows.forEach(row => {
        const productCell = row.querySelector('.product-cell');
        if (productCell) {
            const productName = productCell.querySelector('.product-name')?.textContent.toLowerCase() || '';
            const productSku = productCell.querySelector('.product-sku')?.textContent.toLowerCase() || '';
            
            // También buscar en otras celdas de texto
            const verticalCell = row.querySelector('.vertical-cell')?.textContent.toLowerCase() || '';
            const domainCell = row.querySelector('.domain-cell')?.textContent.toLowerCase() || '';
            const categoryCell = row.querySelector('.category-cell')?.textContent.toLowerCase() || '';
            const materialHTTCell = row.querySelector('.material-htt-cell')?.textContent.toLowerCase() || '';
            
            const searchableContent = `${productName} ${productSku} ${verticalCell} ${domainCell} ${categoryCell} ${materialHTTCell}`;
            
            if (searchableContent.includes(searchTerm)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        }
    });
}

function showAllRows() {
    const tbody = document.querySelector('.projections-table tbody');
    const rows = tbody.querySelectorAll('tr');
    
    rows.forEach(row => {
        row.style.display = '';
    });
}

// Preset Tags Functionality
function initializePresetTags() {
    const presetTags = document.querySelectorAll('.preset-tag');
    
    // Set up click handlers
    presetTags.forEach(tag => {
        tag.addEventListener('click', () => {
            const tagText = tag.querySelector('span').textContent;
            handlePresetSelection(tagText, tag);
        });
    });
    
    // Activate all preset tags by default on page load
    activateAllPresets();
        scrollToProductDetailsSection();
}

function showAllColumns() {
    const table = document.querySelector('.projections-table');
    if (!table) return;
    
    const headerCells = table.querySelectorAll('thead th');
    const bodyRows = table.querySelectorAll('tbody tr');
    
    // Show all header cells - reset both display and visibility
    headerCells.forEach(cell => {
        cell.style.display = '';
        cell.style.visibility = 'visible';
    });
    
    // Show all body cells - reset both display and visibility
    bodyRows.forEach(row => {
        const cells = row.querySelectorAll('td');
        cells.forEach(cell => {
            cell.style.display = '';
            cell.style.visibility = 'visible';
        });
    });
    
    // Scroll to beginning
    const tableContainer = document.querySelector('.table-container');
    if (tableContainer) {
        tableContainer.scrollLeft = 0;
    }
}

function handlePresetSelection(presetName, clickedTag) {
    // Toggle behavior: activate/deactivate the clicked tag independently
    const isCurrentlyActive = clickedTag.classList.contains('selected');
    
    if (isCurrentlyActive) {
        // Deactivate the clicked tag
        deactivatePreset(clickedTag);
        // Scroll to next available active section
        scrollToNextActiveSection(presetName);
    } else {
        // Activate the clicked tag
    activatePreset(clickedTag);
        // Scroll to the corresponding section
        scrollToSection(presetName);
    }
}

function activateAllPresets() {
    const presetTags = document.querySelectorAll('.preset-tag');
    
    presetTags.forEach(tag => {
        tag.classList.add('selected');
        tag.style.backgroundColor = 'rgba(65, 137, 230, 0.1)';
        tag.style.borderColor = '#2968C8';
        const span = tag.querySelector('span');
        span.style.color = '#2968C8';
        // Show check icon
        const checkIcon = tag.querySelector('svg');
        if (checkIcon) {
            checkIcon.style.display = 'block';
        }
    });
}

function deactivateAllPresets() {
    const presetTags = document.querySelectorAll('.preset-tag');
    
    presetTags.forEach(tag => {
        tag.classList.remove('selected');
        tag.style.backgroundColor = 'rgba(0,0,0,0.05)';
        tag.style.borderColor = 'rgba(0,0,0,0.1)';
        const span = tag.querySelector('span');
        span.style.color = 'rgba(0,0,0,0.25)';
        // Hide check icon
        const checkIcon = tag.querySelector('svg');
        if (checkIcon) {
            checkIcon.style.display = 'none';
        }
    });
}

function activatePreset(tag) {
    tag.classList.add('selected');
    tag.style.backgroundColor = 'rgba(65, 137, 230, 0.1)';
    tag.style.borderColor = '#2968C8';
    const span = tag.querySelector('span');
    span.style.color = '#2968C8';
    // Show check icon
    const checkIcon = tag.querySelector('svg');
    if (checkIcon) {
        checkIcon.style.display = 'block';
    }
}

function deactivatePreset(tag) {
    tag.classList.remove('selected');
    tag.style.backgroundColor = 'rgba(0,0,0,0.05)';
    tag.style.borderColor = 'rgba(0,0,0,0.1)';
    const span = tag.querySelector('span');
    span.style.color = 'rgba(0,0,0,0.25)';
    // Hide check icon
    const checkIcon = tag.querySelector('svg');
    if (checkIcon) {
        checkIcon.style.display = 'none';
    }
}

// Function to scroll to a specific section based on preset name
function scrollToSection(presetName) {
    switch(presetName) {
        case 'Detalles del producto':
            scrollToProductDetailsSection();
            break;
        case 'Forecast de venta':
            scrollToForecastSection();
            break;
        case 'Proyección de compra':
            scrollToPurchaseSection();
            break;
    }
}

// Function to scroll to the next available active section when one is deactivated
function scrollToNextActiveSection(deactivatedPreset) {
    const presetTags = document.querySelectorAll('.preset-tag');
    const activePresets = [];
    
    // Get list of currently active presets (excluding the one just deactivated)
    presetTags.forEach(tag => {
        if (tag.classList.contains('selected')) {
            const tagText = tag.querySelector('span').textContent;
            activePresets.push(tagText);
        }
    });
    
    // Define the order of priority for scrolling
    const scrollPriority = ['Detalles del producto', 'Forecast de venta', 'Proyección de compra'];
    
    // Find the first active preset in priority order and scroll to it
    for (const presetName of scrollPriority) {
        if (activePresets.includes(presetName)) {
            scrollToSection(presetName);
            return;
        }
    }
    
    // If no presets are active, don't scroll anywhere (stay in current position)
}




function scrollToProductDetailsSection() {
    const tableContainer = document.querySelector('.table-container');
    if (!tableContainer) return;
    
    // Scroll to the beginning to show product details (until "unidades disponibles")
    tableContainer.scrollTo({
        left: 0,
        behavior: 'smooth'
    });
}

function scrollToForecastSection() {
    const table = document.querySelector('.projections-table');
    const tableContainer = document.querySelector('.table-container');
    if (!table || !tableContainer) return;
    
    // Find the forecast section by looking for the forecast-group header
    const forecastHeader = table.querySelector('.forecast-group');
    if (forecastHeader) {
        const headerRect = forecastHeader.getBoundingClientRect();
        const containerRect = tableContainer.getBoundingClientRect();
        const scrollDistance = headerRect.left - containerRect.left + tableContainer.scrollLeft - 360; // Offset for product column
        
        tableContainer.scrollTo({
            left: Math.max(0, scrollDistance),
            behavior: 'smooth'
        });
    }
}

function scrollToPurchaseSection() {
    const table = document.querySelector('.projections-table');
    const tableContainer = document.querySelector('.table-container');
    if (!table || !tableContainer) return;
    
    // Find the purchase projection section
    const purchaseHeader = table.querySelector('.purchase-projection-group');
    if (purchaseHeader) {
        const headerRect = purchaseHeader.getBoundingClientRect();
        const containerRect = tableContainer.getBoundingClientRect();
        const scrollDistance = headerRect.left - containerRect.left + tableContainer.scrollLeft - 360; // Offset for product column
        
        tableContainer.scrollTo({
            left: Math.max(0, scrollDistance),
            behavior: 'smooth'
        });
    }
}

// Products Counter Functionality moved inside DOMContentLoaded scope

// Function to update counter when products are filtered or changed
function updateProductsCounterFromTable() {
    const productCountElement = document.getElementById('products-count');
    if (!productCountElement) return;
    
    // Count visible rows in the table
    const tbody = document.querySelector('.projections-table tbody');
    if (!tbody) return;
    
    const visibleRows = tbody.querySelectorAll('tr:not([style*="display: none"])');
    const productCount = visibleRows.length;
    
    // Update text based on count (singular/plural - plural starting from 2)
    const text = productCount === 1 ? `${productCount} resultado` : `${productCount} resultados`;
    productCountElement.textContent = text;
}

// Footer Modifications Management
function countModifiedProducts() {
    const modifiedProducts = new Set();
    
    // Count products with modified forecast inputs that have visible blue dot
    const modifiedForecastInputs = document.querySelectorAll('.forecast-input.modified');
    
    modifiedForecastInputs.forEach(input => {
        const row = input.getAttribute('data-row');
        if (row !== null) {
            // Check if the blue dot is actually visible
            const dot = input.parentElement.parentElement.querySelector('.modified-dot');
            if (dot && dot.style.display === 'block') {
                modifiedProducts.add(row);
            }
        }
    });
    
    // Count products with modified purchase inputs that have visible blue dot
    const modifiedPurchaseInputs = document.querySelectorAll('.purchase-input.modified');
    
    modifiedPurchaseInputs.forEach(input => {
        const row = input.getAttribute('data-row');
        if (row !== null) {
            // Check if the blue dot is actually visible
            const dot = input.parentElement.parentElement.querySelector('.modified-dot');
            if (dot && dot.style.display === 'block') {
                modifiedProducts.add(row);
            }
        }
    });
    
    // Count products with modified supplier cells (based on tracker, not dot visibility)
    modificationTracker.supplier.forEach(key => {
        const row = parseInt(key.split('-')[0]);
        console.log(`✅ Agregando fila ${row} por modificación de proveedor (desde tracker)`);
        modifiedProducts.add(row.toString());
    });
    
    console.log(`🎯 Total productos modificados: ${modifiedProducts.size}`, Array.from(modifiedProducts));
    return modifiedProducts.size;
}

function countProductsWithErrors() {
    const productsWithErrors = new Set();
    
    // Count products with error inputs
    const errorInputs = document.querySelectorAll('.purchase-input.error');
    
    errorInputs.forEach(input => {
        const row = input.getAttribute('data-row');
        if (row !== null) {
            productsWithErrors.add(row);
        }
    });
    return productsWithErrors.size;
}

function updateFooter() {
    const footer = document.querySelector('.page-footer');
    const footerInfo = document.querySelector('.footer-info');
    const fabButton = document.querySelector('.fab');

    if (!footer || !footerInfo) {
        return;
    }

    const modifiedCount = countModifiedProducts();
    const errorCount = countProductsWithErrors();
    const hasReactiveModifications = footer.hasAttribute('data-reactive-form-type');

    // If no errors and no modifications, hide footer completely
    if (modifiedCount === 0 && errorCount === 0) {
        footer.style.display = 'none';
        // Clear reactive flag when no modifications
        footer.removeAttribute('data-reactive-form-type');
        
        // Move FAB down when footer is hidden
        if (fabButton) {
            fabButton.classList.remove('with-footer');
        }
        
        console.log('🚫 Footer ocultado - sin errores ni modificaciones');
        return;
    }

    // Show footer if we have errors or modifications
    footer.style.display = 'block';

    // Clear existing content
    footerInfo.innerHTML = '';

    // Add errors first (if any) - NO dot, icon on left
    if (errorCount > 0) {
        const errorElement = document.createElement('span');
        errorElement.style.display = 'flex';
        errorElement.style.alignItems = 'center';
        errorElement.style.gap = '8px';
        errorElement.innerHTML = `
            <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="0.414062" width="16" height="16" rx="8" fill="#F23D4F"/>
                <path d="M9.38471 3.87891H7.44531L7.68774 9.21224H9.14228L9.38471 3.87891Z" fill="white"/>
                <path d="M8.41501 10.1819C8.95056 10.1819 9.38471 10.6161 9.38471 11.1516C9.38471 11.6872 8.95056 12.1213 8.41501 12.1213C7.87946 12.1213 7.44531 11.6872 7.44531 11.1516C7.44531 10.6161 7.87946 10.1819 8.41501 10.1819Z" fill="white"/>
            </svg>
            <span>${errorCount} con errores</span>
        `;
        footerInfo.appendChild(errorElement);
    }

    // Show modifications if any
    if (modifiedCount > 0) {
        // Traditional modified cells detected - show count
        const dotElement = document.createElement('div');
        dotElement.className = 'dot';
        dotElement.style.marginLeft = errorCount > 0 ? '16px' : '0';
        footerInfo.appendChild(dotElement);

        const modificationElement = document.createElement('span');
        modificationElement.id = 'modifications-count';
        modificationElement.textContent = `${modifiedCount} a modificar`;
        footerInfo.appendChild(modificationElement);
    }
    
    // Move FAB up when footer is visible
    if (fabButton) {
        fabButton.classList.add('with-footer');
    }
    
    console.log('✅ Footer mostrado con contenido:', { errorCount, modifiedCount });
}

// Column Management Functions
function hideColumn(columnClass) {
    // Hide headers with !important to override CSS
    const headers = document.querySelectorAll(`.${columnClass}-header`);
    headers.forEach(header => {
        header.style.setProperty('display', 'none', 'important');
    });
    
    // Hide cells
    const cells = document.querySelectorAll(`.${columnClass}-cell`);
    cells.forEach(cell => {
        cell.style.setProperty('display', 'none', 'important');
    });
}

function showColumn(columnClass) {
    // Show headers by removing the style property
    const headers = document.querySelectorAll(`.${columnClass}-header`);
    headers.forEach(header => {
        header.style.removeProperty('display');
    });
    
    // Show cells by removing the style property
    const cells = document.querySelectorAll(`.${columnClass}-cell`);
    cells.forEach(cell => {
        cell.style.removeProperty('display');
    });
}

function toggleColumn(columnClass) {
    const headers = document.querySelectorAll(`.${columnClass}-header`);
    if (headers.length > 0) {
        const isHidden = headers[0].style.display === 'none';
        if (isHidden) {
            showColumn(columnClass);
        } else {
            hideColumn(columnClass);
        }
        return !isHidden;
    }
    return false;
}

// Available columns for management
const availableColumns = [
    'product',
    'vertical',
    'domain', 
    'category',
    'material-htt',
    'buybox-status',
    'lost-buybox-7d',
    'lost-buybox-30d',
    'aging',
    'unidades-stock',
    'unidades-transit',
    'unidades-solicitadas'
];

// Helper functions for individual forecast weeks
function showForecastWeek(weekType) {
    const weekNumber = weekType.split('-')[2]; // Extract week number
    const weekIndex = parseInt(weekNumber) - 1; // Convert to 0-based index
    
    // Show the specific forecast week columns (3 columns per week: avg, min, max)
    const startCol = 12 + (weekIndex * 3); // Base columns + week offset
    showColumnsByIndex([startCol, startCol + 1, startCol + 2]);
}

function hideForecastWeek(weekType) {
    const weekNumber = weekType.split('-')[2]; // Extract week number
    const weekIndex = parseInt(weekNumber) - 1; // Convert to 0-based index
    
    // Hide the specific forecast week columns
    const startCol = 12 + (weekIndex * 3); // Base columns + week offset
    hideColumnsByIndex([startCol, startCol + 1, startCol + 2]);
}

function showPurchaseWeek(weekType) {
    const weekNumber = weekType.split('-')[2]; // Extract week number
    const weekIndex = parseInt(weekNumber) - 1; // Convert to 0-based index
    
    // Calculate the starting column for purchase projections
    // Base: 12 basic + 36 forecast + 1 DOC = 49
    const baseCol = 49;
    const colsPerWeek = weekIndex === 0 ? 7 : 6; // First week has extra "Bloqueo" column
    let startCol = baseCol;
    
    // Calculate offset for weeks 2, 3, 4
    if (weekIndex > 0) {
        startCol += 7; // First week (7 columns)
        startCol += (weekIndex - 1) * 6; // Previous weeks (6 columns each)
    }
    
    // Show the purchase week columns
    const indices = [];
    for (let i = 0; i < colsPerWeek; i++) {
        indices.push(startCol + i);
    }
    showColumnsByIndex(indices);
}

function hidePurchaseWeek(weekType) {
    const weekNumber = weekType.split('-')[2]; // Extract week number
    const weekIndex = parseInt(weekNumber) - 1; // Convert to 0-based index
    
    // Calculate the starting column for purchase projections
    const baseCol = 49;
    const colsPerWeek = weekIndex === 0 ? 7 : 6;
    let startCol = baseCol;
    
    if (weekIndex > 0) {
        startCol += 7;
        startCol += (weekIndex - 1) * 6;
    }
    
    // Hide the purchase week columns
    const indices = [];
    for (let i = 0; i < colsPerWeek; i++) {
        indices.push(startCol + i);
    }
    hideColumnsByIndex(indices);
}

function hideColumnsByIndex(indices) {
    const table = document.querySelector('.projections-table');
    if (!table) return;
    
    const headerCells = table.querySelectorAll('thead th');
    const bodyRows = table.querySelectorAll('tbody tr');
    
    // Hide specified header columns
    indices.forEach(index => {
        if (headerCells[index]) {
            headerCells[index].style.display = 'none';
        }
    });
    
    // Hide specified body columns
    bodyRows.forEach(row => {
        const cells = row.querySelectorAll('td');
        indices.forEach(index => {
            if (cells[index]) {
                cells[index].style.display = 'none';
            }
        });
    });
}

// Example usage functions for column management
function hideVerticalColumn() {
    hideColumn('vertical');
}

function showVerticalColumn() {
    showColumn('vertical');
}

function toggleVerticalColumn() {
    return toggleColumn('vertical');
}

// Global test functions for debugging from browser console
window.testColumnVisibility = function() {
    console.log('🧪 Testing column visibility functions...');
    
    console.log('Testing Vertical column...');
    
    // Find elements manually to debug
    const verticalHeaders = document.querySelectorAll('.vertical-header');
    const verticalCells = document.querySelectorAll('.vertical-cell');
    
    console.log('Found elements:');
    console.log('  Headers:', verticalHeaders.length);
    console.log('  Cells:', verticalCells.length);
    
    if (verticalHeaders.length === 0) {
        console.log('❌ No vertical headers found. Available header classes:');
        const allHeaders = document.querySelectorAll('thead th');
        allHeaders.forEach((h, i) => {
            console.log(`  Header ${i}: ${h.className}`);
        });
    }
    
    // Test hide
    console.log('Hiding Vertical column...');
    hideColumnByType('vertical');
    
    setTimeout(() => {
        console.log('Showing Vertical column...');
        showColumnByType('vertical');
    }, 3000);
    
    return 'Test started - check console for results';
};

window.listCheckboxes = function() {
    const checkboxes = document.querySelectorAll('.column-checkbox input[type="checkbox"]');
    console.log('📋 Available checkboxes:');
    checkboxes.forEach((cb, i) => {
        console.log(`  ${i + 1}. ${cb.getAttribute('data-column')} - ${cb.checked ? 'CHECKED' : 'UNCHECKED'}`);
    });
    return `Found ${checkboxes.length} checkboxes`;
};

window.testSpecificColumn = function(columnType) {
    console.log(`🧪 Testing column: ${columnType}`);
    
    // Get checkbox for this column
    const checkbox = document.querySelector(`input[data-column="${columnType}"]`);
    if (checkbox) {
        console.log(`Checkbox found: ${checkbox.checked ? 'CHECKED' : 'UNCHECKED'}`);
        
        // Toggle it
        checkbox.checked = !checkbox.checked;
        checkbox.dispatchEvent(new Event('change'));
        
        return `Toggled ${columnType} to ${checkbox.checked ? 'CHECKED' : 'UNCHECKED'}`;
    } else {
        console.log(`❌ No checkbox found for ${columnType}`);
        return 'Checkbox not found';
    }
};

// Simple direct test
window.testHeaderOnly = function() {
    console.log('🧪 Testing ONLY the vertical header...');
    
    const header = document.querySelector('.vertical-header');
    
    if (header) {
        console.log('✅ Header found:', header);
        console.log('📋 Header tagName:', header.tagName);
        console.log('📋 Header classes:', header.className);
        console.log('📋 Header textContent:', header.textContent);
        console.log('📋 Current style.display:', header.style.display);
        console.log('📋 Computed display:', getComputedStyle(header).display);
        
        console.log('🔴 Applying display: none...');
        header.style.display = 'none';
        
        console.log('📋 After hide - style.display:', header.style.display);
        console.log('📋 After hide - computed display:', getComputedStyle(header).display);
        console.log('📋 Is header visible?', header.offsetWidth > 0 && header.offsetHeight > 0);
        
        setTimeout(() => {
            console.log('🟢 Restoring display...');
            header.style.display = '';
            console.log('📋 After restore - computed display:', getComputedStyle(header).display);
        }, 3000);
        
        return 'Header test completed';
    } else {
        console.log('❌ No .vertical-header found');
        
        // Try to find any header with "vertical" in classes
        const allHeaders = document.querySelectorAll('thead th');
        console.log('🔍 All headers found:');
        allHeaders.forEach((h, i) => {
            if (h.className.includes('vertical')) {
                console.log(`  Header ${i} (VERTICAL):`, h.className);
            } else {
                console.log(`  Header ${i}:`, h.className);
            }
        });
        
        return 'No vertical header found';
    }
};

window.testDirectColumnHide = function() {
    console.log('🧪 Direct column hide test...');
    
    // Find vertical header and cells directly
    const headers = document.querySelectorAll('.vertical-header');
    const cells = document.querySelectorAll('.vertical-cell');
    
    console.log(`Found ${headers.length} headers and ${cells.length} cells`);
    
    if (headers.length > 0) {
        console.log('Header details:');
        headers.forEach((h, i) => {
            console.log(`  Header ${i}:`, h);
            console.log(`  Classes: "${h.className}"`);
            console.log(`  Current display: "${h.style.display}"`);
            console.log(`  Computed display: "${getComputedStyle(h).display}"`);
        });
    }
    
    if (cells.length > 0) {
        console.log('Cell details:');
        cells.forEach((c, i) => {
            if (i < 3) { // Show only first 3 cells
                console.log(`  Cell ${i}: "${c.style.display}" / computed: "${getComputedStyle(c).display}"`);
            }
        });
    }
    
    if (headers.length > 0 && cells.length > 0) {
        console.log('🔴 Hiding elements...');
        headers.forEach((h, i) => {
            console.log(`Hiding header ${i}...`);
            h.style.display = 'none';
            console.log(`After hide - style.display: "${h.style.display}"`);
        });
        cells.forEach(c => c.style.display = 'none');
        
        setTimeout(() => {
            console.log('🟢 Showing elements...');
            headers.forEach(h => h.style.display = '');
            cells.forEach(c => c.style.display = '');
        }, 3000);
        
        return 'Direct test completed - check console for details';
    } else {
        return 'No elements found for direct test';
    }
};

// Show only product details columns (example preset)
function showOnlyProductDetailsColumns() {
    // Hide all optional columns first
    const columnsToHide = ['lost-buybox-7d', 'lost-buybox-30d', 'aging'];
    columnsToHide.forEach(col => hideColumn(col));
    
    // Show product detail columns
    const columnsToShow = ['product', 'vertical', 'domain', 'category', 'material-htt', 'buybox-status', 'unidades-stock', 'unidades-transit', 'unidades-solicitadas'];
    columnsToShow.forEach(col => showColumn(col));
}

// Cancel all modifications
function cancelAllModifications() {
    // Reset all modified forecast inputs
    const modifiedForecastInputs = document.querySelectorAll('.forecast-input.modified');
    modifiedForecastInputs.forEach(input => {
        const originalValue = input.getAttribute('data-original-value');
        if (originalValue) {
            input.value = originalValue;
            input.classList.remove('modified');
            
            // Hide dot and original value display
            const dot = input.parentElement.parentElement.querySelector('.modified-dot');
            if (dot) dot.style.display = 'none';
            const originalValueDiv = input.parentElement.querySelector('.original-value');
            if (originalValueDiv) originalValueDiv.style.display = 'none';
            
            // Update productData
            const row = parseInt(input.getAttribute('data-row'));
            const col = parseInt(input.getAttribute('data-col'));
            const type = input.getAttribute('data-type');
            if (!isNaN(row) && !isNaN(col) && type === 'avg') {
                productData[row].forecast[col][type] = parseInt(originalValue, 10);
            }
        }
    });
    
    // Reset all modified purchase inputs
    const modifiedPurchaseInputs = document.querySelectorAll('.purchase-input.modified');
    modifiedPurchaseInputs.forEach(input => {
        const originalValue = input.getAttribute('data-original-value');
        if (originalValue) {
            input.value = originalValue;
            input.classList.remove('modified');
            
            // Hide dot and original value display
            const dot = input.parentElement.parentElement.querySelector('.modified-dot');
            if (dot) dot.style.display = 'none';
            const originalValueDiv = input.parentElement.querySelector('.original-value');
            if (originalValueDiv) originalValueDiv.style.display = 'none';
            
            // Update productData
            const row = parseInt(input.getAttribute('data-row'));
            const col = parseInt(input.getAttribute('data-col'));
            const field = input.getAttribute('data-field');
            const parsedValue = parseInt(originalValue, 10);
            
            if (!isNaN(row) && !isNaN(col) && !isNaN(parsedValue)) {
                if (field === 'days') {
                    productData[row].purchaseProjection[col].days = parsedValue;
                } else if (field === 'leadtime') {
                    productData[row].purchaseProjection[col].leadtime = parsedValue;
                } else {
                    productData[row].purchaseProjection[col].suggested = parsedValue;
                }
            }
        }
    });
    
    // Update footer (should hide it)
    updateFooter();
    
    // Limpiar tracking de modificaciones
    clearModificationTracking();
}

// =================== FORMULARIOS REACTIVOS ===================

// Sistema de detección de modificaciones y formularios reactivos
let modificationTracker = {
    forecast: new Set(),
    purchase: new Set(),
    leadtime: new Set(),
    supplier: new Set()
};

// Detectar tipo de modificación y actualizar footer (NO abrir formulario automáticamente)
function detectModificationTypeAndUpdateFooter() {
    console.log('🔍 Analizando modificaciones para actualizar footer...');
    
    const hasForecastModifications = modificationTracker.forecast.size > 0;
    const hasPurchaseModifications = modificationTracker.purchase.size > 0;
    const hasLeadTimeModifications = modificationTracker.leadtime.size > 0;
    const hasSupplierModifications = modificationTracker.supplier.size > 0;
    
    console.log('📊 Estado de modificaciones:', {
        forecast: hasForecastModifications,
        purchase: hasPurchaseModifications,
        leadtime: hasLeadTimeModifications,
        supplier: hasSupplierModifications
    });
    
    // Determinar el tipo de formulario que se necesitará
    let formType = null;
    if ((hasLeadTimeModifications || hasSupplierModifications) && !hasForecastModifications && !hasPurchaseModifications) {
        formType = 'leadtime-supplier';
    } else if (hasForecastModifications && hasPurchaseModifications) {
        formType = 'combined';
    } else if (hasForecastModifications && !hasPurchaseModifications) {
        formType = 'forecast';
    } else if (hasPurchaseModifications && !hasForecastModifications) {
        formType = 'purchase';
    }
    
    // Actualizar footer con el tipo de formulario detectado
    updateFooterWithModifications(formType);
    
    // Si hay modificaciones, evitar que updateFooter() las oculte
    if (formType) {
        console.log('📊 Footer con modificaciones detectadas - manteniendo visible');
    }
}

// Función para confirmar desde footer y mostrar formulario
function confirmModificationsAndShowForm() {
    console.log('✅ Confirmando modificaciones desde footer...');
    
    const hasForecastModifications = modificationTracker.forecast.size > 0;
    const hasPurchaseModifications = modificationTracker.purchase.size > 0;
    const hasLeadTimeModifications = modificationTracker.leadtime.size > 0;
    const hasSupplierModifications = modificationTracker.supplier.size > 0;
    
    console.log('🔍 DEBUG - Estado de modificaciones:', {
        forecast: {
            size: modificationTracker.forecast.size,
            items: Array.from(modificationTracker.forecast)
        },
        purchase: {
            size: modificationTracker.purchase.size,
            items: Array.from(modificationTracker.purchase)
        },
        leadtime: {
            size: modificationTracker.leadtime.size,
            items: Array.from(modificationTracker.leadtime)
        },
        supplier: {
            size: modificationTracker.supplier.size,
            items: Array.from(modificationTracker.supplier)
        }
    });
    
    // Determinar qué formulario mostrar
    if ((hasLeadTimeModifications || hasSupplierModifications) && !hasForecastModifications && !hasPurchaseModifications) {
        console.log('📋 Mostrando formulario de Lead Time/Proveedor');
        showLeadTimeProviderForm();
    } else if (hasForecastModifications && hasPurchaseModifications) {
        console.log('📋 Mostrando formulario combinado');
        showCombinedForm();
    } else if (hasForecastModifications && !hasPurchaseModifications) {
        console.log('📋 Mostrando formulario de Forecast');
        showForecastForm();
    } else if (hasPurchaseModifications && !hasForecastModifications) {
        console.log('📋 Mostrando formulario de Proyección de compra (actual)');
        showPurchaseForm();
    } else {
        console.log('❌ No se detectaron modificaciones válidas para ningún formulario');
        console.log('📋 Abriendo formulario por defecto (form.html)');
        window.location.href = 'form.html';
    }
}

// Tracking de modificaciones en forecast
function trackForecastModification(row, col, type) {
    const key = `${row}-${col}-${type}`;
    modificationTracker.forecast.add(key);
    console.log(`📈 Forecast modificado: ${key}`);
    
    // Actualizar footer (NO abrir formulario automáticamente)
    setTimeout(() => {
        detectModificationTypeAndUpdateFooter();
    }, 500); // Delay para permitir múltiples modificaciones
}

// Tracking de modificaciones en proyección de compra
function trackPurchaseModification(row, col, field) {
    const key = `${row}-${col}-${field}`;
    modificationTracker.purchase.add(key);
    console.log(`💰 Proyección de compra modificada: ${key}`);
    
    // Actualizar footer (NO abrir formulario automáticamente)
    setTimeout(() => {
        detectModificationTypeAndUpdateFooter();
    }, 500);
}

// Tracking de modificaciones en lead time
function trackLeadTimeModification(row, col) {
    const key = `${row}-${col}-leadtime`;
    modificationTracker.leadtime.add(key);
    console.log(`⏱️ Lead Time modificado: ${key}`);
    
    // Actualizar footer (NO abrir formulario automáticamente)
    setTimeout(() => {
        detectModificationTypeAndUpdateFooter();
    }, 500);
}

// Tracking de modificaciones en proveedor (futuro)
function trackSupplierModification(row, col) {
    const key = `${row}-${col}-supplier`;
    modificationTracker.supplier.add(key);
    console.log(`🏢 Proveedor modificado: ${key}`);
    console.log(`📊 modificationTracker.supplier size: ${modificationTracker.supplier.size}`);
    console.log(`📊 modificationTracker.supplier contents:`, Array.from(modificationTracker.supplier));
    
    // Actualizar footer (NO abrir formulario automáticamente)
    setTimeout(() => {
        detectModificationTypeAndUpdateFooter();
    }, 500);
}

// Obtener información del proveedor principal de productos modificados
function getMainSupplierInfo() {
    const modifiedRows = new Set();
    
    // Obtener filas con modificaciones de forecast, purchase, leadtime, etc.
    modificationTracker.forecast.forEach(key => {
        const row = parseInt(key.split('-')[0]);
        modifiedRows.add(row);
    });
    
    modificationTracker.purchase.forEach(key => {
        const row = parseInt(key.split('-')[0]);
        modifiedRows.add(row);
    });
    
    modificationTracker.leadtime.forEach(key => {
        const row = parseInt(key.split('-')[0]);
        modifiedRows.add(row);
    });
    
    modificationTracker.supplier.forEach(key => {
        const row = parseInt(key.split('-')[0]);
        modifiedRows.add(row);
    });
    
    // Obtener proveedores de los productos modificados desde la tabla DOM
    const suppliers = {};
    modifiedRows.forEach(rowIndex => {
        try {
            // Buscar información del proveedor desde el DOM si productData no está disponible
            const supplierCell = document.querySelector(`tr[data-row="${rowIndex}"] .purchase-supplier-cell .supplier-name`);
            console.log(`🔍 DEBUG: Fila ${rowIndex} - Celda encontrada:`, !!supplierCell);
            if (supplierCell) {
                const supplierText = supplierCell.textContent.trim();
                console.log(`🔍 DEBUG: Fila ${rowIndex} - Texto del proveedor: "${supplierText}"`);
                if (supplierText) {
                    suppliers[supplierText] = (suppliers[supplierText] || 0) + 1;
                }
            } else {
                console.log(`❌ DEBUG: No se encontró celda de proveedor para fila ${rowIndex}`);
                
                // Buscar con selector alternativo
                const alternativeSelector = `tr:nth-child(${parseInt(rowIndex) + 2}) .purchase-supplier-cell .supplier-name`;
                const altSupplierCell = document.querySelector(alternativeSelector);
                console.log(`🔍 DEBUG: Fila ${rowIndex} - Selector alternativo encontrado:`, !!altSupplierCell);
                if (altSupplierCell) {
                    const supplierText = altSupplierCell.textContent.trim();
                    console.log(`🔍 DEBUG: Fila ${rowIndex} - Texto alternativo: "${supplierText}"`);
                    if (supplierText) {
                        suppliers[supplierText] = (suppliers[supplierText] || 0) + 1;
                    }
                }
            }
            
            // Fallback: usar productData si está disponible
            if (typeof productData !== 'undefined' && productData[rowIndex] && productData[rowIndex].purchaseProjection) {
                const firstProjection = productData[rowIndex].purchaseProjection[0];
                if (firstProjection && firstProjection.supplier && firstProjection.supplier.name) {
                    suppliers[firstProjection.supplier.name] = (suppliers[firstProjection.supplier.name] || 0) + 1;
                }
            }
        } catch (error) {
            console.warn('Error obteniendo proveedor para fila', rowIndex, ':', error);
        }
    });
    
    // Encontrar el proveedor más común o usar uno por defecto
    let mainSupplier = 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina'; // Default
    let maxCount = 0;
    
    Object.entries(suppliers).forEach(([supplier, count]) => {
        if (count > maxCount) {
            maxCount = count;
            mainSupplier = supplier;
        }
    });
    
    // Si no hay proveedores específicos, usar un nombre genérico más apropiado
    if (Object.keys(suppliers).length === 0) {
        mainSupplier = 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina';
    }
    
    console.log('📊 Información del proveedor:', {
        modifiedRows: Array.from(modifiedRows),
        suppliers: suppliers,
        mainSupplier: mainSupplier,
        modifiedProductsCount: modifiedRows.size
    });
    
    // Debug adicional: verificar si hay modificaciones de proveedor
    // SOLO actualizar mainSupplier si hay cambios de proveedor (no solo leadtime)
    if (modificationTracker.supplier.size > 0) {
        console.log('🔍 DEBUG: Detectadas modificaciones de proveedor:', Array.from(modificationTracker.supplier));
        console.log('✅ DEBUG: Aplicando lógica de proveedor modificado (cambio manual de proveedor)');
        
        // Intentar obtener el proveedor modificado directamente del tracker
        modificationTracker.supplier.forEach(key => {
            const [row, col] = key.split('-');
            const supplierCellDirect = document.querySelector(`tbody tr:nth-child(${parseInt(row) + 1}) .purchase-supplier-cell .supplier-name`);
            if (supplierCellDirect) {
                const directSupplierText = supplierCellDirect.textContent.trim();
                console.log(`🔍 DEBUG: Proveedor directo fila ${row}: "${directSupplierText}"`);
                if (directSupplierText && directSupplierText !== mainSupplier) {
                    console.log(`🔄 DEBUG: Actualizando mainSupplier de "${mainSupplier}" a "${directSupplierText}"`);
                    mainSupplier = directSupplierText;
                }
            }
        });
    } else if (modificationTracker.leadtime.size > 0 && modificationTracker.supplier.size === 0) {
        console.log('🔍 DEBUG: Solo modificaciones de leadtime (sin cambio de proveedor)');
        console.log('✅ DEBUG: Manteniendo proveedor por defecto para cambio SOLO de leadtime');
        // mainSupplier ya está configurado por defecto, no hacer nada
    }
    
    return {
        supplier: mainSupplier,
        modifiedProductsCount: modifiedRows.size
    };
}

// Funciones para abrir cada tipo de formulario
function showForecastForm() {
    console.log('🚀 Abriendo formulario de Forecast...');
    
    // Obtener información dinámica
    const supplierInfo = getMainSupplierInfo();
    
    // Construir URL con parámetros
    const params = new URLSearchParams({
        supplier: supplierInfo.supplier,
        products: supplierInfo.modifiedProductsCount
    });
    
    window.open(`forecast-form.html?${params.toString()}`, '_blank');
}

function showCombinedForm() {
    console.log('🚀 Abriendo formulario combinado...');
    
    // Obtener información dinámica para formulario combinado
    const supplierInfo = getMainSupplierInfo();
    
    const params = new URLSearchParams({
        supplier: supplierInfo.supplier,
        products: supplierInfo.modifiedProductsCount
    });
    
    window.open(`combined-form.html?${params.toString()}`, '_blank');
}

// Variable global para almacenar referencia a la ventana del formulario de leadtime
let leadTimeFormWindow = null;

function showLeadTimeProviderForm() {
    console.log('🚀 Abriendo formulario de Lead Time/Proveedor...');
    
    // Obtener información dinámica para formulario de leadtime
    const supplierInfo = getMainSupplierInfo();
    
    // Detectar qué tipo específico de modificación de leadtime/proveedor hubo
    const hasLeadTimeModifications = modificationTracker.leadtime.size > 0;
    const hasSupplierModifications = modificationTracker.supplier.size > 0;
    
    let modificationType = 'supplier'; // Default
    
    if (hasLeadTimeModifications && hasSupplierModifications) {
        modificationType = 'both';
    } else if (hasLeadTimeModifications && !hasSupplierModifications) {
        modificationType = 'leadtime';
    } else if (hasSupplierModifications && !hasLeadTimeModifications) {
        modificationType = 'supplier';
    }
    
    console.log('📊 Tipo de modificación leadtime detectado:', {
        modificationType,
        hasLeadTime: hasLeadTimeModifications,
        hasSupplier: hasSupplierModifications,
        leadtimeTracker: Array.from(modificationTracker.leadtime),
        supplierTracker: Array.from(modificationTracker.supplier)
    });
    
    const params = new URLSearchParams({
        supplier: supplierInfo.supplier,
        products: supplierInfo.modifiedProductsCount,
        modificationType: modificationType
    });
    
    // Abrir formulario y almacenar referencia
    leadTimeFormWindow = window.open(`leadtime-form.html?${params.toString()}`, '_blank');
    
    // Verificar si la ventana se abrió correctamente
    if (leadTimeFormWindow) {
        console.log('✅ Formulario de leadtime abierto, referencia almacenada');
        
        // Detectar cuando se cierre la ventana
        const checkClosed = setInterval(() => {
            if (leadTimeFormWindow.closed) {
                leadTimeFormWindow = null;
                clearInterval(checkClosed);
                console.log('📝 Formulario de leadtime cerrado, referencia limpiada');
            }
        }, 1000);
    } else {
        console.error('❌ No se pudo abrir el formulario de leadtime');
    }
}

// Función para comunicar cambios de proveedor al formulario de leadtime abierto
function updateLeadTimeFormSupplier(previousSupplier, newSupplier) {
    console.log('🔍 Intentando comunicar cambio de proveedor...');
    console.log('📊 Ventana de leadtime:', leadTimeFormWindow);
    console.log('📊 Ventana cerrada?:', leadTimeFormWindow ? leadTimeFormWindow.closed : 'N/A');
    
    if (leadTimeFormWindow && !leadTimeFormWindow.closed) {
        console.log('✅ Ventana de leadtime válida detectada');
        
        // Intentar múltiples veces con diferentes estrategias
        let attempts = 0;
        const maxAttempts = 5;
        
        const tryUpdate = () => {
            attempts++;
            console.log(`🔄 Intento ${attempts}/${maxAttempts} de actualizar proveedor...`);
            
            try {
                // Verificar acceso a la ventana
                console.log('🔍 Verificando acceso a window:', !!leadTimeFormWindow.window);
                console.log('🔍 Verificando updateSupplierInfo:', typeof leadTimeFormWindow.updateSupplierInfo);
                
                if (leadTimeFormWindow.updateSupplierInfo && typeof leadTimeFormWindow.updateSupplierInfo === 'function') {
                    console.log(`🔄 Ejecutando updateSupplierInfo: ${previousSupplier} → ${newSupplier}`);
                    leadTimeFormWindow.updateSupplierInfo(previousSupplier, newSupplier);
                    console.log('✅ Proveedor actualizado en formulario de leadtime');
                    return;
                } else {
                    console.log('⚠️ updateSupplierInfo no disponible aún...');
                    
                    // Intentar acceder directamente al DOM de la otra ventana
                    if (leadTimeFormWindow.document) {
                        const headerElement = leadTimeFormWindow.document.getElementById('provider-header-name');
                        if (headerElement) {
                            console.log('🔄 Actualizando header directamente via DOM...');
                            headerElement.textContent = newSupplier;
                            console.log('✅ Header actualizado directamente');
                            return;
                        }
                    }
                }
                
                // Si no funcionó, intentar nuevamente
                if (attempts < maxAttempts) {
                    setTimeout(tryUpdate, 500 * attempts); // Incrementar delay
                } else {
                    console.error('❌ No se pudo actualizar después de múltiples intentos');
                    console.log('🔄 Intentando fallback via localStorage...');
                    
                    // Fallback: usar localStorage para comunicación cross-tab
                    try {
                        const updateData = {
                            previous: previousSupplier,
                            selected: newSupplier,
                            timestamp: Date.now()
                        };
                        localStorage.setItem('leadtime-supplier-update', JSON.stringify(updateData));
                        console.log('✅ Actualización enviada via localStorage');
                    } catch (localStorageError) {
                        console.error('❌ Error con localStorage:', localStorageError);
                    }
                }
                
            } catch (error) {
                console.error(`❌ Error en intento ${attempts}:`, error);
                
                if (attempts < maxAttempts) {
                    setTimeout(tryUpdate, 500 * attempts);
                }
            }
        };
        
        // Iniciar intentos
        tryUpdate();
        
    } else {
        console.log('ℹ️ No hay formulario de leadtime abierto para actualizar');
        console.log('💾 Guardando actualización en localStorage para cuando se abra el formulario...');
        
        // Guardar en localStorage para cuando se abra el formulario
        try {
            const updateData = {
                previous: previousSupplier,
                selected: newSupplier,
                timestamp: Date.now()
            };
            localStorage.setItem('leadtime-supplier-update', JSON.stringify(updateData));
            console.log('✅ Actualización guardada en localStorage');
        } catch (error) {
            console.error('❌ Error guardando en localStorage:', error);
        }
    }
}

// Función de testing para verificar la comunicación con el formulario de leadtime
function testLeadTimeFormCommunication() {
    console.log('🧪 Probando comunicación con formulario de leadtime...');
    
    if (leadTimeFormWindow && !leadTimeFormWindow.closed) {
        console.log('✅ Formulario de leadtime detectado');
        
        // Probar actualización de proveedor
        updateLeadTimeFormSupplier(
            'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina',
            'SOMOS SISTEMAS DE ENSINO S.A. | CD SJC'
        );
        
        console.log('🎯 Si el header del formulario cambió, la comunicación funciona correctamente');
    } else {
        console.log('❌ No hay formulario de leadtime abierto');
        console.log('💡 Abre el formulario de leadtime primero y luego ejecuta esta función');
    }
}

// Función para limpiar localStorage y reset
function resetLeadTimeFormCommunication() {
    console.log('🧹 Limpiando comunicación de leadtime...');
    localStorage.removeItem('leadtime-supplier-update');
    console.log('✅ localStorage limpiado');
}

// Función de testing manual para probar localStorage
function testLocalStorageCommunication() {
    console.log('🧪 Probando comunicación via localStorage...');
    
    const testData = {
        previous: 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina',
        selected: 'SOMOS SISTEMAS DE ENSINO S.A. | CD SJC',
        timestamp: Date.now()
    };
    
    localStorage.setItem('leadtime-supplier-update', JSON.stringify(testData));
    console.log('✅ Dato de prueba enviado via localStorage');
    console.log('💡 Verifica la consola del formulario de leadtime para ver si se recibe');
}

// Función para probar el sistema de pills dinámicos
window.debugPillsTracking = function() {
    console.log('🐛 DEBUG: Estado actual del tracking de modificaciones');
    console.log('📊 modificationTracker.purchase:', Array.from(modificationTracker.purchase));
    
    // Mostrar todos los purchase inputs y sus atributos
    const purchaseInputs = document.querySelectorAll('.purchase-input');
    console.log(`📊 Total purchase inputs encontrados: ${purchaseInputs.length}`);
    
    purchaseInputs.forEach((input, i) => {
        if (i < 6) { // Solo mostrar los primeros 6
            console.log(`   ${i + 1}. data-field: "${input.dataset.field}", data-row: "${input.dataset.row}", data-col: "${input.dataset.col}", value: "${input.value}"`);
        }
    });
    
    return {
        purchaseTracking: Array.from(modificationTracker.purchase),
        totalInputs: purchaseInputs.length
    };
};

// Función para debuggear información de proveedores
window.debugSupplierInfo = function() {
    console.log('🐛 DEBUG: Información actual de proveedores');
    console.log('📊 modificationTracker.supplier:', Array.from(modificationTracker.supplier));
    console.log('📊 modificationTracker.leadtime:', Array.from(modificationTracker.leadtime));
    
    // Determinar el tipo de modificación
    const hasSupplierMods = modificationTracker.supplier.size > 0;
    const hasLeadtimeMods = modificationTracker.leadtime.size > 0;
    
    let modificationType = 'ninguna';
    if (hasSupplierMods && hasLeadtimeMods) {
        modificationType = 'proveedor + leadtime';
    } else if (hasSupplierMods && !hasLeadtimeMods) {
        modificationType = 'solo proveedor';
    } else if (!hasSupplierMods && hasLeadtimeMods) {
        modificationType = 'solo leadtime';
    }
    
    console.log(`🔍 Tipo de modificación detectada: ${modificationType}`);
    
    // Probar getMainSupplierInfo
    const supplierInfo = getMainSupplierInfo();
    console.log('📊 getMainSupplierInfo() resultado:', supplierInfo);
    
    // Mostrar proveedores visibles en la tabla
    const supplierCells = document.querySelectorAll('.purchase-supplier-cell .supplier-name');
    console.log(`📊 Total celdas de proveedor encontradas: ${supplierCells.length}`);
    
    supplierCells.forEach((cell, i) => {
        if (i < 3) { // Solo mostrar las primeras 3
            const row = cell.closest('tr');
            const rowIndex = row ? Array.from(row.parentNode.children).indexOf(row) - 1 : 'unknown';
            console.log(`   ${i + 1}. Fila ${rowIndex}: "${cell.textContent.trim()}"`);
        }
    });
    
    return {
        supplierTracking: Array.from(modificationTracker.supplier),
        leadtimeTracking: Array.from(modificationTracker.leadtime),
        modificationType: modificationType,
        supplierInfo: supplierInfo,
        totalSupplierCells: supplierCells.length
    };
};

// Exponer funciones de testing globalmente
window.testLeadTimeFormCommunication = testLeadTimeFormCommunication;
window.resetLeadTimeFormCommunication = resetLeadTimeFormCommunication;
window.testLocalStorageCommunication = testLocalStorageCommunication;

function showPurchaseForm() {
    console.log('🚀 Abriendo formulario de Proyección de compra (actual)...');
    
    // Para el formulario original, también pasar información dinámica
    const supplierInfo = getMainSupplierInfo();
    
    // Detectar qué tipo específico de modificación de compra hubo
    let modificationType = 'suggested'; // Default
    let hasSuggested = false;
    let hasDays = false;
    
    // Revisar el tracker de purchase para determinar el tipo
    modificationTracker.purchase.forEach(key => {
        const field = key.split('-')[2]; // formato: row-col-field
        if (field === 'suggested') {
            hasSuggested = true;
        } else if (field === 'days') {
            hasDays = true;
        }
    });
    
    // Determinar el tipo principal de modificación
    if (hasDays && !hasSuggested) {
        modificationType = 'days';
    } else if (hasSuggested && !hasDays) {
        modificationType = 'suggested';
    } else if (hasSuggested && hasDays) {
        // Si hay ambos, priorizar 'suggested' como principal
        modificationType = 'suggested';
    }
    
    console.log('📊 Tipo de modificación detectado:', {
        modificationType,
        hasSuggested,
        hasDays,
        tracker: Array.from(modificationTracker.purchase)
    });
    
    const params = new URLSearchParams({
        supplier: supplierInfo.supplier,
        products: supplierInfo.modifiedProductsCount,
        modificationType: modificationType
    });
    
    window.open(`form.html?${params.toString()}`, '_blank');
}

// Función simplificada: solo trackear el tipo de modificación para el botón Confirmar
function updateFooterWithModifications(formType) {
    console.log('📊 Tracking tipo de modificación:', formType);
    
    const footer = document.querySelector('.page-footer');
    if (!footer) return;
    
    if (formType) {
        // Marcar que hay modificaciones reactivas para el botón Confirmar
        footer.setAttribute('data-reactive-form-type', formType);
        console.log(`✅ Footer marcado con tipo: ${formType}`);
    } else {
        // Limpiar marcado de modificaciones reactivas
        footer.removeAttribute('data-reactive-form-type');
        console.log('🔄 Footer limpiado de marcado reactivo');
    }
    
    // SIEMPRE llamar updateFooter() después para asegurar que errores se muestren correctamente
    setTimeout(() => {
        updateFooter();
        console.log('🔄 Footer actualizado después de tracking reactivo');
    }, 10);
}

// Limpiar tracking cuando se cancelen todas las modificaciones
function clearModificationTracking() {
    modificationTracker.forecast.clear();
    modificationTracker.purchase.clear();
    modificationTracker.leadtime.clear();
    modificationTracker.supplier.clear();
    console.log('🧹 Tracking de modificaciones limpiado');
    
    // Restaurar footer original y volver a lógica tradicional
    updateFooterWithModifications(null);
    
    // Llamar a updateFooter() tradicional para manejar otras modificaciones
    setTimeout(() => {
        updateFooter();
    }, 100);
}

// Integrar tracking con los event listeners existentes
function enhanceExistingEventListeners() {
    console.log('🔧 Mejorando event listeners existentes con tracking...');
    
    // Mejorar forecast inputs
    const forecastInputs = document.querySelectorAll('.forecast-input');
    forecastInputs.forEach(input => {
        // Agregar evento adicional para tracking (sin interferir con el existente)
        input.addEventListener('input', (e) => {
            const row = e.target.dataset.row;
            const col = e.target.dataset.col;
            const type = e.target.dataset.type;
            if (row && col && type) {
                trackForecastModification(parseInt(row), parseInt(col), type);
            }
        });
    });
    
    // Mejorar purchase inputs
    const purchaseInputs = document.querySelectorAll('.purchase-input');
    purchaseInputs.forEach(input => {
        // Agregar evento adicional para tracking
        input.addEventListener('input', (e) => {
            const row = e.target.dataset.row;
            const col = e.target.dataset.col;
            const field = e.target.dataset.field || 'suggested';
            if (row && col) {
                if (field === 'leadtime') {
                    trackLeadTimeModification(parseInt(row), parseInt(col));
                } else {
                    trackPurchaseModification(parseInt(row), parseInt(col), field);
                }
            }
        });
    });
}

// Integrar tracking con los event listeners existentes
function initializeTrackingSystem() {
    // Esperar un poco para que se inicialicen los otros event listeners
    setTimeout(() => {
        enhanceExistingEventListeners();
        
        // IMPORTANTE: Agregar event listener al botón Confirmar
        const confirmButton = document.getElementById('confirm-projections');
        if (confirmButton) {
            confirmButton.addEventListener('click', (e) => {
                const footer = document.querySelector('.page-footer');
                const reactiveFormType = footer?.getAttribute('data-reactive-form-type');
                
                if (reactiveFormType) {
                    // Si hay modificaciones reactivas, usar el sistema reactivo
                    console.log('🚀 Botón Confirmar clickeado - usando sistema reactivo');
                    e.preventDefault(); // Evitar comportamiento por defecto
                    confirmModificationsAndShowForm();
                } else {
                    // Si NO hay modificaciones reactivas, usar formulario original
                    console.log('🚀 Botón Confirmar clickeado - usando formulario original');
                    window.location.href = 'form.html';
                }
            });
            console.log('✅ Event listener del botón Confirmar agregado');
        } else {
            console.log('❌ Botón Confirmar no encontrado');
        }
        
        // Agregar event listener al botón Cancelar del footer
        const cancelButton = document.querySelector('.page-footer .button.secondary');
        if (cancelButton) {
            cancelButton.addEventListener('click', (e) => {
                console.log('❌ Botón Cancelar clickeado - limpiando modificaciones');
                e.preventDefault();
                cancelAllModifications(); // Esto ya limpia tanto tradicionales como reactivas
            });
            console.log('✅ Event listener del botón Cancelar agregado');
        }
        
        console.log('✅ Sistema de formularios reactivos inicializado');
    }, 1000);
}

// Función global para testing
window.testFormDetection = function() {
    console.log('🧪 Probando detección de formularios...');
    console.log('Modificaciones actuales:', modificationTracker);
    detectModificationTypeAndUpdateFooter();
};

// Función global para confirmar modificaciones (testing)
window.confirmModificationsAndShowForm = confirmModificationsAndShowForm;

// Función de testing para simular modificaciones reactivas
window.testFooterVisibility = function() {
    console.log('🧪 Probando footer con modificaciones reactivas...');
    
    // Simular modificación de forecast
    trackForecastModification(0, 0, 'avg');
    
    setTimeout(() => {
        const footer = document.querySelector('.page-footer');
        const reactiveFormType = footer?.getAttribute('data-reactive-form-type');
        const countElement = document.getElementById('modifications-count');
        
        console.log('📊 Estado del footer:', {
            display: footer?.style.display,
            isVisible: footer?.offsetHeight > 0,
            reactiveFormType: reactiveFormType,
            countText: countElement?.textContent,
            modifiedCount: countModifiedProducts()
        });
    }, 600);
};

// Función para verificar que el footer original funciona
window.testOriginalFooter = function() {
    console.log('🧪 Probando footer original (sin modificaciones reactivas)...');
    
    // Limpiar modificaciones reactivas
    clearModificationTracking();
    
    // Llamar updateFooter directamente
    updateFooter();
    
    setTimeout(() => {
        const footer = document.querySelector('.page-footer');
        const countElement = document.getElementById('modifications-count');
        const reactiveFormType = footer?.getAttribute('data-reactive-form-type');
        
        console.log('📊 Footer original:', {
            display: footer?.style.display,
            countText: countElement?.textContent,
            modifiedCount: countModifiedProducts(),
            reactiveFormType: reactiveFormType || 'ninguno'
        });
    }, 100);
};

// Función para simular clic en botón Confirmar
window.testConfirmButton = function() {
    console.log('🧪 Probando botón Confirmar...');
    
    const confirmButton = document.getElementById('confirm-projections');
    if (confirmButton) {
        confirmButton.click();
    } else {
        console.log('❌ Botón Confirmar no encontrado');
    }
};

// Función para probar información del proveedor
window.testSupplierInfo = function() {
    console.log('🧪 Probando información del proveedor...');
    
    // Simular algunas modificaciones
    trackForecastModification(0, 0, 'avg');
    trackForecastModification(1, 1, 'avg');
    
    // Obtener información del proveedor
    const supplierInfo = getMainSupplierInfo();
    
    console.log('📊 Información obtenida:', supplierInfo);
    
    return supplierInfo;
};

// Función para probar apertura de formulario con parámetros
window.testFormWithParams = function() {
    console.log('🧪 Probando apertura de formulario con parámetros...');
    
    // Simular modificación
    trackForecastModification(0, 0, 'avg');
    
    // Abrir formulario
    showForecastForm();
};

// NUEVA FUNCIÓN DE DEBUGGING COMPLETO
window.debugFooterSystem = function() {
    console.log('🔍 DIAGNÓSTICO COMPLETO DEL FOOTER');
    console.log('=====================================');
    
    // 1. Verificar que el botón existe
    const confirmButton = document.getElementById('confirm-projections');
    console.log('1. Botón Confirmar:', confirmButton ? '✅ ENCONTRADO' : '❌ NO ENCONTRADO');
    
    if (confirmButton) {
        console.log('   - ID:', confirmButton.id);
        console.log('   - Clases:', confirmButton.className);
        console.log('   - Texto:', confirmButton.textContent);
    }
    
    // 2. Verificar estado del footer
    const footer = document.querySelector('.page-footer');
    console.log('2. Footer:', footer ? '✅ ENCONTRADO' : '❌ NO ENCONTRADO');
    
    if (footer) {
        console.log('   - Display:', footer.style.display);
        console.log('   - Visible:', footer.offsetHeight > 0);
        console.log('   - data-reactive-form-type:', footer.getAttribute('data-reactive-form-type') || 'NINGUNO');
    }
    
    // 3. Verificar tracking de modificaciones
    console.log('3. Tracking de modificaciones:');
    console.log('   - Forecast:', Array.from(modificationTracker.forecast));
    console.log('   - Purchase:', Array.from(modificationTracker.purchase));
    console.log('   - LeadTime:', Array.from(modificationTracker.leadtime));
    console.log('   - Supplier:', Array.from(modificationTracker.supplier));
    
    // 4. Simular modificación y verificar
    console.log('4. Simulando modificación de forecast...');
    trackForecastModification(0, 0, 'avg');
    
    setTimeout(() => {
        console.log('5. Después de trackear (500ms después):');
        const footerAfter = document.querySelector('.page-footer');
        console.log('   - data-reactive-form-type:', footerAfter?.getAttribute('data-reactive-form-type') || 'NINGUNO');
        console.log('   - Footer visible:', footerAfter?.offsetHeight > 0);
        
        // 6. Simular click en confirmar
        console.log('6. Simulando click en Confirmar...');
        if (confirmButton) {
            confirmButton.click();
        }
    }, 600);
    
    return 'Diagnóstico iniciado - verifica consola';
};

// FUNCIÓN PARA FORZAR REINICCIALIZACIÓN
window.forceReinitialize = function() {
    console.log('🔄 Forzando reinicialización del sistema...');
    
    // Limpiar todo
    clearModificationTracking();
    
    // Reinicializar después de un momento
    setTimeout(() => {
        enhanceExistingEventListeners();
        
        // Reagregar event listener al botón Confirmar
        const confirmButton = document.getElementById('confirm-projections');
        if (confirmButton) {
            // Remover listeners previos (si existen)
            const newButton = confirmButton.cloneNode(true);
            confirmButton.parentNode.replaceChild(newButton, confirmButton);
            
            // Agregar nuevo listener
            newButton.addEventListener('click', (e) => {
                const footer = document.querySelector('.page-footer');
                const reactiveFormType = footer?.getAttribute('data-reactive-form-type');
                
                console.log('🚀 BOTÓN CONFIRMAR CLICKEADO');
                console.log('   - Tipo reactivo:', reactiveFormType || 'NINGUNO');
                
                if (reactiveFormType) {
                    console.log('   - Usando sistema reactivo');
                    e.preventDefault();
                    confirmModificationsAndShowForm();
                } else {
                    console.log('   - Usando formulario original');
                    window.location.href = 'form.html';
                }
            });
            
            console.log('✅ Event listener del botón Confirmar RENOVADO');
        }
        
        console.log('✅ Reinicialización completa');
    }, 100);
    
    return 'Sistema reinicializado';
};

// FUNCIÓN PARA PROBAR PASO A PASO
window.testStepByStep = function() {
    console.log('🔍 PRUEBA PASO A PASO');
    console.log('====================');
    
    console.log('PASO 1: Limpiar todo...');
    clearModificationTracking();
    
    setTimeout(() => {
        console.log('PASO 2: Modificar un forecast...');
        
        // Buscar un input de forecast real en la página
        const forecastInput = document.querySelector('.forecast-input');
        if (forecastInput) {
            console.log('   - Input encontrado:', forecastInput);
            console.log('   - data-row:', forecastInput.dataset.row);
            console.log('   - data-col:', forecastInput.dataset.col);
            console.log('   - data-type:', forecastInput.dataset.type);
            
            // Modificar el valor real
            const originalValue = forecastInput.value;
            forecastInput.value = parseInt(originalValue) + 100;
            
            // Disparar el evento input manualmente
            forecastInput.dispatchEvent(new Event('input', { bubbles: true }));
            
            console.log('   - Valor cambiado de', originalValue, 'a', forecastInput.value);
            
            setTimeout(() => {
                console.log('PASO 3: Verificar después de modificación...');
                const footer = document.querySelector('.page-footer');
                console.log('   - Footer visible:', footer?.offsetHeight > 0);
                console.log('   - data-reactive-form-type:', footer?.getAttribute('data-reactive-form-type') || 'NINGUNO');
                console.log('   - Modificaciones forecast:', Array.from(modificationTracker.forecast));
                
                console.log('PASO 4: Intentar click en Confirmar...');
                const confirmBtn = document.getElementById('confirm-projections');
                if (confirmBtn) {
                    console.log('   - Botón existe, simulando click...');
                    confirmBtn.click();
                } else {
                    console.log('   - ❌ Botón NO existe');
                }
            }, 700);
            
        } else {
            console.log('❌ No se encontró ningún input de forecast en la página');
            console.log('Inputs disponibles:');
            const allInputs = document.querySelectorAll('input[type="number"]');
            allInputs.forEach((input, i) => {
                if (i < 5) { // Solo mostrar los primeros 5
                    console.log(`   ${i + 1}. Clases: ${input.className}, data-row: ${input.dataset.row}`);
                }
            });
        }
    }, 100);
    
    return 'Prueba paso a paso iniciada';
};

// FUNCIÓN ESPECÍFICA PARA PROBAR COMBINADO (FORECAST + PURCHASE)
window.testCombinedModifications = function() {
    console.log('🔄 PRUEBA DE MODIFICACIONES COMBINADAS');
    console.log('=====================================');
    
    console.log('PASO 1: Limpiar todo...');
    clearModificationTracking();
    
    setTimeout(() => {
        console.log('PASO 2: Modificar FORECAST (Promedio)...');
        
        // Buscar y modificar forecast
        const forecastInput = document.querySelector('.forecast-input[data-type="avg"]');
        if (forecastInput) {
            const originalForecast = forecastInput.value;
            forecastInput.value = parseInt(originalForecast) + 50;
            forecastInput.dispatchEvent(new Event('input', { bubbles: true }));
            console.log(`   ✅ Forecast modificado: ${originalForecast} → ${forecastInput.value}`);
            console.log(`   - Row: ${forecastInput.dataset.row}, Col: ${forecastInput.dataset.col}`);
        } else {
            console.log('   ❌ No se encontró input de forecast');
        }
        
        setTimeout(() => {
            console.log('PASO 3: Modificar PURCHASE (Compra sugerida o Periodo)...');
            
            // Buscar purchase input (compra sugerida o días de cobertura)
            const purchaseInput = document.querySelector('.purchase-input[data-field="suggested"], .purchase-input[data-field="days"]');
            if (purchaseInput) {
                const originalPurchase = purchaseInput.value;
                purchaseInput.value = parseInt(originalPurchase) + 10;
                purchaseInput.dispatchEvent(new Event('input', { bubbles: true }));
                console.log(`   ✅ Purchase modificado: ${originalPurchase} → ${purchaseInput.value}`);
                console.log(`   - Row: ${purchaseInput.dataset.row}, Col: ${purchaseInput.dataset.col}, Field: ${purchaseInput.dataset.field}`);
            } else {
                console.log('   ❌ No se encontró input de purchase');
                console.log('   Inputs de purchase disponibles:');
                const allPurchaseInputs = document.querySelectorAll('.purchase-input');
                allPurchaseInputs.forEach((input, i) => {
                    if (i < 3) {
                        console.log(`     ${i + 1}. data-field: ${input.dataset.field}, data-row: ${input.dataset.row}`);
                    }
                });
            }
            
            setTimeout(() => {
                console.log('PASO 4: Verificar detección combinada...');
                const footer = document.querySelector('.page-footer');
                const formType = footer?.getAttribute('data-reactive-form-type');
                
                console.log('📊 Estado final:');
                console.log('   - Modificaciones forecast:', Array.from(modificationTracker.forecast));
                console.log('   - Modificaciones purchase:', Array.from(modificationTracker.purchase));
                console.log('   - Tipo detectado:', formType || 'NINGUNO');
                console.log('   - Footer visible:', footer?.offsetHeight > 0);
                
                if (formType === 'combined') {
                    console.log('   ✅ ÉXITO: Detectado como combinado');
                } else {
                    console.log('   ❌ ERROR: Debería ser "combined" pero es:', formType);
                }
                
                console.log('PASO 5: Simular click en Confirmar...');
                const confirmBtn = document.getElementById('confirm-projections');
                if (confirmBtn && formType) {
                    confirmBtn.click();
                    console.log('   ✅ Click simulado - debería abrir formulario:', formType);
                }
            }, 800);
        }, 600);
    }, 100);
    
    return 'Prueba de modificaciones combinadas iniciada';
};

// FUNCIÓN DE PRUEBA PARA FOOTER REACTIVO
window.testReactiveFooter = function() {
    console.log('🧪 PROBANDO FOOTER REACTIVO DE LA TABLA');
    console.log('=====================================');
    
    const footer = document.querySelector('.page-footer');
    
    // 1. Estado inicial
    console.log('PASO 1: Estado inicial del footer');
    console.log('   - Footer visible:', footer?.offsetHeight > 0);
    console.log('   - Display style:', window.getComputedStyle(footer).display);
    
    // 2. Simular modificación de celda
    setTimeout(() => {
        console.log('PASO 2: Simulando modificación de celda...');
        
        // Buscar un input de forecast y modificarlo
        const forecastInput = document.querySelector('.forecast-input[data-type="avg"]');
        if (forecastInput) {
            const originalValue = forecastInput.value;
            forecastInput.value = parseInt(originalValue) + 100;
            forecastInput.dispatchEvent(new Event('input', { bubbles: true }));
            
            console.log(`   ✅ Modificado: ${originalValue} → ${forecastInput.value}`);
            
            // 3. Verificar que el footer aparece
            setTimeout(() => {
                console.log('PASO 3: Verificando visibilidad del footer...');
                console.log('   - Footer visible:', footer?.offsetHeight > 0);
                console.log('   - Display style:', window.getComputedStyle(footer).display);
                console.log('   - Modificaciones detectadas:', countModifiedProducts());
                
                if (footer?.offsetHeight > 0) {
                    console.log('   ✅ ÉXITO: Footer visible después de modificación');
                } else {
                    console.log('   ❌ ERROR: Footer no visible después de modificación');
                }
            }, 500);
        } else {
            console.log('   ❌ ERROR: No se encontró input de forecast para modificar');
        }
    }, 100);
    
    return 'Prueba de footer reactivo iniciada';
};

// Función para probar pills dinámicos
window.testPillGeneration = function() {
    console.log('🧪 Probando generación dinámica de pills...');
    
    // Simular modificación de forecast únicamente
    trackForecastModification(0, 0, 'avg');
    
    console.log('✅ Modificación de forecast simulada');
    console.log('📊 Para ver el pill "PROMEDIO", abre el formulario de forecast');
    console.log('💡 Ejecuta: testFormWithParams() y verifica que el pill diga "PROMEDIO"');
    
    return {
        forecast: Array.from(modificationTracker.forecast),
        purchase: Array.from(modificationTracker.purchase),
        expectedPill: 'PROMEDIO'
    };
};

// =================== FIN FORMULARIOS REACTIVOS ===================

// Position dropdown relative to cell
function positionDropdown(cell, dropdown) {
    const rect = cell.getBoundingClientRect();
    dropdown.style.top = `${rect.bottom + 2}px`;
    dropdown.style.left = `${rect.left}px`;
    dropdown.style.width = `${rect.width}px`;
}

// Check if supplier has been modified and update dot visibility
function checkSupplierModification(cell) {
    console.log('🔍 checkSupplierModification iniciado para celda:', cell);
    
    const supplierName = cell.querySelector('.supplier-name');
    const supplierId = cell.querySelector('.supplier-id');
    const originalValue = cell.querySelector('.original-supplier-value');
    const dot = cell.querySelector('.modified-dot');
    
    console.log('📋 Elementos encontrados:', {
        supplierName: supplierName?.textContent,
        supplierId: supplierId?.textContent,
        originalValue: originalValue?.textContent,
        dot: !!dot
    });
    
    if (!supplierName || !supplierId || !originalValue || !dot) {
        console.warn('⚠️ Faltan elementos en la celda:', {
            supplierName: !!supplierName,
            supplierId: !!supplierId,
            originalValue: !!originalValue,
            dot: !!dot
        });
        return;
    }
    
    const currentValue = `${supplierName.textContent}|${supplierId.textContent}`;
    const originalValueText = originalValue.textContent;
    const row = cell.parentElement.rowIndex - 1; // Adjust for header row
    const col = cell.cellIndex;
    
    console.log('🔄 Comparando valores:', {
        currentValue,
        originalValueText,
        different: currentValue !== originalValueText,
        row,
        col
    });
    
    if (currentValue !== originalValueText) {
        // Track modification but don't show dot (per user request)
        console.log('✅ Tracking modificación de proveedor (sin dot visual)');
        dot.style.display = 'none'; // Keep dot hidden
        trackSupplierModification(row, col);
        
        // Auto-modify the leadtime cell when supplier changes
        console.log('⚡ Marcando celda Leadtime como modificada automáticamente...');
        autoModifyLeadtimeCell(cell);
    } else {
        // Remove tracking and keep dot hidden
        console.log('❌ Removiendo tracking de modificación de proveedor');
        dot.style.display = 'none';
        removeSupplierModification(row, col);
        
        // Auto-remove leadtime modification when supplier reverts
        console.log('⚡ Removiendo modificación automática de celda Leadtime...');
        autoRemoveLeadtimeModification(cell);
    }
}

// Remove supplier modification tracking
function removeSupplierModification(row, col) {
    const key = `${row}-${col}-supplier`;
    modificationTracker.supplier.delete(key);
    console.log(`🏢 Proveedor modificación removida: ${key}`);
    console.log(`📊 modificationTracker.supplier size: ${modificationTracker.supplier.size}`);
    console.log(`📊 modificationTracker.supplier contents:`, Array.from(modificationTracker.supplier));
}

// Auto-modify the leadtime cell when supplier changes
function autoModifyLeadtimeCell(supplierCell) {
    console.log('⚡ autoModifyLeadtimeCell iniciado para:', supplierCell);
    
    // Find the next cell in the same row (leadtime cell)
    const leadtimeCell = supplierCell.nextElementSibling;
    
    if (!leadtimeCell) {
        console.warn('⚠️ No se encontró celda de leadtime siguiente');
        return;
    }
    
    console.log('📋 Celda leadtime encontrada:', leadtimeCell);
    
    // Check if it's an editable leadtime cell
    if (!leadtimeCell.classList.contains('purchase-leadtime-cell-editable')) {
        console.warn('⚠️ La celda siguiente no es una celda de leadtime editable');
        return;
    }
    
    // Find the modified dot and input in the leadtime cell
    const dot = leadtimeCell.querySelector('.modified-dot');
    const input = leadtimeCell.querySelector('.purchase-input');
    
    if (!dot || !input) {
        console.warn('⚠️ No se encontraron elementos en celda leadtime:', { dot: !!dot, input: !!input });
        return;
    }
    
    // Store the original value before changing
    const originalValue = input.value;
    console.log('📋 Valor original de leadtime:', originalValue);
    
    // Store original value if not already stored
    if (!input.getAttribute('data-original-value')) {
        input.setAttribute('data-original-value', originalValue);
    }
    
    // Get new leadtime value based on supplier (from the supplier cell that triggered this)
    const supplierName = supplierCell.querySelector('.supplier-name').textContent;
    let newLeadtimeValue;
    
    if (supplierName.includes('SOMOS SISTEMAS')) {
        newLeadtimeValue = '24'; // SOMOS leadtime
    } else if (supplierName.includes('JCS BRASIL')) {
        newLeadtimeValue = '18'; // JCS leadtime
    } else {
        newLeadtimeValue = originalValue; // Default to original
    }
    
    // Only proceed if the value is actually changing
    if (newLeadtimeValue !== originalValue) {
        input.value = newLeadtimeValue;
        
        // Mark the leadtime cell as modified using existing system
        input.classList.add('modified');
        dot.style.display = 'block';
        
        // Use existing original-value display system
        const originalValueDiv = leadtimeCell.querySelector('.original-value');
        if (originalValueDiv) {
            originalValueDiv.textContent = originalValue;
            originalValueDiv.style.display = 'block';
        }
        
        console.log('✅ Usando sistema original de visualización:', { newValue: newLeadtimeValue, originalValue });
    } else {
        console.log('⏭️ Valor de leadtime no cambió, saltando modificación');
        return;
    }
    
    // Get row and col for tracking
    const row = input.getAttribute('data-row');
    const col = input.getAttribute('data-col');
    
    console.log('✅ Marcando leadtime como modificado:', { row, col, oldValue: originalValue, newValue: newLeadtimeValue });
    
    // Track the modification
    if (row !== null && col !== null) {
        trackLeadTimeModification(parseInt(row), parseInt(col));
    }
}

// Auto-remove leadtime modification when supplier reverts
function autoRemoveLeadtimeModification(supplierCell) {
    console.log('⚡ autoRemoveLeadtimeModification iniciado para:', supplierCell);
    
    // Find the next cell in the same row (leadtime cell)
    const leadtimeCell = supplierCell.nextElementSibling;
    
    if (!leadtimeCell) {
        console.warn('⚠️ No se encontró celda de leadtime siguiente');
        return;
    }
    
    console.log('📋 Celda leadtime encontrada:', leadtimeCell);
    
    // Check if it's an editable leadtime cell
    if (!leadtimeCell.classList.contains('purchase-leadtime-cell-editable')) {
        console.warn('⚠️ La celda siguiente no es una celda de leadtime editable');
        return;
    }
    
    // Find the modified dot and input in the leadtime cell
    const dot = leadtimeCell.querySelector('.modified-dot');
    const input = leadtimeCell.querySelector('.purchase-input');
    
    if (!dot || !input) {
        console.warn('⚠️ No se encontraron elementos en celda leadtime:', { dot: !!dot, input: !!input });
        return;
    }
    
    // Get original value from data attribute or default
    const originalValue = input.getAttribute('data-original-value') || input.defaultValue;
    
    // Restore original leadtime value
    input.value = originalValue;
    
    // Remove the modification from leadtime cell using existing system
    input.classList.remove('modified');
    dot.style.display = 'none';
    
    // Hide original value display using existing system
    const originalValueDiv = leadtimeCell.querySelector('.original-value');
    if (originalValueDiv) {
        originalValueDiv.style.display = 'none';
        originalValueDiv.textContent = '';
    }
    
    // Get row and col for tracking removal
    const row = input.getAttribute('data-row');
    const col = input.getAttribute('data-col');
    
    console.log('❌ Removiendo modificación de leadtime:', { row, col, restoredValue: originalValue });
    
    // Remove from tracking
    if (row !== null && col !== null) {
        const key = `${row}-${col}-leadtime`;
        modificationTracker.leadtime.delete(key);
        console.log(`⏱️ Lead Time modificación removida: ${key}`);
    }
}



// Setup supplier dropdown functionality
function setupSupplierDropdowns() {
    // Create global dropdown element
    let globalDropdown = document.getElementById('supplier-dropdown-global');
    let currentActiveCell = null; // Track the currently active cell directly
    
    if (!globalDropdown) {
        globalDropdown = document.createElement('div');
        globalDropdown.id = 'supplier-dropdown-global';
        globalDropdown.className = 'supplier-dropdown';
        globalDropdown.innerHTML = `
            <div class="supplier-dropdown-option selected" data-value="santa-catarina">
                <div class="supplier-dropdown-option-content">
                    <div class="supplier-dropdown-name">JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina</div>
                    <div class="supplier-dropdown-id">9600020559</div>
                </div>
            </div>
            <div class="supplier-dropdown-option" data-value="somos-sjc">
                <div class="supplier-dropdown-option-content">
                    <div class="supplier-dropdown-name">SOMOS SISTEMAS DE ENSINO S.A. | CD SJC</div>
                    <div class="supplier-dropdown-id">9500189860</div>
                </div>
            </div>
        `;
        document.body.appendChild(globalDropdown);
    }
    
    const supplierCells = document.querySelectorAll('.purchase-supplier-cell.supplier-with-chevron');
    
    supplierCells.forEach(cell => {
        const supplierName = cell.querySelector('.supplier-name');
        const supplierId = cell.querySelector('.supplier-id');
        
        // Focus event - show dropdown
        cell.addEventListener('focus', () => {
            console.log('🎯 Focus en celda de proveedor:', cell);
            currentActiveCell = cell; // Store direct reference
            positionDropdown(cell, globalDropdown);
            globalDropdown.classList.add('show');
        });
        
        // Blur event - hide dropdown (with delay to allow clicks)
        cell.addEventListener('blur', (e) => {
            setTimeout(() => {
                if (!globalDropdown.contains(document.activeElement) && document.activeElement !== cell) {
                    globalDropdown.classList.remove('show');
                    currentActiveCell = null; // Clear reference
                }
            }, 100);
        });
        
        // Click event on cell - toggle dropdown
        cell.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('🖱️ Click en celda de proveedor:', cell);
            currentActiveCell = cell; // Store direct reference
            positionDropdown(cell, globalDropdown);
            cell.focus();
        });
        
        // Add data attributes to cells for identification
        const actualRowIndex = cell.parentElement.rowIndex - 1; // Subtract 1 to exclude header
        cell.setAttribute('data-row', actualRowIndex);
        
        // Initialize modification state
        checkSupplierModification(cell);
    });
    
    // Handle option selection for global dropdown
    const options = globalDropdown.querySelectorAll('.supplier-dropdown-option');
    options.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            
            // Use the direct reference to the active cell
            if (!currentActiveCell) {
                console.error('❌ No hay celda activa almacenada');
                return;
            }
            
            console.log('✅ Usando celda activa directa:', currentActiveCell);
            
            const supplierName = currentActiveCell.querySelector('.supplier-name');
            const supplierId = currentActiveCell.querySelector('.supplier-id');
            
            // Remove selected class from all options
            options.forEach(opt => opt.classList.remove('selected'));
            
            // Add selected class to clicked option
            option.classList.add('selected');
            
            // Guardar el proveedor anterior para la comunicación
            const previousSupplierName = supplierName.textContent;
            
            // Update the supplier display
            const optionValue = option.getAttribute('data-value');
            let newSupplierName = '';
            
            if (optionValue === 'santa-catarina') {
                newSupplierName = 'JCS BRASIL ELETRODOMESTICOS S.A. | Santa Catarina';
                supplierName.textContent = newSupplierName;
                supplierId.textContent = '9600020559';
            } else if (optionValue === 'somos-sjc') {
                newSupplierName = 'SOMOS SISTEMAS DE ENSINO S.A. | CD SJC';
                supplierName.textContent = newSupplierName;
                supplierId.textContent = '9500189860';
            }
            
            // Comunicar cambio al formulario de leadtime si está abierto
            if (previousSupplierName !== newSupplierName) {
                console.log(`🔄 Comunicando cambio de proveedor: ${previousSupplierName} → ${newSupplierName}`);
                updateLeadTimeFormSupplier(previousSupplierName, newSupplierName);
            }
            
            // Check if supplier has been modified and update dot
            console.log('🔍 Verificando modificación de proveedor...');
            checkSupplierModification(currentActiveCell);
            
            // Update footer
            console.log('📊 Actualizando footer...');
            updateFooter();
            
            // Hide dropdown
            globalDropdown.classList.remove('show');
            currentActiveCell.blur();
            currentActiveCell = null; // Clear reference
        });
    });
    
    // Add keyboard navigation to supplier cells
    supplierCells.forEach(cell => {
        cell.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (globalDropdown.classList.contains('show')) {
                    globalDropdown.classList.remove('show');
                    currentActiveCell = null; // Clear reference
                } else {
                    console.log('⌨️ Teclado en celda de proveedor:', cell);
                    currentActiveCell = cell; // Store direct reference
                    positionDropdown(cell, globalDropdown);
                    globalDropdown.classList.add('show');
                }
            } else if (e.key === 'Escape') {
                globalDropdown.classList.remove('show');
                currentActiveCell = null; // Clear reference
                cell.blur();
            }
        });
    });
    
    // Reposition dropdown on scroll or resize
    window.addEventListener('scroll', () => {
        if (globalDropdown.classList.contains('show') && currentActiveCell) {
            positionDropdown(currentActiveCell, globalDropdown);
        }
    });
    
    window.addEventListener('resize', () => {
        if (globalDropdown.classList.contains('show') && currentActiveCell) {
            positionDropdown(currentActiveCell, globalDropdown);
        }
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        const isSupplierCell = e.target.closest('.purchase-supplier-cell.supplier-with-chevron');
        const isDropdownOption = e.target.closest('.supplier-dropdown');
        
        if (!isSupplierCell && !isDropdownOption && globalDropdown.classList.contains('show')) {
            globalDropdown.classList.remove('show');
            currentActiveCell = null; // Clear reference
        }
    });
}


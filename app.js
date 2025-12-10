// ElectroBot - Dual-Agent AI Electronics Shopping Advisor
class DualAgentElectronicsAdvisor {
    constructor() {
        this.products = [];
        this.filteredProducts = [];
        this.selectedProducts = [];
        this.currentConversationStage = 'welcome';
        this.userRequirements = {};
        this.bertAnalysis = null;
        this.conversationHistory = [];
        this.charts = {};
        this.activeDebates = [];
        this.agentScores = { techOptimist: 0, valueGuard: 0 };
        this.currentDebateTopic = null;
        
        // Agent personalities
        this.agents = {
            techOptimist: {
                name: 'TechOptimist',
                avatar: '🚀',
                personality: 'enthusiastic',
                focus: ['performance', 'innovation', 'future-proofing', 'premium features'],
                catchphrases: ['Absolutely amazing!', 'Future-proof investment!', 'Cutting-edge technology!', 'Performance beast!'],
                style: 'exclamatory'
            },
            valueGuard: {
                name: 'ValueGuard',
                avatar: '🛡️',
                personality: 'practical',
                focus: ['value', 'cost-effectiveness', 'real-world usage', 'alternatives'],
                catchphrases: ['Hold on there!', 'Let\'s be realistic...', 'But consider this...', 'Actually...'],
                style: 'cautious'
            }
        };
        
        this.initializeApp();
    }

    async initializeApp() {
        try {
            await this.loadExpandedElectronicsData();
        } catch (error) {
            console.warn('Failed to load expanded dataset, using fallback data:', error);
            this.loadFallbackData();
        }
        this.setupEventListeners();
        this.renderInitialData();
        setTimeout(() => {
            this.initializeCharts();
        }, 100);
    }

    async loadExpandedElectronicsData() {
        try {
            const response = await fetch('https://ppl-ai-code-interpreter-files.s3.amazonaws.com/web/direct-files/b82e49c2bdee3ac8e4dc9cf293c70988/4c54ce46-1a2c-47d6-9095-e272c7865061/77b07ab0.json');
            if (response.ok) {
                const expandedData = await response.json();
                this.products = expandedData;
                console.log('Loaded expanded dataset:', this.products.length, 'products');
            } else {
                throw new Error('Failed to fetch expanded dataset');
            }
        } catch (error) {
            console.warn('Using fallback dataset');
            this.loadFallbackData();
        }
        
        this.filteredProducts = [...this.products];
        this.updateDeviceCount();
    }

    loadFallbackData() {
        // Enhanced fallback dataset with 40+ electronics
        this.products = [
            // Smartphones
            {
                "product_id": "E001", "name": "iPhone 15 Pro Max", "category": "Smartphones", "brand": "Apple", "model": "A3102",
                "amazon_price": 159900, "flipkart_price": 157900, "myntra_price": null, "snapdeal_price": 161900, "croma_price": 159900,
                "amazon_rating": 4.6, "flipkart_rating": 4.4, "myntra_rating": null, "snapdeal_rating": 4.3, "croma_rating": 4.5,
                "amazon_reviews": 7891, "flipkart_reviews": 5234, "myntra_reviews": null, "snapdeal_reviews": 1247, "croma_reviews": 892,
                "display_size": "6.7 inch", "processor": "A17 Pro", "ram": "8GB", "storage": "256GB", "battery": "4441mAh",
                "camera": "48MP + 12MP + 12MP", "os": "iOS 17", "weight": "221g",
                "color_variants": ["Natural Titanium", "Blue Titanium", "White Titanium", "Black Titanium"],
                "connectivity": "5G, WiFi 6E, Bluetooth 5.3", "warranty": "1 year",
                "features": ["Face ID", "MagSafe", "Wireless Charging", "Water Resistant IP68"],
                "amazon_available": true, "flipkart_available": true, "myntra_available": false, "snapdeal_available": true, "croma_available": true,
                "description": "Latest iPhone with professional-grade camera system and titanium build",
                "price_tier": "Premium", "performance_score": 95, "camera_score": 94, "battery_score": 85, "build_quality": 98
            },
            {
                "product_id": "E002", "name": "Samsung Galaxy S24 Ultra", "category": "Smartphones", "brand": "Samsung", "model": "SM-S928B",
                "amazon_price": 129999, "flipkart_price": 127999, "myntra_price": null, "snapdeal_price": 132999, "croma_price": 129999,
                "amazon_rating": 4.4, "flipkart_rating": 4.2, "myntra_rating": null, "snapdeal_rating": 4.1, "croma_rating": 4.3,
                "amazon_reviews": 12456, "flipkart_reviews": 8934, "myntra_reviews": null, "snapdeal_reviews": 2341, "croma_reviews": 1567,
                "display_size": "6.8 inch", "processor": "Snapdragon 8 Gen 3", "ram": "12GB", "storage": "256GB", "battery": "5000mAh",
                "camera": "200MP + 50MP + 10MP + 12MP", "os": "Android 14", "weight": "232g",
                "color_variants": ["Titanium Black", "Titanium Gray", "Titanium Violet", "Titanium Yellow"],
                "connectivity": "5G, WiFi 7, Bluetooth 5.3", "warranty": "1 year",
                "features": ["S Pen", "Wireless Charging", "Reverse Charging", "Water Resistant IP68"],
                "amazon_available": true, "flipkart_available": true, "myntra_available": false, "snapdeal_available": true, "croma_available": true,
                "description": "Premium Android flagship with integrated S Pen and advanced AI features",
                "price_tier": "Premium", "performance_score": 93, "camera_score": 96, "battery_score": 88, "build_quality": 94
            },
            {
                "product_id": "E003", "name": "Google Pixel 8 Pro", "category": "Smartphones", "brand": "Google", "model": "GC3VE",
                "amazon_price": 106999, "flipkart_price": 104999, "myntra_price": null, "snapdeal_price": 109999, "croma_price": 106999,
                "amazon_rating": 4.3, "flipkart_rating": 4.1, "myntra_rating": null, "snapdeal_rating": 4.0, "croma_rating": 4.2,
                "amazon_reviews": 5678, "flipkart_reviews": 3421, "myntra_reviews": null, "snapdeal_reviews": 987, "croma_reviews": 654,
                "display_size": "6.7 inch", "processor": "Google Tensor G3", "ram": "12GB", "storage": "128GB", "battery": "5050mAh",
                "camera": "50MP + 48MP + 48MP", "os": "Android 14", "weight": "213g",
                "color_variants": ["Obsidian", "Porcelain", "Bay"], "connectivity": "5G, WiFi 7, Bluetooth 5.3", "warranty": "1 year",
                "features": ["Magic Eraser", "Night Sight", "Wireless Charging", "Water Resistant IP68"],
                "amazon_available": true, "flipkart_available": true, "myntra_available": false, "snapdeal_available": true, "croma_available": true,
                "description": "Pure Android experience with advanced computational photography",
                "price_tier": "Upper Mid", "performance_score": 88, "camera_score": 92, "battery_score": 90, "build_quality": 89
            },
            {
                "product_id": "E004", "name": "OnePlus 12", "category": "Smartphones", "brand": "OnePlus", "model": "CPH2573",
                "amazon_price": 64999, "flipkart_price": 62999, "myntra_price": null, "snapdeal_price": 66999, "croma_price": 64999,
                "amazon_rating": 4.2, "flipkart_rating": 4.0, "myntra_rating": null, "snapdeal_rating": 3.9, "croma_rating": 4.1,
                "amazon_reviews": 3456, "flipkart_reviews": 2897, "myntra_reviews": null, "snapdeal_reviews": 567, "croma_reviews": 432,
                "display_size": "6.82 inch", "processor": "Snapdragon 8 Gen 3", "ram": "12GB", "storage": "256GB", "battery": "5400mAh",
                "camera": "50MP + 64MP + 48MP", "os": "OxygenOS 14", "weight": "220g",
                "color_variants": ["Silky Black", "Flowy Emerald"], "connectivity": "5G, WiFi 7, Bluetooth 5.4", "warranty": "1 year",
                "features": ["Hasselblad Camera", "100W SuperVOOC", "Alert Slider", "In-display Fingerprint"],
                "amazon_available": true, "flipkart_available": true, "myntra_available": false, "snapdeal_available": true, "croma_available": true,
                "description": "Flagship killer with Hasselblad partnership and ultra-fast charging",
                "price_tier": "Upper Mid", "performance_score": 92, "camera_score": 85, "battery_score": 95, "build_quality": 88
            },
            {
                "product_id": "E005", "name": "Xiaomi 14 Ultra", "category": "Smartphones", "brand": "Xiaomi", "model": "2404CPN07C",
                "amazon_price": 89999, "flipkart_price": 87999, "myntra_price": null, "snapdeal_price": 91999, "croma_price": 89999,
                "amazon_rating": 4.1, "flipkart_rating": 3.9, "myntra_rating": null, "snapdeal_rating": 3.8, "croma_rating": 4.0,
                "amazon_reviews": 2341, "flipkart_reviews": 1876, "myntra_reviews": null, "snapdeal_reviews": 432, "croma_reviews": 321,
                "display_size": "6.73 inch", "processor": "Snapdragon 8 Gen 3", "ram": "12GB", "storage": "512GB", "battery": "5300mAh",
                "camera": "50MP + 50MP + 50MP + 50MP", "os": "HyperOS", "weight": "224g",
                "color_variants": ["Black", "White"], "connectivity": "5G, WiFi 7, Bluetooth 5.4", "warranty": "1 year",
                "features": ["Leica Camera", "90W Wireless Charging", "120W Wired Charging", "IP68 Rating"],
                "amazon_available": true, "flipkart_available": true, "myntra_available": false, "snapdeal_available": true, "croma_available": true,
                "description": "Photography flagship with Leica collaboration and premium build",
                "price_tier": "Upper Mid", "performance_score": 89, "camera_score": 94, "battery_score": 92, "build_quality": 91
            },
            {
                "product_id": "E006", "name": "iPhone 14", "category": "Smartphones", "brand": "Apple", "model": "A2649",
                "amazon_price": 59900, "flipkart_price": 58900, "myntra_price": null, "snapdeal_price": 61900, "croma_price": 59900,
                "amazon_rating": 4.5, "flipkart_rating": 4.3, "myntra_rating": null, "snapdeal_rating": 4.2, "croma_rating": 4.4,
                "amazon_reviews": 15432, "flipkart_reviews": 12876, "myntra_reviews": null, "snapdeal_reviews": 3421, "croma_reviews": 2156,
                "display_size": "6.1 inch", "processor": "A15 Bionic", "ram": "6GB", "storage": "128GB", "battery": "3279mAh",
                "camera": "12MP + 12MP", "os": "iOS 17", "weight": "172g",
                "color_variants": ["Blue", "Purple", "Midnight", "Starlight", "Red"], "connectivity": "5G, WiFi 6, Bluetooth 5.3", "warranty": "1 year",
                "features": ["Face ID", "MagSafe", "Wireless Charging", "Water Resistant IP68"],
                "amazon_available": true, "flipkart_available": true, "myntra_available": false, "snapdeal_available": true, "croma_available": true,
                "description": "Previous generation iPhone with excellent performance and cameras",
                "price_tier": "Mid", "performance_score": 90, "camera_score": 88, "battery_score": 78, "build_quality": 96
            },
            {
                "product_id": "E007", "name": "Nothing Phone 2", "category": "Smartphones", "brand": "Nothing", "model": "A065",
                "amazon_price": 44999, "flipkart_price": 43999, "myntra_price": null, "snapdeal_price": 46999, "croma_price": 44999,
                "amazon_rating": 4.0, "flipkart_rating": 3.8, "myntra_rating": null, "snapdeal_rating": 3.7, "croma_rating": 3.9,
                "amazon_reviews": 1876, "flipkart_reviews": 1432, "myntra_reviews": null, "snapdeal_reviews": 321, "croma_reviews": 245,
                "display_size": "6.7 inch", "processor": "Snapdragon 8+ Gen 1", "ram": "8GB", "storage": "256GB", "battery": "4700mAh",
                "camera": "50MP + 50MP", "os": "Nothing OS 2.0", "weight": "201g",
                "color_variants": ["White", "Dark Gray"], "connectivity": "5G, WiFi 6E, Bluetooth 5.3", "warranty": "1 year",
                "features": ["Glyph Interface", "Wireless Charging", "Reverse Charging", "Unique Design"],
                "amazon_available": true, "flipkart_available": true, "myntra_available": false, "snapdeal_available": true, "croma_available": true,
                "description": "Unique transparent design phone with Glyph interface",
                "price_tier": "Mid", "performance_score": 85, "camera_score": 80, "battery_score": 83, "build_quality": 88
            },

            // Laptops
            {
                "product_id": "E010", "name": "MacBook Pro 16-inch M3", "category": "Laptops", "brand": "Apple", "model": "MRW13HN/A",
                "amazon_price": 249900, "flipkart_price": 247900, "myntra_price": null, "snapdeal_price": 254900, "croma_price": 249900,
                "amazon_rating": 4.7, "flipkart_rating": 4.5, "myntra_rating": null, "snapdeal_rating": 4.4, "croma_rating": 4.6,
                "amazon_reviews": 2847, "flipkart_reviews": 1923, "myntra_reviews": null, "snapdeal_reviews": 567, "croma_reviews": 432,
                "display_size": "16.2 inch", "processor": "Apple M3 Pro", "ram": "18GB", "storage": "512GB SSD", "battery": "100Wh",
                "camera": "1080p FaceTime HD", "os": "macOS Sonoma", "weight": "2.16kg",
                "color_variants": ["Space Black", "Silver"], "connectivity": "WiFi 6E, Bluetooth 5.3, Thunderbolt 4", "warranty": "1 year",
                "features": ["Liquid Retina XDR", "Touch ID", "Force Touch Trackpad", "Studio-quality mics"],
                "amazon_available": true, "flipkart_available": true, "myntra_available": false, "snapdeal_available": true, "croma_available": true,
                "description": "Professional laptop with M3 Pro chip for demanding creative workloads",
                "price_tier": "Premium", "performance_score": 98, "camera_score": null, "battery_score": 92, "build_quality": 99
            },
            {
                "product_id": "E011", "name": "Dell XPS 15", "category": "Laptops", "brand": "Dell", "model": "9530",
                "amazon_price": 189999, "flipkart_price": 186999, "myntra_price": null, "snapdeal_price": 194999, "croma_price": 189999,
                "amazon_rating": 4.3, "flipkart_rating": 4.1, "myntra_rating": null, "snapdeal_rating": 4.0, "croma_rating": 4.2,
                "amazon_reviews": 1567, "flipkart_reviews": 1234, "myntra_reviews": null, "snapdeal_reviews": 432, "croma_reviews": 298,
                "display_size": "15.6 inch", "processor": "Intel Core i7-13700H", "ram": "16GB", "storage": "1TB SSD", "battery": "86Wh",
                "camera": "720p HD", "os": "Windows 11", "weight": "1.96kg",
                "color_variants": ["Platinum Silver"], "connectivity": "WiFi 6E, Bluetooth 5.2, USB-C, HDMI", "warranty": "1 year",
                "features": ["OLED Display", "NVIDIA RTX 4060", "InfinityEdge Display", "Premium Build"],
                "amazon_available": true, "flipkart_available": true, "myntra_available": false, "snapdeal_available": true, "croma_available": true,
                "description": "Premium Windows laptop with OLED display and RTX graphics",
                "price_tier": "Premium", "performance_score": 91, "camera_score": null, "battery_score": 85, "build_quality": 93
            },
            {
                "product_id": "E012", "name": "ASUS ROG Strix G16", "category": "Laptops", "brand": "ASUS", "model": "G614JV",
                "amazon_price": 134999, "flipkart_price": 132999, "myntra_price": null, "snapdeal_price": 139999, "croma_price": 134999,
                "amazon_rating": 4.4, "flipkart_rating": 4.2, "myntra_rating": null, "snapdeal_rating": 4.1, "croma_rating": 4.3,
                "amazon_reviews": 2143, "flipkart_reviews": 1876, "myntra_reviews": null, "snapdeal_reviews": 654, "croma_reviews": 432,
                "display_size": "16 inch", "processor": "Intel Core i7-13650HX", "ram": "16GB", "storage": "1TB SSD", "battery": "90Wh",
                "camera": "HD Webcam", "os": "Windows 11", "weight": "2.5kg",
                "color_variants": ["Eclipse Gray"], "connectivity": "WiFi 6E, Bluetooth 5.3, Multiple USB ports", "warranty": "2 years",
                "features": ["RTX 4060", "165Hz Display", "RGB Keyboard", "Advanced Cooling"],
                "amazon_available": true, "flipkart_available": true, "myntra_available": false, "snapdeal_available": true, "croma_available": true,
                "description": "Gaming laptop with high refresh rate display and powerful RTX graphics",
                "price_tier": "Upper Mid", "performance_score": 94, "camera_score": null, "battery_score": 80, "build_quality": 87
            },
            {
                "product_id": "E013", "name": "HP Spectre x360", "category": "Laptops", "brand": "HP", "model": "14-ef2013dx",
                "amazon_price": 124999, "flipkart_price": 122999, "myntra_price": null, "snapdeal_price": 127999, "croma_price": 124999,
                "amazon_rating": 4.2, "flipkart_rating": 4.0, "myntra_rating": null, "snapdeal_rating": 3.9, "croma_rating": 4.1,
                "amazon_reviews": 987, "flipkart_reviews": 765, "myntra_reviews": null, "snapdeal_reviews": 234, "croma_reviews": 167,
                "display_size": "14 inch", "processor": "Intel Core i7-1355U", "ram": "16GB", "storage": "1TB SSD", "battery": "68Wh",
                "camera": "5MP IR Camera", "os": "Windows 11", "weight": "1.39kg",
                "color_variants": ["Nightfall Black", "Natural Silver"], "connectivity": "WiFi 6E, Bluetooth 5.3, USB-C, HDMI", "warranty": "1 year",
                "features": ["2-in-1 Convertible", "OLED Touchscreen", "Pen Support", "Premium Design"],
                "amazon_available": true, "flipkart_available": true, "myntra_available": false, "snapdeal_available": true, "croma_available": true,
                "description": "Premium 2-in-1 laptop with OLED display and convertible design",
                "price_tier": "Upper Mid", "performance_score": 87, "camera_score": null, "battery_score": 88, "build_quality": 92
            },

            // Headphones
            {
                "product_id": "E020", "name": "Sony WH-1000XM5", "category": "Headphones", "brand": "Sony", "model": "WH1000XM5",
                "amazon_price": 29990, "flipkart_price": 28990, "myntra_price": null, "snapdeal_price": 31990, "croma_price": 29990,
                "amazon_rating": 4.4, "flipkart_rating": 4.2, "myntra_rating": null, "snapdeal_rating": 4.1, "croma_rating": 4.3,
                "amazon_reviews": 8234, "flipkart_reviews": 5678, "myntra_reviews": null, "snapdeal_reviews": 1456, "croma_reviews": 987,
                "display_size": null, "processor": "V1 Processor", "ram": null, "storage": null, "battery": "30 hours",
                "camera": null, "os": null, "weight": "250g",
                "color_variants": ["Black", "Silver"], "connectivity": "Bluetooth 5.2, NFC, 3.5mm", "warranty": "1 year",
                "features": ["Active Noise Cancelling", "LDAC", "Quick Charge", "Touch Controls"],
                "amazon_available": true, "flipkart_available": true, "myntra_available": false, "snapdeal_available": true, "croma_available": true,
                "description": "Premium wireless headphones with industry-leading noise cancellation",
                "price_tier": "Premium", "performance_score": 94, "camera_score": null, "battery_score": 95, "build_quality": 92
            },
            {
                "product_id": "E021", "name": "Bose QuietComfort 45", "category": "Headphones", "brand": "Bose", "model": "QC45",
                "amazon_price": 32900, "flipkart_price": 31900, "myntra_price": null, "snapdeal_price": 34900, "croma_price": 32900,
                "amazon_rating": 4.3, "flipkart_rating": 4.1, "myntra_rating": null, "snapdeal_rating": 4.0, "croma_rating": 4.2,
                "amazon_reviews": 5432, "flipkart_reviews": 3456, "myntra_reviews": null, "snapdeal_reviews": 876, "croma_reviews": 543,
                "display_size": null, "processor": null, "ram": null, "storage": null, "battery": "24 hours",
                "camera": null, "os": null, "weight": "238g",
                "color_variants": ["Black", "White Smoke"], "connectivity": "Bluetooth 5.1, 3.5mm", "warranty": "1 year",
                "features": ["Active Noise Cancelling", "TriPort Technology", "Quick Charge", "Voice Assistant"],
                "amazon_available": true, "flipkart_available": true, "myntra_available": false, "snapdeal_available": true, "croma_available": true,
                "description": "Renowned noise-cancelling headphones with exceptional comfort",
                "price_tier": "Premium", "performance_score": 90, "camera_score": null, "battery_score": 88, "build_quality": 95
            },
            {
                "product_id": "E031", "name": "Apple AirPods Pro 2nd Gen", "category": "Headphones", "brand": "Apple", "model": "MTJV3HN/A",
                "amazon_price": 26900, "flipkart_price": 25900, "myntra_price": null, "snapdeal_price": 27900, "croma_price": 26900,
                "amazon_rating": 4.7, "flipkart_rating": 4.5, "myntra_rating": null, "snapdeal_rating": 4.4, "croma_rating": 4.6,
                "amazon_reviews": 8934, "flipkart_reviews": 6234, "myntra_reviews": null, "snapdeal_reviews": 1567, "croma_reviews": 1098,
                "display_size": null, "processor": "H2 Chip", "ram": null, "storage": null, "battery": "6 hours + 24 with case",
                "camera": null, "os": null, "weight": "56g",
                "color_variants": ["White"], "connectivity": "Bluetooth 5.3, Lightning", "warranty": "2 years",
                "features": ["Premium TWS", "Active Noise Cancelling", "Quick Charge", "Voice Assistant"],
                "amazon_available": true, "flipkart_available": true, "myntra_available": false, "snapdeal_available": true, "croma_available": true,
                "description": "Premium TWS headphones from Apple delivering exceptional audio experience",
                "price_tier": "Premium", "performance_score": 96, "camera_score": null, "battery_score": 88, "build_quality": 95
            },

            // Additional categories for expanded dataset
            {
                "product_id": "E040", "name": "Samsung Galaxy Tab S9", "category": "Tablets", "brand": "Samsung", "model": "SM-X710",
                "amazon_price": 79999, "flipkart_price": 78999, "myntra_price": null, "snapdeal_price": 81999, "croma_price": 79999,
                "amazon_rating": 4.3, "flipkart_rating": 4.1, "myntra_rating": null, "snapdeal_rating": 4.0, "croma_rating": 4.2,
                "amazon_reviews": 1234, "flipkart_reviews": 987, "myntra_reviews": null, "snapdeal_reviews": 345, "croma_reviews": 234,
                "display_size": "11 inch", "processor": "Snapdragon 8 Gen 2", "ram": "8GB", "storage": "256GB", "battery": "8400mAh",
                "camera": "13MP + 6MP", "os": "Android 13", "weight": "498g",
                "color_variants": ["Beige", "Graphite"], "connectivity": "WiFi 6E, Bluetooth 5.3, USB-C", "warranty": "1 year",
                "features": ["S Pen Included", "DeX Mode", "Water Resistant IP68", "Premium Display"],
                "amazon_available": true, "flipkart_available": true, "myntra_available": false, "snapdeal_available": true, "croma_available": true,
                "description": "Premium Android tablet with S Pen for productivity and creativity",
                "price_tier": "Premium", "performance_score": 92, "camera_score": 85, "battery_score": 90, "build_quality": 93
            }
        ];
        
        this.filteredProducts = [...this.products];
        this.updateDeviceCount();
    }

    setupEventListeners() {
        // Chat functionality
        const sendBtn = document.getElementById('sendBtn');
        const messageInput = document.getElementById('messageInput');
        
        if (sendBtn) sendBtn.addEventListener('click', () => this.sendMessage());
        if (messageInput) {
            messageInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.sendMessage();
            });
        }

        // Scenario buttons
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('scenario-btn')) {
                const scenario = e.target.getAttribute('data-scenario');
                this.startDebateScenario(scenario);
            }
        });

        // Debate controls
        const newDebateBtn = document.getElementById('newDebateBtn');
        const challengeBtn = document.getElementById('challengeBtn');
        const explainBtn = document.getElementById('explainBtn');
        
        if (newDebateBtn) newDebateBtn.addEventListener('click', () => this.startNewDebate());
        if (challengeBtn) challengeBtn.addEventListener('click', () => this.challengeAgents());
        if (explainBtn) explainBtn.addEventListener('click', () => this.explainTechnicalTerms());

        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) themeToggle.addEventListener('click', () => this.toggleTheme());

        // Product filters
        const categoryFilter = document.getElementById('categoryFilter');
        const searchInput = document.getElementById('searchInput');
        const sortFilter = document.getElementById('sortFilter');
        
        if (categoryFilter) categoryFilter.addEventListener('change', (e) => this.filterByCategory(e.target.value));
        if (searchInput) searchInput.addEventListener('input', (e) => this.searchProducts(e.target.value));
        if (sortFilter) sortFilter.addEventListener('change', (e) => this.sortProducts(e.target.value));

        // View controls
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.changeView(e.target.getAttribute('data-view')));
        });

        // Compare and debate buttons
        const compareBtn = document.getElementById('compareBtn');
        const startDebateBtn = document.getElementById('startDebateBtn');
        
        if (compareBtn) compareBtn.addEventListener('click', () => this.showComparison());
        if (startDebateBtn) startDebateBtn.addEventListener('click', () => this.startProductDebate());

        // Modal close handlers
        const modalClose = document.getElementById('modalClose');
        const modalOverlay = document.getElementById('modalOverlay');
        
        if (modalClose) modalClose.addEventListener('click', () => this.closeModal());
        if (modalOverlay) modalOverlay.addEventListener('click', () => this.closeModal());
    }

    updateDeviceCount() {
        const deviceCountEl = document.getElementById('deviceCount');
        if (deviceCountEl) {
            deviceCountEl.textContent = `${this.products.length} Electronics Available`;
        }
        
        const totalDevicesEl = document.getElementById('totalDevices');
        if (totalDevicesEl) {
            totalDevicesEl.textContent = this.products.length;
        }

        const debateTopicsEl = document.getElementById('debateTopics');
        if (debateTopicsEl) {
            debateTopicsEl.textContent = this.activeDebates.length;
        }
    }

    startDebateScenario(scenario) {
        this.currentDebateTopic = scenario;
        
        let message = '';
        switch (scenario) {
            case 'smartphone':
                message = 'I want to see a debate about the best smartphones under 1 lakh';
                break;
            case 'laptop':
                message = 'Compare gaming laptops vs productivity laptops for content creators';
                break;
            case 'headphones':
                message = 'Debate premium wireless headphones - Sony vs Bose vs Apple';
                break;
            case 'custom':
                message = 'Start a debate about the best overall electronics purchase for students';
                break;
        }
        
        const input = document.getElementById('messageInput');
        if (input) {
            input.value = message;
            this.sendMessage();
        }
    }

    sendMessage() {
        const input = document.getElementById('messageInput');
        const message = input.value.trim();
        
        if (!message) return;

        this.addUserMessage(message);
        input.value = '';
        
        this.updateAIInsights(message);
        this.processDualAgentMessage(message);
    }

    addUserMessage(content) {
        const chatContainer = document.getElementById('dualChatContainer');
        if (!chatContainer) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = 'agent-message user-message';
        
        const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        messageDiv.innerHTML = `
            <div class="agent-message-avatar">
                <i class="fas fa-user"></i>
            </div>
            <div class="agent-message-content">
                <div class="message-header">
                    <span class="agent-name">You</span>
                    <span class="message-time">${time}</span>
                </div>
                <div class="message-body">${content}</div>
            </div>
        `;
        
        chatContainer.appendChild(messageDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
        
        this.conversationHistory.push({sender: 'user', content, time});
    }

    processDualAgentMessage(message) {
        this.showDualTypingIndicator();
        
        // Perform BERT analysis
        this.performEnhancedBertAnalysis(message);
        
        setTimeout(() => {
            this.hideDualTypingIndicator();
            
            // Generate responses from both agents
            this.generateDualAgentResponses(message);
            
            // Update product recommendations
            this.updateRecommendations(message);
            
        }, 3000);
    }

    performEnhancedBertAnalysis(message) {
        const analysis = this.simulateEnhancedBertAnalysis(message);
        this.bertAnalysis = analysis;
        this.showEnhancedBertAnalysis(analysis);
    }

    simulateEnhancedBertAnalysis(message) {
        const lowerMessage = message.toLowerCase();
        const requirements = {};
        const confidence = 0.87 + Math.random() * 0.13;
        
        // Enhanced category detection
        if (lowerMessage.includes('smartphone') || lowerMessage.includes('phone')) {
            requirements.category = { value: 'Smartphones', confidence: 0.96 };
        } else if (lowerMessage.includes('laptop') || lowerMessage.includes('computer')) {
            requirements.category = { value: 'Laptops', confidence: 0.94 };
        } else if (lowerMessage.includes('headphone') || lowerMessage.includes('earphone') || lowerMessage.includes('audio')) {
            requirements.category = { value: 'Headphones', confidence: 0.91 };
        } else if (lowerMessage.includes('tablet')) {
            requirements.category = { value: 'Tablets', confidence: 0.89 };
        }
        
        // Enhanced budget detection
        const budgetRegex = /(\d+)\s?(k|thousand|lakh|lakhs)/gi;
        const budgetMatch = message.match(budgetRegex);
        if (budgetMatch) {
            requirements.budget = { value: budgetMatch[0], confidence: 0.92 };
        }
        
        // Enhanced feature extraction
        const features = [];
        if (lowerMessage.includes('camera') || lowerMessage.includes('photo')) features.push({ feature: 'Camera Quality', importance: 0.92 });
        if (lowerMessage.includes('battery') || lowerMessage.includes('charge')) features.push({ feature: 'Battery Life', importance: 0.88 });
        if (lowerMessage.includes('gaming') || lowerMessage.includes('game')) features.push({ feature: 'Gaming Performance', importance: 0.96 });
        if (lowerMessage.includes('work') || lowerMessage.includes('office') || lowerMessage.includes('productivity')) features.push({ feature: 'Productivity', importance: 0.84 });
        if (lowerMessage.includes('music') || lowerMessage.includes('audio') || lowerMessage.includes('sound')) features.push({ feature: 'Audio Quality', importance: 0.93 });
        if (lowerMessage.includes('design') || lowerMessage.includes('build') || lowerMessage.includes('premium')) features.push({ feature: 'Build Quality', importance: 0.87 });
        if (lowerMessage.includes('performance') || lowerMessage.includes('speed') || lowerMessage.includes('fast')) features.push({ feature: 'Performance', importance: 0.91 });
        if (lowerMessage.includes('display') || lowerMessage.includes('screen')) features.push({ feature: 'Display Quality', importance: 0.85 });
        
        // Agent focus areas
        const techOptimistFocus = [];
        const valueGuardFocus = [];
        
        if (features.some(f => f.feature === 'Gaming Performance' || f.feature === 'Performance')) {
            techOptimistFocus.push('High Performance');
            valueGuardFocus.push('Performance/Price Ratio');
        }
        if (features.some(f => f.feature === 'Camera Quality')) {
            techOptimistFocus.push('Pro Camera Features');
            valueGuardFocus.push('Practical Camera Use');
        }
        if (features.some(f => f.feature === 'Build Quality')) {
            techOptimistFocus.push('Premium Materials');
            valueGuardFocus.push('Durability vs Cost');
        }
        
        // Default focuses if no specific features detected
        if (techOptimistFocus.length === 0) {
            techOptimistFocus.push('Latest Technology', 'Future-Proofing');
        }
        if (valueGuardFocus.length === 0) {
            valueGuardFocus.push('Value for Money', 'Practical Usage');
        }
        
        return {
            requirements,
            features,
            confidence,
            intent: this.detectIntent(message),
            complexity: this.calculateDebateComplexity(message, features),
            techOptimistFocus,
            valueGuardFocus
        };
    }

    calculateDebateComplexity(message, features) {
        let complexity = 'Medium';
        
        if (features.length >= 4) complexity = 'High';
        else if (features.length <= 1) complexity = 'Low';
        
        if (message.includes('vs') || message.includes('compare') || message.includes('debate')) {
            complexity = 'High';
        }
        
        return complexity;
    }

    showEnhancedBertAnalysis(analysis) {
        const bertContainer = document.getElementById('bertAnalysis');
        const confidenceScore = document.getElementById('confidenceScore');
        const debateComplexity = document.getElementById('debateComplexity');
        const requirementTags = document.getElementById('requirementTags');
        const techOptimistFocus = document.getElementById('techOptimistFocus');
        const valueGuardFocus = document.getElementById('valueGuardFocus');
        
        if (bertContainer) {
            bertContainer.classList.remove('hidden');
            
            if (confidenceScore) confidenceScore.textContent = Math.round(analysis.confidence * 100) + '%';
            if (debateComplexity) debateComplexity.textContent = analysis.complexity;
            
            // Create requirement tags
            if (requirementTags) {
                requirementTags.innerHTML = '';
                Object.entries(analysis.requirements).forEach(([key, data]) => {
                    const tag = document.createElement('span');
                    tag.className = 'requirement-tag';
                    tag.textContent = `${key}: ${data.value}`;
                    tag.setAttribute('data-confidence', Math.round(data.confidence * 100) + '%');
                    requirementTags.appendChild(tag);
                });
            }
            
            // Update agent focus areas
            if (techOptimistFocus) {
                techOptimistFocus.innerHTML = '';
                analysis.techOptimistFocus.forEach(focus => {
                    const tag = document.createElement('span');
                    tag.className = 'focus-tag';
                    tag.textContent = focus;
                    techOptimistFocus.appendChild(tag);
                });
            }
            
            if (valueGuardFocus) {
                valueGuardFocus.innerHTML = '';
                analysis.valueGuardFocus.forEach(focus => {
                    const tag = document.createElement('span');
                    tag.className = 'focus-tag';
                    tag.textContent = focus;
                    valueGuardFocus.appendChild(tag);
                });
            }
            
            // Update BERT chart
            if (analysis.features.length > 0) {
                this.updateBertChart(analysis.features);
            }
        }
    }

    generateDualAgentResponses(message) {
        const analysis = this.bertAnalysis;
        
        // Generate TechOptimist response
        setTimeout(() => {
            const techResponse = this.generateTechOptimistResponse(message, analysis);
            this.addAgentMessage('techOptimist', techResponse);
        }, 500);
        
        // Generate ValueGuard response
        setTimeout(() => {
            const valueResponse = this.generateValueGuardResponse(message, analysis);
            this.addAgentMessage('valueGuard', valueResponse);
        }, 1500);
        
        // Start debate if both agents have different opinions
        setTimeout(() => {
            this.initiateCrossDebate(message, analysis);
        }, 3000);
    }

    generateTechOptimistResponse(message, analysis) {
        const lowerMessage = message.toLowerCase();
        const catchphrase = this.getRandomCatchphrase('techOptimist');
        
        if (lowerMessage.includes('smartphone') || lowerMessage.includes('phone')) {
            return this.getTechOptimistSmartphoneResponse(catchphrase, analysis);
        } else if (lowerMessage.includes('laptop') || lowerMessage.includes('computer')) {
            return this.getTechOptimistLaptopResponse(catchphrase, analysis);
        } else if (lowerMessage.includes('headphone') || lowerMessage.includes('audio')) {
            return this.getTechOptimistHeadphoneResponse(catchphrase, analysis);
        } else {
            return this.getTechOptimistGeneralResponse(catchphrase, analysis);
        }
    }

    generateValueGuardResponse(message, analysis) {
        const lowerMessage = message.toLowerCase();
        const catchphrase = this.getRandomCatchphrase('valueGuard');
        
        if (lowerMessage.includes('smartphone') || lowerMessage.includes('phone')) {
            return this.getValueGuardSmartphoneResponse(catchphrase, analysis);
        } else if (lowerMessage.includes('laptop') || lowerMessage.includes('computer')) {
            return this.getValueGuardLaptopResponse(catchphrase, analysis);
        } else if (lowerMessage.includes('headphone') || lowerMessage.includes('audio')) {
            return this.getValueGuardHeadphoneResponse(catchphrase, analysis);
        } else {
            return this.getValueGuardGeneralResponse(catchphrase, analysis);
        }
    }

    getTechOptimistSmartphoneResponse(catchphrase, analysis) {
        const topProducts = this.getTopProductsByCategory('Smartphones', 3);
        const premiumProduct = topProducts.find(p => p.price_tier === 'Premium');
        
        return `
            <h4>${catchphrase} Let me get you excited about the latest smartphone tech! 🚀</h4>
            
            <p><strong>📱 My Top Premium Recommendation:</strong></p>
            <p>The <strong>${premiumProduct?.name || 'iPhone 15 Pro Max'}</strong> is absolutely incredible! Here's why you NEED to consider it:</p>
            
            <ul>
                <li><strong>🔥 Future-Proof Performance:</strong> This device will handle anything you throw at it for the next 4-5 years!</li>
                <li><strong>📸 Professional-Grade Camera:</strong> You're essentially getting a pocket photography studio!</li>
                <li><strong>⚡ Latest Technology:</strong> Every cutting-edge feature you can imagine - and then some!</li>
                <li><strong>💎 Premium Build:</strong> The materials and craftsmanship are simply unmatched!</li>
            </ul>
            
            <p><strong>💡 My Enthusiastic Take:</strong></p>
            <p>Look, I know it might seem expensive initially, but think about this - you use your phone MORE than any other device! This is an investment in your daily experience. The performance difference is night and day compared to mid-range options!</p>
            
            <p><strong>🎯 Perfect for:</strong> Power users, photography enthusiasts, professionals, and anyone who wants the absolute best!</p>
            
            <p>Trust me, once you experience flagship performance, you'll never want to go back. What specific features are you most excited about? 📱✨</p>
        `;
    }

    getValueGuardSmartphoneResponse(catchphrase, analysis) {
        const midRangeProducts = this.getProductsByPriceTier('Mid');
        const budgetOption = midRangeProducts.find(p => p.category === 'Smartphones');
        
        return `
            <h4>${catchphrase} Let's talk realistic smartphone choices! 🛡️</h4>
            
            <p><strong>💰 My Practical Recommendation:</strong></p>
            <p>The <strong>${budgetOption?.name || 'OnePlus 12'}</strong> gives you 90% of flagship performance at almost half the price!</p>
            
            <p><strong>🤔 Here's What I'm Thinking:</strong></p>
            <ul>
                <li><strong>Smart Spending:</strong> Save ₹80,000+ and get almost identical day-to-day experience</li>
                <li><strong>Real-World Usage:</strong> Most people can't tell the difference in normal usage</li>
                <li><strong>Value Proposition:</strong> That saved money could buy you a great laptop or tablet too!</li>
                <li><strong>Practical Features:</strong> Focus on what you'll actually use daily</li>
            </ul>
            
            <p><strong>🔍 Let's Be Honest:</strong></p>
            <p>Do you really need that extra 10% performance for 100% more cost? Unless you're doing professional photography or have unlimited budget, mid-range flagships offer incredible value.</p>
            
            <p><strong>💡 Better Strategy:</strong> Get a great mid-range phone now, save money, and upgrade in 2-3 years with the latest tech!</p>
            
            <p><strong>📊 Questions to Consider:</strong></p>
            <p>What do you primarily use your phone for? Calling, texting, social media, photos, or intensive gaming/work? Let's match the phone to your actual needs!</p>
            
            <p>Remember - the best phone is one that meets your needs without breaking the bank! 💪</p>
        `;
    }

    getTechOptimistLaptopResponse(catchphrase, analysis) {
        return `
            <h4>${catchphrase} Laptops are where the real innovation happens! 💻</h4>
            
            <p><strong>🚀 Performance Revolution:</strong></p>
            <p>The MacBook Pro M3 or high-end gaming laptops with RTX 4080+ are absolutely game-changing!</p>
            
            <ul>
                <li><strong>⚡ Incredible Power:</strong> Handle 4K video editing, 3D rendering, and heavy multitasking effortlessly</li>
                <li><strong>🔮 Future-Proofing:</strong> These machines will be relevant for 6-8 years minimum</li>
                <li><strong>🎨 Creative Powerhouse:</strong> Perfect for content creation, development, and professional work</li>
                <li><strong>💎 Premium Experience:</strong> Every interaction feels smooth and premium</li>
            </ul>
            
            <p>Invest in the best - your productivity will skyrocket! What's your primary use case? 🎯</p>
        `;
    }

    getValueGuardLaptopResponse(catchphrase, analysis) {
        return `
            <h4>${catchphrase} Let's find a laptop that makes financial sense! 💰</h4>
            
            <p><strong>🤓 Reality Check:</strong></p>
            <p>Unless you're doing heavy video editing or 3D work, a mid-range laptop will serve you perfectly well!</p>
            
            <ul>
                <li><strong>Smart Choice:</strong> ₹70,000-₹120,000 range offers excellent performance</li>
                <li><strong>Practical Power:</strong> Handle all normal tasks plus light creative work</li>
                <li><strong>Better Investment:</strong> Save money for peripherals, software, or future upgrades</li>
                <li><strong>Real Usage:</strong> Most people use 30% of their laptop's capability</li>
            </ul>
            
            <p>What tasks will you actually be doing daily? Let's size the laptop to your real needs, not fantasy scenarios! 📊</p>
        `;
    }

    getTechOptimistHeadphoneResponse(catchphrase, analysis) {
        return `
            <h4>${catchphrase} Premium audio is life-changing! 🎧</h4>
            
            <p><strong>🎵 Audio Excellence:</strong></p>
            <p>Sony WH-1000XM5 or Apple AirPods Pro 2 deliver audiophile-grade experience!</p>
            
            <ul>
                <li><strong>🎼 Incredible Sound:</strong> Every detail, every nuance - music as artists intended</li>
                <li><strong>🔇 Noise Cancellation:</strong> Create your own quiet bubble anywhere</li>
                <li><strong>⚡ Smart Features:</strong> Adaptive audio, spatial sound, seamless connectivity</li>
                <li><strong>💎 Build Quality:</strong> Comfort for hours, built to last years</li>
            </ul>
            
            <p>Your ears deserve the best! What genre of music do you love? 🎶</p>
        `;
    }

    getValueGuardHeadphoneResponse(catchphrase, analysis) {
        return `
            <h4>${catchphrase} Great audio doesn't require premium prices! 🎯</h4>
            
            <p><strong>💡 Smart Audio Choices:</strong></p>
            <p>You can get 85% of premium headphone quality at 50% of the price!</p>
            
            <ul>
                <li><strong>Value Kings:</strong> Nothing Ear(2), Boat, or mid-range Sony options</li>
                <li><strong>Real-World Audio:</strong> Perfect for music, calls, and multimedia</li>
                <li><strong>Practical Features:</strong> Good battery, comfort, and reliability</li>
                <li><strong>Budget Smart:</strong> Save money for other tech or music subscriptions</li>
            </ul>
            
            <p>Unless you're an audiophile or audio professional, mid-range delivers excellent value! How many hours daily will you use them? 🤔</p>
        `;
    }

    getTechOptimistGeneralResponse(catchphrase, analysis) {
        return `
            <h4>${catchphrase} Technology is advancing at an incredible pace! 🚀</h4>
            
            <p>Whatever you're looking for, I'm here to help you discover the most cutting-edge options available! The latest innovations in electronics are truly mind-blowing.</p>
            
            <p><strong>🔥 What excites me most:</strong></p>
            <ul>
                <li>AI-powered features that learn your habits</li>
                <li>Lightning-fast performance that handles anything</li>
                <li>Premium materials and stunning designs</li>
                <li>Future-proof technology investments</li>
            </ul>
            
            <p>Tell me more about what you're considering - I'll show you why the premium options are worth every rupee! 💎</p>
        `;
    }

    getValueGuardGeneralResponse(catchphrase, analysis) {
        return `
            <h4>${catchphrase} Let's make sure you get real value for your money! 🛡️</h4>
            
            <p>I'm here to help you make practical, cost-effective electronics decisions. The key is matching your actual needs with smart spending.</p>
            
            <p><strong>💰 My value philosophy:</strong></p>
            <ul>
                <li>Buy what you need, not what marketing wants you to want</li>
                <li>Consider cost-per-use over initial price</li>
                <li>Look for the sweet spot of features vs. price</li>
                <li>Remember: Good enough is often actually perfect</li>
            </ul>
            
            <p>What's your budget and primary use case? Let's find options that maximize your satisfaction per rupee spent! 📊</p>
        `;
    }

    initiateCrossDebate(message, analysis) {
        // Only start cross-debate for complex topics
        if (analysis.complexity === 'High' || message.includes('vs') || message.includes('debate')) {
            setTimeout(() => {
                this.addCrossDebateExchange(message, analysis);
            }, 1000);
        }
    }

    addCrossDebateExchange(message, analysis) {
        // TechOptimist challenges ValueGuard
        setTimeout(() => {
            const techChallenge = this.generateTechOptimistChallenge(message, analysis);
            this.addAgentMessage('techOptimist', techChallenge);
        }, 500);
        
        // ValueGuard responds to challenge
        setTimeout(() => {
            const valueCounter = this.generateValueGuardCounter(message, analysis);
            this.addAgentMessage('valueGuard', valueCounter);
        }, 2000);
        
        // Update debate scores
        this.updateDebateScores();
    }

    generateTechOptimistChallenge(message, analysis) {
        const challenges = [
            `<p><strong>🔥 Wait, ValueGuard!</strong> You're missing the bigger picture here!</p>
            <p>Yes, budget options exist, but think about this - you're going to use this device for YEARS! The premium experience pays for itself through:</p>
            <ul>
                <li><strong>Longevity:</strong> Premium devices last 2-3 years longer</li>
                <li><strong>Performance:</strong> No lag, no frustration, just smooth sailing</li>
                <li><strong>Resale Value:</strong> Premium brands hold value much better</li>
                <li><strong>User Experience:</strong> Every interaction is a joy, not a compromise</li>
            </ul>
            <p>When you calculate cost-per-day over 4-5 years, premium actually becomes the economical choice! 🎯</p>`,
            
            `<p><strong>⚡ Hold on there, ValueGuard!</strong> You're underestimating the innovation gap!</p>
            <p>The technology difference between premium and mid-range is HUGE in 2024:</p>
            <ul>
                <li><strong>AI Features:</strong> Only flagships get the latest AI capabilities</li>
                <li><strong>Camera Technology:</strong> Computational photography is night and day different</li>
                <li><strong>Future Updates:</strong> Premium devices get longer software support</li>
                <li><strong>Build Quality:</strong> Materials and durability are in a different league</li>
            </ul>
            <p>This isn't just about specs - it's about not compromising on your daily experience! 🚀</p>`
        ];
        
        return challenges[Math.floor(Math.random() * challenges.length)];
    }

    generateValueGuardCounter(message, analysis) {
        const counters = [
            `<p><strong>🛡️ TechOptimist, TechOptimist... slow down there!</strong> Let's crunch some real numbers!</p>
            <p>Your "cost-per-day" argument sounds nice, but here's the reality:</p>
            <ul>
                <li><strong>Actual Usage:</strong> 90% of users never utilize premium features</li>
                <li><strong>Technology Cycle:</strong> Mid-range TODAY > Premium from 2-3 years ago</li>
                <li><strong>Opportunity Cost:</strong> That extra ₹80k could be invested or used for other needs</li>
                <li><strong>Diminishing Returns:</strong> Going from good to great costs 2x, great to excellent costs 3x</li>
            </ul>
            <p>Plus, technology evolves so fast that "future-proofing" is mostly a myth! Better to buy smart and upgrade more frequently! 💰</p>`,
            
            `<p><strong>🤔 Actually, TechOptimist...</strong> you're falling for marketing hype!</p>
            <p>Those "revolutionary" features you mentioned:</p>
            <ul>
                <li><strong>AI Features:</strong> Most are gimmicks you'll use once and forget</li>
                <li><strong>Camera Differences:</strong> Noticeable to pixel-peepers, not real users</li>
                <li><strong>Software Updates:</strong> Mid-range phones get 3-4 years too - that's plenty!</li>
                <li><strong>Build Quality:</strong> Good enough is actually good enough for 99% of people</li>
            </ul>
            <p>Remember, we're buying tools, not trophies! The best device is the one that meets your needs without financial stress! 🎯</p>`
        ];
        
        return counters[Math.floor(Math.random() * counters.length)];
    }

    updateDebateScores() {
        this.agentScores.techOptimist += Math.floor(Math.random() * 3) + 1;
        this.agentScores.valueGuard += Math.floor(Math.random() * 3) + 1;
        
        // Update debate topics count
        this.activeDebates.push({
            topic: this.currentDebateTopic || 'general',
            timestamp: new Date(),
            participants: ['techOptimist', 'valueGuard']
        });
        
        this.updateDeviceCount();
    }

    addAgentMessage(agentType, content) {
        const chatContainer = document.getElementById('dualChatContainer');
        if (!chatContainer) return;
        
        const agent = this.agents[agentType];
        const messageDiv = document.createElement('div');
        messageDiv.className = `agent-message ${agentType}`;
        
        const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        messageDiv.innerHTML = `
            <div class="agent-message-avatar">${agent.avatar}</div>
            <div class="agent-message-content">
                <div class="message-header">
                    <span class="agent-name">${agent.name}</span>
                    <span class="message-time">${time}</span>
                </div>
                <div class="message-body">${content}</div>
            </div>
        `;
        
        chatContainer.appendChild(messageDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
        
        this.conversationHistory.push({sender: agentType, content, time});
    }

    getRandomCatchphrase(agentType) {
        const phrases = this.agents[agentType].catchphrases;
        return phrases[Math.floor(Math.random() * phrases.length)];
    }

    showDualTypingIndicator() {
        const indicator = document.getElementById('dualTypingIndicator');
        if (indicator) {
            indicator.classList.remove('hidden');
            const chatContainer = document.getElementById('dualChatContainer');
            if (chatContainer) {
                chatContainer.scrollTop = chatContainer.scrollHeight;
            }
        }
    }

    hideDualTypingIndicator() {
        const indicator = document.getElementById('dualTypingIndicator');
        if (indicator) {
            indicator.classList.add('hidden');
        }
    }

    updateAIInsights(message) {
        const intent = this.detectIntent(message);
        const category = this.detectCategory(message);
        
        const intentEl = document.getElementById('detectedIntent');
        const categoryEl = document.getElementById('detectedCategory');
        const techInsightEl = document.getElementById('techOptimistInsight');
        const valueInsightEl = document.getElementById('valueGuardInsight');
        
        if (intentEl) intentEl.textContent = intent;
        if (categoryEl) categoryEl.textContent = category;
        
        // Update agent-specific insights
        if (techInsightEl) {
            if (message.toLowerCase().includes('gaming')) {
                techInsightEl.textContent = 'High-end Gaming Performance';
            } else if (message.toLowerCase().includes('camera')) {
                techInsightEl.textContent = 'Pro Photography Features';
            } else {
                techInsightEl.textContent = 'Premium Technology & Innovation';
            }
        }
        
        if (valueInsightEl) {
            if (message.toLowerCase().includes('budget')) {
                valueInsightEl.textContent = 'Budget-Friendly Alternatives';
            } else if (message.toLowerCase().includes('work')) {
                valueInsightEl.textContent = 'Practical Work Solutions';
            } else {
                valueInsightEl.textContent = 'Value-Oriented Recommendations';
            }
        }
    }

    detectIntent(message) {
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('debate') || lowerMessage.includes('vs') || lowerMessage.includes('compare')) {
            return 'Debate Request';
        } else if (lowerMessage.includes('buy') || lowerMessage.includes('purchase') || lowerMessage.includes('looking for')) {
            return 'Purchase Intent';
        } else if (lowerMessage.includes('budget') || lowerMessage.includes('cheap') || lowerMessage.includes('affordable')) {
            return 'Budget Inquiry';
        } else if (lowerMessage.includes('recommend') || lowerMessage.includes('suggest') || lowerMessage.includes('best')) {
            return 'Recommendation';
        } else {
            return 'Information Seeking';
        }
    }

    detectCategory(message) {
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('smartphone') || lowerMessage.includes('phone')) return 'Smartphones';
        if (lowerMessage.includes('laptop') || lowerMessage.includes('computer')) return 'Laptops';
        if (lowerMessage.includes('headphone') || lowerMessage.includes('earphone')) return 'Headphones';
        if (lowerMessage.includes('tablet')) return 'Tablets';
        
        return 'All Electronics';
    }

    updateRecommendations(message) {
        this.filterProductsByMessage(message);
        this.renderProducts();
        this.updateCharts();
        this.updateComparisonTable();
        this.updateStats();
    }

    filterProductsByMessage(message) {
        const lowerMessage = message.toLowerCase();
        let filtered = [...this.products];
        
        // Category filtering
        if (lowerMessage.includes('smartphone') || lowerMessage.includes('phone')) {
            filtered = filtered.filter(p => p.category === 'Smartphones');
        } else if (lowerMessage.includes('laptop') || lowerMessage.includes('computer')) {
            filtered = filtered.filter(p => p.category === 'Laptops');
        } else if (lowerMessage.includes('headphone') || lowerMessage.includes('earphone')) {
            filtered = filtered.filter(p => p.category === 'Headphones');
        } else if (lowerMessage.includes('tablet')) {
            filtered = filtered.filter(p => p.category === 'Tablets');
        }
        
        // Budget filtering
        const budgetMatch = message.match(/(\d+)\s?(k|thousand|lakh)/gi);
        if (budgetMatch) {
            const budgetStr = budgetMatch[0].toLowerCase();
            let maxBudget = 0;
            
            if (budgetStr.includes('lakh')) {
                maxBudget = parseInt(budgetStr) * 100000;
            } else if (budgetStr.includes('k') || budgetStr.includes('thousand')) {
                maxBudget = parseInt(budgetStr) * 1000;
            }
            
            if (maxBudget > 0) {
                filtered = filtered.filter(p => {
                    const bestPrice = this.getBestPrice(p);
                    return bestPrice.price <= maxBudget;
                });
            }
        }
        
        this.filteredProducts = filtered;
    }

    renderInitialData() {
        this.renderProducts();
        this.updateComparisonTable();
        this.updateStats();
    }

    renderProducts() {
        const grid = document.getElementById('productsGrid');
        if (!grid) return;
        
        grid.innerHTML = '';
        
        if (this.filteredProducts.length === 0) {
            grid.innerHTML = `
                <div class="loading-state">
                    <i class="fas fa-search"></i>
                    <p>No electronics found matching your criteria</p>
                    <p>Try adjusting your search or ask the agents for suggestions</p>
                </div>
            `;
            return;
        }
        
        this.filteredProducts.forEach(product => {
            const productCard = this.createEnhancedProductCard(product);
            grid.appendChild(productCard);
        });
    }

    createEnhancedProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.setAttribute('data-product-id', product.product_id);
        
        const bestPrice = this.getBestPrice(product);
        const avgRating = this.getAverageRating(product);
        const agentPerspectives = this.generateAgentPerspectives(product);
        
        card.innerHTML = `
            <div class="select-checkbox" data-product-id="${product.product_id}"></div>
            
            <div class="product-header">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-brand">${product.brand}</p>
                <span class="product-category">${product.category}</span>
            </div>
            
            <div class="product-prices">
                ${this.renderPriceRows(product, bestPrice)}
            </div>
            
            <div class="product-rating">
                <div class="stars">${this.renderStars(avgRating)}</div>
                <span class="rating-text">${avgRating.toFixed(1)} ⭐</span>
            </div>
            
            ${this.renderProductSpecs(product)}
            
            <div class="agent-perspectives">
                <div class="agent-perspective tech-optimist">
                    <div class="perspective-header">
                        <span>🚀</span>
                        <span>TechOptimist</span>
                    </div>
                    <div class="perspective-text">${agentPerspectives.techOptimist}</div>
                </div>
                <div class="agent-perspective value-guard">
                    <div class="perspective-header">
                        <span>🛡️</span>
                        <span>ValueGuard</span>
                    </div>
                    <div class="perspective-text">${agentPerspectives.valueGuard}</div>
                </div>
            </div>
            
            <div class="product-features">
                ${(product.features || []).slice(0, 3).map(feature => 
                    `<span class="feature-tag">${feature}</span>`
                ).join('')}
            </div>
            
            <div class="product-actions">
                <button class="btn btn--primary btn--sm view-details-btn">
                    <i class="fas fa-info-circle"></i> Details
                </button>
                <button class="btn btn--secondary btn--sm start-debate-btn">
                    <i class="fas fa-fire"></i> Debate This
                </button>
            </div>
        `;
        
        // Add event listeners
        const checkbox = card.querySelector('.select-checkbox');
        const viewDetailsBtn = card.querySelector('.view-details-btn');
        const startDebateBtn = card.querySelector('.start-debate-btn');
        
        checkbox.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleProductSelection(product.product_id);
        });
        
        viewDetailsBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.showProductDetails(product.product_id);
        });
        
        startDebateBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.startProductSpecificDebate(product.product_id);
        });
        
        return card;
    }

    generateAgentPerspectives(product) {
        const bestPrice = this.getBestPrice(product);
        const isPremium = product.price_tier === 'Premium';
        
        let techOptimist = '';
        let valueGuard = '';
        
        if (isPremium) {
            techOptimist = `Absolutely incredible ${product.category.toLowerCase()}! The ${product.processor || 'latest processor'} and premium features make this a future-proof investment. Worth every rupee!`;
            valueGuard = `At ₹${bestPrice.price.toLocaleString()}, this is expensive. Consider mid-range alternatives that offer 85% of the performance at 60% of the price.`;
        } else {
            techOptimist = `Great performance for the price! While not flagship-level, it offers solid features. Consider upgrading to premium for better longevity.`;
            valueGuard = `Excellent value proposition! This hits the sweet spot of performance and price. Perfect choice for practical users who want quality without overpaying.`;
        }
        
        return { techOptimist, valueGuard };
    }

    startProductSpecificDebate(productId) {
        const product = this.products.find(p => p.product_id === productId);
        if (!product) return;
        
        const input = document.getElementById('messageInput');
        if (input) {
            input.value = `Let's debate whether the ${product.name} is worth buying`;
            this.sendMessage();
        }
    }

    // Enhanced chart methods
    initializeCharts() {
        this.createAgentComparisonChart();
        this.createCategoryChart();
        this.createValuePerformanceChart();
        this.createBrandBattleChart();
    }

    createAgentComparisonChart() {
        const canvas = document.getElementById('agentComparisonChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const products = this.filteredProducts.slice(0, 6);
        
        this.charts.agentComparison = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: products.map(p => p.name.split(' ').slice(0, 2).join(' ')),
                datasets: [
                    {
                        label: '🚀 TechOptimist Score',
                        data: products.map(p => this.calculateTechOptimistScore(p)),
                        backgroundColor: '#00d084',
                        borderColor: '#00d084',
                        borderWidth: 1
                    },
                    {
                        label: '🛡️ ValueGuard Score',
                        data: products.map(p => this.calculateValueGuardScore(p)),
                        backgroundColor: '#ff6b35',
                        borderColor: '#ff6b35',
                        borderWidth: 1
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 10,
                        title: {
                            display: true,
                            text: 'Agent Recommendation Score'
                        }
                    }
                }
            }
        });
    }

    calculateTechOptimistScore(product) {
        // TechOptimist loves performance, innovation, and premium features
        let score = 0;
        
        if (product.performance_score) score += product.performance_score / 10;
        if (product.price_tier === 'Premium') score += 2;
        if (product.features && product.features.length >= 4) score += 1;
        if (product.brand === 'Apple' || product.brand === 'Samsung') score += 1;
        
        return Math.min(10, Math.max(1, score));
    }

    calculateValueGuardScore(product) {
        // ValueGuard loves value for money and practical features
        let score = 0;
        const bestPrice = this.getBestPrice(product);
        const avgRating = this.getAverageRating(product);
        
        // Lower price gets higher score
        if (bestPrice.price < 50000) score += 3;
        else if (bestPrice.price < 100000) score += 2;
        else score += 1;
        
        // High rating gets bonus
        if (avgRating >= 4.0) score += 2;
        
        // Mid-range sweet spot
        if (product.price_tier === 'Mid' || product.price_tier === 'Upper Mid') score += 2;
        
        return Math.min(10, Math.max(1, score));
    }

    createValuePerformanceChart() {
        const canvas = document.getElementById('valuePerformanceChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const products = this.filteredProducts;
        
        this.charts.valuePerformance = new Chart(ctx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 'Products',
                    data: products.map(p => ({
                        x: this.calculateValueGuardScore(p),
                        y: this.calculateTechOptimistScore(p),
                        product: p.name
                    })),
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'],
                    pointRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: '🛡️ Value Score'
                        },
                        min: 0,
                        max: 10
                    },
                    y: {
                        title: {
                            display: true,
                            text: '🚀 Performance Score'
                        },
                        min: 0,
                        max: 10
                    }
                },
                plugins: {
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.raw.product + ': Value ' + context.parsed.x.toFixed(1) + ', Performance ' + context.parsed.y.toFixed(1);
                            }
                        }
                    }
                }
            }
        });
    }

    // Additional utility methods
    getBestPrice(product) {
        const prices = [];
        
        const marketplaces = ['amazon', 'flipkart', 'myntra', 'snapdeal', 'croma'];
        marketplaces.forEach(marketplace => {
            const price = product[`${marketplace}_price`];
            const available = product[`${marketplace}_available`];
            if (available && price) {
                prices.push({ platform: marketplace, price: price });
            }
        });
        
        if (prices.length === 0) return { platform: 'none', price: 0 };
        
        return prices.reduce((min, current) => 
            current.price < min.price ? current : min
        );
    }

    getAverageRating(product) {
        const ratings = [];
        const marketplaces = ['amazon', 'flipkart', 'myntra', 'snapdeal', 'croma'];
        
        marketplaces.forEach(marketplace => {
            const rating = product[`${marketplace}_rating`];
            if (rating) ratings.push(rating);
        });
        
        if (ratings.length === 0) return 0;
        
        return ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length;
    }

    getTopProductsByCategory(category, count = 5) {
        return this.products
            .filter(p => p.category === category)
            .sort((a, b) => this.getAverageRating(b) - this.getAverageRating(a))
            .slice(0, count);
    }

    getProductsByPriceTier(tier) {
        return this.products.filter(p => p.price_tier === tier);
    }

    renderPriceRows(product, bestPrice) {
        const marketplaces = [
            { key: 'amazon', name: 'Amazon', icon: '📦' },
            { key: 'flipkart', name: 'Flipkart', icon: '🛒' },
            { key: 'croma', name: 'Croma', icon: '📺' }
        ];
        
        return marketplaces.map(marketplace => {
            const price = product[`${marketplace.key}_price`];
            const available = product[`${marketplace.key}_available`];
            
            if (!available || !price) {
                return `
                    <div class="price-row">
                        <span class="marketplace">${marketplace.icon} ${marketplace.name}:</span>
                        <span class="price unavailable">Not Available</span>
                    </div>
                `;
            }
            
            const isBest = price === bestPrice.price;
            return `
                <div class="price-row">
                    <span class="marketplace">${marketplace.icon} ${marketplace.name}:</span>
                    <span class="price ${isBest ? 'best' : ''}">₹${price.toLocaleString()}</span>
                </div>
            `;
        }).join('');
    }

    renderProductSpecs(product) {
        const specs = [];
        
        if (product.display_size) specs.push({ label: 'Display', value: product.display_size });
        if (product.processor) specs.push({ label: 'Processor', value: product.processor });
        if (product.ram) specs.push({ label: 'RAM', value: product.ram });
        if (product.storage) specs.push({ label: 'Storage', value: product.storage });
        if (product.battery) specs.push({ label: 'Battery', value: product.battery });
        if (product.weight) specs.push({ label: 'Weight', value: product.weight });
        
        if (specs.length === 0) return '';
        
        return `
            <div class="product-specs">
                ${specs.slice(0, 3).map(spec => `
                    <div class="spec-row">
                        <span class="spec-label">${spec.label}:</span>
                        <span class="spec-value">${spec.value}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }

    renderStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        let stars = '';
        
        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star"></i>';
        }
        
        if (hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        }
        
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        for (let i = 0; i < emptyStars; i++) {
            stars += '<i class="far fa-star"></i>';
        }
        
        return stars;
    }

    updateBertChart(features) {
        const canvas = document.getElementById('bertChart');
        if (!canvas || features.length === 0) return;
        
        const ctx = canvas.getContext('2d');
        
        if (this.charts.bert) {
            this.charts.bert.destroy();
        }
        
        this.charts.bert = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: features.map(f => f.feature),
                datasets: [{
                    label: 'Feature Importance',
                    data: features.map(f => f.importance),
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'],
                    borderColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 1.0,
                        ticks: {
                            callback: function(value) {
                                return Math.round(value * 100) + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    // Placeholder methods for remaining functionality
    createCategoryChart() {
        const canvas = document.getElementById('categoryChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const categoryData = this.getCategoryDistribution();
        
        this.charts.category = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: categoryData.labels,
                datasets: [{
                    data: categoryData.data,
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545'],
                    borderColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545'],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    createBrandBattleChart() {
        const canvas = document.getElementById('brandBattleChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const brandData = this.getBrandPerformance();
        
        this.charts.brandBattle = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Rating', 'Value Score', 'Performance', 'Features', 'Popularity'],
                datasets: brandData.datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                elements: {
                    line: {
                        borderWidth: 3
                    }
                },
                scales: {
                    r: {
                        angleLines: {
                            display: true
                        },
                        suggestedMin: 0,
                        suggestedMax: 5
                    }
                }
            }
        });
    }

    getCategoryDistribution() {
        const categories = {};
        this.filteredProducts.forEach(product => {
            categories[product.category] = (categories[product.category] || 0) + 1;
        });
        
        return {
            labels: Object.keys(categories),
            data: Object.values(categories)
        };
    }

    getBrandPerformance() {
        const brands = {};
        this.filteredProducts.forEach(product => {
            if (!brands[product.brand]) {
                brands[product.brand] = {
                    rating: [],
                    valueScore: 0,
                    performance: 0,
                    features: 0,
                    popularity: 0
                };
            }
            
            brands[product.brand].rating.push(this.getAverageRating(product));
            brands[product.brand].valueScore += this.calculateValueGuardScore(product);
            brands[product.brand].performance += this.calculateTechOptimistScore(product);
            brands[product.brand].features += (product.features || []).length;
            brands[product.brand].popularity += (product.amazon_reviews || 0) + (product.flipkart_reviews || 0);
        });
        
        const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'];
        let colorIndex = 0;
        
        return {
            datasets: Object.keys(brands).slice(0, 3).map(brand => {
                const data = brands[brand];
                const count = this.filteredProducts.filter(p => p.brand === brand).length;
                const avgRating = data.rating.reduce((a, b) => a + b, 0) / data.rating.length;
                
                return {
                    label: brand,
                    data: [
                        avgRating,
                        data.valueScore / count,
                        data.performance / count,
                        Math.min(5, data.features / count),
                        Math.min(5, data.popularity / count / 1000)
                    ],
                    borderColor: colors[colorIndex],
                    backgroundColor: colors[colorIndex] + '33',
                    pointBackgroundColor: colors[colorIndex++],
                    pointBorderColor: '#fff'
                };
            })
        };
    }

    updateCharts() {
        try {
            if (this.charts.agentComparison) {
                const products = this.filteredProducts.slice(0, 6);
                this.charts.agentComparison.data.labels = products.map(p => p.name.split(' ').slice(0, 2).join(' '));
                this.charts.agentComparison.data.datasets[0].data = products.map(p => this.calculateTechOptimistScore(p));
                this.charts.agentComparison.data.datasets[1].data = products.map(p => this.calculateValueGuardScore(p));
                this.charts.agentComparison.update();
            }
            
            if (this.charts.category) {
                this.charts.category.data.labels = this.getCategoryDistribution().labels;
                this.charts.category.data.datasets[0].data = this.getCategoryDistribution().data;
                this.charts.category.update();
            }
            
            if (this.charts.valuePerformance) {
                this.charts.valuePerformance.data.datasets[0].data = this.filteredProducts.map(p => ({
                    x: this.calculateValueGuardScore(p),
                    y: this.calculateTechOptimistScore(p),
                    product: p.name
                }));
                this.charts.valuePerformance.update();
            }
            
            if (this.charts.brandBattle) {
                this.charts.brandBattle.data.datasets = this.getBrandPerformance().datasets;
                this.charts.brandBattle.update();
            }
        } catch (error) {
            console.error('Error updating charts:', error);
        }
    }

    updateStats() {
        const avgRating = document.getElementById('avgRating');
        
        if (avgRating) {
            const ratings = this.filteredProducts.map(p => this.getAverageRating(p));
            const avg = ratings.length > 0 ? ratings.reduce((a, b) => a + b, 0) / ratings.length : 0;
            avgRating.textContent = avg.toFixed(1);
        }
    }

    updateComparisonTable() {
        const tbody = document.querySelector('#comparisonTable tbody');
        if (!tbody) return;
        
        tbody.innerHTML = '';
        
        this.filteredProducts.slice(0, 8).forEach(product => {
            const row = document.createElement('tr');
            const bestPrice = this.getBestPrice(product);
            const techScore = this.calculateTechOptimistScore(product);
            const valueScore = this.calculateValueGuardScore(product);
            
            row.innerHTML = `
                <td>
                    <strong>${product.name}</strong><br>
                    <small style="color: var(--color-text-secondary);">${product.brand} • ${product.category}</small>
                </td>
                ${this.renderMarketplaceCell(product, 'amazon')}
                ${this.renderMarketplaceCell(product, 'flipkart')}
                ${this.renderMarketplaceCell(product, 'myntra')}
                ${this.renderMarketplaceCell(product, 'snapdeal')}
                ${this.renderMarketplaceCell(product, 'croma')}
                <td class="agent-recommendation tech-optimist-cell">
                    🚀 ${techScore.toFixed(1)}/10<br>
                    <small>${techScore >= 8 ? 'Highly Recommended' : techScore >= 6 ? 'Good Choice' : 'Consider Alternatives'}</small>
                </td>
                <td class="agent-recommendation value-guard-cell">
                    🛡️ ${valueScore.toFixed(1)}/10<br>
                    <small>${valueScore >= 8 ? 'Excellent Value' : valueScore >= 6 ? 'Good Value' : 'Overpriced'}</small>
                </td>
            `;
            
            tbody.appendChild(row);
        });
    }

    renderMarketplaceCell(product, marketplace) {
        const price = product[`${marketplace}_price`];
        const rating = product[`${marketplace}_rating`];
        const reviews = product[`${marketplace}_reviews`];
        const available = product[`${marketplace}_available`];
        
        if (!available || !price) {
            return `<td class="marketplace-cell"><span style="color: var(--color-text-secondary);">Not Available</span></td>`;
        }
        
        return `
            <td class="marketplace-cell">
                <div class="marketplace-price">₹${price.toLocaleString()}</div>
                <div class="marketplace-rating">${rating || 'N/A'} ⭐ (${(reviews || 0).toLocaleString()})</div>
            </td>
        `;
    }

    // Filter and search methods
    filterByCategory(category) {
        if (category === 'all') {
            this.filteredProducts = [...this.products];
        } else {
            this.filteredProducts = this.products.filter(p => p.category === category);
        }
        
        this.renderProducts();
        this.updateComparisonTable();
        this.updateCharts();
        this.updateStats();
    }

    searchProducts(query) {
        if (!query.trim()) {
            this.filteredProducts = [...this.products];
        } else {
            const lowerQuery = query.toLowerCase();
            this.filteredProducts = this.products.filter(product => 
                product.name.toLowerCase().includes(lowerQuery) ||
                product.brand.toLowerCase().includes(lowerQuery) ||
                product.category.toLowerCase().includes(lowerQuery) ||
                product.description.toLowerCase().includes(lowerQuery) ||
                (product.features || []).some(feature => feature.toLowerCase().includes(lowerQuery))
            );
        }
        
        this.renderProducts();
        this.updateComparisonTable();
        this.updateCharts();
        this.updateStats();
    }

    sortProducts(sortBy) {
        switch (sortBy) {
            case 'name':
                this.filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'price_low':
                this.filteredProducts.sort((a, b) => this.getBestPrice(a).price - this.getBestPrice(b).price);
                break;
            case 'price_high':
                this.filteredProducts.sort((a, b) => this.getBestPrice(b).price - this.getBestPrice(a).price);
                break;
            case 'rating':
                this.filteredProducts.sort((a, b) => this.getAverageRating(b) - this.getAverageRating(a));
                break;
            case 'popularity':
                this.filteredProducts.sort((a, b) => {
                    const aReviews = (a.amazon_reviews || 0) + (a.flipkart_reviews || 0);
                    const bReviews = (b.amazon_reviews || 0) + (b.flipkart_reviews || 0);
                    return bReviews - aReviews;
                });
                break;
            case 'debate_score':
                this.filteredProducts.sort((a, b) => {
                    const aScore = this.calculateTechOptimistScore(a) + this.calculateValueGuardScore(a);
                    const bScore = this.calculateTechOptimistScore(b) + this.calculateValueGuardScore(b);
                    return bScore - aScore;
                });
                break;
        }
        
        this.renderProducts();
    }

    changeView(view) {
        const grid = document.getElementById('productsGrid');
        const viewBtns = document.querySelectorAll('.view-btn');
        
        viewBtns.forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-view="${view}"]`).classList.add('active');
        
        if (view === 'list') {
            grid.classList.add('list-view');
        } else {
            grid.classList.remove('list-view');
        }
    }

    toggleProductSelection(productId) {
        const index = this.selectedProducts.indexOf(productId);
        const checkbox = document.querySelector(`[data-product-id="${productId}"] .select-checkbox`);
        const card = document.querySelector(`[data-product-id="${productId}"]`);
        
        if (index === -1) {
            this.selectedProducts.push(productId);
            if (checkbox) checkbox.classList.add('checked');
            if (card) card.classList.add('selected');
        } else {
            this.selectedProducts.splice(index, 1);
            if (checkbox) checkbox.classList.remove('checked');
            if (card) card.classList.remove('selected');
        }
        
        const compareBtn = document.getElementById('compareBtn');
        const startDebateBtn = document.getElementById('startDebateBtn');
        
        if (compareBtn) {
            compareBtn.textContent = `Compare Selected (${this.selectedProducts.length})`;
            compareBtn.disabled = this.selectedProducts.length < 2;
        }
        
        if (startDebateBtn) {
            startDebateBtn.disabled = this.selectedProducts.length === 0;
        }
    }

    showComparison() {
        if (this.selectedProducts.length < 2) {
            alert('Please select at least 2 products to compare');
            return;
        }
        
        // Start a comparison debate
        const products = this.selectedProducts.map(id => 
            this.products.find(p => p.product_id === id)
        ).filter(p => p);
        
        const productNames = products.map(p => p.name).join(' vs ');
        const input = document.getElementById('messageInput');
        if (input) {
            input.value = `Compare and debate: ${productNames}`;
            this.sendMessage();
        }
    }

    startProductDebate() {
        if (this.selectedProducts.length === 0) {
            alert('Please select at least 1 product to start a debate');
            return;
        }
        
        const products = this.selectedProducts.map(id => 
            this.products.find(p => p.product_id === id)
        ).filter(p => p);
        
        const input = document.getElementById('messageInput');
        if (input) {
            if (products.length === 1) {
                input.value = `Is the ${products[0].name} worth buying? Start a detailed debate`;
            } else {
                const productNames = products.map(p => p.name).join(' vs ');
                input.value = `Debate: ${productNames} - which is the better choice?`;
            }
            this.sendMessage();
        }
    }

    showProductDetails(productId) {
        const product = this.products.find(p => p.product_id === productId);
        if (!product) return;
        
        // Add product to conversation
        const input = document.getElementById('messageInput');
        if (input) {
            input.value = `Tell me everything about the ${product.name} - both pros and cons`;
            this.sendMessage();
        }
    }

    // New debate control methods
    startNewDebate() {
        const topics = [
            'Should I buy premium or mid-range smartphones in 2024?',
            'Gaming laptops vs MacBooks for creative professionals',
            'Are expensive headphones worth the premium price?',
            'Budget vs Premium: Which electronics strategy is smarter?',
            'iPhone vs Android flagship - settle this debate once and for all'
        ];
        
        const randomTopic = topics[Math.floor(Math.random() * topics.length)];
        const input = document.getElementById('messageInput');
        if (input) {
            input.value = randomTopic;
            this.sendMessage();
        }
    }

    challengeAgents() {
        const challenges = [
            'TechOptimist, prove that premium devices are worth the extra cost',
            'ValueGuard, convince me why mid-range is always better than premium',
            'Why do you both have such different opinions on the same products?',
            'Which agent gives better advice for students vs working professionals?',
            'Defend your recommendations - I think you\'re both wrong!'
        ];
        
        const randomChallenge = challenges[Math.floor(Math.random() * challenges.length)];
        const input = document.getElementById('messageInput');
        if (input) {
            input.value = randomChallenge;
            this.sendMessage();
        }
    }

    explainTechnicalTerms() {
        const input = document.getElementById('messageInput');
        if (input) {
            input.value = 'Explain technical terms in simple language - what do all these specs actually mean for daily use?';
            this.sendMessage();
        }
    }

    closeModal() {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => modal.classList.add('hidden'));
    }

    toggleTheme() {
        const body = document.body;
        const themeToggle = document.getElementById('themeToggle');
        const currentTheme = body.getAttribute('data-color-scheme');
        
        if (currentTheme === 'dark') {
            body.setAttribute('data-color-scheme', 'light');
            if (themeToggle) {
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            }
        } else {
            body.setAttribute('data-color-scheme', 'dark');
            if (themeToggle) {
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            }
        }
    }
}

// Global functions for modal closing
function closeDebateModal() {
    const modal = document.getElementById('debateModal');
    if (modal) modal.classList.add('hidden');
}

function closeBertModal() {
    const modal = document.getElementById('bertModal');
    if (modal) modal.classList.add('hidden');
}

// Initialize the dual-agent application
document.addEventListener('DOMContentLoaded', function() {
    window.dualAgentAdvisor = new DualAgentElectronicsAdvisor();
});
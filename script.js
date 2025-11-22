
const products = {
    fridge: {
        title: "Obsidian Smart Fridge",
        price: "$3,299",
        desc: "Experience the future of food preservation. The Obsidian Smart Fridge features AI-driven cooling technology that learns your habits to optimize temperature and humidity. The sleek glass door turns transparent with a knock, allowing you to see inside without letting cold air out.",
        image: "images/fridge.png",
        specs: [
            "Capacity: 28 cu. ft.",
            "Finish: Obsidian Black Stainless Steel",
            "Smart Features: Wi-Fi Connectivity, Voice Control",
            "Energy Rating: Energy Star Certified",
            "Dimensions: 36\" W x 70\" H x 33\" D"
        ]
    },
    washer: {
        title: "SilentWave Washer",
        price: "$1,899",
        desc: "Laundry day has never been this peaceful. The SilentWave Washer uses magnetic levitation motor technology to eliminate friction and noise. Its steam clean function penetrates deep into fabrics to remove stains and allergens without harsh chemicals.",
        image: "images/washer.png",
        specs: [
            "Capacity: 5.2 cu. ft.",
            "Cycles: 14 Presets + Downloadable",
            "Technology: AI Fabric Sensor",
            "Spin Speed: 1300 RPM",
            "Warranty: 10 Year Motor Warranty"
        ]
    },
    stove: {
        title: "ProChef Induction Range",
        price: "$2,499",
        desc: "Cook like a professional in your own home. The ProChef Induction Range offers precise temperature control and rapid heating. The virtual flame technology gives you the visual cue of gas cooking with the safety and efficiency of induction.",
        image: "images/stove.png",
        specs: [
            "Elements: 5 Induction Zones",
            "Oven Capacity: 6.3 cu. ft.",
            "Features: Air Fry, Convection Bake",
            "Control: Touch + weighted knobs",
            "Safety: Child Lock, Hot Surface Indicator"
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('product-modal');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalPrice = document.getElementById('modal-price');
    const modalDesc = document.getElementById('modal-desc');
    const modalSpecs = document.getElementById('modal-specs');
    
    // Open Modal
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const productId = button.getAttribute('data-id');
            const product = products[productId];
            
            if (product) {
                modalImg.src = product.image;
                modalImg.alt = product.title;
                modalTitle.textContent = product.title;
                modalPrice.textContent = product.price;
                modalDesc.textContent = product.desc;
                
                // Clear and populate specs
                modalSpecs.innerHTML = '';
                product.specs.forEach(spec => {
                    const li = document.createElement('li');
                    li.textContent = spec;
                    modalSpecs.appendChild(li);
                });
                
                openModal();
            }
        });
    });
    
    // Close Modal Logic
    const openModal = () => {
        modal.setAttribute('aria-hidden', 'false');
        modal.classList.add('is-open');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    };
    
    const closeModal = () => {
        modal.setAttribute('aria-hidden', 'true');
        modal.classList.remove('is-open');
        document.body.style.overflow = '';
    };
    
    // Close on click of X or overlay
    document.querySelectorAll('[data-close]').forEach(el => {
        el.addEventListener('click', closeModal);
    });
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
            closeModal();
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = [
        '.hero-left h1',
        '.hero-left .cta-button',
        '.hero-right .description',
        '.feature-list li'
    ];

    elementsToAnimate.forEach((selector, index) => {
        const element = document.querySelector(selector);
        if (element) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;

            void element.offsetWidth;

            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, 100);
        }
    });

    console.log('GenLab Landing Page Loaded');
});

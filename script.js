document.addEventListener('DOMContentLoaded', function() {
    const valueDisplays = document.querySelectorAll(".num");
    const containers = document.querySelectorAll(".container");
    const interval = 2000;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("animate");
                
                const valueDisplay = entry.target.querySelector(".num");
                if (valueDisplay) {
                    animateValue(valueDisplay);
                }
            }
        });
    }, { threshold: 0.1 });
    
    containers.forEach(container => {
        observer.observe(container);
    });
    
    function animateValue(element) {
        const startValue = 0;
        const endValue = parseInt(element.getAttribute("data-val"));
        const duration = Math.min(Math.max(interval / endValue, 10), 50); // Limit min/max duration
        
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / interval, 1);
            
            const easedProgress = easeOutQuad(progress);
            const currentValue = Math.floor(easedProgress * endValue);
            
            element.textContent = currentValue.toString().padStart(3, '0');
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        
        window.requestAnimationFrame(step);
    }
    
    function easeOutQuad(t) {
        return t * (2 - t);
    }
});
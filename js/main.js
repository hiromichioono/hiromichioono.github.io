// Respect the user's "reduce motion" setting
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Loading screen: hide 1.5s after the page has loaded
window.addEventListener('load', function() {
    setTimeout(function() {
        document.getElementById('loading-screen').classList.add('is-hidden');
    }, 1500);
});

// 3D card effect
document.addEventListener('DOMContentLoaded', function() {
    const card = document.querySelector('.card');
    const container = document.querySelector('.container');
    
    // Create planetarium (static stars when motion is reduced)
    createPlanetarium();
    
    if (reduceMotion) {
        return;
    }
    
    // 3D effect for the card
    container.addEventListener('mousemove', function(e) {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    });
    
    // Reset on mouse leave
    container.addEventListener('mouseleave', function() {
        card.style.transform = 'rotateY(0) rotateX(0)';
        card.style.transition = 'all 0.5s ease';
    });
    
    // Remove transition on mouse enter
    container.addEventListener('mouseenter', function() {
        card.style.transition = 'none';
    });
    
    // Add shooting stars periodically
    setInterval(createShootingStar, 3000);
});

function createPlanetarium() {
    const dome = document.getElementById('dome');
    
    // Clear existing elements
    dome.replaceChildren();
    
    // Define all 12 zodiac constellations with their positions in 3D space
    const zodiacConstellations = [
        {
            name: 'aries',
            position: { x: -35, y: 10, z: 30 },
            scale: 0.7,
            stars: [
                {x: 0, y: 0, z: 0, size: 3},
                {x: 30, y: 20, z: 10, size: 2.5},
                {x: 60, y: 30, z: -10, size: 4},
                {x: 80, y: 40, z: 0, size: 2},
                {x: 100, y: 20, z: 15, size: 3}
            ],
            connections: [[0, 1], [1, 2], [2, 3], [3, 4]]
        },
        {
            name: 'taurus',
            position: { x: 10, y: -20, z: 40 },
            scale: 0.8,
            stars: [
                {x: 0, y: 0, z: 0, size: 4},
                {x: 20, y: 30, z: 5, size: 2},
                {x: 40, y: 40, z: 10, size: 3},
                {x: 70, y: 20, z: 15, size: 3.5},
                {x: 90, y: 0, z: 0, size: 2.5},
                {x: 70, y: -20, z: -10, size: 3},
                {x: 40, y: -30, z: -15, size: 2.5}
            ],
            connections: [[0, 1], [1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 0]]
        },
        {
            name: 'gemini',
            position: { x: 40, y: 15, z: -20 },
            scale: 0.85,
            stars: [
                {x: 0, y: 0, z: 0, size: 3},
                {x: 20, y: 30, z: 5, size: 3.5},
                {x: 40, y: 60, z: 10, size: 2.5},
                {x: 60, y: 80, z: 15, size: 3},
                {x: 80, y: 60, z: 10, size: 2},
                {x: 100, y: 30, z: 5, size: 4},
                {x: 120, y: 0, z: 0, size: 3},
                {x: 100, y: -30, z: -5, size: 2.5},
                {x: 80, y: -60, z: -10, size: 3},
                {x: 60, y: -40, z: -15, size: 2.5},
                {x: 40, y: -60, z: -10, size: 3},
                {x: 20, y: -30, z: -5, size: 2}
            ],
            connections: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 0], [1, 11], [2, 10], [5, 7]]
        },
        {
            name: 'cancer',
            position: { x: -25, y: -30, z: -15 },
            scale: 0.7,
            stars: [
                {x: 0, y: 0, z: 0, size: 3.5},
                {x: 30, y: 20, z: 5, size: 2.5},
                {x: 60, y: 10, z: 10, size: 3},
                {x: 80, y: -10, z: 5, size: 2},
                {x: 70, y: -40, z: 0, size: 3},
                {x: 40, y: -30, z: -5, size: 2.5},
                {x: 20, y: -10, z: -10, size: 3}
            ],
            connections: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0]]
        },
        {
            name: 'leo',
            position: { x: 30, y: 40, z: 25 },
            scale: 0.9,
            stars: [
                {x: 0, y: 0, z: 0, size: 4},
                {x: 30, y: 20, z: 5, size: 3},
                {x: 60, y: 30, z: 10, size: 3.5},
                {x: 90, y: 20, z: 5, size: 2.5},
                {x: 110, y: -10, z: 0, size: 3},
                {x: 80, y: -30, z: -5, size: 2.5},
                {x: 50, y: -20, z: -10, size: 3},
                {x: 60, y: -50, z: -5, size: 2.5},
                {x: 30, y: -70, z: 0, size: 3},
                {x: 10, y: -40, z: 5, size: 2.5}
            ],
            connections: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0], [6, 7], [7, 8], [8, 9], [9, 6]]
        },
        {
            name: 'virgo',
            position: { x: -45, y: 25, z: -25 },
            scale: 0.85,
            stars: [
                {x: 0, y: 0, z: 0, size: 3.5},
                {x: 20, y: 30, z: 5, size: 3},
                {x: 40, y: 50, z: 10, size: 4},
                {x: 60, y: 30, z: 15, size: 2.5},
                {x: 80, y: 0, z: 10, size: 3},
                {x: 60, y: -20, z: 5, size: 2.5},
                {x: 40, y: -40, z: 0, size: 3},
                {x: 20, y: -20, z: -5, size: 2.5},
                {x: 50, y: -10, z: -10, size: 3},
                {x: 100, y: -10, z: -5, size: 3.5},
                {x: 120, y: -30, z: 0, size: 2.5},
                {x: 140, y: -20, z: 5, size: 3.5}
            ],
            connections: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [5, 8], [8, 9], [9, 10], [10, 11]]
        },
        {
            name: 'libra',
            position: { x: 15, y: -45, z: 10 },
            scale: 0.75,
            stars: [
                {x: 0, y: 0, z: 0, size: 3},
                {x: 30, y: 20, z: 5, size: 3.5},
                {x: 60, y: 0, z: 10, size: 2.5},
                {x: 30, y: -20, z: 5, size: 3},
                {x: 70, y: -40, z: 0, size: 2.5},
                {x: 100, y: -30, z: -5, size: 3.5}
            ],
            connections: [[0, 1], [1, 2], [2, 3], [3, 0], [2, 4], [4, 5]]
        },
        {
            name: 'scorpio',
            position: { x: 50, y: 5, z: -40 },
            scale: 0.8,
            stars: [
                {x: 0, y: 0, z: 0, size: 3.5},
                {x: 30, y: 10, z: 5, size: 3},
                {x: 60, y: 5, z: 10, size: 3.5},
                {x: 90, y: 0, z: 15, size: 2.5},
                {x: 120, y: -10, z: 10, size: 3},
                {x: 150, y: -20, z: 5, size: 4},
                {x: 170, y: -50, z: 0, size: 2.5},
                {x: 180, y: -80, z: -5, size: 3},
                {x: 200, y: -70, z: -10, size: 2.5}
            ],
            connections: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]]
        },
        {
            name: 'sagittarius',
            position: { x: -20, y: -15, z: 45 },
            scale: 0.7,
            stars: [
                {x: 0, y: 0, z: 0, size: 3.5},
                {x: 30, y: 10, z: 5, size: 2},
                {x: 50, y: 30, z: 10, size: 3},
                {x: 70, y: 50, z: 15, size: 2.5},
                {x: 90, y: 30, z: 10, size: 3},
                {x: 110, y: 10, z: 5, size: 2.5},
                {x: 90, y: -20, z: 0, size: 4},
                {x: 70, y: -40, z: -5, size: 2.5},
                {x: 40, y: -30, z: -10, size: 3}
            ],
            connections: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 1], [5, 8]]
        },
        {
            name: 'capricorn',
            position: { x: 35, y: -25, z: -30 },
            scale: 0.65,
            stars: [
                {x: 0, y: 0, z: 0, size: 3},
                {x: 20, y: 20, z: 5, size: 2.5},
                {x: 40, y: 10, z: 10, size: 3},
                {x: 60, y: 30, z: 15, size: 3.5},
                {x: 80, y: 50, z: 10, size: 2},
                {x: 100, y: 40, z: 5, size: 3},
                {x: 120, y: 20, z: 0, size: 2.5},
                {x: 100, y: 0, z: -5, size: 3},
                {x: 80, y: -20, z: -10, size: 2.5},
                {x: 60, y: -10, z: -5, size: 3}
            ],
            connections: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 2]]
        },
        {
            name: 'aquarius',
            position: { x: -40, y: -35, z: -20 },
            scale: 0.75,
            stars: [
                {x: 0, y: 0, z: 0, size: 3.5},
                {x: 20, y: 20, z: 5, size: 2},
                {x: 40, y: 40, z: 10, size: 3},
                {x: 60, y: 60, z: 15, size: 2.5},
                {x: 80, y: 50, z: 10, size: 3},
                {x: 100, y: 70, z: 5, size: 2.5},
                {x: 120, y: 50, z: 0, size: 4},
                {x: 140, y: 70, z: -5, size: 3},
                {x: 160, y: 50, z: -10, size: 2.5},
                {x: 180, y: 30, z: -5, size: 3}
            ],
            connections: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]]
        },
        {
            name: 'pisces',
            position: { x: 20, y: 35, z: 15 },
            scale: 0.7,
            stars: [
                {x: 0, y: 0, z: 0, size: 3},
                {x: 30, y: 20, z: 5, size: 2.5},
                {x: 60, y: 0, z: 10, size: 3.5},
                {x: 90, y: -20, z: 5, size: 2},
                {x: 120, y: 0, z: 0, size: 3},
                {x: 150, y: 20, z: -5, size: 2.5},
                {x: 180, y: 0, z: -10, size: 4},
                {x: 150, y: -40, z: -5, size: 2.5},
                {x: 120, y: -60, z: 0, size: 3},
                {x: 90, y: -40, z: 5, size: 2.5},
                {x: 60, y: -60, z: 10, size: 3},
                {x: 30, y: -40, z: 5, size: 2.5}
            ],
            connections: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [4, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 0]]
        }
    ];
    
    // Create each constellation
    zodiacConstellations.forEach(zodiac => {
        // Create a group for this constellation
        const group = document.createElement('div');
        group.className = `constellation-group ${zodiac.name}`;
        group.style.position = 'absolute';
        group.style.transformStyle = 'preserve-3d';
        
        // Position the group in 3D space
        const x = (50 + zodiac.position.x) + '%';
        const y = (50 + zodiac.position.y) + '%';
        const z = zodiac.position.z * 10 + 'px';
        group.style.left = x;
        group.style.top = y;
        
        // Make constellations larger, especially virgo
        let scaleMultiplier = 1.5; // Increase all constellation sizes
        if (zodiac.name === 'virgo') {
            scaleMultiplier = 2.2; // Make virgo even larger
        }
        
        group.style.transform = `translateZ(${z}) scale(${zodiac.scale * scaleMultiplier})`;
        
        // Create stars for this constellation
        zodiac.stars.forEach((star, index) => {
            const starElement = document.createElement('div');
            starElement.className = `star ${zodiac.name}`;
            starElement.style.width = `${star.size}px`;
            starElement.style.height = `${star.size}px`;
            starElement.style.position = 'absolute';
            starElement.style.left = `${star.x}px`;
            starElement.style.top = `${star.y}px`;
            starElement.style.transform = `translateZ(${star.z}px)`;
            starElement.style.setProperty('--duration', `${3 + Math.random() * 4}s`);
            group.appendChild(starElement);
        });
        
        // Create connections (lines between stars)
        zodiac.connections.forEach(conn => {
            const start = zodiac.stars[conn[0]];
            const end = zodiac.stars[conn[1]];
            
            // Calculate distance and angle between stars in 3D
            const dx = end.x - start.x;
            const dy = end.y - start.y;
            const dz = end.z - start.z;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const angle = Math.atan2(dy, dx) * (180 / Math.PI);
            
            // Create line
            const line = document.createElement('div');
            line.className = `constellation-line ${zodiac.name}`;
            line.style.width = `${distance}px`;
            line.style.left = `${start.x}px`;
            line.style.top = `${start.y}px`;
            line.style.transform = `rotate(${angle}deg)`;
            
            // Make constellation lines more visible
            let lineOpacity = 0.3;
            
            // Adjust line position to account for z-axis
            if (Math.abs(dz) > 1) {
                lineOpacity = Math.max(0.25, 0.3 - Math.abs(dz) * 0.01);
            }
            
            // Make virgo constellation more visible
            if (zodiac.name === 'virgo') {
                lineOpacity = 0.8;
            }
            
            line.style.opacity = lineOpacity;
            
            group.appendChild(line);
        });
        
        // Add the constellation group to the dome
        dome.appendChild(group);
    });
    
    // Add some random stars in the background
    for (let i = 0; i < 300; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Random 3D position
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI;
        const radius = 1000 + Math.random() * 500;
        
        const x = radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.sin(phi) * Math.sin(theta);
        const z = radius * Math.cos(phi);
        
        const size = Math.random() * 2 + 1;
        
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.position = 'absolute';
        star.style.left = `${50 + x / 20}%`;
        star.style.top = `${50 + y / 20}%`;
        star.style.transform = `translateZ(${z / 10}px)`;
        star.style.setProperty('--duration', `${3 + Math.random() * 7}s`);
        
        dome.appendChild(star);
    }
}

// Create shooting star
function createShootingStar() {
    const planetarium = document.getElementById('planetarium');
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    // Create shooting star
    const star = document.createElement('div');
    star.className = 'shooting-star';
    
    // Random position and angle
    const startX = Math.random() * width;
    const startY = Math.random() * (height / 2);  // Start in upper half
    const angle = Math.random() * 60 - 30;  // -30 to 30 degrees
    const distance = Math.max(width, height);
    const slope = Math.tan(angle * (Math.PI / 180));
    
    star.style.position = 'absolute';
    star.style.left = `${startX}px`;
    star.style.top = `${startY}px`;
    star.style.setProperty('--angle', `${angle}deg`);
    star.style.setProperty('--distance', `${distance}px`);
    star.style.setProperty('--slope', slope);
    
    planetarium.appendChild(star);
    
    // Remove shooting star after animation
    setTimeout(() => {
        if (star && star.parentNode) {
            star.parentNode.removeChild(star);
        }
    }, 5000);
}

// Resize event to redraw planetarium (debounced)
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(createPlanetarium, 200);
});

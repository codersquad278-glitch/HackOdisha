// Global functions
function navigateTo(page) {
    window.location.href = page;
}

function scrollToDashboard() {
    if (window.location.pathname.endsWith('index.html')) {
        window.location.href = 'dashboard.html';
    } else {
        const dashboardSection = document.querySelector('.dashboard');
        if (dashboardSection) {
            dashboardSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
}
// Dashboard functions
function simulateBatteryStatus() {
    const batteryLevel = document.getElementById('battery-level');
    const batteryPercentage = document.getElementById('battery-percentage');
    const alertsBox = document.getElementById('alerts-box');
    const alertMessage = document.getElementById('alert-message');
    
    // Random battery percentage between 0 and 100
    const percentage = Math.floor(Math.random() * 101);
    
    // Update battery display
    batteryLevel.style.width = `${percentage}%`;
    batteryPercentage.textContent = `${percentage}%`;
    // Change color based on level
    if (percentage < 20) {
        batteryLevel.style.backgroundColor = 'var(--danger-color)';
        alertsBox.classList.add('danger');
        alertMessage.textContent = 'Warning: Battery critically low!';
    } else if (percentage < 50) {
        batteryLevel.style.backgroundColor = 'var(--warning-color)';
        alertsBox.classList.add('warning');
        alertMessage.textContent = 'Warning: Battery level getting low.';
    } else {
        batteryLevel.style.backgroundColor = 'var(--success-color)';
        alertsBox.classList.remove('warning', 'danger');
        alertMessage.textContent = 'No alerts at this time';
    }
    // Store in localStorage for offline use
    localStorage.setItem('lastBatteryLevel', percentage);
}

function animateEnergyCounters() {
    const generatedElement = document.getElementById('energy-generated');
    const usedElement = document.getElementById('energy-used');
    
    // Random values for simulation
    const generatedTarget = (Math.random() * 15).toFixed(1);
    const usedTarget = (Math.random() * 10).toFixed(1);
    
    animateCounter(generatedElement, 0, generatedTarget, 2000);
    animateCounter(usedElement, 0, usedTarget, 2000);
}
function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = (progress * (end - start) + start).toFixed(1);
        element.textContent = value;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}
function updateEnvironmentalImpact() {
    const generated = parseFloat(document.getElementById('energy-generated').textContent);
    // Rough estimate: 0.5 kg CO2 saved per kWh
    const co2Saved = (generated * 0.5).toFixed(1);
    document.getElementById('co2-saved').textContent = co2Saved;
}

// Monitoring functions
function simulateMonitoringData() {
    const statusDot = document.getElementById('status-dot');
    const statusText = document.getElementById('status-text');
    const updateTime = document.getElementById('update-time');
    const panelOutput = document.getElementById('panel-output');
    const batteryVoltage = document.getElementById('battery-voltage');
    const loadConsumption = document.getElementById('load-consumption');
    // Randomly determine if system is online (80% chance)
    const isOnline = Math.random() > 0.2;
    
    // Update status
    if (isOnline) {
        statusDot.className = 'status-dot online';
        statusText.textContent = 'Online';
        
        // Simulate realistic values when online
        panelOutput.textContent = `${(Math.random() * 500 + 100).toFixed(0)} W`;
        batteryVoltage.textContent = `${(Math.random() * 5 + 11).toFixed(1)} V`;
        loadConsumption.textContent = `${(Math.random() * 400 + 50).toFixed(0)} W`;
    } else {
        statusDot.className = 'status-dot offline';
        statusText.textContent = 'Offline';
        // Show zeros when offline
        panelOutput.textContent = '0 W';
        batteryVoltage.textContent = '0 V';
        loadConsumption.textContent = '0 W';
    }
    
    // Update time
    const now = new Date();
    updateTime.textContent = now.toLocaleTimeString();
}
// Installation Guide functions
const installationSteps = {
    en: [
        {
            title: "Unpack Your SolarCare Lite Kit",
            description: "Carefully unpack all components and verify you have all parts listed in the manual.",
            image: "unpacking.jpg"
        },
        {
            title: "Mount the Solar Panel",
            description: "Find a sunny location and securely mount the solar panel using the provided brackets.",
            image: "mounting.jpg"
        },
        {
            title: "Connect the Battery",
            description: "Connect the battery to the controller unit, ensuring correct polarity (red to red, black to black).",
            image: "battery-connection.jpg"
        },
        {
            title: "Connect the Solar Panel",
            description: "Connect the solar panel cables to the controller unit, observing proper polarity.",
            image: "panel-connection.jpg"
        },
        {
            title: "Power On the System",
            description: "Turn on the power switch and verify all indicators show normal operation.",
            image: "power-on.jpg"
        }
    ],
    es: [
        {
            title: "Desempaque su kit SolarCare Lite",
            description: "Desempaque con cuidado todos los componentes y verifique que tiene todas las partes enumeradas en el manual.",
            image: "unpacking.jpg"
        },
        // ... more steps in Spanish
    ],
    fr: [
        {
            title: "Déballer votre kit SolarCare Lite",
            description: "Déballez soigneusement tous les composants et vérifiez que vous avez toutes les pièces répertoriées dans le manuel.",
            image: "unpacking.jpg"
        },
        // ... more steps in French
    ]
};

function loadInstallationSteps(language) {
    const stepsContainer = document.getElementById('steps-container');
    stepsContainer.innerHTML = '';
    
    const steps = installationSteps[language] || installationSteps.en;
    
    steps.forEach((step, index) => {
        const stepElement = document.createElement('div');
        stepElement.className = 'step';
        
        stepElement.innerHTML = `
            <div class="step-number">${index + 1}</div>
            <div class="step-content">
                <h3>${step.title}</h3>
                <p>${step.description}</p>
                <img src="assets/images/${step.image}" alt="${step.title}">
            </div>
        `;
        
        stepsContainer.appendChild(stepElement);
    });
}
// Help Center functions
function initAccordion() {
    const accordionButtons = document.querySelectorAll('.accordion-button');
    
    accordionButtons.forEach(button => {
        button.addEventListener('click', () => {
            button.classList.toggle('active');
            const content = button.nextElementSibling;
            
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
}
function sendEmail(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    const subject = `Support Request from ${name}`;
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${message}`;
    
    window.location.href = `mailto:support@solarcarelite.example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
// Accessibility functions
function toggleHighContrast() {
    document.body.classList.toggle('high-contrast');
    localStorage.setItem('highContrast', document.body.classList.contains('high-contrast'));
}

function toggleLargeText() {
    document.body.classList.toggle('large-text');
    localStorage.setItem('largeText', document.body.classList.contains('large-text'));
}

// Initialize accessibility settings from localStorage
document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('highContrast') === 'true') {
        document.body.classList.add('high-contrast');
    }
    if (localStorage.getItem('largeText') === 'true') {
        document.body.classList.add('large-text');
    }
    
    // Add accessibility tools to each page
    const accessibilityTools = document.createElement('div');
    accessibilityTools.className = 'accessibility-tools';
    accessibilityTools.innerHTML = `
        <button class="accessibility-button" onclick="toggleHighContrast()" aria-label="Toggle high contrast mode">A</button>
        <button class="accessibility-button" onclick="toggleLargeText()" aria-label="Toggle large text mode">T</button>
    `;
    document.body.appendChild(accessibilityTools);
});
// Service Worker for PWA functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(registration => {
            console.log('ServiceWorker registration successful');
        }).catch(err => {
            console.log('ServiceWorker registration failed: ', err);
        });
    });
}

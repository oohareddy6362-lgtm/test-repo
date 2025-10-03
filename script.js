// Smart Digital Tourism Platform for Jharkhand
// Comprehensive JavaScript functionality

// Global Variables
let ecoPoints = 0;
let carbonSaved = 0;
let activitiesCompleted = 0;
let currentModal = null;
let voiceRecognition = null;
let isListening = false;
let emergencyCountdown = null;
let mouseTrail = null;

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    initializeMouseTrail();
    loadUserData();
});

// Initialize the application
function initializeApp() {
    console.log('🚀 Smart Digital Tourism Platform for Jharkhand initialized');
    
    // Initialize floating interface
    initializeFloatingInterface();
    
    // Initialize keyboard shortcuts
    initializeKeyboardShortcuts();
    
    // Initialize search functionality
    initializeSearchWidget();
    
    // Initialize animations
    initializeAnimations();
    
    // Update eco points display
    updateEcoPointsDisplay();
}

// Setup all event listeners
function setupEventListeners() {
    // Navigation
    setupNavigation();
    
    // Floating buttons
    setupFloatingButtons();
    
    // Modal controls
    setupModalControls();
    
    // Form submissions
    setupFormSubmissions();
    
    // Social hub tabs
    setupSocialTabs();
    
    // Eco activities
    setupEcoActivities();
    
    // Emergency system
    setupEmergencySystem();
    
    // Voice assistant
    setupVoiceAssistant();
    
    // Chatbot
    setupChatbot();
}

// Navigation Setup
function setupNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            const spans = navToggle.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (navMenu.classList.contains('active')) {
                    if (index === 0) span.style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(45deg) translate(-5px, -6px)';
                } else {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                }
            });
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            const spans = navToggle.querySelectorAll('span');
            spans.forEach(span => {
                span.style.transform = 'none';
                span.style.opacity = '1';
            });
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navToggle?.contains(e.target) && !navMenu?.contains(e.target)) {
            navMenu.classList.remove('active');
            const spans = navToggle?.querySelectorAll('span');
            spans?.forEach(span => {
                span.style.transform = 'none';
                span.style.opacity = '1';
            });
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Floating Interface Setup
function initializeFloatingInterface() {
    const floatingButtons = document.querySelectorAll('.floating-btn');
    
    floatingButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

function setupFloatingButtons() {
    // Voice Assistant
    document.getElementById('voiceAssistant')?.addEventListener('click', function() {
        openModal('voiceAssistantModal');
    });

    // Chatbot
    document.getElementById('chatbot')?.addEventListener('click', function() {
        openModal('chatbotModal');
    });

    // Eco Points
    document.getElementById('ecoPoints')?.addEventListener('click', function() {
        openModal('ecoPointsModal');
    });

    // Social Hub
    document.getElementById('socialHub')?.addEventListener('click', function() {
        openModal('socialHubModal');
    });

    // SOS Emergency
    document.getElementById('sosEmergency')?.addEventListener('click', function() {
        openModal('sosEmergencyModal');
        startEmergencyCountdown();
    });
}

// Modal Controls
function setupModalControls() {
    // Close buttons
    document.querySelectorAll('.modal-close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            closeModal();
        });
    });

    // Close on outside click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
    });
}

function openModal(modalId) {
    closeModal(); // Close any existing modal
    
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        currentModal = modal;
        document.body.style.overflow = 'hidden';
        
        // Add entrance animation
        modal.style.opacity = '0';
        modal.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            modal.style.opacity = '1';
            modal.style.transform = 'scale(1)';
        }, 10);
    }
}

function closeModal() {
    if (currentModal) {
        currentModal.classList.remove('active');
        currentModal = null;
        document.body.style.overflow = 'auto';
        
        // Stop emergency countdown if active
        if (emergencyCountdown) {
            clearInterval(emergencyCountdown);
            emergencyCountdown = null;
        }
    }
}

// Keyboard Shortcuts
function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Check for Ctrl combinations
        if (e.ctrlKey) {
            switch(e.key.toLowerCase()) {
                case 'k':
                    e.preventDefault();
                    openModal('voiceAssistantModal');
                    break;
                case 'j':
                    e.preventDefault();
                    openModal('chatbotModal');
                    break;
                case 'e':
                    e.preventDefault();
                    openModal('ecoPointsModal');
                    break;
                case 'b':
                    e.preventDefault();
                    openModal('socialHubModal');
                    break;
            }
        }
        
        // ESC to close modals
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Search Widget
function initializeSearchWidget() {
    const searchBtn = document.querySelector('.search-btn');
    const destination = document.getElementById('destination');
    const travelDate = document.getElementById('travel-date');
    const travelers = document.getElementById('travelers');

    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const searchData = {
                destination: destination?.value,
                date: travelDate?.value,
                travelers: travelers?.value
            };
            
            if (searchData.destination && searchData.date && searchData.travelers) {
                showSearchResults(searchData);
                addEcoPoints(5, 'Searched for eco-friendly destinations');
            } else {
                showNotification('Please fill in all search fields', 'error');
            }
        });
    }
}

function showSearchResults(data) {
    showNotification(`Searching for ${data.travelers} travelers in ${data.destination} on ${data.date}...`, 'info');
    
    // Simulate search results
    setTimeout(() => {
        showNotification('Found 15 eco-friendly experiences in your destination!', 'success');
        // In a real app, this would navigate to results page
    }, 2000);
}

// Feature Card Click Handlers
function openARVR() {
    showNotification('Opening AR/VR Exploration for Jharkhand...', 'info');
    // In a real app, this would open AR/VR interface
    setTimeout(() => {
        showNotification('AR/VR interface loaded! Point your camera at landmarks.', 'success');
    }, 1500);
}

function openInteractiveMap() {
    showNotification('Loading interactive map of Jharkhand...', 'info');
    // In a real app, this would open the map
    setTimeout(() => {
        showNotification('Interactive map loaded with 50+ eco-cultural points!', 'success');
    }, 1500);
}

function openEcoPoints() {
    openModal('ecoPointsModal');
}

function openSocialHub() {
    openModal('socialHubModal');
}

function openAIRecommendations() {
    showNotification('AI is analyzing your preferences...', 'info');
    setTimeout(() => {
        const recommendations = [
            'Hundru Falls - Perfect for your nature preference',
            'Tribal Museum Ranchi - Based on your cultural interest',
            'Palamau Tiger Reserve - Wildlife adventure match'
        ];
        showNotification(`AI Recommendations: ${recommendations[0]}`, 'success');
        addEcoPoints(10, 'Used AI recommendations');
    }, 2000);
}

function openCulturalHeritage() {
    showNotification('Loading cultural heritage experiences...', 'info');
    setTimeout(() => {
        showNotification('Discover 25+ tribal art forms and cultural events!', 'success');
    }, 1500);
}

// Destination Details
function showDestinationDetails(destination) {
    const destinations = {
        'Ranchi': {
            attractions: ['Hundru Falls', 'Jonha Falls', 'Tribal Museum', 'Rock Garden'],
            ecoPoints: ['Waterfall conservation', 'Tribal culture preservation'],
            arVr: 'Virtual waterfall experience available'
        },
        'Jamshedpur': {
            attractions: ['Jubilee Park', 'Tata Steel Museum', 'Dimna Lake', 'Dalma Wildlife Sanctuary'],
            ecoPoints: ['Industrial heritage tour', 'Wildlife conservation'],
            arVr: 'Steel plant virtual tour available'
        },
        'Hazaribagh': {
            attractions: ['Hazaribagh Wildlife Sanctuary', 'Canary Hill', 'Rajrappa Temple', 'Hazaribagh Lake'],
            ecoPoints: ['Wildlife sanctuary visit', 'Eco-trail hiking'],
            arVr: 'Virtual wildlife safari available'
        },
        'Giridih': {
            attractions: ['Usri Falls', 'Parasnath Hill', 'Khandoli Dam', 'Temple of Baidyanath'],
            ecoPoints: ['Waterfall conservation', 'Religious eco-tourism'],
            arVr: 'Virtual temple tour available'
        },
        'Bokaro': {
            attractions: ['Bokaro Steel Plant', 'City Park', 'Jagannath Temple', 'Garga Dam'],
            ecoPoints: ['Industrial heritage', 'Water conservation'],
            arVr: 'Steel plant AR experience available'
        },
        'Dhanbad': {
            attractions: ['Maithon Dam', 'Topchanchi Lake', 'Kali Temple', 'Coal Museum'],
            ecoPoints: ['Coal heritage tour', 'Water body conservation'],
            arVr: 'Mining heritage virtual tour available'
        }
    };

    const dest = destinations[destination];
    if (dest) {
        showNotification(`Exploring ${destination}: ${dest.attractions.slice(0, 2).join(', ')}...`, 'info');
        addEcoPoints(8, `Explored ${destination} virtually`);
    }
}

// Eco Points System
function setupEcoActivities() {
    const activityButtons = document.querySelectorAll('.activity-item button');
    
    activityButtons.forEach(button => {
        button.addEventListener('click', function() {
            const points = parseInt(this.textContent.match(/\d+/)[0]);
            const activity = this.parentElement.querySelector('span').textContent;
            
            addEcoPoints(points, activity);
            this.textContent = '✓ Completed';
            this.style.background = 'var(--success)';
            this.disabled = true;
        });
    });
}

function addEcoPoints(points, activity) {
    ecoPoints += points;
    carbonSaved += points * 0.1; // 0.1 kg per point
    activitiesCompleted++;
    
    updateEcoPointsDisplay();
    saveUserData();
    
    showNotification(`+${points} Eco Points earned for: ${activity}`, 'success');
}

function updateEcoPointsDisplay() {
    const badge = document.getElementById('ecoPointsBadge');
    const totalPoints = document.getElementById('totalEcoPoints');
    const carbonDisplay = document.getElementById('carbonSaved');
    const activitiesDisplay = document.getElementById('activitiesCompleted');
    
    if (badge) badge.textContent = ecoPoints;
    if (totalPoints) totalPoints.textContent = ecoPoints;
    if (carbonDisplay) carbonDisplay.textContent = `${carbonSaved.toFixed(1)} kg`;
    if (activitiesDisplay) activitiesDisplay.textContent = activitiesCompleted;
}

// Social Hub Tabs
function setupSocialTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and panels
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding panel
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// Form Submissions
function setupFormSubmissions() {
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
    
    // Buddy form
    const buddyForm = document.querySelector('.buddy-form');
    if (buddyForm) {
        buddyForm.addEventListener('submit', handleBuddySubmit);
    }
    
    // Blog form
    const blogForm = document.querySelector('.blog-form');
    if (blogForm) {
        blogForm.addEventListener('submit', handleBlogSubmit);
    }
}

function handleNewsletterSubmit(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    const submitBtn = this.querySelector('button');
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Subscribing...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        showNotification('Thank you for subscribing! You\'ll receive Jharkhand tourism updates.', 'success');
        this.reset();
        submitBtn.innerHTML = 'Subscribe';
        submitBtn.disabled = false;
        addEcoPoints(5, 'Subscribed to eco-tourism newsletter');
    }, 2000);
}

function handleBuddySubmit(e) {
    e.preventDefault();
    const interests = document.getElementById('buddyInterests').value;
    const location = document.getElementById('buddyLocation').value;
    
    if (!interests || !location) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    showNotification('Finding travel buddies with similar interests...', 'info');
    
    setTimeout(() => {
        showNotification(`Found 3 travel buddies in ${location} with similar interests!`, 'success');
        addEcoPoints(10, 'Found travel buddies for eco-tourism');
    }, 2000);
}

function handleBlogSubmit(e) {
    e.preventDefault();
    const title = document.getElementById('blogTitle').value;
    const content = document.getElementById('blogContent').value;
    const image = document.getElementById('blogImage').files[0];
    
    if (!title || !content) {
        showNotification('Please fill in title and content', 'error');
        return;
    }
    
    showNotification('Publishing your travel blog...', 'info');
    
    setTimeout(() => {
        showNotification('Blog published successfully! Sharing with the community.', 'success');
        addEcoPoints(15, 'Published eco-tourism blog');
        
        // Add to story feed
        addToStoryFeed(title, content);
    }, 2000);
}

function addToStoryFeed(title, content) {
    const storyFeed = document.querySelector('.story-feed');
    if (storyFeed) {
        const storyCard = document.createElement('div');
        storyCard.className = 'story-card';
        storyCard.innerHTML = `
            <img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Story">
            <div class="story-content">
                <h4>${title}</h4>
                <p>${content.substring(0, 100)}...</p>
                <span class="story-author">By You</span>
            </div>
        `;
        storyFeed.insertBefore(storyCard, storyFeed.firstChild);
    }
}

// Voice Assistant
function setupVoiceAssistant() {
    const voiceToggle = document.querySelector('.voice-toggle');
    
    if (voiceToggle) {
        voiceToggle.addEventListener('click', function() {
            if (isListening) {
                stopVoiceRecognition();
            } else {
                startVoiceRecognition();
            }
        });
    }
    
    // Initialize speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        voiceRecognition = new SpeechRecognition();
        voiceRecognition.continuous = false;
        voiceRecognition.interimResults = false;
        voiceRecognition.lang = 'en-IN';
        
        voiceRecognition.onstart = function() {
            isListening = true;
            updateVoiceStatus('Listening... Speak about Jharkhand tourism');
            voiceToggle.innerHTML = '<i class="fas fa-stop"></i> Stop Listening';
            voiceToggle.classList.add('listening');
        };
        
        voiceRecognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            handleVoiceCommand(transcript);
        };
        
        voiceRecognition.onerror = function(event) {
            showNotification('Voice recognition error: ' + event.error, 'error');
            stopVoiceRecognition();
        };
        
        voiceRecognition.onend = function() {
            stopVoiceRecognition();
        };
    }
}

function startVoiceRecognition() {
    if (voiceRecognition) {
        voiceRecognition.start();
    } else {
        showNotification('Voice recognition not supported in this browser', 'error');
    }
}

function stopVoiceRecognition() {
    if (voiceRecognition && isListening) {
        voiceRecognition.stop();
        isListening = false;
        updateVoiceStatus('Click to start speaking about Jharkhand tourism');
        document.querySelector('.voice-toggle').innerHTML = '<i class="fas fa-microphone"></i> Start Listening';
        document.querySelector('.voice-toggle').classList.remove('listening');
    }
}

function updateVoiceStatus(message) {
    const statusElement = document.querySelector('.voice-status');
    if (statusElement) {
        statusElement.textContent = message;
    }
}

function handleVoiceCommand(transcript) {
    const command = transcript.toLowerCase();
    showNotification(`Voice command: "${transcript}"`, 'info');
    
    // Simple command processing
    if (command.includes('waterfall') || command.includes('falls')) {
        showNotification('Opening information about Hundru Falls and Jonha Falls...', 'success');
    } else if (command.includes('tribal') || command.includes('culture')) {
        showNotification('Loading tribal cultural experiences...', 'success');
    } else if (command.includes('wildlife') || command.includes('safari')) {
        showNotification('Opening wildlife sanctuary information...', 'success');
    } else if (command.includes('eco') || command.includes('environment')) {
        showNotification('Showing eco-friendly activities...', 'success');
    } else {
        showNotification('I can help you with waterfalls, tribal culture, wildlife, and eco-tourism in Jharkhand!', 'info');
    }
    
    addEcoPoints(5, 'Used voice assistant for eco-tourism info');
}

// Chatbot
function setupChatbot() {
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendMessage');
    
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }
    
    if (sendBtn) {
        sendBtn.addEventListener('click', sendChatMessage);
    }
}

function sendChatMessage() {
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    
    if (!chatInput.value.trim()) return;
    
    const userMessage = chatInput.value;
    chatInput.value = '';
    
    // Add user message
    addChatMessage(userMessage, 'user');
    
    // Generate bot response
    setTimeout(() => {
        const botResponse = generateBotResponse(userMessage);
        addChatMessage(botResponse, 'bot');
    }, 1000);
}

function addChatMessage(message, sender) {
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        messageDiv.innerHTML = `<p>${message}</p>`;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

function generateBotResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    const responses = {
        'waterfall': 'Jharkhand has amazing waterfalls! Hundru Falls (98m) and Jonha Falls are must-visit destinations. Would you like AR/VR preview?',
        'tribal': 'Jharkhand is rich in tribal culture with 32 tribes. Visit Tribal Museum in Ranchi or participate in cultural festivals!',
        'wildlife': 'Explore Palamau Tiger Reserve, Hazaribagh Wildlife Sanctuary, or Dalma Wildlife Sanctuary for amazing wildlife experiences.',
        'eco': 'Great choice! We offer eco-trails, carbon footprint tracking, and sustainable tourism activities. Check your eco points!',
        'food': 'Try traditional tribal cuisine like Handia (rice beer), Rugda (mushroom), and Bamboo shoot curry. Local cooking classes available!',
        'best time': 'October to March is ideal for visiting Jharkhand. Weather is pleasant and perfect for outdoor activities.',
        'transport': 'Jharkhand has good connectivity by rail and road. Ranchi and Jamshedpur have airports. Local transport includes buses and taxis.',
        'accommodation': 'From luxury hotels in Ranchi/Jamshedpur to eco-resorts near wildlife sanctuaries, we have options for every budget.',
        'safety': 'Jharkhand is generally safe for tourists. We provide SOS emergency services and local contact numbers for assistance.'
    };
    
    for (const [keyword, response] of Object.entries(responses)) {
        if (message.includes(keyword)) {
            return response;
        }
    }
    
    return 'I can help you with waterfalls, tribal culture, wildlife, eco-tourism, food, best time to visit, transport, accommodation, or safety in Jharkhand. What would you like to know?';
}

// Emergency System
function setupEmergencySystem() {
    const cancelBtn = document.getElementById('cancelEmergency');
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            if (emergencyCountdown) {
                clearInterval(emergencyCountdown);
                emergencyCountdown = null;
                showNotification('Emergency cancelled', 'info');
                closeModal();
            }
        });
    }
    
    // Emergency service buttons
    document.querySelectorAll('.emergency-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const service = this.classList.contains('police') ? 'Police' : 
                          this.classList.contains('ambulance') ? 'Ambulance' : 'Fire';
            
            showNotification(`Contacting ${service} services...`, 'info');
            setTimeout(() => {
                showNotification(`${service} services contacted. Help is on the way!`, 'success');
                closeModal();
            }, 2000);
        });
    });
}

function startEmergencyCountdown() {
    const countdownElement = document.getElementById('emergencyCountdown');
    let timeLeft = 5;
    
    emergencyCountdown = setInterval(() => {
        timeLeft--;
        if (countdownElement) {
            countdownElement.textContent = timeLeft;
        }
        
        if (timeLeft <= 0) {
            clearInterval(emergencyCountdown);
            emergencyCountdown = null;
            showNotification('Emergency services will be contacted automatically!', 'warning');
        }
    }, 1000);
}

// Mouse Trail Effect
function initializeMouseTrail() {
    const canvas = document.getElementById('mouseTrail');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    
    function createParticle(x, y) {
        return {
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            life: 1,
            decay: 0.02
        };
    }
    
    document.addEventListener('mousemove', function(e) {
        particles.push(createParticle(e.clientX, e.clientY));
    });
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = particles.length - 1; i >= 0; i--) {
            const particle = particles[i];
            
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life -= particle.decay;
            
            if (particle.life <= 0) {
                particles.splice(i, 1);
                continue;
            }
            
            ctx.save();
            ctx.globalAlpha = particle.life;
            ctx.fillStyle = '#4A7C59';
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    window.addEventListener('resize', function() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Animations
function initializeAnimations() {
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.feature-card, .destination-card, .experience-card, .testimonial-card');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
}

// Navbar scroll effect
window.addEventListener('scroll', debounce(function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
}, 10));

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : type === 'warning' ? 'fa-exclamation-triangle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : type === 'warning' ? '#ffc107' : '#17a2b8'};
        color: ${type === 'warning' ? '#000' : 'white'};
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 400px;
        font-family: 'Poppins', sans-serif;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 0.5rem;
    `;
    
    notification.querySelector('.notification-close').style.cssText = `
        background: none;
        border: none;
        color: inherit;
        font-size: 1.2rem;
        cursor: pointer;
        margin-left: auto;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 300);
    });
}

// Data Persistence
function saveUserData() {
    const userData = {
        ecoPoints,
        carbonSaved,
        activitiesCompleted,
        timestamp: Date.now()
    };
    localStorage.setItem('jharkhandTourismData', JSON.stringify(userData));
}

function loadUserData() {
    const savedData = localStorage.getItem('jharkhandTourismData');
    if (savedData) {
        const userData = JSON.parse(savedData);
        ecoPoints = userData.ecoPoints || 0;
        carbonSaved = userData.carbonSaved || 0;
        activitiesCompleted = userData.activitiesCompleted || 0;
        updateEcoPointsDisplay();
    }
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Back to Top Button
const backToTopBtn = document.createElement('button');
backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
backToTopBtn.className = 'back-to-top';
backToTopBtn.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #2D5A27, #4A7C59);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.2rem;
    box-shadow: 0 4px 12px rgba(45, 90, 39, 0.3);
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 1000;
`;

backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

document.body.appendChild(backToTopBtn);

// Show/hide back to top button
window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.visibility = 'visible';
    } else {
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.visibility = 'hidden';
    }
});

// Add hover effect to back to top button
backToTopBtn.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-3px)';
    this.style.boxShadow = '0 6px 20px rgba(45, 90, 39, 0.4)';
});

backToTopBtn.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
    this.style.boxShadow = '0 4px 12px rgba(45, 90, 39, 0.3)';
});

// Loading Animation
window.addEventListener('load', function() {
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-logo">
                <i class="fas fa-mountain"></i>
                <span>Jharkhand Tourism</span>
            </div>
            <div class="loader-spinner"></div>
        </div>
    `;
    
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #2D5A27, #4A7C59);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        transition: opacity 0.5s ease;
    `;
    
    const loaderContent = loader.querySelector('.loader-content');
    loaderContent.style.cssText = `
        text-align: center;
        color: white;
    `;
    
    const loaderLogo = loader.querySelector('.loader-logo');
    loaderLogo.style.cssText = `
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        font-size: 1.5rem;
        font-weight: 700;
        margin-bottom: 2rem;
        font-family: 'Playfair Display', serif;
    `;
    
    const spinner = loader.querySelector('.loader-spinner');
    spinner.style.cssText = `
        width: 40px;
        height: 40px;
        border: 3px solid rgba(255, 255, 255, 0.3);
        border-top: 3px solid white;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto;
    `;
    
    // Add spin animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(loader);
    
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 500);
    }, 1500);
});

console.log('🎯 Smart Digital Tourism Platform for Jharkhand - All systems initialized!');
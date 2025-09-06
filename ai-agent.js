// AI Security Assistant
class SecurityAIAgent {
    constructor() {
        this.responses = {
            greetings: [
                "Hello! I'm your AI security assistant. How can I help you today?",
                "Hi there! I'm here to help with all your security needs. What would you like to know?",
                "Welcome! I'm your AI security expert. How can I assist you?"
            ],
            cctv: [
                "CCTV systems provide 24/7 surveillance for your property. We offer HD and 4K cameras with night vision, remote monitoring, and cloud storage. Would you like to know about specific features?",
                "Our CCTV solutions include motion detection, mobile app access, and weatherproof outdoor cameras. What type of property are you looking to secure?",
                "CCTV cameras are essential for security. We can help you choose the right system based on your needs and budget. What's your main concern?"
            ],
            access_control: [
                "Access control systems manage who can enter your property. We offer RFID cards, biometric scanners, and mobile app control. What type of access control interests you?",
                "Our access control solutions include fingerprint recognition, face recognition, and visitor management. Would you like to know about installation requirements?",
                "Access control is crucial for security. We can design a system that fits your specific needs. What's your property type?"
            ],
            biometric: [
                "Biometric systems use unique physical characteristics for identification. We offer fingerprint, face, and palm print recognition. What's your primary use case?",
                "Our biometric solutions include attendance tracking, payroll integration, and multi-location support. Are you looking for employee management?",
                "Biometric security is highly secure and convenient. We can help you choose the right system. What's your main requirement?"
            ],
            automation: [
                "Home and commercial automation can integrate with your security systems. We offer smart lighting, HVAC control, and centralized management. What type of automation interests you?",
                "Our automation solutions include energy management, mobile app control, and security integration. Are you looking for residential or commercial automation?",
                "Automation makes your security system smarter and more efficient. We can design a comprehensive solution. What's your main goal?"
            ],
            pricing: [
                "Pricing depends on your specific requirements and property size. We offer free consultations and quotes. Would you like to schedule a site visit?",
                "Our solutions are competitively priced and include installation, training, and support. What's your budget range?",
                "We provide detailed quotes after understanding your needs. Contact us at +91 89348 77777 for a free consultation."
            ],
            installation: [
                "Installation typically takes 1-7 days depending on system complexity. Our certified technicians handle everything professionally. What type of system are you considering?",
                "We provide free site surveys before installation. Our team ensures minimal disruption to your daily activities. When would you like to schedule a consultation?",
                "Installation includes testing, training, and warranty coverage. We use only high-quality equipment and follow industry best practices."
            ],
            support: [
                "We offer 24/7 technical support and maintenance services. Our team is always ready to help with any issues. What kind of support do you need?",
                "Our support includes regular maintenance, software updates, and emergency repairs. Contact us at +91 89348 77777 for immediate assistance.",
                "We provide comprehensive warranty coverage and ongoing support. Your security is our priority. How can we help you today?"
            ],
            default: [
                "I understand you're interested in security solutions. Could you be more specific about what you need? I can help with CCTV, access control, biometric systems, and more.",
                "That's a great question! I'd be happy to help you find the right security solution. What type of property are you looking to secure?",
                "I'm here to help with all your security needs. Could you tell me more about your specific requirements?",
                "For detailed information about our services, you can also call us at +91 89348 77777 or visit our website. What else can I help you with?"
            ]
        };
        
        this.keywords = {
            greetings: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'],
            cctv: ['cctv', 'camera', 'surveillance', 'monitoring', 'video', 'recording'],
            access_control: ['access control', 'door lock', 'entry', 'rfid', 'card reader', 'gate'],
            biometric: ['biometric', 'fingerprint', 'face recognition', 'attendance', 'palm print'],
            automation: ['automation', 'smart home', 'smart building', 'automated', 'control system'],
            pricing: ['price', 'cost', 'budget', 'expensive', 'cheap', 'affordable'],
            installation: ['install', 'installation', 'setup', 'mount', 'place'],
            support: ['support', 'help', 'maintenance', 'repair', 'service', 'warranty']
        };
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadChatHistory();
    }
    
    setupEventListeners() {
        const chatToggle = document.getElementById('chatToggle');
        const chatWindow = document.getElementById('chatWindow');
        const closeChat = document.getElementById('closeChat');
        const sendMessage = document.getElementById('sendMessage');
        const chatInput = document.getElementById('chatInput');
        
        if (chatToggle) {
            chatToggle.addEventListener('click', () => {
                chatWindow.classList.toggle('active');
            });
        }
        
        if (closeChat) {
            closeChat.addEventListener('click', () => {
                chatWindow.classList.remove('active');
            });
        }
        
        if (sendMessage) {
            sendMessage.addEventListener('click', () => {
                this.sendUserMessage();
            });
        }
        
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendUserMessage();
                }
            });
        }
    }
    
    sendUserMessage() {
        const chatInput = document.getElementById('chatInput');
        const message = chatInput.value.trim();
        
        if (message) {
            this.addMessage(message, 'user');
            chatInput.value = '';
            
            // Simulate typing delay
            setTimeout(() => {
                const response = this.generateResponse(message);
                this.addMessage(response, 'bot');
            }, 1000);
        }
    }
    
    addMessage(message, sender) {
        const chatMessages = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        messageContent.innerHTML = `<p>${message}</p>`;
        
        messageDiv.appendChild(messageContent);
        chatMessages.appendChild(messageDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Save to chat history
        this.saveChatHistory(message, sender);
    }
    
    generateResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        // Check for keywords and return appropriate response
        for (const [category, keywords] of Object.entries(this.keywords)) {
            for (const keyword of keywords) {
                if (message.includes(keyword)) {
                    const responses = this.responses[category];
                    return responses[Math.floor(Math.random() * responses.length)];
                }
            }
        }
        
        // Default response
        const defaultResponses = this.responses.default;
        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }
    
    saveChatHistory(message, sender) {
        const chatHistory = JSON.parse(localStorage.getItem('chatHistory') || '[]');
        chatHistory.push({
            message: message,
            sender: sender,
            timestamp: new Date().toISOString()
        });
        
        // Keep only last 50 messages
        if (chatHistory.length > 50) {
            chatHistory.splice(0, chatHistory.length - 50);
        }
        
        localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
    }
    
    loadChatHistory() {
        const chatHistory = JSON.parse(localStorage.getItem('chatHistory') || '[]');
        const chatMessages = document.getElementById('chatMessages');
        
        // Clear existing messages except the initial bot message
        const initialMessage = chatMessages.querySelector('.bot-message');
        chatMessages.innerHTML = '';
        if (initialMessage) {
            chatMessages.appendChild(initialMessage);
        }
        
        // Load recent messages
        chatHistory.slice(-10).forEach(chat => {
            this.addMessage(chat.message, chat.sender);
        });
    }
    
    clearChatHistory() {
        localStorage.removeItem('chatHistory');
        const chatMessages = document.getElementById('chatMessages');
        chatMessages.innerHTML = `
            <div class="message bot-message">
                <div class="message-content">
                    <p>Hello! I'm your AI security assistant. How can I help you today?</p>
                </div>
            </div>
        `;
    }
}

// Initialize AI Agent when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new SecurityAIAgent();
});

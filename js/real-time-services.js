// WebSocket Service
class WebSocketService {
    constructor() {
        this.socket = null;
        this.subscribers = new Map();
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
    }

    connect() {
        try {
            this.socket = new WebSocket('wss://your-websocket-server.com');
            
            this.socket.onopen = () => {
                console.log('WebSocket connected');
                this.reconnectAttempts = 0;
            };

            this.socket.onmessage = (event) => {
                const data = JSON.parse(event.data);
                this.handleMessage(data);
            };

            this.socket.onclose = () => {
                console.log('WebSocket disconnected');
                this.handleReconnection();
            };

            this.socket.onerror = (error) => {
                console.error('WebSocket error:', error);
            };
        } catch (error) {
            console.error('WebSocket connection error:', error);
        }
    }

    handleReconnection() {
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            setTimeout(() => {
                console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
                this.connect();
            }, 5000 * this.reconnectAttempts);
        }
    }

    subscribe(topic, callback) {
        if (!this.subscribers.has(topic)) {
            this.subscribers.set(topic, new Set());
        }
        this.subscribers.get(topic).add(callback);
    }

    unsubscribe(topic, callback) {
        if (this.subscribers.has(topic)) {
            this.subscribers.get(topic).delete(callback);
        }
    }

    handleMessage(data) {
        const { topic, payload } = data;
        if (this.subscribers.has(topic)) {
            this.subscribers.get(topic).forEach(callback => callback(payload));
        }
    }

    sendMessage(topic, data) {
        if (this.socket && this.socket.readyState === WebSocket.OPEN) {
            this.socket.send(JSON.stringify({ topic, data }));
        }
    }
}

// Push Notification Service
class NotificationService {
    constructor() {
        this.publicVapidKey = 'YOUR_PUBLIC_VAPID_KEY';
    }

    async init() {
        try {
            if ('serviceWorker' in navigator && 'PushManager' in window) {
                const registration = await navigator.serviceWorker.register('/sw.js');
                console.log('Service Worker registered for push notifications');
                return registration;
            }
            throw new Error('Push notifications not supported');
        } catch (error) {
            console.error('Notification registration error:', error);
            throw error;
        }
    }

    async requestPermission() {
        try {
            const permission = await Notification.requestPermission();
            if (permission !== 'granted') {
                throw new Error('Notification permission denied');
            }
            return true;
        } catch (error) {
            console.error('Permission request error:', error);
            throw error;
        }
    }

    async subscribeToPush() {
        try {
            const registration = await this.init();
            const subscription = await registration.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: this.urlBase64ToUint8Array(this.publicVapidKey)
            });

            // Send subscription to server
            await fetch('/api/notifications/subscribe', {
                method: 'POST',
                body: JSON.stringify(subscription),
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            return subscription;
        } catch (error) {
            console.error('Push subscription error:', error);
            throw error;
        }
    }

    urlBase64ToUint8Array(base64String) {
        const padding = '='.repeat((4 - base64String.length % 4) % 4);
        const base64 = (base64String + padding)
            .replace(/\-/g, '+')
            .replace(/_/g, '/');

        const rawData = window.atob(base64);
        const outputArray = new Uint8Array(rawData.length);

        for (let i = 0; i < rawData.length; ++i) {
            outputArray[i] = rawData.charCodeAt(i);
        }
        return outputArray;
    }
}

// Chatbot Service
class ChatbotService {
    constructor() {
        this.container = null;
        this.isOpen = false;
        this.init();
    }

    init() {
        this.createChatbotUI();
        this.attachEventListeners();
    }

    createChatbotUI() {
        const chatbot = document.createElement('div');
        chatbot.className = 'chatbot-container';
        chatbot.innerHTML = `
            <button class="chatbot-toggle">
                <i class="fas fa-comments"></i>
            </button>
            <div class="chatbot-box">
                <div class="chatbot-header">
                    <h3>Customer Support</h3>
                    <button class="chatbot-close">×</button>
                </div>
                <div class="chatbot-messages"></div>
                <div class="chatbot-input">
                    <input type="text" placeholder="Type your message...">
                    <button class="chatbot-send">
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(chatbot);
        this.container = chatbot;
    }

    attachEventListeners() {
        const toggle = this.container.querySelector('.chatbot-toggle');
        const close = this.container.querySelector('.chatbot-close');
        const send = this.container.querySelector('.chatbot-send');
        const input = this.container.querySelector('.chatbot-input input');

        toggle.addEventListener('click', () => this.toggleChat());
        close.addEventListener('click', () => this.toggleChat());
        send.addEventListener('click', () => this.sendMessage());
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
    }

    toggleChat() {
        this.isOpen = !this.isOpen;
        this.container.classList.toggle('open', this.isOpen);
        if (this.isOpen) {
            this.addMessage('bot', 'Hello! How can I help you today?');
        }
    }

    sendMessage() {
        const input = this.container.querySelector('.chatbot-input input');
        const message = input.value.trim();
        
        if (message) {
            this.addMessage('user', message);
            input.value = '';
            this.processMessage(message);
        }
    }

    addMessage(sender, text) {
        const messages = this.container.querySelector('.chatbot-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `chatbot-message ${sender}-message`;
        messageDiv.textContent = text;
        messages.appendChild(messageDiv);
        messages.scrollTop = messages.scrollHeight;
    }

    async processMessage(message) {
        // Simulate bot response
        this.addMessage('bot', 'I understand you\'re asking about: ' + message);
        // Add actual chatbot logic here
    }
}

// Export services
export const wsService = new WebSocketService();
export const notificationService = new NotificationService();
export const chatbotService = new ChatbotService();

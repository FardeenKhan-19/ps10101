type WebSocketEventHandler = (data: any) => void;

class WebSocketService {
    private ws: WebSocket | null = null;
    private url: string = 'ws://localhost:8001/ws/live';
    private reconnectAttempts: number = 0;
    private maxReconnectAttempts: number = 10;
    private reconnectDelay: number = 3000;
    private eventHandlers: Map<string, WebSocketEventHandler[]> = new Map();
    private isIntentionallyClosed: boolean = false;

    connect() {
        if (this.ws?.readyState === WebSocket.OPEN) {
            return;
        }

        this.isIntentionallyClosed = false;
        this.ws = new WebSocket(this.url);

        this.ws.onopen = () => {
            console.log('✅ WebSocket connected');
            this.reconnectAttempts = 0;
            this.emit('connection', { status: 'connected' });
        };

        this.ws.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);

                // Emit specific event types
                if (data.type) {
                    this.emit(data.type, data);
                }

                // Emit general message event
                this.emit('message', data);
            } catch (error) {
                console.error('WebSocket message parse error:', error);
            }
        };

        this.ws.onerror = (error) => {
            console.error('WebSocket error:', error);
            this.emit('error', error);
        };

        this.ws.onclose = () => {
            console.log('🔴 WebSocket disconnected');
            this.emit('connection', { status: 'disconnected' });

            if (!this.isIntentionallyClosed) {
                this.attemptReconnect();
            }
        };
    }

    private attemptReconnect() {
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            console.log(`Reconnecting... Attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts}`);

            setTimeout(() => {
                this.connect();
            }, this.reconnectDelay * this.reconnectAttempts);
        } else {
            console.error('Max reconnection attempts reached');
            this.emit('connection', { status: 'failed' });
        }
    }

    disconnect() {
        this.isIntentionallyClosed = true;
        if (this.ws) {
            this.ws.close();
            this.ws = null;
        }
    }

    on(event: string, handler: WebSocketEventHandler) {
        if (!this.eventHandlers.has(event)) {
            this.eventHandlers.set(event, []);
        }
        this.eventHandlers.get(event)?.push(handler);
    }

    off(event: string, handler: WebSocketEventHandler) {
        const handlers = this.eventHandlers.get(event);
        if (handlers) {
            const index = handlers.indexOf(handler);
            if (index > -1) {
                handlers.splice(index, 1);
            }
        }
    }

    private emit(event: string, data: any) {
        const handlers = this.eventHandlers.get(event);
        if (handlers) {
            handlers.forEach(handler => handler(data));
        }
    }

    getConnectionStatus(): 'connected' | 'disconnected' | 'connecting' {
        if (!this.ws) return 'disconnected';

        switch (this.ws.readyState) {
            case WebSocket.OPEN:
                return 'connected';
            case WebSocket.CONNECTING:
                return 'connecting';
            default:
                return 'disconnected';
        }
    }
}

// Singleton instance
const wsService = new WebSocketService();

export default wsService;

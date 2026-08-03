// ============================================
// CONFIGURAÇÃO DO SUPABASE
// ============================================
const SUPABASE_URL = 'https://ptlsvtykmhqogdcqzeph.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB0bHN2dHlrbWhxb2dkY3F6ZXBoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU0OTg5MjMsImV4cCI6MjEwMTA3NDkyM30.jNhDCLrcnR7D7fvtAQQW7OWWNNOaPeK1CvD_L-y6YeA';

// Inicializa o Supabase
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ============================================
// CONFIGURAÇÃO DO MQTT
// ============================================
const MQTT_CONFIG = {
    broker: 'wss://broker.emqx.io:8084/mqtt', // WebSocket MQTT
    options: {
        clientId: 'webclient_' + Math.random().toString(16).substr(2, 8),
        username: '',
        password: '',
        keepalive: 60,
        clean: true,
        reconnectPeriod: 1000,
        connectTimeout: 30 * 1000,
    },
    topics: {
        temperatura: 'iot/temperatura',
        umidade: 'iot/umidade',
        status: 'iot/status',
        alerta: 'iot/alerta',
        comando: 'iot/command',
        resposta: 'iot/response'
    }
};
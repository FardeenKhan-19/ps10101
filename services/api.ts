import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8001',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Types
export interface VillagePrediction {
    village_id: string;
    village_name: string;
    risk_score: number;
    alert_level: string;
    predicted_disease: string;
    confidence_percent: number;
    cases_predicted_next_7_days: number;
    top_risk_factors: Array<{
        feature: string;
        impact: number;
        direction: string;
    }>;
    recommended_actions: string[];
    water_quality_index: number;
    trend: string;
    sensor_contributed: boolean;
    last_updated: string;
}

export interface SummaryStats {
    total_villages: number;
    pi_devices_online: number;
    pi_devices_total: number;
    cases_prevented_this_month: number;
    cost_savings_lakhs: number;
    critical_alerts: number;
    high_alerts: number;
    avg_risk_score: number;
}

export interface Alert {
    id: string;
    village_id: string;
    village_name: string;
    alert_level: string;
    disease_type: string;
    risk_score: number;
    confidence: number;
    timestamp: string;
    acknowledged: boolean;
    recommended_actions: string[];
}

export interface PiDevice {
    device_id: string;
    village_id: string;
    village_name: string;
    status: string;
    last_reading_time: string;
    uptime_hours: number;
    cpu_temp_celsius: number;
    ram_usage_percent: number;
    solar_voltage: number;
    latest_reading: {
        ph_level: number;
        turbidity_ntu: number;
        tds_ppm: number;
        temperature_celsius: number;
        humidity_percent: number;
        flow_rate_lpm: number;
    };
}

export interface SensorReading {
    device_id: string;
    timestamp: string;
    ph_level: number;
    turbidity_ntu: number;
    tds_ppm: number;
    temperature_celsius: number;
    humidity_percent: number;
    flow_rate_lpm: number;
}

// API Functions
export const fetchAllVillages = async (): Promise<VillagePrediction[]> => {
    const response = await api.get('/api/predictions/all-villages');
    return response.data;
};

export const fetchVillageDetail = async (villageId: string): Promise<VillagePrediction> => {
    const response = await api.get(`/api/predictions/${villageId}`);
    return response.data;
};

export const fetchSummaryStats = async (): Promise<SummaryStats> => {
    const response = await api.get('/api/analytics/summary');
    return response.data;
};

export const fetchActiveAlerts = async (): Promise<Alert[]> => {
    const response = await api.get('/api/alerts/active');
    return response.data;
};

export const fetchPiDevices = async (): Promise<PiDevice[]> => {
    const response = await api.get('/api/pi/devices');
    return response.data;
};

export const fetchPiReadings = async (deviceId: string): Promise<SensorReading[]> => {
    const response = await api.get(`/api/pi/devices/${deviceId}/readings`);
    return response.data;
};

export const triggerDemoScenario = async (scenarioNum: number) => {
    const response = await api.post(`/api/demo/scenario/${scenarioNum}`);
    return response.data;
};

export const resetDemo = async () => {
    const response = await api.get('/api/demo/reset');
    return response.data;
};

export const acknowledgeAlert = async (alertId: string) => {
    const response = await api.post(`/api/alerts/acknowledge/${alertId}`);
    return response.data;
};

export default api;

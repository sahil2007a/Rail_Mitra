// API Configuration
// @ts-ignore
const API_BASE_URL = (import.meta.env?.VITE_API_BASE_URL as string) || '';
// @ts-ignore
const ML_API_URL = (import.meta.env?.VITE_ML_API_URL as string) || 'http://localhost:8000';

// Types
export interface PredictionSummary {
  totalPredictions: number;
  classCounts: {
    Normal: number;
    Inspect: number;
    Urgent: number;
  };
  averageRiskScore: number;
  topRiskySegments: Prediction[];
}

export interface Prediction {
  predictionId: string;
  segmentId: string;
  runId: string;
  predictedClass: string;
  riskScore: number;
  confidence: number;
  timestamp?: string;
}

export interface Alert {
  alertId: string;
  segmentId: string;
  runId: string;
  severity: string;
  status: string;
  recommendedAction: string;
  timestamp?: string;
}

export interface SensorData {
  segmentId: string;
  vibration: number;
  temperature: number;
  acceleration: number;
  noiseLevel: number;
  timestamp?: string;
}

export interface SegmentDetails {
  segmentId: string;
  runId: string;
  regionId: string;
  sourceTrainId: string;
  segmentIndex: number;
  windowLengthMeters: number;
  passDate: string;
  speedAvg: number;
  tempAmbient: number;
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
  trueLabel: string;
  labelSource: string;
  features: {
    rms: number;
    variance: number;
    peak: number;
    energy: number;
    crestFactor: number;
    kurtosis: number;
    fftBandLow: number;
    fftBandMid: number;
    fftBandHigh: number;
  };
}

export interface RiskTrendItem {
  label: string;
  time: string;
  riskScore: number;
}

export interface DistributionItem {
  label: string;
  status?: string;
  className?: string;
  value: number;
}

// Demo data generators
const generateDemoRunIds = (): string[] => {
  return [
    'RUN-2024-001',
    'RUN-2024-002',
    'RUN-2024-003',
    'RUN-2024-004',
    'RUN-2024-005',
  ];
};

const generateDemoPredictions = (runId: string): Prediction[] => {
  const classes = ['Normal', 'Inspect', 'Urgent'];
  return Array.from({ length: 15 }, (_, i) => ({
    predictionId: `PRED-${runId}-${String(i + 1).padStart(3, '0')}`,
    segmentId: `SEG-${String(i + 1).padStart(4, '0')}`,
    runId,
    predictedClass: classes[Math.floor(Math.random() * 3)],
    riskScore: Math.round(Math.random() * 100),
    confidence: Math.round(50 + Math.random() * 50),
    timestamp: new Date(Date.now() - Math.random() * 86400000).toISOString(),
  }));
};

const generateDemoAlerts = (runId: string): Alert[] => {
  const severities = ['Normal', 'Inspect', 'Urgent'];
  const statuses = ['Open', 'In Review', 'Closed'];
  const actions = [
    'Schedule routine inspection',
    'Immediate maintenance required',
    'Monitor closely',
    'Replace track section',
    'Check sensor calibration',
  ];
  
  return Array.from({ length: 8 }, (_, i) => ({
    alertId: `ALERT-${runId}-${String(i + 1).padStart(3, '0')}`,
    segmentId: `SEG-${String(i + 1).padStart(4, '0')}`,
    runId,
    severity: severities[Math.floor(Math.random() * 3)],
    status: statuses[Math.floor(Math.random() * 3)],
    recommendedAction: actions[Math.floor(Math.random() * actions.length)],
    timestamp: new Date(Date.now() - Math.random() * 86400000).toISOString(),
  }));
};

const generateDemoSensorData = (_runId: string): SensorData[] => {
  return Array.from({ length: 6 }, (_, i) => ({
    segmentId: `SEG-${String(i + 1).padStart(4, '0')}`,
    vibration: Math.round((2 + Math.random() * 8) * 100) / 100,
    temperature: Math.round((25 + Math.random() * 35) * 10) / 10,
    acceleration: Math.round((0.5 + Math.random() * 4) * 100) / 100,
    noiseLevel: Math.round(40 + Math.random() * 50),
    timestamp: new Date().toISOString(),
  }));
};

const generateDemoRiskTrend = (): RiskTrendItem[] => {
  return Array.from({ length: 7 }, (_, i) => ({
    label: `T${i + 1}`,
    time: new Date(Date.now() - (6 - i) * 3600000).toISOString(),
    riskScore: Math.round(30 + Math.random() * 60),
  }));
};

const generateDemoAlertDistribution = (): DistributionItem[] => {
  return [
    { label: 'Open', status: 'Open', value: Math.round(20 + Math.random() * 40) },
    { label: 'In Review', status: 'In Review', value: Math.round(10 + Math.random() * 30) },
    { label: 'Closed', status: 'Closed', value: Math.round(30 + Math.random() * 50) },
  ];
};

const generateDemoClassDistribution = (): DistributionItem[] => {
  return [
    { label: 'Normal', className: 'Normal', value: Math.round(40 + Math.random() * 40) },
    { label: 'Inspect', className: 'Inspect', value: Math.round(15 + Math.random() * 30) },
    { label: 'Urgent', className: 'Urgent', value: Math.round(5 + Math.random() * 20) },
  ];
};

const generateDemoSegmentDetails = (segmentId: string): SegmentDetails => {
  return {
    segmentId,
    runId: 'RUN-2024-001',
    regionId: 'REGION-NORTH-01',
    sourceTrainId: 'TRAIN-12345',
    segmentIndex: Math.floor(Math.random() * 100),
    windowLengthMeters: 100,
    passDate: new Date(Date.now() - Math.random() * 86400000 * 7).toISOString(),
    speedAvg: Math.round(60 + Math.random() * 80),
    tempAmbient: Math.round(20 + Math.random() * 15),
    startLat: 28.6139 + Math.random() * 0.1,
    startLng: 77.2090 + Math.random() * 0.1,
    endLat: 28.6139 + Math.random() * 0.1,
    endLng: 77.2090 + Math.random() * 0.1,
    trueLabel: ['Normal', 'Inspect', 'Urgent'][Math.floor(Math.random() * 3)],
    labelSource: 'ML-Model-v2',
    features: {
      rms: Math.round(Math.random() * 10 * 100) / 100,
      variance: Math.round(Math.random() * 5 * 100) / 100,
      peak: Math.round(Math.random() * 15 * 100) / 100,
      energy: Math.round(Math.random() * 100 * 100) / 100,
      crestFactor: Math.round(Math.random() * 3 * 100) / 100,
      kurtosis: Math.round(Math.random() * 5 * 100) / 100,
      fftBandLow: Math.round(Math.random() * 50 * 100) / 100,
      fftBandMid: Math.round(Math.random() * 30 * 100) / 100,
      fftBandHigh: Math.round(Math.random() * 20 * 100) / 100,
    },
  };
};

// Helper function to simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// API Functions
export const fetchPredictionRunIds = async (): Promise<string[]> => {
  try {
    if (API_BASE_URL) {
      const response = await fetch(`${API_BASE_URL}/api/runs`);
      if (response.ok) {
        return await response.json();
      }
    }
  } catch (error) {
    console.warn('Backend not available, using demo data');
  }
  
  await delay(500);
  return generateDemoRunIds();
};

export const fetchPredictionSummary = async (runId: string): Promise<PredictionSummary> => {
  try {
    if (API_BASE_URL) {
      const response = await fetch(`${API_BASE_URL}/api/predictions/summary/${runId}`);
      if (response.ok) {
        return await response.json();
      }
    }
  } catch (error) {
    console.warn('Backend not available, using demo data');
  }
  
  await delay(300);
  const predictions = generateDemoPredictions(runId);
  const classCounts = predictions.reduce(
    (acc, p) => {
      acc[p.predictedClass as keyof typeof acc]++;
      return acc;
    },
    { Normal: 0, Inspect: 0, Urgent: 0 }
  );
  
  const avgRiskScore = Math.round(
    predictions.reduce((sum, p) => sum + p.riskScore, 0) / predictions.length
  );
  
  const topRiskySegments = [...predictions]
    .sort((a, b) => b.riskScore - a.riskScore)
    .slice(0, 5);
  
  return {
    totalPredictions: predictions.length,
    classCounts,
    averageRiskScore: avgRiskScore,
    topRiskySegments,
  };
};

export const fetchPredictionsByRun = async (runId: string): Promise<Prediction[]> => {
  try {
    if (API_BASE_URL) {
      const response = await fetch(`${API_BASE_URL}/api/predictions/run/${runId}`);
      if (response.ok) {
        return await response.json();
      }
    }
  } catch (error) {
    console.warn('Backend not available, using demo data');
  }
  
  await delay(400);
  return generateDemoPredictions(runId);
};

export const fetchAlertsByRun = async (runId: string): Promise<Alert[]> => {
  try {
    if (API_BASE_URL) {
      const response = await fetch(`${API_BASE_URL}/api/alerts/run/${runId}`);
      if (response.ok) {
        return await response.json();
      }
    }
  } catch (error) {
    console.warn('Backend not available, using demo data');
  }
  
  await delay(350);
  return generateDemoAlerts(runId);
};

export const updateAlertStatus = async (alertId: string, newStatus: string): Promise<Alert> => {
  try {
    if (API_BASE_URL) {
      const response = await fetch(`${API_BASE_URL}/api/alerts/${alertId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (response.ok) {
        return await response.json();
      }
    }
  } catch (error) {
    console.warn('Backend not available, using demo data');
  }
  
  await delay(300);
  return {
    alertId,
    segmentId: 'SEG-0001',
    runId: 'RUN-2024-001',
    severity: 'Inspect',
    status: newStatus,
    recommendedAction: 'Monitor closely',
  };
};

export const fetchSegmentById = async (segmentId: string): Promise<SegmentDetails> => {
  try {
    if (API_BASE_URL) {
      const response = await fetch(`${API_BASE_URL}/api/segments/${segmentId}`);
      if (response.ok) {
        return await response.json();
      }
    }
  } catch (error) {
    console.warn('Backend not available, using demo data');
  }
  
  await delay(400);
  return generateDemoSegmentDetails(segmentId);
};

export const fetchSensorSnapshot = async (runId: string): Promise<SensorData[]> => {
  try {
    if (API_BASE_URL) {
      const response = await fetch(`${API_BASE_URL}/api/sensors/snapshot/${runId}`);
      if (response.ok) {
        return await response.json();
      }
    }
  } catch (error) {
    console.warn('Backend not available, using demo data');
  }
  
  await delay(300);
  return generateDemoSensorData(runId);
};

export const fetchRiskTrend = async (runId: string): Promise<RiskTrendItem[]> => {
  try {
    if (API_BASE_URL) {
      const response = await fetch(`${API_BASE_URL}/api/analytics/risk-trend/${runId}`);
      if (response.ok) {
        return await response.json();
      }
    }
  } catch (error) {
    console.warn('Backend not available, using demo data');
  }
  
  await delay(250);
  return generateDemoRiskTrend();
};

export const fetchAlertDistribution = async (runId: string): Promise<DistributionItem[]> => {
  try {
    if (API_BASE_URL) {
      const response = await fetch(`${API_BASE_URL}/api/analytics/alert-distribution/${runId}`);
      if (response.ok) {
        return await response.json();
      }
    }
  } catch (error) {
    console.warn('Backend not available, using demo data');
  }
  
  await delay(200);
  return generateDemoAlertDistribution();
};

export const fetchClassDistribution = async (runId: string): Promise<DistributionItem[]> => {
  try {
    if (API_BASE_URL) {
      const response = await fetch(`${API_BASE_URL}/api/analytics/class-distribution/${runId}`);
      if (response.ok) {
        return await response.json();
      }
    }
  } catch (error) {
    console.warn('Backend not available, using demo data');
  }
  
  await delay(200);
  return generateDemoClassDistribution();
};

export const triggerPredictionForRun = async (runId: string): Promise<{ success: boolean; message: string }> => {
  try {
    // Try to call the ML service
    if (ML_API_URL) {
      // First, get segment data for the run
      const segments = await fetchSensorSnapshot(runId);
      
      // For each segment, prepare features and call ML prediction
      const results = await Promise.all(
        segments.map(async (sensor) => {
          const features = {
            rmsX: sensor.vibration * 0.8,
            rmsY: sensor.vibration * 0.9,
            rmsZ: sensor.vibration * 1.1,
            meanX: sensor.acceleration * 0.5,
            meanY: sensor.acceleration * 0.6,
            meanZ: sensor.acceleration * 0.4,
            varianceX: sensor.vibration * 0.3,
            varianceY: sensor.vibration * 0.35,
            varianceZ: sensor.vibration * 0.25,
            vibrationPeak: sensor.vibration * 1.5,
            tempMean: sensor.temperature,
            speedMean: 80 + Math.random() * 40,
            noiseMean: sensor.noiseLevel,
          };
          
          try {
            const response = await fetch(`${ML_API_URL}/predict`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ features }),
            });
            
            if (response.ok) {
              return await response.json();
            }
          } catch (e) {
            console.warn('ML prediction failed for segment:', sensor.segmentId);
          }
          
          return null;
        })
      );
      
      const successfulPredictions = results.filter(r => r !== null);
      if (successfulPredictions.length > 0) {
        return {
          success: true,
          message: `ML predictions completed for ${successfulPredictions.length} segments`,
        };
      }
    }
  } catch (error) {
    console.warn('ML service not available, using demo prediction');
  }
  
  // Fallback to demo
  await delay(1500);
  return {
    success: true,
    message: `Demo ML prediction completed for run ${runId}`,
  };
};

export const checkMLHealth = async (): Promise<{ modelLoaded: boolean; modelPath: string }> => {
  try {
    const response = await fetch(`${ML_API_URL}/health`);
    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    console.warn('ML health check failed');
  }
  
  return { modelLoaded: false, modelPath: 'N/A' };
};

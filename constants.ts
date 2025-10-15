// Replace with your actual ThingSpeak channel IDs and API keys
export const THINGSPEAK_CONFIG = {
  PATIENT_PROFILES: {
    CHANNEL_ID: 'YOUR_CHANNEL_1_ID',
    WRITE_KEY: 'YOUR_WRITE_API_KEY_1',
    READ_KEY: 'YOUR_READ_API_KEY_1'
  },
  MEDICAL_HISTORY: {
    CHANNEL_ID: 'YOUR_CHANNEL_2_ID',
    WRITE_KEY: 'YOUR_WRITE_API_KEY_2',
    READ_KEY: 'YOUR_READ_API_KEY_2'
  },
  IOP_READINGS: {
    CHANNEL_ID: 'YOUR_CHANNEL_3_ID',
    WRITE_KEY: 'YOUR_WRITE_API_KEY_3',
    READ_KEY: 'YOUR_READ_API_KEY_3'
  }
};

export const BLUETOOTH_CONFIG = {
  SERVICE_UUID: '12345678-1234-5678-9abc-123456789abc',
  CHARACTERISTIC_UUID: '12345678-1234-5678-9abc-123456789abd'
};

// Firebase config - replace with your actual config
export const FIREBASE_CONFIG = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
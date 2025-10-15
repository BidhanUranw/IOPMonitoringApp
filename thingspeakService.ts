import axios from 'axios';
import { THINGSPEAK_CONFIG } from '../utils/constants';
import { Patient, IOPReading } from '../types';

const THINGSPEAK_BASE_URL = 'https://api.thingspeak.com';

class ThingSpeakService {
  // Save patient profile
  async createPatientProfile(patientData: Patient) {
    try {
      const response = await axios.post(`${THINGSPEAK_BASE_URL}/update`, {
        api_key: THINGSPEAK_CONFIG.PATIENT_PROFILES.WRITE_KEY,
        field1: patientData.patientId,
        field2: patientData.name,
        field3: patientData.email,
        field4: patientData.age,
        field5: patientData.gender,
        field6: patientData.treatmentType,
        field7: patientData.glaucomaType,
        field8: patientData.diagnosisYear,
        status: `Patient: ${patientData.name}`
      });
      return response.data;
    } catch (error) {
      console.error('Error creating patient profile:', error);
      throw error;
    }
  }

  // Save medical history
  async saveMedicalHistory(medicalData: any) {
    try {
      const response = await axios.post(`${THINGSPEAK_BASE_URL}/update`, {
        api_key: THINGSPEAK_CONFIG.MEDICAL_HISTORY.WRITE_KEY,
        field1: medicalData.patientId,
        field2: medicalData.adherenceToMedication,
        field3: medicalData.province,
        field4: medicalData.familyHistory,
        field5: medicalData.smokingHistory ? 1 : 0,
        field6: medicalData.visionLoss ? 1 : 0,
        field7: medicalData.diabetes ? 1 : 0,
        field8: medicalData.followupRequired ? 1 : 0,
        status: `Medical history updated`
      });
      return response.data;
    } catch (error) {
      console.error('Error saving medical history:', error);
      throw error;
    }
  }

  // Save IOP reading
  async saveIOPReading(iopData: IOPReading) {
    try {
      const response = await axios.post(`${THINGSPEAK_BASE_URL}/update`, {
        api_key: THINGSPEAK_CONFIG.IOP_READINGS.WRITE_KEY,
        field1: iopData.patientId,
        field2: iopData.iopValue,
        field3: iopData.timestamp,
        field4: iopData.deviceId,
        field5: iopData.eye,
        field6: iopData.measurementQuality,
        status: `IOP: ${iopData.iopValue} mmHg`
      });
      return response.data;
    } catch (error) {
      console.error('Error saving IOP reading:', error);
      throw error;
    }
  }

  // Get patient data
  async getPatientData(patientId: string): Promise<Patient> {
    try {
      // In a real app, you'd fetch from multiple channels
      // For simplicity, we'll return mock data that matches your structure
      return {
        patientId: patientId,
        name: "John Doe",
        email: "john@example.com",
        age: 45,
        gender: "Male",
        treatmentType: "Eye Drops",
        glaucomaType: "Open Angle",
        diagnosisYear: 2020,
        adherenceToMedication: "Good",
        province: "California",
        familyHistory: "Mother had glaucoma",
        smokingHistory: false,
        visionLoss: true,
        diabetes: false,
        followupRequired: true,
        currentIOP: 18.5
      };
    } catch (error) {
      console.error('Error fetching patient data:', error);
      throw error;
    }
  }

  // Get IOP history
  async getIOPHistory(patientId: string, results: number = 50) {
    try {
      const response = await axios.get(
        `${THINGSPEAK_BASE_URL}/channels/${THINGSPEAK_CONFIG.IOP_READINGS.CHANNEL_ID}/feeds.json`,
        {
          params: {
            api_key: THINGSPEAK_CONFIG.IOP_READINGS.READ_KEY,
            results: results
          }
        }
      );
      
      // Filter for this patient and format data
      return response.data.feeds
        .filter((feed: any) => feed.field1 === patientId)
        .map((feed: any) => ({
          iopValue: parseFloat(feed.field2),
          timestamp: feed.field3,
          deviceId: feed.field4
        }));
    } catch (error) {
      console.error('Error fetching IOP history:', error);
      return []; // Return empty array on error
    }
  }
}

export default new ThingSpeakService();
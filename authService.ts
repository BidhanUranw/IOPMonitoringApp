import auth from '@react-native-firebase/auth';
import ThingSpeakService from './thingspeakService';
import { Patient } from '../types';

class AuthService {
  async login(email: string, password: string): Promise<{ user: any; patient: Patient }> {
    try {
      const userCredential = await auth().signInWithEmailAndPassword(email, password);
      const user = userCredential.user;
      
      if (!user) {
        throw new Error('Login failed - no user returned');
      }

      // Get patient data from ThingSpeak using user ID
      const patientData = await ThingSpeakService.getPatientData(user.uid);
      
      return {
        user,
        patient: patientData
      };
    } catch (error: any) {
      console.error('Login error:', error);
      throw new Error(error.message || 'Login failed');
    }
  }

  async signUp(email: string, password: string, patientData: Omit<Patient, 'patientId' | 'email'>): Promise<{ user: any; patient: Patient }> {
    try {
      const userCredential = await auth().createUserWithEmailAndPassword(email, password);
      const user = userCredential.user;

      if (!user) {
        throw new Error('Signup failed - no user returned');
      }

      // Create complete patient profile
      const completePatientData: Patient = {
        ...patientData,
        patientId: user.uid,
        email: email
      };

      // Save to ThingSpeak
      await ThingSpeakService.createPatientProfile(completePatientData);
      
      // Save medical history
      await ThingSpeakService.saveMedicalHistory({
        patientId: user.uid,
        adherenceToMedication: patientData.adherenceToMedication,
        province: patientData.province,
        familyHistory: patientData.familyHistory,
        smokingHistory: patientData.smokingHistory,
        visionLoss: patientData.visionLoss,
        diabetes: patientData.diabetes,
        followupRequired: patientData.followupRequired
      });

      return {
        user,
        patient: completePatientData
      };
    } catch (error: any) {
      console.error('Signup error:', error);
      
      // Clean up: delete Firebase user if ThingSpeak fails
      if (auth().currentUser) {
        await auth().currentUser.delete();
      }
      
      throw new Error(error.message || 'Signup failed');
    }
  }

  async logout(): Promise<void> {
    try {
      await auth().signOut();
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  }

  getCurrentUser() {
    return auth().currentUser;
  }

  onAuthStateChanged(callback: (user: any) => void) {
    return auth().onAuthStateChanged(callback);
  }
}

export default new AuthService();
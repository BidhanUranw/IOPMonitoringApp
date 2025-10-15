export interface Patient {
  patientId: string;
  name: string;
  email: string;
  photo?: string;
  age: number;
  gender: string;
  treatmentType: string;
  glaucomaType: string;
  diagnosisYear: number;
  adherenceToMedication: string;
  province: string;
  familyHistory: string;
  smokingHistory: boolean;
  visionLoss: boolean;
  diabetes: boolean;
  followupRequired: boolean;
  currentIOP?: number;
  lastReadingTime?: string;
}

export interface IOPReading {
  patientId: string;
  iopValue: number;
  timestamp: string;
  deviceId: string;
  eye: number; // 0 = left, 1 = right
  measurementQuality: number;
}
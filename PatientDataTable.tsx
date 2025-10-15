import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Patient } from '../types';

interface Props {
  patient: Patient;
}

const PatientDataTable: React.FC<Props> = ({ patient }) => {
  const dataRows = [
    { label: 'Patient ID', value: patient.patientId },
    { label: 'Treatment Type', value: patient.treatmentType },
    { label: 'Age', value: patient.age.toString() },
    { label: 'Gender', value: patient.gender },
    { label: 'Adherence to Medication', value: patient.adherenceToMedication },
    { label: 'Province', value: patient.province },
    { label: 'Current IOP', value: patient.currentIOP ? `${patient.currentIOP} mmHg` : 'No reading' },
    { label: 'Glaucoma Type', value: patient.glaucomaType },
    { label: 'Follow-up Required', value: patient.followupRequired ? 'YES' : 'NO' },
    { label: 'Family History', value: patient.familyHistory },
    { label: 'Smoking History', value: patient.smokingHistory ? 'YES' : 'NO' },
    { label: 'Vision Loss', value: patient.visionLoss ? 'YES' : 'NO' },
    { label: 'Diabetes', value: patient.diabetes ? 'YES' : 'NO' },
    { label: 'Diagnosis Year', value: patient.diagnosisYear.toString() },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Patient Information</Text>
      <ScrollView>
        {dataRows.map((row, index) => (
          <View key={index} style={[
            styles.row,
            index % 2 === 0 ? styles.rowEven : styles.rowOdd
          ]}>
            <Text style={styles.label}>{row.label}</Text>
            <Text style={styles.value}>{row.value}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  rowEven: {
    backgroundColor: '#f8f9fa',
  },
  rowOdd: {
    backgroundColor: 'white',
  },
  label: {
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  value: {
    color: '#666',
    flex: 1,
    textAlign: 'right',
  },
});

export default PatientDataTable;
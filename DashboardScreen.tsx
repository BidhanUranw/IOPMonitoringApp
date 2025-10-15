import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { logout, updateIOPReading } from '../store/authSlice';
import { RootState } from '../store';
import PatientDataTable from '../components/PatientDataTable';
import IOPHistoryChart from '../components/IOPHistoryChart';
import BluetoothService from '../services/bluetoothService';
import ThingSpeakService from '../services/thingspeakService';
import AuthService from '../services/authService';

const DashboardScreen: React.FC = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const patient = useSelector((state: RootState) => state.auth.patient);
  const [currentIOP, setCurrentIOP] = useState<number | null>(null);
  const [iopHistory, setIopHistory] = useState<any[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (patient) {
      loadIOPHistory();
      setupBluetooth();
    }
  }, [patient]);

  const loadIOPHistory = async () => {
    if (!patient) return;
    
    try {
      const history = await ThingSpeakService.getIOPHistory(patient.patientId);
      setIopHistory(history);
    } catch (error) {
      console.error('Failed to load IOP history:', error);
    }
  };

  const setupBluetooth = () => {
    // Set up callback for new IOP readings
    BluetoothService.setOnIOPReadingCallback((iopValue: number) => {
      setCurrentIOP(iopValue);
      dispatch(updateIOPReading(iopValue));
      
      // Save to ThingSpeak
      if (patient) {
        ThingSpeakService.saveIOPReading({
          patientId: patient.patientId,
          iopValue: iopValue,
          timestamp: new Date().toISOString(),
          deviceId: 'simulated-device',
          eye: 0, // 0 = left, 1 = right
          measurementQuality: 1
        }).catch(error => {
          console.error('Failed to save IOP reading:', error);
        });
      }
    });
  };

  const handleConnectDevice = async () => {
    setIsLoading(true);
    try {
      await BluetoothService.scanAndConnect();
      setIsConnected(true);
      Alert.alert('Success', 'IOP device connected successfully!');
    } catch (error) {
      Alert.alert('Connection Failed', 'Could not connect to IOP device');
      console.error('Connection error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDisconnect = () => {
    BluetoothService.disconnect();
    setIsConnected(false);
    setCurrentIOP(null);
  };

  const handleLogout = async () => {
    try {
      await AuthService.logout();
      dispatch(logout());
      navigation.navigate('Login' as never);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (!patient) {
    return (
      <View style={styles.container}>
        <Text>No patient data available</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.profileSection}>
          <Image 
            source={{ uri: patient.photo || 'https://via.placeholder.com/80' }} 
            style={styles.profileImage} 
          />
          <View style={styles.profileInfo}>
            <Text style={styles.name}>{patient.name}</Text>
            <Text style={styles.patientId}>ID: {patient.patientId}</Text>
            <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Connection Status */}
      <View style={styles.connectionSection}>
        <View style={styles.connectionStatus}>
          <View style={[styles.statusDot, isConnected ? styles.connected : styles.disconnected]} />
          <Text style={styles.statusText}>
            {isConnected ? 'Device Connected' : 'Device Disconnected'}
          </Text>
        </View>
        
        {!isConnected ? (
          <TouchableOpacity
            style={[styles.connectButton, isLoading && styles.buttonDisabled]}
            onPress={handleConnectDevice}
            disabled={isLoading}
          >
            <Text style={styles.connectButtonText}>
              {isLoading ? 'Connecting...' : 'Connect IOP Device'}
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.disconnectButton}
            onPress={handleDisconnect}
          >
            <Text style={styles.disconnectButtonText}>Disconnect</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Current IOP Reading */}
      {currentIOP && (
        <View style={styles.iopReading}>
          <Text style={styles.iopTitle}>Current IOP Reading</Text>
          <Text style={styles.iopValue}>{currentIOP} mmHg</Text>
          <Text style={styles.iopTime}>
            Last updated: {new Date().toLocaleTimeString()}
          </Text>
        </View>
      )}

      {/* Patient Information */}
      <PatientDataTable patient={patient} />
      
      {/* IOP History */}
      <IOPHistoryChart data={iopHistory} />

      {/* Demo Note */}
      <View style={styles.demoNote}>
        <Text style={styles.demoNoteTitle}>Demo Mode</Text>
        <Text style={styles.demoNoteText}>
          This app is currently in demo mode with simulated IOP readings.
          Connect to see simulated data every 5 seconds.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
  },
  header: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
    backgroundColor: '#e1e1e1',
  },
  profileInfo: {
    flex: 1,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  patientId: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  logoutButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#ff3b30',
    borderRadius: 6,
  },
  logoutText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  connectionSection: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  connectionStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  connected: {
    backgroundColor: '#4CAF50',
  },
  disconnected: {
    backgroundColor: '#f44336',
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  connectButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  connectButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  disconnectButton: {
    backgroundColor: '#ff3b30',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  disconnectButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  iopReading: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iopTitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 8,
  },
  iopValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  iopTime: {
    fontSize: 14,
    color: '#999',
  },
  demoNote: {
    backgroundColor: '#fff3cd',
    borderRadius: 8,
    padding: 16,
    marginTop: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#ffc107',
  },
  demoNoteTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#856404',
    marginBottom: 4,
  },
  demoNoteText: {
    fontSize: 14,
    color: '#856404',
    lineHeight: 20,
  },
});

export default DashboardScreen;
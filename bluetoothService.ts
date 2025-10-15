import { BleManager, Device } from 'react-native-ble-plx';
import ThingSpeakService from './thingspeakService';
import { BLUETOOTH_CONFIG } from '../utils/constants';

class BluetoothService {
  private manager: BleManager;
  private connectedDevice: Device | null = null;
  private onIOPReading: ((value: number) => void) | null = null;

  constructor() {
    this.manager = new BleManager();
  }

  // Set callback for when new IOP readings are received
  setOnIOPReadingCallback(callback: (value: number) => void) {
    this.onIOPReading = callback;
  }

  async scanAndConnect(): Promise<Device> {
    try {
      console.log('Scanning for Bluetooth devices...');
      
      // For demo purposes, we'll simulate connection
      // In real app, you'd scan and connect to actual device
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate successful connection
      console.log('Connected to IOP device (simulated)');
      
      // Start simulated readings
      this.startSimulatedReadings();
      
      return {} as Device; // Return mock device
    } catch (error) {
      console.error('Bluetooth connection failed:', error);
      throw error;
    }
  }

  private startSimulatedReadings() {
    // Simulate IOP readings every 5 seconds
    setInterval(() => {
      const simulatedIOP = 15 + Math.random() * 10; // 15-25 mmHg
      if (this.onIOPReading) {
        this.onIOPReading(Number(simulatedIOP.toFixed(1)));
      }
    }, 5000);
  }

  async disconnect() {
    if (this.connectedDevice) {
      try {
        await this.connectedDevice.cancelConnection();
        this.connectedDevice = null;
      } catch (error) {
        console.error('Disconnection error:', error);
      }
    }
  }

  // For real device implementation (commented out for now)
  /*
  private async monitorIOPReadings(device: Device) {
    try {
      device.monitorCharacteristicForService(
        BLUETOOTH_CONFIG.SERVICE_UUID,
        BLUETOOTH_CONFIG.CHARACTERISTIC_UUID,
        (error, characteristic) => {
          if (error) {
            console.error('Monitoring error:', error);
            return;
          }
          
          if (characteristic?.value) {
            const iopValue = this.parseIOPReading(characteristic.value);
            if (this.onIOPReading) {
              this.onIOPReading(iopValue);
            }
          }
        }
      );
    } catch (error) {
      console.error('Failed to monitor characteristics:', error);
    }
  }

  private parseIOPReading(data: string): number {
    // Parse your specific device protocol here
    try {
      return parseFloat(data);
    } catch {
      return 0;
    }
  }
  */
}

export default new BluetoothService();
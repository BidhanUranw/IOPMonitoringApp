import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { loginStart, loginSuccess, loginFailure } from '../store/authSlice';
import AuthService from '../services/authService';
import { RootState } from '../store';

const SignUpScreen: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    age: '',
    gender: 'Male',
    treatmentType: 'Eye Drops',
    glaucomaType: 'Open Angle',
    diagnosisYear: '2020',
    adherenceToMedication: 'Good',
    province: '',
    familyHistory: '',
    smokingHistory: false,
    visionLoss: false,
    diabetes: false,
    followupRequired: true,
  });

  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { isLoading } = useSelector((state: RootState) => state.auth);

  const handleSignUp = async () => {
    // Basic validation
    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    dispatch(loginStart());
    
    try {
      const { user, patient } = await AuthService.signUp(
        formData.email,
        formData.password,
        {
          name: formData.name,
          age: parseInt(formData.age) || 0,
          gender: formData.gender,
          treatmentType: formData.treatmentType,
          glaucomaType: formData.glaucomaType,
          diagnosisYear: parseInt(formData.diagnosisYear) || 2020,
          adherenceToMedication: formData.adherenceToMedication,
          province: formData.province,
          familyHistory: formData.familyHistory,
          smokingHistory: formData.smokingHistory,
          visionLoss: formData.visionLoss,
          diabetes: formData.diabetes,
          followupRequired: formData.followupRequired,
        }
      );
      
      dispatch(loginSuccess(patient));
      console.log('Signup successful for user:', user.email);
    } catch (error: any) {
      dispatch(loginFailure(error.message));
      Alert.alert('Signup Failed', error.message);
    }
  };

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Join IOP Monitor</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.sectionTitle}>Account Information</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={formData.email}
            onChangeText={(value) => updateFormData('email', value)}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          
          <TextInput
            style={styles.input}
            placeholder="Password"
            value={formData.password}
            onChangeText={(value) => updateFormData('password', value)}
            secureTextEntry
          />
          
          <TextInput
            style={styles.input}
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChangeText={(value) => updateFormData('confirmPassword', value)}
            secureTextEntry
          />

          <Text style={styles.sectionTitle}>Personal Information</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Full Name"
            value={formData.name}
            onChangeText={(value) => updateFormData('name', value)}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Age"
            value={formData.age}
            onChangeText={(value) => updateFormData('age', value)}
            keyboardType="numeric"
          />

          <TouchableOpacity
            style={[styles.button, isLoading && styles.buttonDisabled]}
            onPress={handleSignUp}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>
              {isLoading ? 'Creating Account...' : 'Sign Up'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginLink}
            onPress={() => navigation.navigate('Login' as never)}
          >
            <Text style={styles.loginText}>
              Already have an account? <Text style={styles.loginBold}>Login</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  form: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginTop: 16,
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loginLink: {
    marginTop: 20,
    alignItems: 'center',
  },
  loginText: {
    color: '#666',
    fontSize: 14,
  },
  loginBold: {
    fontWeight: 'bold',
    color: '#007AFF',
  },
});

export default SignUpScreen;
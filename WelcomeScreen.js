import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

export default function WelcomeScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigation = useNavigation();

  // Check if user is already logged in when screen loads
  useEffect(() => {
    checkExistingLogin();
  }, []);

  const checkExistingLogin = async () => {
    try {
      const userData = await AsyncStorage.getItem('@user_data');
      if (userData) {
        const user = JSON.parse(userData);
        setUser(user);
      }
    } catch (error) {
      console.log('Error checking login:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    try {
      // Your login logic here
      const userData = {
        email: email,
        name: email.split('@')[0], // Simple name from email
        token: '123'
      };

      // Save login data
      await AsyncStorage.setItem('@user_data', JSON.stringify(userData));
      setUser(userData);
      
      // Clear input fields
      setEmail('');
      setPassword('');
      
      Alert.alert('Success', 'Logged in successfully!');
    } catch (error) {
      Alert.alert('Error', 'Login failed');
    }
  };

  const handleClearLogin = () => {
    Alert.alert(
      'Clear Login',
      'Are you sure you want to clear all login details?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear', 
          style: 'destructive',
          onPress: clearLoginDetails
        }
      ]
    );
  };

  const clearLoginDetails = async () => {
    try {
      await AsyncStorage.removeItem('@user_data');
      setUser(null);
      setEmail('');
      setPassword('');
      Alert.alert('Success', 'Login details cleared!');
    } catch (error) {
      Alert.alert('Error', 'Failed to clear login details');
    }
  };

  const handleContinue = () => {
    if (user) {
      navigation.navigate('Home', { user });
    }
  };

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, textAlign: 'center', marginBottom: 40 }}>
        Welcome
      </Text>

      {/* Show user info if logged in */}
      {user ? (
        <View style={{ alignItems: 'center', marginBottom: 30 }}>
          <Text style={{ fontSize: 18, marginBottom: 10 }}>
            Login as: <Text style={{ fontWeight: 'bold' }}>{user.name}</Text>
          </Text>
          <Text style={{ color: 'gray', marginBottom: 20 }}>{user.email}</Text>
          
          <TouchableOpacity 
            onPress={handleContinue}
            style={{ 
              backgroundColor: 'green', 
              padding: 15, 
              borderRadius: 5,
              width: '100%',
              marginBottom: 10
            }}
          >
            <Text style={{ color: 'white', textAlign: 'center', fontSize: 16 }}>
              Continue to App
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={handleClearLogin}
            style={{ 
              backgroundColor: 'red', 
              padding: 15, 
              borderRadius: 5,
              width: '100%'
            }}
          >
            <Text style={{ color: 'white', textAlign: 'center', fontSize: 16 }}>
              Clear Login Details
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        /* Show login form if not logged in */
        <View>
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            style={{ 
              borderWidth: 1, 
              borderColor: '#ccc',
              padding: 15, 
              marginBottom: 15, 
              borderRadius: 5,
              fontSize: 16
            }}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          
          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={{ 
              borderWidth: 1, 
              borderColor: '#ccc',
              padding: 15, 
              marginBottom: 25, 
              borderRadius: 5,
              fontSize: 16
            }}
          />
          
          <TouchableOpacity 
            onPress={handleLogin}
            style={{ 
              backgroundColor: '#8b324d', 
              padding: 15, 
              borderRadius: 5
            }}
          >
            <Text style={{ color: 'white', textAlign: 'center', fontSize: 16 }}>
              Login
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
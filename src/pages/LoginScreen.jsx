import React, { useContext, useEffect, useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  ScrollView,
  StatusBar,
  Image,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { theme } from '../../theme';
import { toastConfig } from '../components/ToastConfig';
import Toast from 'react-native-toast-message';
import { AuthContext } from '../../AuthContext';
import Loading from '../components/Loading';
import { login } from '../utils/api';
import { useNavigation } from '@react-navigation/native';
import NetInfo from '@react-native-community/netinfo';
import KeyboardSafeViewRNKC from '../components/KeyboardSafeViewRNKC';

const LoginScreen = () => {
  const { signin } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigation = useNavigation();

  const checkNetworkStatus = async () => {
    const state = await NetInfo.fetch();
    if (!state.isConnected) {
      setError('No Internet connection');
      return false;
    }
    return true;
  };

  const showError = message => {
    Toast.show({
      type: 'error',
      text1: message,
      position: 'top', // or 'bottom'
      visibilityTime: 2500,
    });
  };

  const validateForm = () => {
    if (!username && !password) {
      showError('Enter username and password');
      return false;
    }
    if (!username) {
      showError('Enter username');
      return false;
    }
    if (!password) {
      showError('Enter password');
      return false;
    }
    if (password.length < 6) {
      showError('Password too short (min 6 chars)');
      return false;
    }
    return true;
  };

  const handleSignIn = async () => {
    if (!validateForm()) return;

    const isConnected = await checkNetworkStatus();
    console.log('isConnected: ' + isConnected);
    if (!isConnected) return;

    setIsLoading(true); // Show loader when the API is being called

    const formData = {
      username: username,
      password: password,
    };

    try {
      const response = await login(formData);
      signin(response.data);
    } catch (error) {
      showError('Login failed. Please check credentials or try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardSafeViewRNKC style={styles.root}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Loading isLoading={isLoading} />
        <View
          style={{ width: '86%', backgroundColor: '#fff', borderRadius: 15 }}
        >
          <View style={styles.titleContainer}>
            <Image
              source={require('../../assets/images/sahara-logo.png')}
              resizeMode="contain"
              style={styles.profileImage}
              onLoadEnd={() => setIsLoading(false)}
              onError={() => setIsLoading(false)}
            />
          </View>
          <View style={{ marginBottom: 20 }}>
            <View style={styles.inputContainer}>
              <Icon name="person" size={20} color={theme.colors.blue} />
              <TextInput
                style={styles.inputStyle}
                placeholder="Username"
                placeholderTextColor="#999"
                value={username}
                onChangeText={setUsername}
                keyboardType="default"
                autoCapitalize="none"
              />
            </View>
            <View style={styles.inputContainer}>
              <Icon name="lock-closed" size={20} color={theme.colors.blue} />
              <TextInput
                style={styles.inputStyle}
                placeholder="Password"
                placeholderTextColor="#999"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={true}
                autoCapitalize="none"
              />
            </View>
            <TouchableOpacity
              style={styles.buttonContainer}
              onPress={handleSignIn}
            >
              <Text style={styles.buttonText}>LOGIN</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <Toast config={toastConfig} position="bottom" />
    </KeyboardSafeViewRNKC>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.blue,
  },
  inputStyle: {
    marginLeft: 10,
    flex: 1,
    borderBottomWidth: 1,
    color: '#000',
    borderColor: theme.colors.blue,
    fontSize: 18,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 0,
  },
  title: {
    fontSize: 40,
    color: theme.colors.white,
    letterSpacing: theme.other.letterSpacing,
    fontFamily: theme.fontFamily.bold,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    paddingHorizontal: 20,
  },
  buttonContainer: {
    backgroundColor: theme.colors.blue,
    padding: 10,
    borderRadius: 5,
    marginTop: 20,
    marginHorizontal: 20,
  },
  buttonText: {
    color: theme.colors.white,
    textAlign: 'center',
    fontFamily: theme.fontFamily.bold,
    letterSpacing: theme.other.letterSpacing,
  },
  error: {
    marginLeft: 30,
    marginBottom: 5,
    marginTop: -5,
    color: 'red',
    fontFamily: theme.fontFamily.regular,
    fontSize: 15,
  },
  profileImage: {
    height: 250,
    width: 250,
  },
});

export default LoginScreen;

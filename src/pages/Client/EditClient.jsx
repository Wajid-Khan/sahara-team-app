import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Alert,
  ActivityIndicator,
  ScrollView,
  BackHandler,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation } from '@react-navigation/native';
import ClientForm from './ClientForm';
import { editClient, getClientById } from '../../utils/api';
import { AuthContext } from '../../../AuthContext';

const EditClient = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { user } = useContext(AuthContext);
  const [clientData, setClientData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { client_id } = route.params;

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const response = await getClientById(client_id);
        console.log('Fetched Client Data:', response.data);
        setClientData(response.data);
      } catch (error) {
        Alert.alert('Error', 'Failed to load client data');
        navigation.goBack();
      } finally {
        setLoading(false);
      }
    };

    fetchClient();
  }, [client_id]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        // navigation.goBack();
        navigation.navigate('Clients'); // Navigate to Clients instead of Home
        return true; // Prevent default behavior
      },
    );
    return () => backHandler.remove();
  }, [navigation]);

  const handleFormSubmit = async formData => {
    try {
      formData.updated_by = user?.user?.employee_id;
      const response = await editClient(client_id, formData);

      if (response?.success) {
        Alert.alert('Success', response.message, [
          { text: 'OK', onPress: () => navigation.navigate('Clients') },
        ]);
      } else {
        Alert.alert('Error', response?.data?.message || 'Update failed');
      }
    } catch (error) {
      console.error('Update error:', error);
      Alert.alert(
        'Error',
        error.response?.data?.message || 'Failed to update client',
      );
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ClientForm
      onSubmit={handleFormSubmit}
      obj={clientData}
      isEditMode={true}
    />
  );
};

export default EditClient;

import { View, Text, Alert, ScrollView, BackHandler } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import ClientForm from './ClientForm';
import { addClient } from '../../utils/api';
import { AuthContext } from '../../../AuthContext';
import { convertEmptyStringsToNull } from '../../utils/common';

const AddClient = ({ navigation }) => {
  const { user } = useContext(AuthContext);
  const [formKey, setFormKey] = useState(0); // Key for force re-render

  const handleFormSubmit = async formData => {
    try {
      formData.created_by = user?.user?.employee_id;
      const cleanedData = convertEmptyStringsToNull(formData);
      const response = await addClient(cleanedData);

      if (response?.success) {
        Alert.alert('Success', response?.message, [
          {
            text: 'Ok',
            onPress: () => {
              setFormKey(prev => prev + 1); // Force re-render
              navigation.navigate('Clients');
            },
          },
        ]);
      } else {
        Alert.alert(response?.message);
      }
    } catch (error) {
      Alert.alert(error?.response?.data?.message || 'Failed to add client.');
    }
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        navigation.navigate('Clients'); // Navigate to Clients instead of Home
        return true; // Prevent default behavior
      },
    );
    return () => backHandler.remove();
  }, [navigation]);

  // Reset form when coming back to this screen
  useFocusEffect(
    useCallback(() => {
      setFormKey(prev => prev + 1); // Increment key to force reset
      return () => {
        // Optional cleanup
      };
    }, []),
  );

  return (
    <ClientForm
      key={formKey} // This forces complete re-render and reset
      onSubmit={handleFormSubmit}
      onCancel={null}
      obj={null}
      isEditMode={false}
    />
  );
};

export default AddClient;

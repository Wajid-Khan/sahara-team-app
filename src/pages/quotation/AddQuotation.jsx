import { View, Text, Alert, BackHandler } from 'react-native';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import VisitForm from '../../components/VisitForm';
import { addQuotation, addVisitor } from '../../utils/api';
import { AuthContext } from '../../../AuthContext';
import { convertEmptyStringsToNull } from '../../utils/common';
import { useFocusEffect } from '@react-navigation/native';
import QuotationForm from '../../components/QuotationForm';

const AddQuotation = ({ navigation, route }) => {
  const { user } = useContext(AuthContext);
  const [resetForm, setResetForm] = useState(false);
  const [key, setKey] = useState(0); // Add a key to force remount

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        navigation.navigate('Quotations');
        return true;
      },
    );
    return () => backHandler.remove();
  }, [navigation]);

  // Reset form when component comes into focus
  useFocusEffect(
    useCallback(() => {
      // Reset form when screen comes into focus
      setResetForm(true);
      setKey(prev => prev + 1); // Force remount by changing key

      return () => {
        // Cleanup when screen loses focus
        setResetForm(false);
      };
    }, []),
  );

  const handleFormSubmit = async formData => {
    try {
      formData.created_by = user?.user?.employee_id;
      const cleanedData = convertEmptyStringsToNull(formData);
      const response = await addQuotation(cleanedData);

      if (response?.data.success) {
        Alert.alert(
          'Success',
          response?.data?.message || 'Quotation has been created successfully',
        );
        setResetForm(true);
        setKey(prev => prev + 1); // Force remount on success
      } else {
        Alert.alert(
          'Error',
          response?.data?.message || 'Something went wrong, please try again',
        );
      }
    } catch (error) {
      Alert.alert(
        'Error',
        error?.response?.data?.message || 'Failed to add quotation.',
      );
    }
  };

  const handleResetComplete = () => {
    setResetForm(false);
  };

  return (
    <>
      <QuotationForm
        key={key} // Force remount when key changes
        onSubmit={handleFormSubmit}
        onCancel={() => navigation.goBack()}
        resetForm={resetForm}
        onResetComplete={handleResetComplete}
        isEditMode={false}
      />
    </>
  );
};

export default AddQuotation;

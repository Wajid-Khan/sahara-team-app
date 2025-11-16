import { View, Text, ScrollView, Alert, BackHandler } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useContext, useEffect, useState } from 'react';
import Loading from '../../components/Loading';
import VisitForm from '../../components/VisitForm';
import { editVisitor, getVisitorById } from '../../utils/api';
import { AuthContext } from '../../../AuthContext';
import { convertEmptyStringsToNull } from '../../utils/common';
import CustomAlert from '../../components/CustomAlert';

const EditVisit = ({ navigation, route }) => {
  const { user } = useContext(AuthContext);
  const { visit_id, visit_no } = route.params;
  const [isAlertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFormSubmit = async obj => {
    setIsLoading(true);
    try {
      obj.updated_by = user?.user?.employee_id;
      const cleanedData = convertEmptyStringsToNull(obj);
      const response = await editVisitor(visit_id, cleanedData);

      if (response?.data.success) {
        setAlertMessage(response?.data?.message);
        setAlertVisible(true);
      } else {
        setAlertMessage(response?.data?.message);
        setAlertVisible(true);
      }
    } catch (error) {
      setAlertMessage(
        error?.response?.data?.message || 'Failed to update visit.',
      );
      setAlertVisible(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmAlert = () => {
    setAlertVisible(false);
    navigation.navigate('VisitDetails', {
      visit_id: visit_id,
      visit_no: visit_no,
    });
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        navigation.navigate('Visits');
        return true;
      },
    );
    return () => backHandler.remove();
  }, [navigation]);

  return (
    <>
      <CustomAlert
        visible={isAlertVisible}
        message={alertMessage}
        onConfirm={handleConfirmAlert}
        onCancel={() => setAlertVisible(false)}
      />
      <Loading isLoading={isLoading} />
      <VisitForm
        onSubmit={handleFormSubmit}
        visitId={visit_id}
        isEditMode={true}
        onCancel={() => navigation.goBack()}
      />
    </>
  );
};

export default EditVisit;

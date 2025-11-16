// import { View, Text, Alert, BackHandler, ScrollView } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import React, { useCallback, useContext, useEffect, useState } from 'react';
// import VisitForm from '../../components/VisitForm';
// import { addVisitor } from '../../utils/api';
// import { AuthContext } from '../../../AuthContext';
// import { convertEmptyStringsToNull } from '../../utils/common';
// import { useFocusEffect } from '@react-navigation/native';
// import CustomAlert from '../../components/CustomAlert';

// const AddVisit = ({ navigation }) => {
//   const { user } = useContext(AuthContext);
//   const [isAlertVisible, setAlertVisible] = useState(false);
//   const [alertMessage, setAlertMessage] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [resetForm, setResetForm] = useState(false);

//   const handleFormSubmit = async obj => {
//     setIsLoading(true);
//     try {
//       obj.created_by = user?.user?.employee_id;
//       const cleanedData = convertEmptyStringsToNull(obj);
//       const response = await addVisitor(cleanedData);

//       if (response?.data.success) {
//         setAlertMessage(response?.data?.message);
//         setAlertVisible(true);
//         setResetForm(true); // Trigger form reset
//       } else {
//         setAlertMessage(response?.data?.message);
//         setAlertVisible(true);
//       }
//     } catch (error) {
//       setAlertMessage(error?.response?.data?.message || 'Failed to add visit.');
//       setAlertVisible(true);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleConfirmAlert = () => {
//     setAlertVisible(false);
//     navigation.navigate('Visits');
//   };

//   const handleResetComplete = () => {
//     setResetForm(false);
//   };

//   return (
//     <>
//       <CustomAlert
//         visible={isAlertVisible}
//         message={alertMessage}
//         onConfirm={handleConfirmAlert}
//         onCancel={() => setAlertVisible(false)}
//       />
//       <VisitForm
//         onSubmit={handleFormSubmit}
//         onCancel={() => navigation.goBack()}
//         resetForm={resetForm}
//         onResetComplete={handleResetComplete}
//         isEditMode={false}
//       />
//     </>
//   );
// };

// export default AddVisit;

// AddVisit.js
import { View, Text, Alert, BackHandler, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, {
  useCallback,
  useContext,
  useEffect,
  useState,
  useRef,
} from 'react';
import VisitForm from '../../components/VisitForm';
import { addVisitor } from '../../utils/api';
import { AuthContext } from '../../../AuthContext';
import { convertEmptyStringsToNull } from '../../utils/common';
import { useFocusEffect } from '@react-navigation/native';
import CustomAlert from '../../components/CustomAlert';

const AddVisit = ({ navigation }) => {
  const { user } = useContext(AuthContext);
  const [isAlertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resetForm, setResetForm] = useState(false);

  // Use ref to track if we need to reset on focus
  const shouldResetOnFocus = useRef(false);

  const handleFormSubmit = async obj => {
    setIsLoading(true);
    try {
      obj.created_by = user?.user?.employee_id;
      const cleanedData = convertEmptyStringsToNull(obj);
      const response = await addVisitor(cleanedData);

      if (response?.data.success) {
        setAlertMessage(response?.data?.message);
        setAlertVisible(true);
        setResetForm(true);
        shouldResetOnFocus.current = true; // Mark that we should reset on next focus
      } else {
        setAlertMessage(response?.data?.message);
        setAlertVisible(true);
      }
    } catch (error) {
      setAlertMessage(error?.response?.data?.message || 'Failed to add visit.');
      setAlertVisible(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmAlert = () => {
    setAlertVisible(false);
    navigation.navigate('Visits');
  };

  const handleResetComplete = () => {
    setResetForm(false);
  };

  // Reset form when screen comes into focus (user navigates to it)
  // useFocusEffect(
  //   useCallback(() => {
  //     if (shouldResetOnFocus.current) {
  //       setResetForm(true);
  //       shouldResetOnFocus.current = false;
  //     }

  //     // Optional: Always reset when screen comes into focus
  //     // setResetForm(true);

  //     return () => {
  //       // Cleanup when screen loses focus
  //     };
  //   }, []),
  // );
  useFocusEffect(
    useCallback(() => {
      console.log('AddVisit screen focused, triggering reset');
      setResetForm(true);

      return () => {
        console.log('AddVisit screen unfocused');
      };
    }, []),
  );

  return (
    <>
      <CustomAlert
        visible={isAlertVisible}
        message={alertMessage}
        onConfirm={handleConfirmAlert}
        onCancel={() => setAlertVisible(false)}
      />
      <VisitForm
        onSubmit={handleFormSubmit}
        onCancel={() => navigation.goBack()}
        resetForm={resetForm}
        onResetComplete={handleResetComplete}
        isEditMode={false}
      />
    </>
  );
};

export default AddVisit;

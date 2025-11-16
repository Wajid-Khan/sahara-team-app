// import React, { useContext, useState, useCallback } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   TextInput,
//   Alert,
//   Modal,
//   FlatList,
//   TouchableWithoutFeedback,
// } from 'react-native';
// import DateTimePickerModal from 'react-native-modal-datetime-picker';
// import moment from 'moment';
// import { useNavigation, useRoute } from '@react-navigation/native';
// import { completeVisit } from '../../utils/api';
// import { theme } from '../../../theme';
// import { AuthContext } from '../../../AuthContext';
// import CustomTextInput from '../../components/CustomTextInput';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

// // Custom Dropdown Component
// const CustomDropdown = React.memo(
//   ({
//     label,
//     options,
//     value,
//     onSelect,
//     placeholder = 'Select...',
//     searchable = false,
//     error = '',
//     required = false,
//   }) => {
//     const [isOpen, setIsOpen] = useState(false);
//     const [selectedLabel, setSelectedLabel] = useState('');
//     const [searchQuery, setSearchQuery] = useState('');
//     const [filteredOptions, setFilteredOptions] = useState(options);

//     React.useEffect(() => {
//       // Find the label for the current value
//       const selectedOption = options.find(option => option.value === value);
//       setSelectedLabel(selectedOption ? selectedOption.label : '');
//       setFilteredOptions(options);
//     }, [value, options]);

//     React.useEffect(() => {
//       if (searchable && searchQuery) {
//         const filtered = options.filter(option =>
//           option.label.toLowerCase().includes(searchQuery.toLowerCase()),
//         );
//         setFilteredOptions(filtered);
//       } else {
//         setFilteredOptions(options);
//       }
//     }, [searchQuery, options, searchable]);

//     const handleSelect = useCallback(
//       item => {
//         onSelect(item);
//         setIsOpen(false);
//         setSearchQuery('');
//       },
//       [onSelect],
//     );

//     const handleClose = useCallback(() => {
//       setIsOpen(false);
//       setSearchQuery('');
//     }, []);

//     return (
//       <View style={styles.dropdownContainer}>
//         <View style={{ flexDirection: 'row' }}>
//           <Text style={styles.label}>{label}</Text>
//           {required && <Text style={[styles.label, { color: 'red' }]}> *</Text>}
//         </View>
//         <TouchableOpacity
//           style={[styles.dropdown, error && { borderColor: 'red' }]}
//           onPress={() => setIsOpen(true)}
//           activeOpacity={0.7}
//         >
//           <Text
//             style={
//               selectedLabel ? styles.dropdownText : styles.dropdownPlaceholder
//             }
//             numberOfLines={1}
//           >
//             {selectedLabel || placeholder}
//           </Text>
//           <MaterialIcons
//             name={isOpen ? 'arrow-drop-up' : 'arrow-drop-down'}
//             size={24}
//             color="#666"
//           />
//         </TouchableOpacity>

//         {/* Custom Dropdown Modal */}
//         <Modal
//           visible={isOpen}
//           transparent
//           animationType="fade"
//           onRequestClose={handleClose}
//         >
//           <TouchableWithoutFeedback onPress={handleClose}>
//             <View style={styles.modalOverlay}>
//               <TouchableWithoutFeedback>
//                 <View style={styles.dropdownModal}>
//                   <View style={styles.dropdownHeader}>
//                     <Text style={styles.dropdownModalTitle}>{label}</Text>
//                     <TouchableOpacity
//                       onPress={handleClose}
//                       style={styles.closeButton}
//                     >
//                       <MaterialIcons name="close" size={20} color="#666" />
//                     </TouchableOpacity>
//                   </View>

//                   {/* Search Input for searchable dropdowns */}
//                   {searchable && (
//                     <View style={styles.searchContainer}>
//                       <MaterialIcons
//                         name="search"
//                         size={20}
//                         color="#666"
//                         style={styles.searchIcon}
//                       />
//                       <TextInput
//                         style={styles.searchInput}
//                         placeholder="Search..."
//                         placeholderTextColor="#999"
//                         value={searchQuery}
//                         onChangeText={setSearchQuery}
//                       />
//                       {searchQuery ? (
//                         <TouchableOpacity onPress={() => setSearchQuery('')}>
//                           <MaterialIcons name="clear" size={20} color="#666" />
//                         </TouchableOpacity>
//                       ) : null}
//                     </View>
//                   )}

//                   <FlatList
//                     data={filteredOptions}
//                     keyExtractor={(item, index) => item.value + index}
//                     renderItem={({ item }) => (
//                       <TouchableOpacity
//                         style={[
//                           styles.dropdownItem,
//                           value === item.value && styles.dropdownItemSelected,
//                         ]}
//                         onPress={() => handleSelect(item)}
//                       >
//                         <Text
//                           style={[
//                             styles.dropdownItemText,
//                             value === item.value &&
//                               styles.dropdownItemTextSelected,
//                           ]}
//                           numberOfLines={1}
//                         >
//                           {item.label}
//                         </Text>
//                         {value === item.value && (
//                           <MaterialIcons
//                             name="check"
//                             size={18}
//                             color="#395fcf"
//                           />
//                         )}
//                       </TouchableOpacity>
//                     )}
//                     showsVerticalScrollIndicator={false}
//                     ListEmptyComponent={
//                       <View style={styles.emptyContainer}>
//                         <Text style={styles.emptyText}>No options found</Text>
//                       </View>
//                     }
//                   />
//                 </View>
//               </TouchableWithoutFeedback>
//             </View>
//           </TouchableWithoutFeedback>
//         </Modal>
//         {error ? <Text style={styles.errorText}>{error}</Text> : null}
//       </View>
//     );
//   },
// );

// const VisitComplete = () => {
//   const navigation = useNavigation();
//   const route = useRoute();
//   const { user } = useContext(AuthContext);
//   const { visit_id } = route.params;

//   const [formData, setFormData] = useState({
//     actual_visit_date: '',
//     actual_visit_time: '',
//     customer_feedback: '',
//   });

//   const [errors, setErrors] = useState({});
//   const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

//   const handleChange = useCallback(
//     (name, value) => {
//       setFormData(prev => ({ ...prev, [name]: value }));
//       if (errors[name]) {
//         setErrors(prev => ({ ...prev, [name]: '' }));
//       }
//     },
//     [errors],
//   );

//   const handleDateConfirm = useCallback(
//     date => {
//       const formattedDate = moment(date).format('YYYY-MM-DD');
//       handleChange('actual_visit_date', formattedDate);
//       setDatePickerVisibility(false);
//     },
//     [handleChange],
//   );

//   const handleTimeChange = useCallback(
//     item => {
//       if (item && item.value) {
//         const timeValue = moment(item.value, 'hh:mm A').format('HH:mm');
//         handleChange('actual_visit_time', timeValue);
//       }
//     },
//     [handleChange],
//   );

//   const handleSubmit = async () => {
//     // Validate form
//     const newErrors = {};
//     if (!formData.actual_visit_date)
//       newErrors.actual_visit_date = 'Actual date of visit is required';
//     if (!formData.actual_visit_time)
//       newErrors.actual_visit_time = 'Actual time of visit is required';

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       return;
//     }

//     try {
//       const visitData = {
//         ...formData,
//         visit_id,
//         visited_by: user?.user?.employee_id,
//       };

//       const result = await completeVisit(visitData);
//       console.log('Visit completed:', result);
//       if (result?.success) {
//         Alert.alert('Success', 'Visit completed successfully', [
//           { text: 'OK', onPress: () => navigation.goBack() },
//         ]);
//       }
//     } catch (error) {
//       console.error('Error completing visit:', error);
//       Alert.alert('Error', 'Failed to complete visit');
//     }
//   };

//   const timeOptions = [
//     '12:00 AM',
//     '12:30 AM',
//     '01:00 AM',
//     '01:30 AM',
//     '02:00 AM',
//     '02:30 AM',
//     '03:00 AM',
//     '03:30 AM',
//     '04:00 AM',
//     '04:30 AM',
//     '05:00 AM',
//     '05:30 AM',
//     '06:00 AM',
//     '06:30 AM',
//     '07:00 AM',
//     '07:30 AM',
//     '08:00 AM',
//     '08:30 AM',
//     '09:00 AM',
//     '09:30 AM',
//     '10:00 AM',
//     '10:30 AM',
//     '11:00 AM',
//     '11:30 AM',
//     '12:00 PM',
//     '12:30 PM',
//     '01:00 PM',
//     '01:30 PM',
//     '02:00 PM',
//     '02:30 PM',
//     '03:00 PM',
//     '03:30 PM',
//     '04:00 PM',
//     '04:30 PM',
//     '05:00 PM',
//     '05:30 PM',
//     '06:00 PM',
//     '06:30 PM',
//     '07:00 PM',
//     '07:30 PM',
//     '08:00 PM',
//     '08:30 PM',
//     '09:00 PM',
//     '09:30 PM',
//     '10:00 PM',
//     '10:30 PM',
//     '11:00 PM',
//     '11:30 PM',
//   ].map(t => ({ label: t, value: t }));

//   const hideDatePicker = useCallback(() => {
//     setDatePickerVisibility(false);
//   }, []);

//   return (
//     <ScrollView style={styles.container}>
//       {/* Actual Date of Visit */}
//       <View style={[styles.fieldContainer, { marginTop: 20 }]}>
//         <Text style={styles.label}>Actual Date of Visit</Text>
//         <TouchableOpacity
//           onPress={() => setDatePickerVisibility(true)}
//           style={[styles.input, errors.actual_visit_date && styles.errorInput]}
//         >
//           <Text style={{ color: formData.actual_visit_date ? '#000' : '#aaa' }}>
//             {formData.actual_visit_date || 'Select date'}
//           </Text>
//         </TouchableOpacity>
//         <DateTimePickerModal
//           isVisible={isDatePickerVisible}
//           mode="date"
//           onConfirm={handleDateConfirm}
//           onCancel={hideDatePicker}
//         />
//         {errors.actual_visit_date && (
//           <Text style={styles.errorText}>{errors.actual_visit_date}</Text>
//         )}
//       </View>

//       {/* Actual Time of Visit with Custom Dropdown */}
//       <CustomDropdown
//         label="Actual Time of Visit"
//         options={timeOptions}
//         value={
//           formData.actual_visit_time
//             ? timeOptions.find(
//                 item =>
//                   item.value ===
//                   moment(formData.actual_visit_time, 'HH:mm').format('hh:mm A'),
//               )?.value
//             : ''
//         }
//         onSelect={handleTimeChange}
//         placeholder="Select time"
//         searchable={true}
//         error={errors.actual_visit_time}
//         required={true}
//       />

//       {/* Customer Feedback */}
//       <CustomTextInput
//         label="Customer Feedback"
//         value={formData.customer_feedback}
//         onChangeText={value => handleChange('customer_feedback', value)}
//         placeholder="Enter customer feedback"
//         multiline={true}
//         numberOfLines={4}
//         style={styles.fieldContainer}
//         labelStyle={styles.label}
//         inputStyle={[styles.input, styles.textArea]}
//       />

//       <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
//         <Text style={styles.submitButtonText}>Submit</Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: '#fff',
//   },
//   header: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 20,
//     textAlign: 'center',
//   },
//   fieldContainer: {
//     marginBottom: 20,
//   },
//   label: {
//     marginBottom: 8,
//     fontSize: 16,
//     fontWeight: '500',
//     color: '#000',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 4,
//     padding: 12,
//     backgroundColor: '#fff',
//     color: '#000',
//   },
//   textArea: {
//     height: 100,
//     textAlignVertical: 'top',
//   },
//   errorInput: {
//     borderColor: 'red',
//   },
//   errorText: {
//     color: 'red',
//     fontSize: 12,
//     marginTop: 4,
//   },
//   submitButton: {
//     backgroundColor: '#007AFF',
//     padding: 15,
//     borderRadius: 5,
//     alignItems: 'center',
//     marginTop: 10,
//   },
//   submitButtonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   // Custom Dropdown Styles
//   dropdownContainer: {
//     marginBottom: 20,
//   },
//   dropdown: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 4,
//     padding: 12,
//     backgroundColor: '#fff',
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   dropdownText: {
//     fontSize: 16,
//     color: '#000',
//     flex: 1,
//   },
//   dropdownPlaceholder: {
//     fontSize: 16,
//     color: '#aaa',
//     flex: 1,
//   },
//   modalOverlay: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0,0,0,0.5)',
//   },
//   dropdownModal: {
//     backgroundColor: 'white',
//     borderRadius: 10,
//     marginHorizontal: 20,
//     maxHeight: '70%',
//     marginTop: 'auto',
//     marginBottom: 'auto',
//   },
//   dropdownHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   dropdownModalTitle: {
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   closeButton: {
//     padding: 5,
//   },
//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 10,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   searchIcon: {
//     marginRight: 10,
//   },
//   searchInput: {
//     flex: 1,
//     fontSize: 16,
//     padding: 0,
//   },
//   dropdownItem: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: '#f0f0f0',
//   },
//   dropdownItemSelected: {
//     backgroundColor: '#f5f5f5',
//   },
//   dropdownItemText: {
//     fontSize: 16,
//     color: '#333',
//     flex: 1,
//   },
//   dropdownItemTextSelected: {
//     color: '#395fcf',
//     fontWeight: '500',
//   },
//   emptyContainer: {
//     padding: 20,
//     alignItems: 'center',
//   },
//   emptyText: {
//     fontSize: 16,
//     color: '#999',
//   },
// });

// export default VisitComplete;

import React, { useContext, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
  FlatList,
  TouchableWithoutFeedback,
} from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import {
  useNavigation,
  useRoute,
  useFocusEffect,
} from '@react-navigation/native';
import { completeVisit } from '../../utils/api';
import { theme } from '../../../theme';
import { AuthContext } from '../../../AuthContext';
import CustomTextInput from '../../components/CustomTextInput';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

// Custom Dropdown Component
const CustomDropdown = React.memo(
  ({
    label,
    options,
    value,
    onSelect,
    placeholder = 'Select...',
    searchable = false,
    error = '',
    required = false,
  }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLabel, setSelectedLabel] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredOptions, setFilteredOptions] = useState(options);

    React.useEffect(() => {
      // Find the label for the current value
      const selectedOption = options.find(option => option.value === value);
      setSelectedLabel(selectedOption ? selectedOption.label : '');
      setFilteredOptions(options);
    }, [value, options]);

    React.useEffect(() => {
      if (searchable && searchQuery) {
        const filtered = options.filter(option =>
          option.label.toLowerCase().includes(searchQuery.toLowerCase()),
        );
        setFilteredOptions(filtered);
      } else {
        setFilteredOptions(options);
      }
    }, [searchQuery, options, searchable]);

    const handleSelect = useCallback(
      item => {
        onSelect(item);
        setIsOpen(false);
        setSearchQuery('');
      },
      [onSelect],
    );

    const handleClose = useCallback(() => {
      setIsOpen(false);
      setSearchQuery('');
    }, []);

    return (
      <View style={styles.dropdownContainer}>
        <View style={{ flexDirection: 'row' }}>
          <Text style={styles.label}>{label}</Text>
          {required && <Text style={[styles.label, { color: 'red' }]}> *</Text>}
        </View>
        <TouchableOpacity
          style={[styles.dropdown, error && { borderColor: 'red' }]}
          onPress={() => setIsOpen(true)}
          activeOpacity={0.7}
        >
          <Text
            style={
              selectedLabel ? styles.dropdownText : styles.dropdownPlaceholder
            }
            numberOfLines={1}
          >
            {selectedLabel || placeholder}
          </Text>
          <MaterialIcons
            name={isOpen ? 'arrow-drop-up' : 'arrow-drop-down'}
            size={24}
            color="#666"
          />
        </TouchableOpacity>

        {/* Custom Dropdown Modal */}
        <Modal
          visible={isOpen}
          transparent
          animationType="fade"
          onRequestClose={handleClose}
        >
          <TouchableWithoutFeedback onPress={handleClose}>
            <View style={styles.modalOverlay}>
              <TouchableWithoutFeedback>
                <View style={styles.dropdownModal}>
                  <View style={styles.dropdownHeader}>
                    <Text style={styles.dropdownModalTitle}>{label}</Text>
                    <TouchableOpacity
                      onPress={handleClose}
                      style={styles.closeButton}
                    >
                      <MaterialIcons name="close" size={20} color="#666" />
                    </TouchableOpacity>
                  </View>

                  {/* Search Input for searchable dropdowns */}
                  {searchable && (
                    <View style={styles.searchContainer}>
                      <MaterialIcons
                        name="search"
                        size={20}
                        color="#666"
                        style={styles.searchIcon}
                      />
                      <TextInput
                        style={styles.searchInput}
                        placeholder="Search..."
                        placeholderTextColor="#999"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                      />
                      {searchQuery ? (
                        <TouchableOpacity onPress={() => setSearchQuery('')}>
                          <MaterialIcons name="clear" size={20} color="#666" />
                        </TouchableOpacity>
                      ) : null}
                    </View>
                  )}

                  <FlatList
                    data={filteredOptions}
                    keyExtractor={(item, index) => item.value + index}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={[
                          styles.dropdownItem,
                          value === item.value && styles.dropdownItemSelected,
                        ]}
                        onPress={() => handleSelect(item)}
                      >
                        <Text
                          style={[
                            styles.dropdownItemText,
                            value === item.value &&
                              styles.dropdownItemTextSelected,
                          ]}
                          numberOfLines={1}
                        >
                          {item.label}
                        </Text>
                        {value === item.value && (
                          <MaterialIcons
                            name="check"
                            size={18}
                            color="#395fcf"
                          />
                        )}
                      </TouchableOpacity>
                    )}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                      <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No options found</Text>
                      </View>
                    }
                  />
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
      </View>
    );
  },
);

const VisitComplete = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { user } = useContext(AuthContext);
  const { visit_id } = route.params;

  // Initial form state
  const initialFormData = {
    actual_visit_date: '',
    actual_visit_time: '',
    customer_feedback: '',
  };

  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  // Reset form function
  const resetForm = useCallback(() => {
    console.log('Resetting VisitComplete form');
    setFormData(initialFormData);
    setErrors({});
    setDatePickerVisibility(false);
  }, []);

  // Reset form when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      console.log('VisitComplete screen focused - resetting form');
      resetForm();

      return () => {
        console.log('VisitComplete screen unfocused');
      };
    }, [resetForm]),
  );

  const handleChange = useCallback(
    (name, value) => {
      setFormData(prev => ({ ...prev, [name]: value }));
      if (errors[name]) {
        setErrors(prev => ({ ...prev, [name]: '' }));
      }
    },
    [errors],
  );

  const handleDateConfirm = useCallback(
    date => {
      const formattedDate = moment(date).format('YYYY-MM-DD');
      handleChange('actual_visit_date', formattedDate);
      setDatePickerVisibility(false);
    },
    [handleChange],
  );

  const handleTimeChange = useCallback(
    item => {
      if (item && item.value) {
        const timeValue = moment(item.value, 'hh:mm A').format('HH:mm');
        handleChange('actual_visit_time', timeValue);
      }
    },
    [handleChange],
  );

  const handleSubmit = async () => {
    // Validate form
    const newErrors = {};
    if (!formData.actual_visit_date)
      newErrors.actual_visit_date = 'Actual date of visit is required';
    if (!formData.actual_visit_time)
      newErrors.actual_visit_time = 'Actual time of visit is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const visitData = {
        ...formData,
        visit_id,
        visited_by: user?.user?.employee_id,
      };

      const result = await completeVisit(visitData);
      console.log('Visit completed:', result);
      if (result?.success) {
        Alert.alert('Success', 'Visit completed successfully', [
          {
            text: 'OK',
            onPress: () => {
              resetForm(); // Reset form after successful submission
              navigation.goBack();
            },
          },
        ]);
      } else {
        Alert.alert('Error', result?.message || 'Failed to complete visit');
      }
    } catch (error) {
      console.error('Error completing visit:', error);
      Alert.alert(
        'Error',
        error?.response?.data?.message || 'Failed to complete visit',
      );
    }
  };

  const timeOptions = [
    '12:00 AM',
    '12:30 AM',
    '01:00 AM',
    '01:30 AM',
    '02:00 AM',
    '02:30 AM',
    '03:00 AM',
    '03:30 AM',
    '04:00 AM',
    '04:30 AM',
    '05:00 AM',
    '05:30 AM',
    '06:00 AM',
    '06:30 AM',
    '07:00 AM',
    '07:30 AM',
    '08:00 AM',
    '08:30 AM',
    '09:00 AM',
    '09:30 AM',
    '10:00 AM',
    '10:30 AM',
    '11:00 AM',
    '11:30 AM',
    '12:00 PM',
    '12:30 PM',
    '01:00 PM',
    '01:30 PM',
    '02:00 PM',
    '02:30 PM',
    '03:00 PM',
    '03:30 PM',
    '04:00 PM',
    '04:30 PM',
    '05:00 PM',
    '05:30 PM',
    '06:00 PM',
    '06:30 PM',
    '07:00 PM',
    '07:30 PM',
    '08:00 PM',
    '08:30 PM',
    '09:00 PM',
    '09:30 PM',
    '10:00 PM',
    '10:30 PM',
    '11:00 PM',
    '11:30 PM',
  ].map(t => ({ label: t, value: t }));

  const hideDatePicker = useCallback(() => {
    setDatePickerVisibility(false);
  }, []);

  const showDatePicker = useCallback(() => {
    setDatePickerVisibility(true);
  }, []);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Actual Date of Visit */}
      <View style={[styles.fieldContainer, { marginTop: 20 }]}>
        <Text style={styles.label}>Actual Date of Visit</Text>
        <TouchableOpacity
          onPress={showDatePicker}
          style={[styles.input, errors.actual_visit_date && styles.errorInput]}
        >
          <Text style={{ color: formData.actual_visit_date ? '#000' : '#aaa' }}>
            {formData.actual_visit_date || 'Select date'}
          </Text>
        </TouchableOpacity>
        <DateTimePickerModal
          isVisible={isDatePickerVisible}
          mode="date"
          onConfirm={handleDateConfirm}
          onCancel={hideDatePicker}
        />
        {errors.actual_visit_date && (
          <Text style={styles.errorText}>{errors.actual_visit_date}</Text>
        )}
      </View>

      {/* Actual Time of Visit with Custom Dropdown */}
      <CustomDropdown
        label="Actual Time of Visit"
        options={timeOptions}
        value={
          formData.actual_visit_time
            ? timeOptions.find(
                item =>
                  item.value ===
                  moment(formData.actual_visit_time, 'HH:mm').format('hh:mm A'),
              )?.value
            : ''
        }
        onSelect={handleTimeChange}
        placeholder="Select time"
        searchable={true}
        error={errors.actual_visit_time}
        required={true}
      />

      {/* Customer Feedback */}
      <CustomTextInput
        label="Customer Feedback"
        value={formData.customer_feedback}
        onChangeText={value => handleChange('customer_feedback', value)}
        placeholder="Enter customer feedback"
        multiline={true}
        numberOfLines={4}
        style={styles.fieldContainer}
        labelStyle={styles.label}
        inputStyle={[styles.input, styles.textArea]}
      />

      {/* Submit Button */}
      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitButtonText}>Submit</Text>
      </TouchableOpacity>

      {/* Optional: Reset Button for manual reset */}
      <TouchableOpacity
        style={[styles.submitButton, styles.resetButton]}
        onPress={resetForm}
      >
        <Text style={styles.submitButtonText}>Reset Form</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    padding: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  fieldContainer: {
    marginBottom: 20,
  },
  label: {
    marginBottom: 8,
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    padding: 12,
    backgroundColor: '#fff',
    color: '#000',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  errorInput: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
  },
  submitButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10,
  },
  resetButton: {
    backgroundColor: '#6c757d',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Custom Dropdown Styles
  dropdownContainer: {
    marginBottom: 20,
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    padding: 12,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownText: {
    fontSize: 16,
    color: '#000',
    flex: 1,
  },
  dropdownPlaceholder: {
    fontSize: 16,
    color: '#aaa',
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  dropdownModal: {
    backgroundColor: 'white',
    borderRadius: 10,
    marginHorizontal: 20,
    maxHeight: '70%',
    marginTop: 'auto',
    marginBottom: 'auto',
  },
  dropdownHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  dropdownModalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 5,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    padding: 0,
  },
  dropdownItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  dropdownItemSelected: {
    backgroundColor: '#f5f5f5',
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  dropdownItemTextSelected: {
    color: '#395fcf',
    fontWeight: '500',
  },
  emptyContainer: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});

export default VisitComplete;

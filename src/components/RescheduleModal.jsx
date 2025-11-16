// import React, { useState } from 'react';
// import { View, Text, TouchableOpacity, Modal, StyleSheet, Alert } from 'react-native';
// import DateTimePickerModal from 'react-native-modal-datetime-picker';
// import { Dropdown } from 'react-native-element-dropdown';
// import moment from 'moment';

// const RescheduleModal = ({ visible, onClose, onReschedule }) => {
//     const [formData, setFormData] = useState({
//         schedule_visit_date: '',
//         schedule_visit_time: ''
//     });

//     const [errors, setErrors] = useState({
//         schedule_visit_date: '',
//         schedule_visit_time: ''
//     });

//     const handleClose = () => {
//         formData.schedule_visit_date = '';
//         formData.schedule_visit_time = '';
//         onClose();
//     }

//     const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
//     const [isTimeFocus, setIsTimeFocus] = useState(false);

//     const timeOptions = [
//         "12:00 AM", "12:30 AM", "01:00 AM", "01:30 AM", "02:00 AM", "02:30 AM",
//         "03:00 AM", "03:30 AM", "04:00 AM", "04:30 AM", "05:00 AM", "05:30 AM",
//         "06:00 AM", "06:30 AM", "07:00 AM", "07:30 AM", "08:00 AM", "08:30 AM",
//         "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
//         "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
//         "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM",
//         "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM", "08:00 PM", "08:30 PM",
//         "09:00 PM", "09:30 PM", "10:00 PM", "10:30 PM", "11:00 PM", "11:30 PM"
//     ].map((t) => ({ label: t, value: t }));

//     // Date Picker Functions
//     const showDatePicker = () => {
//         setErrors(prev => ({ ...prev, schedule_visit_date: '' }));
//         setDatePickerVisibility(true);
//     };

//     const handleDateConfirm = (date) => {
//         const formattedDate = moment(date).format('YYYY-MM-DD');
//         setFormData(prev => ({
//             ...prev,
//             schedule_visit_date: formattedDate
//         }));
//         setErrors(prev => ({ ...prev, schedule_visit_date: '' }));
//         setDatePickerVisibility(false);
//     };

//     // Time Dropdown Functions
//     const handleTimeChange = (item) => {
//         const timeValue = moment(item.value, 'hh:mm A').format('HH:mm');
//         setFormData(prev => ({
//             ...prev,
//             schedule_visit_time: timeValue
//         }));
//         setErrors(prev => ({ ...prev, schedule_visit_time: '' }));
//         setIsTimeFocus(false);
//     };

//     const validateForm = () => {
//         let isValid = true;
//         const newErrors = { schedule_visit_date: '', schedule_visit_time: '' };

//         if (!formData.schedule_visit_date) {
//             newErrors.schedule_visit_date = 'Date is required';
//             isValid = false;
//         }

//         if (!formData.schedule_visit_time) {
//             newErrors.schedule_visit_time = 'Time is required';
//             isValid = false;
//         }

//         setErrors(newErrors);
//         return isValid;
//     };

//     const handleSubmit = () => {
//         if (validateForm()) {
//             onReschedule({
//                 schedule_visit_date: formData.schedule_visit_date,
//                 schedule_visit_time: formData.schedule_visit_time
//             });
//         }
//     };

//     return (
//         <Modal visible={visible} animationType="slide" transparent>
//             <View style={styles.modalOverlay}>
//                 <View style={styles.modalContainer}>
//                     <Text style={styles.modalTitle}>Reschedule Visit</Text>

//                     {/* Date Field - Fixed Implementation */}
//                     <View style={styles.fieldContainer}>
//                         <Text style={styles.label}>New Visit Date</Text>
//                         <TouchableOpacity
//                             onPress={showDatePicker}
//                             style={[styles.input, errors.schedule_visit_date && styles.errorBorder]}
//                         >
//                             <Text style={{ color: formData.schedule_visit_date ? '#000' : '#999' }}>
//                                 {formData.schedule_visit_date || 'Select date'}
//                             </Text>
//                         </TouchableOpacity>
//                         <DateTimePickerModal
//                             isVisible={isDatePickerVisible}
//                             mode="date"
//                             onConfirm={handleDateConfirm}
//                             onCancel={() => setDatePickerVisibility(false)}
//                             minimumDate={new Date()}
//                         />
//                         {errors.schedule_visit_date && (
//                             <Text style={styles.errorText}>{errors.schedule_visit_date}</Text>
//                         )}
//                     </View>

//                     {/* Time Field */}
//                     <View style={styles.fieldContainer}>
//                         <Text style={styles.label}>New Visit Time</Text>
//                         <Dropdown
//                             style={[
//                                 styles.input,
//                                 isTimeFocus && { borderColor: 'blue' },
//                                 errors.schedule_visit_time && styles.errorBorder
//                             ]}
//                             data={timeOptions}
//                             search
//                             maxHeight={300}
//                             labelField="label"
//                             valueField="value"
//                             placeholder="Select time"
//                             value={formData.schedule_visit_time
//                                 ? timeOptions.find(item =>
//                                     item.value === moment(formData.schedule_visit_time, 'HH:mm').format('hh:mm A')
//                                 )
//                                 : null
//                             }
//                             onFocus={() => {
//                                 setIsTimeFocus(true);
//                                 setErrors(prev => ({ ...prev, schedule_visit_time: '' }));
//                             }}
//                             onChange={handleTimeChange}
//                             onBlur={() => setIsTimeFocus(false)}
//                         />
//                         {errors.schedule_visit_time && (
//                             <Text style={styles.errorText}>{errors.schedule_visit_time}</Text>
//                         )}
//                     </View>

//                     <View style={styles.buttonContainer}>
//                         <TouchableOpacity style={styles.cancelButton} onPress={handleClose}>
//                             <Text style={styles.buttonText}>Cancel</Text>
//                         </TouchableOpacity>
//                         <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
//                             <Text style={styles.buttonText}>Reschedule</Text>
//                         </TouchableOpacity>
//                     </View>
//                 </View>
//             </View>
//         </Modal>
//     );
// };

// const styles = StyleSheet.create({
//     modalOverlay: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//         backgroundColor: 'rgba(0,0,0,0.5)'
//     },
//     modalContainer: {
//         width: '90%',
//         backgroundColor: 'white',
//         borderRadius: 10,
//         padding: 20,
//         maxHeight: '80%'
//     },
//     modalTitle: {
//         fontSize: 18,
//         fontWeight: 'bold',
//         marginBottom: 20,
//         textAlign: 'center'
//     },
//     fieldContainer: {
//         marginBottom: 15
//     },
//     label: {
//         marginBottom: 5,
//         fontSize: 14,
//         color: '#333'
//     },
//     input: {
//         borderWidth: 1,
//         borderColor: '#ddd',
//         borderRadius: 5,
//         padding: 12,
//         backgroundColor: '#fff',
//         fontSize: 14,
//     },
//     placeholderStyle: {
//         fontSize: 14,
//         color: '#999'
//     },
//     selectedTextStyle: {
//         fontSize: 14
//     },
//     inputSearchStyle: {
//         height: 40,
//         fontSize: 14,
//         borderRadius: 5
//     },
//     errorBorder: {
//         borderColor: 'red'
//     },
//     errorText: {
//         color: 'red',
//         fontSize: 12,
//         marginTop: 5
//     },
//     buttonContainer: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         marginTop: 20
//     },
//     button: {
//         flex: 1,
//         padding: 12,
//         borderRadius: 5,
//         alignItems: 'center',
//         marginHorizontal: 5
//     },
//     cancelButton: {
//         backgroundColor: '#f64040ff',
//         padding: 10,
//         borderRadius: 5,
//     },
//     submitButton: {
//         backgroundColor: '#007AFF',
//         padding: 10,
//         borderRadius: 5,
//     },
//     buttonText: {
//         color: '#fff',
//         fontWeight: 'bold'
//     }
// });

// export default RescheduleModal;

// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   Modal,
//   StyleSheet,
//   Alert,
//   FlatList,
//   TextInput,
//   TouchableWithoutFeedback,
// } from 'react-native';
// import DateTimePickerModal from 'react-native-modal-datetime-picker';
// import moment from 'moment';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

// // Custom Dropdown Component
// const CustomDropdown = ({
//   label,
//   options,
//   value,
//   onSelect,
//   placeholder = 'Select...',
//   searchable = false,
//   error = '',
//   required = false,
// }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [selectedLabel, setSelectedLabel] = useState('');
//   const [searchQuery, setSearchQuery] = useState('');
//   const [filteredOptions, setFilteredOptions] = useState(options);

//   useEffect(() => {
//     // Find the label for the current value
//     const selectedOption = options.find(option => option.value === value);
//     setSelectedLabel(selectedOption ? selectedOption.label : '');
//     setFilteredOptions(options);
//   }, [value, options]);

//   useEffect(() => {
//     if (searchable && searchQuery) {
//       const filtered = options.filter(option =>
//         option.label.toLowerCase().includes(searchQuery.toLowerCase()),
//       );
//       setFilteredOptions(filtered);
//     } else {
//       setFilteredOptions(options);
//     }
//   }, [searchQuery, options, searchable]);

//   const handleSelect = item => {
//     onSelect(item);
//     setIsOpen(false);
//     setSearchQuery('');
//   };

//   const handleClose = () => {
//     setIsOpen(false);
//     setSearchQuery('');
//   };

//   return (
//     <View style={styles.dropdownContainer}>
//       <View style={{ flexDirection: 'row' }}>
//         <Text style={styles.label}>{label}</Text>
//         {required && <Text style={[styles.label, { color: 'red' }]}> *</Text>}
//       </View>
//       <TouchableOpacity
//         style={[styles.dropdown, error && { borderColor: 'red' }]}
//         onPress={() => setIsOpen(true)}
//         activeOpacity={0.7}
//       >
//         <Text
//           style={
//             selectedLabel ? styles.dropdownText : styles.dropdownPlaceholder
//           }
//           numberOfLines={1}
//         >
//           {selectedLabel || placeholder}
//         </Text>
//         <MaterialIcons
//           name={isOpen ? 'arrow-drop-up' : 'arrow-drop-down'}
//           size={24}
//           color="#666"
//         />
//       </TouchableOpacity>

//       {/* Custom Dropdown Modal */}
//       <Modal
//         visible={isOpen}
//         transparent
//         animationType="fade"
//         onRequestClose={handleClose}
//       >
//         <TouchableWithoutFeedback onPress={handleClose}>
//           <View style={styles.modalOverlay}>
//             <TouchableWithoutFeedback>
//               <View style={styles.dropdownModal}>
//                 <View style={styles.dropdownHeader}>
//                   <Text style={styles.dropdownModalTitle}>{label}</Text>
//                   <TouchableOpacity
//                     onPress={handleClose}
//                     style={styles.closeButton}
//                   >
//                     <MaterialIcons name="close" size={20} color="#666" />
//                   </TouchableOpacity>
//                 </View>

//                 {/* Search Input for searchable dropdowns */}
//                 {searchable && (
//                   <View style={styles.searchContainer}>
//                     <MaterialIcons
//                       name="search"
//                       size={20}
//                       color="#666"
//                       style={styles.searchIcon}
//                     />
//                     <TextInput
//                       style={styles.searchInput}
//                       placeholder="Search..."
//                       placeholderTextColor="#999"
//                       value={searchQuery}
//                       onChangeText={setSearchQuery}
//                     />
//                     {searchQuery ? (
//                       <TouchableOpacity onPress={() => setSearchQuery('')}>
//                         <MaterialIcons name="clear" size={20} color="#666" />
//                       </TouchableOpacity>
//                     ) : null}
//                   </View>
//                 )}

//                 <FlatList
//                   data={filteredOptions}
//                   keyExtractor={(item, index) => item.value + index}
//                   renderItem={({ item }) => (
//                     <TouchableOpacity
//                       style={[
//                         styles.dropdownItem,
//                         value === item.value && styles.dropdownItemSelected,
//                       ]}
//                       onPress={() => handleSelect(item)}
//                     >
//                       <Text
//                         style={[
//                           styles.dropdownItemText,
//                           value === item.value &&
//                             styles.dropdownItemTextSelected,
//                         ]}
//                         numberOfLines={1}
//                       >
//                         {item.label}
//                       </Text>
//                       {value === item.value && (
//                         <MaterialIcons name="check" size={18} color="#395fcf" />
//                       )}
//                     </TouchableOpacity>
//                   )}
//                   showsVerticalScrollIndicator={false}
//                   ListEmptyComponent={
//                     <View style={styles.emptyContainer}>
//                       <Text style={styles.emptyText}>No options found</Text>
//                     </View>
//                   }
//                 />
//               </View>
//             </TouchableWithoutFeedback>
//           </View>
//         </TouchableWithoutFeedback>
//       </Modal>
//       {error ? <Text style={styles.errorText}>{error}</Text> : null}
//     </View>
//   );
// };

// const RescheduleModal = ({ visible, onClose, onReschedule }) => {
//   const [formData, setFormData] = useState({
//     schedule_visit_date: '',
//     schedule_visit_time: '',
//   });

//   const [errors, setErrors] = useState({
//     schedule_visit_date: '',
//     schedule_visit_time: '',
//   });

//   const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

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

//   // Reset form when modal opens/closes
//   useEffect(() => {
//     if (visible) {
//       setFormData({
//         schedule_visit_date: '',
//         schedule_visit_time: '',
//       });
//       setErrors({
//         schedule_visit_date: '',
//         schedule_visit_time: '',
//       });
//     }
//   }, [visible]);

//   const handleClose = () => {
//     setFormData({
//       schedule_visit_date: '',
//       schedule_visit_time: '',
//     });
//     setErrors({
//       schedule_visit_date: '',
//       schedule_visit_time: '',
//     });
//     onClose();
//   };

//   // Date Picker Functions
//   const showDatePicker = () => {
//     setErrors(prev => ({ ...prev, schedule_visit_date: '' }));
//     setDatePickerVisibility(true);
//   };

//   const handleDateConfirm = date => {
//     const formattedDate = moment(date).format('YYYY-MM-DD');
//     setFormData(prev => ({
//       ...prev,
//       schedule_visit_date: formattedDate,
//     }));
//     setErrors(prev => ({ ...prev, schedule_visit_date: '' }));
//     setDatePickerVisibility(false);
//   };

//   // Time Dropdown Functions
//   const handleTimeChange = item => {
//     const timeValue = moment(item.value, 'hh:mm A').format('HH:mm');
//     setFormData(prev => ({
//       ...prev,
//       schedule_visit_time: timeValue,
//     }));
//     setErrors(prev => ({ ...prev, schedule_visit_time: '' }));
//   };

//   const validateForm = () => {
//     let isValid = true;
//     const newErrors = { schedule_visit_date: '', schedule_visit_time: '' };

//     if (!formData.schedule_visit_date) {
//       newErrors.schedule_visit_date = 'Date is required';
//       isValid = false;
//     }

//     if (!formData.schedule_visit_time) {
//       newErrors.schedule_visit_time = 'Time is required';
//       isValid = false;
//     }

//     setErrors(newErrors);
//     return isValid;
//   };

//   const handleSubmit = () => {
//     if (validateForm()) {
//       onReschedule({
//         schedule_visit_date: formData.schedule_visit_date,
//         schedule_visit_time: formData.schedule_visit_time,
//       });
//       handleClose(); // Close modal after submission
//     }
//   };

//   return (
//     <Modal visible={visible} animationType="slide" transparent>
//       <View style={styles.modalOverlay}>
//         <View style={styles.modalContainer}>
//           <Text style={styles.modalTitle}>Reschedule Visit</Text>

//           {/* Date Field */}
//           <View style={styles.fieldContainer}>
//             <Text style={styles.label}>New Visit Date</Text>
//             <TouchableOpacity
//               onPress={showDatePicker}
//               style={[
//                 styles.input,
//                 errors.schedule_visit_date && styles.errorBorder,
//               ]}
//             >
//               <Text
//                 style={{
//                   color: formData.schedule_visit_date ? '#000' : '#999',
//                 }}
//               >
//                 {formData.schedule_visit_date || 'Select date'}
//               </Text>
//             </TouchableOpacity>
//             <DateTimePickerModal
//               isVisible={isDatePickerVisible}
//               mode="date"
//               onConfirm={handleDateConfirm}
//               onCancel={() => setDatePickerVisibility(false)}
//               minimumDate={new Date()}
//             />
//             {errors.schedule_visit_date && (
//               <Text style={styles.errorText}>{errors.schedule_visit_date}</Text>
//             )}
//           </View>

//           {/* Time Field with Custom Dropdown */}
//           <CustomDropdown
//             label="New Visit Time"
//             options={timeOptions}
//             value={
//               formData.schedule_visit_time
//                 ? timeOptions.find(
//                     item =>
//                       item.value ===
//                       moment(formData.schedule_visit_time, 'HH:mm').format(
//                         'hh:mm A',
//                       ),
//                   )?.value
//                 : ''
//             }
//             onSelect={handleTimeChange}
//             placeholder="Select time"
//             searchable={true}
//             error={errors.schedule_visit_time}
//             required={true}
//           />

//           <View style={styles.buttonContainer}>
//             <TouchableOpacity style={styles.cancelButton} onPress={handleClose}>
//               <Text style={styles.buttonText}>Cancel</Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//               style={styles.submitButton}
//               onPress={handleSubmit}
//             >
//               <Text style={styles.buttonText}>Reschedule</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   modalOverlay: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0,0,0,0.5)',
//   },
//   modalContainer: {
//     width: '90%',
//     backgroundColor: 'white',
//     borderRadius: 10,
//     padding: 20,
//     maxHeight: '80%',
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 20,
//     textAlign: 'center',
//   },
//   fieldContainer: {
//     marginBottom: 15,
//   },
//   label: {
//     marginBottom: 5,
//     fontSize: 14,
//     color: '#333',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 5,
//     padding: 12,
//     backgroundColor: '#fff',
//     fontSize: 14,
//   },
//   errorBorder: {
//     borderColor: 'red',
//   },
//   errorText: {
//     color: 'red',
//     fontSize: 12,
//     marginTop: 5,
//   },
//   buttonContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 20,
//   },
//   cancelButton: {
//     backgroundColor: '#f64040ff',
//     padding: 10,
//     borderRadius: 5,
//     flex: 1,
//     marginRight: 10,
//     alignItems: 'center',
//   },
//   submitButton: {
//     backgroundColor: '#007AFF',
//     padding: 10,
//     borderRadius: 5,
//     flex: 1,
//     marginLeft: 10,
//     alignItems: 'center',
//   },
//   buttonText: {
//     color: '#fff',
//     fontWeight: 'bold',
//   },
//   // Custom Dropdown Styles
//   dropdownContainer: {
//     marginBottom: 15,
//   },
//   dropdown: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 5,
//     padding: 12,
//     backgroundColor: '#fff',
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   dropdownText: {
//     fontSize: 14,
//     color: '#000',
//     flex: 1,
//   },
//   dropdownPlaceholder: {
//     fontSize: 14,
//     color: '#999',
//     flex: 1,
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
//     fontSize: 14,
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
//     fontSize: 14,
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
//     fontSize: 14,
//     color: '#999',
//   },
// });

// export default RescheduleModal;

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableWithoutFeedback,
} from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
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

    useEffect(() => {
      // Find the label for the current value
      const selectedOption = options.find(option => option.value === value);
      setSelectedLabel(selectedOption ? selectedOption.label : '');
      setFilteredOptions(options);
    }, [value, options]);

    useEffect(() => {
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

const RescheduleModal = ({ visible, onClose, onReschedule }) => {
  const [formData, setFormData] = useState({
    schedule_visit_date: '',
    schedule_visit_time: '',
  });

  const [errors, setErrors] = useState({
    schedule_visit_date: '',
    schedule_visit_time: '',
  });

  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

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

  // Reset form when modal opens
  useEffect(() => {
    if (visible) {
      setFormData({
        schedule_visit_date: '',
        schedule_visit_time: '',
      });
      setErrors({
        schedule_visit_date: '',
        schedule_visit_time: '',
      });
      setDatePickerVisibility(false);
    }
  }, [visible]);

  const handleClose = useCallback(() => {
    setFormData({
      schedule_visit_date: '',
      schedule_visit_time: '',
    });
    setErrors({
      schedule_visit_date: '',
      schedule_visit_time: '',
    });
    setDatePickerVisibility(false);
    onClose();
  }, [onClose]);

  // Date Picker Functions
  const showDatePicker = useCallback(() => {
    setErrors(prev => ({ ...prev, schedule_visit_date: '' }));
    setDatePickerVisibility(true);
  }, []);

  const handleDateConfirm = useCallback(date => {
    if (date) {
      const formattedDate = moment(date).format('YYYY-MM-DD');
      setFormData(prev => ({
        ...prev,
        schedule_visit_date: formattedDate,
      }));
      setErrors(prev => ({ ...prev, schedule_visit_date: '' }));
    }
    setDatePickerVisibility(false);
  }, []);

  const hideDatePicker = useCallback(() => {
    setDatePickerVisibility(false);
  }, []);

  // Time Dropdown Functions
  const handleTimeChange = useCallback(item => {
    if (item && item.value) {
      const timeValue = moment(item.value, 'hh:mm A').format('HH:mm');
      setFormData(prev => ({
        ...prev,
        schedule_visit_time: timeValue,
      }));
      setErrors(prev => ({ ...prev, schedule_visit_time: '' }));
    }
  }, []);

  const validateForm = useCallback(() => {
    let isValid = true;
    const newErrors = { schedule_visit_date: '', schedule_visit_time: '' };

    if (!formData.schedule_visit_date) {
      newErrors.schedule_visit_date = 'Date is required';
      isValid = false;
    }

    if (!formData.schedule_visit_time) {
      newErrors.schedule_visit_time = 'Time is required';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  }, [formData]);

  const handleSubmit = useCallback(() => {
    if (validateForm()) {
      onReschedule({
        schedule_visit_date: formData.schedule_visit_date,
        schedule_visit_time: formData.schedule_visit_time,
      });
      handleClose();
    }
  }, [formData, validateForm, onReschedule, handleClose]);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={handleClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Reschedule Visit</Text>

          {/* Date Field */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>New Visit Date</Text>
            <TouchableOpacity
              onPress={showDatePicker}
              style={[
                styles.input,
                errors.schedule_visit_date && styles.errorBorder,
              ]}
            >
              <Text
                style={{
                  color: formData.schedule_visit_date ? '#000' : '#999',
                }}
              >
                {formData.schedule_visit_date || 'Select date'}
              </Text>
            </TouchableOpacity>
            <DateTimePickerModal
              isVisible={isDatePickerVisible}
              mode="date"
              onConfirm={handleDateConfirm}
              onCancel={hideDatePicker}
              minimumDate={new Date()}
            />
            {errors.schedule_visit_date && (
              <Text style={styles.errorText}>{errors.schedule_visit_date}</Text>
            )}
          </View>

          {/* Time Field with Custom Dropdown */}
          <CustomDropdown
            label="New Visit Time"
            options={timeOptions}
            value={
              formData.schedule_visit_time
                ? timeOptions.find(
                    item =>
                      item.value ===
                      moment(formData.schedule_visit_time, 'HH:mm').format(
                        'hh:mm A',
                      ),
                  )?.value
                : ''
            }
            onSelect={handleTimeChange}
            placeholder="Select time"
            searchable={true}
            error={errors.schedule_visit_time}
            required={true}
          />

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.cancelButton} onPress={handleClose}>
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSubmit}
            >
              <Text style={styles.buttonText}>Reschedule</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContainer: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  fieldContainer: {
    marginBottom: 15,
  },
  label: {
    marginBottom: 5,
    fontSize: 14,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 12,
    backgroundColor: '#fff',
    fontSize: 14,
  },
  errorBorder: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  cancelButton: {
    backgroundColor: '#f64040ff',
    padding: 10,
    borderRadius: 5,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
  },
  submitButton: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 5,
    flex: 1,
    marginLeft: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  // Custom Dropdown Styles
  dropdownContainer: {
    marginBottom: 15,
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 12,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownText: {
    fontSize: 14,
    color: '#000',
    flex: 1,
  },
  dropdownPlaceholder: {
    fontSize: 14,
    color: '#999',
    flex: 1,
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
    fontSize: 14,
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
    fontSize: 14,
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
    fontSize: 14,
    color: '#999',
  },
});

export default RescheduleModal;

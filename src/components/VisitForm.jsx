// import React, { useEffect, useState, useContext, useCallback } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   Button,
//   TouchableOpacity,
//   ScrollView,
//   StyleSheet,
// } from 'react-native';
// import { AuthContext } from '../../AuthContext';
// import { Dropdown } from 'react-native-element-dropdown';
// import {
//   findBranchByClientId,
//   getAllClients,
//   getClients,
//   getEmployees,
//   getVisitorById,
// } from '../utils/api';
// import DateTimePickerModal from 'react-native-modal-datetime-picker';
// import moment from 'moment';
// import { theme, whiteBackground } from '../../theme';
// import { useFocusEffect } from '@react-navigation/native';
// import CustomTextInput from './CustomTextInput';
// import styles from '../pages/visit/VisitFormStyle';
// import CustomDropdown from './CustomDropdown';
// import KeyboardSafeView from './KeyboardSafeViewRNKC';
// import KeyboardSafeViewRNKC from './KeyboardSafeViewRNKC';
// // import { Dropdown } from 'react-native-element-dropdown';

// const VisitForm = ({
//   onSubmit,
//   onCancel = null,
//   visitId = null,
//   isEditMode = false,
//   resetForm = null,
//   onResetComplete = null,
// }) => {
//   const [branches, setBranches] = useState([]);
//   const [companies, setCompanies] = useState([]);
//   const [employees, setEmployees] = useState([]);
//   const [isDatePickerVisible, setDatePickerVisibility] = useState({
//     actual: false,
//     scheduled: false,
//   });
//   const [isTimePickerVisible, setTimePickerVisibility] = useState(false);
//   const [isTimeFocus, setIsTimeFocus] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const initialFormData = {
//     reason_for_visit: '',
//     schedule_visit_date: '',
//     schedule_visit_time: '',
//     client_id: '',
//     branch_id: '',
//     customer_name: '',
//     customer_email: '',
//     customer_mobile: '',
//     visited_by: '',
//     actual_visit_date: '',
//     actual_visit_time: '',
//     details_for_visit: '',
//     customer_feedback: '',
//     visit_status: '',
//     lat: '',
//     lng: '',
//     google_map: '',
//   };

//   const [formData, setFormData] = useState(initialFormData);
//   const [errors, setErrors] = useState({});

//   // Fetch data for edit mode
//   const fetchVisitData = async () => {
//     if (!visitId || !isEditMode) return;

//     setIsLoading(true);
//     try {
//       const response = await getVisitorById(visitId);
//       const visitData = response.data;

//       console.log('Fetched visit data for editing:', visitData);

//       setFormData({
//         reason_for_visit: visitData?.reason_for_visit || '',
//         schedule_visit_date: visitData?.schedule_visit_date
//           ? moment(visitData?.schedule_visit_date).format('YYYY-MM-DD')
//           : '',
//         schedule_visit_time: visitData?.schedule_visit_time
//           ? moment(visitData?.schedule_visit_time, 'HH:mm A').format('HH:mm')
//           : '',
//         client_id: visitData?.client_id || '',
//         branch_id: visitData?.branch_id || '',
//         customer_name: visitData?.customer_name || '',
//         customer_email: visitData?.customer_email || '',
//         customer_mobile: visitData?.customer_mobile || '',
//         visited_by: visitData?.visited_by || '',
//         actual_visit_date: visitData?.actual_visit_date
//           ? moment(visitData?.actual_visit_date).format('YYYY-MM-DD')
//           : '',
//         actual_visit_time: visitData?.actual_visit_time
//           ? moment(visitData?.actual_visit_time, 'HH:mm A').format('HH:mm')
//           : '',
//         details_for_visit: visitData?.details_for_visit || '',
//         customer_feedback: visitData?.customer_feedback || '',
//         visit_status: visitData?.visit_status || '',
//         lat: visitData?.lat || '',
//         lng: visitData?.lng || '',
//         google_map: visitData?.google_map || '',
//       });

//       // Fetch branches for the client if client_id exists
//       if (visitData?.client_id) {
//         await fetchBranchesForCompany(visitData.client_id);
//       }
//     } catch (error) {
//       console.error('Error fetching visit data:', error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Reset form when resetForm prop changes
//   useEffect(() => {
//     if (resetForm) {
//       setFormData(initialFormData);
//       setErrors({});
//       setBranches([]);
//       setIsTimeFocus(false);
//       setDatePickerVisibility({ actual: false, scheduled: false });
//       setTimePickerVisibility({ scheduled: false, actual: false });

//       if (onResetComplete) {
//         onResetComplete();
//       }
//     }
//   }, [resetForm]);

//   // Fetch data for edit mode on component mount
//   useEffect(() => {
//     if (isEditMode && visitId) {
//       fetchVisitData();
//     }
//   }, [isEditMode, visitId]);

//   const mobileNumberRegex = /^\d{10}$/;

//   const validate = () => {
//     let tempErrors = {};
//     let isValid = true;

//     const requiredFields = [
//       { name: 'reason_for_visit', label: 'Reason for Visit' },
//       { name: 'schedule_visit_date', label: 'Schedule Date' },
//       { name: 'schedule_visit_time', label: 'Schedule Time' },
//       { name: 'client_id', label: 'Client' },
//       { name: 'branch_id', label: 'Branch' },
//       { name: 'customer_name', label: 'Customer Name' },
//       { name: 'customer_mobile', label: 'Mobile number' },
//     ];

//     requiredFields.forEach(field => {
//       if (!formData[field.name]) {
//         isValid = false;
//         tempErrors[field.name] = `${field.label} is required`;
//       }
//     });

//     if (
//       formData.customer_mobile &&
//       !mobileNumberRegex.test(formData.customer_mobile)
//     ) {
//       isValid = false;
//       tempErrors['customer_mobile'] = 'Mobile number must be exactly 10 digits';
//     }

//     // Email validation only if email is present
//     if (formData.customer_email && formData.customer_email.trim() !== '') {
//       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//       if (!emailRegex.test(formData.customer_email)) {
//         isValid = false;
//         tempErrors['customer_email'] = 'Invalid email format';
//       }
//     }

//     setErrors(tempErrors);
//     return isValid;
//   };

//   // useEffect(() => {
//   //     fetchData();
//   //     fetchEmployees();
//   //     if (obj?.client_id) {
//   //         fetchBranchesForCompany(obj?.client_id);
//   //     }
//   // }, []);
//   useEffect(() => {
//     // Fetch companies and employees on component mount
//     fetchData();
//     fetchEmployees();

//     // If in edit mode and we have client_id in formData, fetch branches
//     if (isEditMode && formData.client_id) {
//       fetchBranchesForCompany(formData.client_id);
//     }
//   }, []);

//   // Additional useEffect to handle client_id changes during edit mode
//   useEffect(() => {
//     if (isEditMode && formData.client_id) {
//       fetchBranchesForCompany(formData.client_id);
//     }
//   }, [formData.client_id, isEditMode]);

//   const fetchData = async () => {
//     try {
//       const response = await getAllClients();
//       setCompanies(response?.data);
//     } catch (error) {
//       console.error('Error fetching clients data:', error);
//     }
//   };

//   const fetchBranchesForCompany = async companyId => {
//     try {
//       const response = await findBranchByClientId(companyId);
//       setBranches(response?.data?.data);
//     } catch (error) {
//       console.error('Failed to load branches for the selected Client.');
//     }
//   };

//   const fetchEmployees = async () => {
//     try {
//       const response = await getEmployees();
//       setEmployees(response?.data);
//     } catch (error) {
//       console.error('Error fetching employees data:', error);
//     }
//   };

//   const handleChange = (name, value) => {
//     setFormData(prev => ({ ...prev, [name]: value }));
//     setErrors(prev => ({ ...prev, [name]: '' }));

//     if (name === 'client_id') {
//       setFormData(prev => ({ ...prev, branch: '' }));
//       fetchBranchesForCompany(value);
//     }
//   };

//   const handleSubmit = () => {
//     if (validate()) {
//       onSubmit(formData);
//     }
//   };

//   // Improved handleDateChange function
//   const handleDateChange = (selectedDate, fieldName) => {
//     // Always close the picker first to avoid race conditions
//     setDatePickerVisibility({
//       scheduled: false,
//       actual: false,
//     });

//     // Only proceed if a date was selected (not cancelled)
//     if (selectedDate) {
//       // More reliable date formatting using moment
//       const formattedDate = moment(selectedDate).format('YYYY-MM-DD');

//       // Update form data
//       setFormData(prev => ({
//         ...prev,
//         [fieldName]: formattedDate,
//       }));
//     }
//   };

//   const toggleDatePicker = fieldName => {
//     // Close any open pickers first
//     setDatePickerVisibility({
//       scheduled: fieldName === 'schedule_visit_date',
//       actual: fieldName === 'actual_visit_date',
//     });
//   };

//   // Time change handler
//   const handleTimeChange = (selectedTime, fieldName) => {
//     // Close all time pickers
//     setTimePickerVisibility({ scheduled: false, actual: false });
//     const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
//     console.log('Current Time Zone:', timeZone);

//     if (selectedTime) {
//       const formattedTime = moment.parseZone(selectedTime).format('HH:mm');
//       setFormData(prev => ({
//         ...prev,
//         [fieldName]: formattedTime,
//       }));

//       // Clear any existing error
//       setErrors(prev => ({
//         ...prev,
//         [fieldName]: '',
//       }));
//       // Update form data
//     }
//   };

//   // Toggle time picker visibility
//   const toggleTimePicker = fieldName => {
//     setTimePickerVisibility({
//       scheduled: fieldName === 'schedule_visit_time',
//       actual: fieldName === 'actual_visit_time',
//     });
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

//   return (
//     <KeyboardSafeViewRNKC style={styles.container}>
//       {/* // <KeyboardSafeView useScroll={true} contentContainerStyle={styles.container}> */}
//       <CustomDropdown
//         label="Reason for Visit"
//         required={true}
//         data={[
//           { label: 'Meeting', value: 'Meeting' },
//           { label: 'Sales Visit', value: 'Sales Visit' },
//           { label: 'Service Inquiry', value: 'Service Inquiry' },
//           { label: 'Courtesy Visit', value: 'Courtesy Visit' },
//         ]}
//         value={formData.reason_for_visit}
//         onChange={item => handleChange('reason_for_visit', item.value)}
//         placeholder="Select Reason"
//         searchPlaceholder="Search reason..."
//         search={true}
//         placeholderStyle={styles.placeholderStyle}
//         selectedTextStyle={styles.selectedTextStyle}
//         inputSearchStyle={styles.inputSearchStyle}
//         itemTextStyle={styles.itemTextStyle}
//         error={errors.reason_for_visit}
//       />

//       <View style={styles.fieldContainer}>
//         <Text style={styles.label}>Scheduled Date of Visit</Text>
//         <TouchableOpacity
//           onPress={() => toggleDatePicker('schedule_visit_date')}
//           style={[
//             styles.input,
//             styles.me2,
//             errors.schedule_visit_date && {
//               borderWidth: 1,
//               borderColor: 'red',
//             },
//           ]}
//         >
//           <Text
//             style={{ color: formData.schedule_visit_date ? '#000' : '#999' }}
//           >
//             {formData.schedule_visit_date || 'YYYY-MM-DD'}
//           </Text>
//         </TouchableOpacity>

//         <DateTimePickerModal
//           isVisible={isDatePickerVisible.scheduled}
//           mode="date"
//           onConfirm={date => handleDateChange(date, 'schedule_visit_date')}
//           onCancel={() =>
//             setDatePickerVisibility({ scheduled: false, actual: false })
//           }
//           minimumDate={new Date()} // Optional: restrict to future dates
//         />

//         {errors.schedule_visit_date && (
//           <Text style={styles.errorText}>{errors.schedule_visit_date}</Text>
//         )}
//       </View>

//       {/* // Scheduled Time of Visit */}
//       <View style={styles.fieldContainer}>
//         <Text style={styles.label}>Scheduled Time of Visit</Text>
//         <Dropdown
//           style={[
//             styles.dropdown,
//             styles.me2,
//             isTimeFocus && { borderColor: 'blue' },
//             errors.schedule_visit_time && styles.errorBorder,
//           ]}
//           placeholderStyle={styles.placeholderStyle}
//           selectedTextStyle={styles.selectedTextStyle}
//           itemTextStyle={styles.itemTextStyle}
//           inputSearchStyle={styles.inputSearchStyle}
//           data={timeOptions}
//           search
//           maxHeight={300}
//           labelField="label"
//           valueField="value"
//           placeholder="Select time"
//           searchPlaceholder="Search..."
//           value={
//             formData.schedule_visit_time
//               ? timeOptions.find(
//                   item =>
//                     item.value ===
//                     moment(formData.schedule_visit_time, 'HH:mm').format(
//                       'hh:mm A',
//                     ),
//                 )
//               : null
//           }
//           onFocus={() => setIsTimeFocus(true)}
//           onBlur={() => setIsTimeFocus(false)}
//           onChange={item => {
//             const timeValue = moment(item.value, 'hh:mm A').format('HH:mm');
//             setFormData({
//               ...formData,
//               schedule_visit_time: timeValue,
//             });
//             setIsTimeFocus(false);
//           }}
//         />
//         {errors.schedule_visit_time && (
//           <Text style={styles.errorText}>{errors.schedule_visit_time}</Text>
//         )}
//       </View>

//       <CustomDropdown
//         label="Clients"
//         required={true}
//         data={companies.map(company => ({
//           label: company.company_name,
//           value: company.client_id,
//         }))}
//         value={formData.client_id}
//         onChange={item => handleChange('client_id', item.value)}
//         placeholder="Select Client"
//         searchPlaceholder="Search client..."
//         search={true}
//         placeholderStyle={styles.placeholderStyle}
//         selectedTextStyle={styles.selectedTextStyle}
//         inputSearchStyle={styles.inputSearchStyle}
//         itemTextStyle={styles.itemTextStyle}
//         error={errors.client_id}
//       />

//       <CustomDropdown
//         label="Branch"
//         required={true}
//         data={branches.map(branch => ({
//           label: branch.branch_name,
//           value: branch.branch_id,
//         }))}
//         value={formData.branch_id}
//         onChange={item => handleChange('branch_id', item.value)}
//         placeholder="Select Branch"
//         searchPlaceholder="Search branch..."
//         search={true}
//         placeholderStyle={styles.placeholderStyle}
//         selectedTextStyle={styles.selectedTextStyle}
//         inputSearchStyle={styles.inputSearchStyle}
//         itemTextStyle={styles.itemTextStyle}
//         error={errors.branch_id}
//       />

//       <CustomTextInput
//         label="Customer Name"
//         value={formData.customer_name}
//         onChangeText={value => handleChange('customer_name', value)}
//         required
//         placeholder="Enter name"
//         style={styles.fieldContainer}
//         labelStyle={styles.label}
//         inputStyle={[
//           styles.input,
//           errors.customer_name && { borderColor: 'red' },
//         ]}
//         error={errors.customer_name}
//         errorStyle={styles.errorText}
//       />

//       <CustomTextInput
//         label="Customer Mobile"
//         value={formData.customer_mobile}
//         onChangeText={value => handleChange('customer_mobile', value)}
//         keyboardType="numeric"
//         required
//         maxLength={10}
//         placeholder="Enter mobile"
//         style={styles.fieldContainer}
//         labelStyle={styles.label}
//         inputStyle={[
//           styles.input,
//           errors.customer_mobile && { borderColor: 'red' },
//         ]}
//         error={errors.customer_mobile}
//         errorStyle={styles.errorText}
//       />

//       <CustomTextInput
//         label="Customer Email"
//         value={formData.customer_email}
//         onChangeText={value => handleChange('customer_email', value)}
//         placeholder="Enter email"
//         style={styles.fieldContainer}
//         labelStyle={styles.label}
//         inputStyle={styles.input}
//         error={errors.customer_email}
//         errorStyle={styles.errorText}
//       />

//       <CustomTextInput
//         label="Details for Visit"
//         value={formData.details_for_visit}
//         onChangeText={value => handleChange('details_for_visit', value)}
//         placeholder="Enter note..."
//         multiline={true}
//         numberOfLines={4}
//         style={styles.fieldContainer}
//         labelStyle={styles.label}
//         inputStyle={[styles.input, styles.textArea]}
//       />
//       {/* <Text style={{ color: '#333' }}>{formData.visit_status}</Text> */}
//       {formData.visit_status == 'In Progress' && (
//         <>
//           <CustomDropdown
//             label="Visited By"
//             data={[
//               { label: 'Select Visitor', value: '' },
//               ...employees.map(employee => ({
//                 label: employee.first_name,
//                 value: employee.employee_id,
//               })),
//             ]}
//             value={formData.visited_by}
//             onChange={item => handleChange('visited_by', item.value)}
//             placeholder="Select visitor"
//             searchPlaceholder="Search visitor..."
//             search={true}
//             placeholderStyle={styles.placeholderStyle}
//             selectedTextStyle={styles.selectedTextStyle}
//             inputSearchStyle={styles.inputSearchStyle}
//             itemTextStyle={styles.itemTextStyle}
//             error={errors.visited_by}
//           />

//           <View style={styles.row}>
//             <View style={styles.column}>
//               <View style={styles.mb3}>
//                 <Text style={styles.label}>Actual Date of Visit</Text>
//                 <TouchableOpacity
//                   onPress={() => toggleDatePicker('actual_visit_date')}
//                   style={[styles.input, styles.me2]}
//                 >
//                   <Text
//                     style={{
//                       color: formData.actual_visit_date ? '#000' : '#999',
//                     }}
//                   >
//                     {formData.actual_visit_date || 'YYYY-MM-DD'}
//                   </Text>
//                 </TouchableOpacity>
//                 {/* Date picker modal for Actual Date */}
//                 <DateTimePickerModal
//                   isVisible={isDatePickerVisible.actual}
//                   mode="date"
//                   onConfirm={date =>
//                     handleDateChange(date, 'actual_visit_date')
//                   }
//                   onCancel={() =>
//                     setDatePickerVisibility({
//                       ...isDatePickerVisible,
//                       actual: false,
//                     })
//                   }
//                 />
//               </View>
//             </View>
//             <View style={styles.column}>
//               <View style={styles.mb3}>
//                 <Text style={styles.label}>Actual Time of Visit</Text>
//                 <Dropdown
//                   style={[
//                     styles.dropdown,
//                     styles.me2,
//                     isTimeFocus && { borderColor: 'blue' },
//                     errors.actual_visit_time && styles.errorBorder,
//                   ]}
//                   placeholderStyle={styles.placeholderStyle}
//                   selectedTextStyle={styles.selectedTextStyle}
//                   itemTextStyle={styles.itemTextStyle}
//                   inputSearchStyle={styles.inputSearchStyle}
//                   data={timeOptions}
//                   search
//                   maxHeight={300}
//                   labelField="label"
//                   valueField="value"
//                   placeholder="Select time"
//                   searchPlaceholder="Search..."
//                   keyboardType="phone-pad"
//                   value={
//                     formData.actual_visit_time
//                       ? timeOptions.find(
//                           item =>
//                             item.value ===
//                             moment(formData.actual_visit_time, 'HH:mm').format(
//                               'hh:mm A',
//                             ),
//                         )
//                       : null
//                   }
//                   onFocus={() => setIsTimeFocus(true)}
//                   onBlur={() => setIsTimeFocus(false)}
//                   onChange={item => {
//                     const timeValue = moment(item.value, 'hh:mm A').format(
//                       'HH:mm',
//                     );
//                     setFormData({
//                       ...formData,
//                       actual_visit_time: timeValue,
//                     });
//                     setIsTimeFocus(false);
//                   }}
//                 />
//               </View>
//             </View>
//           </View>

//           <CustomTextInput
//             label="Customer Feedback"
//             value={formData.customer_feedback}
//             onChangeText={value => handleChange('customer_feedback', value)}
//             placeholder="Enter feedback..."
//             multiline={true}
//             numberOfLines={4}
//             style={styles.fieldContainer}
//             labelStyle={styles.label}
//             inputStyle={[styles.input, styles.textArea]}
//           />
//         </>
//       )}
//       <View style={styles.buttonContainer}>
//         <View>
//           <Button title="Submit" onPress={handleSubmit} />
//         </View>
//       </View>
//       {/* </KeyboardSafeView> */}
//     </KeyboardSafeViewRNKC>
//   );
// };

// export default VisitForm;

import React, { useEffect, useState, useContext, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Modal,
  FlatList,
  TouchableWithoutFeedback,
} from 'react-native';
import { AuthContext } from '../../AuthContext';
import {
  findBranchByClientId,
  getAllClients,
  getClients,
  getEmployees,
  getVisitorById,
} from '../utils/api';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import { theme, whiteBackground } from '../../theme';
import { useFocusEffect } from '@react-navigation/native';
import CustomTextInput from './CustomTextInput';
import styles from '../pages/visit/VisitFormStyle';
import KeyboardSafeViewRNKC from './KeyboardSafeViewRNKC';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

// Custom Dropdown Component
const CustomDropdown = ({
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

  const handleSelect = item => {
    onSelect(item);
    setIsOpen(false);
    setSearchQuery('');
  };

  const handleClose = () => {
    setIsOpen(false);
    setSearchQuery('');
  };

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
                        <MaterialIcons name="check" size={18} color="#395fcf" />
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
};

const VisitForm = ({
  onSubmit,
  onCancel = null,
  visitId = null,
  isEditMode = false,
  resetForm = null,
  onResetComplete = null,
}) => {
  const [branches, setBranches] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [isDatePickerVisible, setDatePickerVisibility] = useState({
    actual: false,
    scheduled: false,
  });
  const [isLoading, setIsLoading] = useState(false);

  const initialFormData = {
    reason_for_visit: '',
    schedule_visit_date: '',
    schedule_visit_time: '',
    client_id: '',
    branch_id: '',
    customer_name: '',
    customer_email: '',
    customer_mobile: '',
    visited_by: '',
    actual_visit_date: '',
    actual_visit_time: '',
    details_for_visit: '',
    customer_feedback: '',
    visit_status: '',
    lat: '',
    lng: '',
    google_map: '',
  };

  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});

  // Time options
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

  // Fetch data for edit mode
  const fetchVisitData = async () => {
    if (!visitId || !isEditMode) return;

    setIsLoading(true);
    try {
      const response = await getVisitorById(visitId);
      const visitData = response.data;

      console.log('Fetched visit data for editing:', visitData);

      setFormData({
        reason_for_visit: visitData?.reason_for_visit || '',
        schedule_visit_date: visitData?.schedule_visit_date
          ? moment(visitData?.schedule_visit_date).format('YYYY-MM-DD')
          : '',
        schedule_visit_time: visitData?.schedule_visit_time
          ? moment(visitData?.schedule_visit_time, 'HH:mm A').format('HH:mm')
          : '',
        client_id: visitData?.client_id || '',
        branch_id: visitData?.branch_id || '',
        customer_name: visitData?.customer_name || '',
        customer_email: visitData?.customer_email || '',
        customer_mobile: visitData?.customer_mobile || '',
        visited_by: visitData?.visited_by || '',
        actual_visit_date: visitData?.actual_visit_date
          ? moment(visitData?.actual_visit_date).format('YYYY-MM-DD')
          : '',
        actual_visit_time: visitData?.actual_visit_time
          ? moment(visitData?.actual_visit_time, 'HH:mm A').format('HH:mm')
          : '',
        details_for_visit: visitData?.details_for_visit || '',
        customer_feedback: visitData?.customer_feedback || '',
        visit_status: visitData?.visit_status || '',
        lat: visitData?.lat || '',
        lng: visitData?.lng || '',
        google_map: visitData?.google_map || '',
      });

      // Fetch branches for the client if client_id exists
      if (visitData?.client_id) {
        await fetchBranchesForCompany(visitData.client_id);
      }
    } catch (error) {
      console.error('Error fetching visit data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Reset form when resetForm prop changes
  useEffect(() => {
    console.log('resetForm prop changed:', resetForm);
    if (resetForm) {
      console.log('Resetting form data...');
      setFormData(initialFormData);
      setErrors({});
      setBranches([]);
      setDatePickerVisibility({ actual: false, scheduled: false });

      if (onResetComplete) {
        console.log('Calling onResetComplete');
        onResetComplete();
      }
    }
  }, [resetForm]);
  // useEffect(() => {
  //   if (resetForm) {
  //     setFormData(initialFormData);
  //     setErrors({});
  //     setBranches([]);
  //     setDatePickerVisibility({ actual: false, scheduled: false });

  //     if (onResetComplete) {
  //       onResetComplete();
  //     }
  //   }
  // }, [resetForm]);

  // Fetch data for edit mode on component mount
  useEffect(() => {
    if (isEditMode && visitId) {
      fetchVisitData();
    }
  }, [isEditMode, visitId]);

  const mobileNumberRegex = /^\d{10}$/;

  const validate = () => {
    let tempErrors = {};
    let isValid = true;

    const requiredFields = [
      { name: 'reason_for_visit', label: 'Reason for Visit' },
      { name: 'schedule_visit_date', label: 'Schedule Date' },
      { name: 'schedule_visit_time', label: 'Schedule Time' },
      { name: 'client_id', label: 'Client' },
      { name: 'branch_id', label: 'Branch' },
      { name: 'customer_name', label: 'Customer Name' },
      { name: 'customer_mobile', label: 'Mobile number' },
    ];

    requiredFields.forEach(field => {
      if (!formData[field.name]) {
        isValid = false;
        tempErrors[field.name] = `${field.label} is required`;
      }
    });

    if (
      formData.customer_mobile &&
      !mobileNumberRegex.test(formData.customer_mobile)
    ) {
      isValid = false;
      tempErrors['customer_mobile'] = 'Mobile number must be exactly 10 digits';
    }

    // Email validation only if email is present
    if (formData.customer_email && formData.customer_email.trim() !== '') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.customer_email)) {
        isValid = false;
        tempErrors['customer_email'] = 'Invalid email format';
      }
    }

    setErrors(tempErrors);
    return isValid;
  };

  useEffect(() => {
    // Fetch companies and employees on component mount
    fetchData();
    fetchEmployees();

    // If in edit mode and we have client_id in formData, fetch branches
    if (isEditMode && formData.client_id) {
      fetchBranchesForCompany(formData.client_id);
    }
  }, []);

  // Additional useEffect to handle client_id changes during edit mode
  useEffect(() => {
    if (isEditMode && formData.client_id) {
      fetchBranchesForCompany(formData.client_id);
    }
  }, [formData.client_id, isEditMode]);

  const fetchData = async () => {
    try {
      const response = await getAllClients();
      setCompanies(response?.data);
    } catch (error) {
      console.error('Error fetching clients data:', error);
    }
  };

  const fetchBranchesForCompany = async companyId => {
    try {
      const response = await findBranchByClientId(companyId);
      setBranches(response?.data?.data);
    } catch (error) {
      console.error('Failed to load branches for the selected Client.');
    }
  };

  const fetchEmployees = async () => {
    try {
      const response = await getEmployees();
      setEmployees(response?.data);
    } catch (error) {
      console.error('Error fetching employees data:', error);
    }
  };

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));

    if (name === 'client_id') {
      setFormData(prev => ({ ...prev, branch_id: '' }));
      fetchBranchesForCompany(value);
    }
  };

  const handleSubmit = () => {
    if (validate()) {
      onSubmit(formData);
    }
  };

  // Improved handleDateChange function
  const handleDateChange = (selectedDate, fieldName) => {
    // Always close the picker first to avoid race conditions
    setDatePickerVisibility({
      scheduled: false,
      actual: false,
    });

    // Only proceed if a date was selected (not cancelled)
    if (selectedDate) {
      // More reliable date formatting using moment
      const formattedDate = moment(selectedDate).format('YYYY-MM-DD');

      // Update form data
      setFormData(prev => ({
        ...prev,
        [fieldName]: formattedDate,
      }));
    }
  };

  const toggleDatePicker = fieldName => {
    // Close any open pickers first
    setDatePickerVisibility({
      scheduled: fieldName === 'schedule_visit_date',
      actual: fieldName === 'actual_visit_date',
    });
  };

  return (
    <KeyboardSafeViewRNKC style={styles.container}>
      {/* Reason for Visit */}
      <CustomDropdown
        label="Reason for Visit"
        options={[
          { label: 'Meeting', value: 'Meeting' },
          { label: 'Sales Visit', value: 'Sales Visit' },
          { label: 'Service Inquiry', value: 'Service Inquiry' },
          { label: 'Courtesy Visit', value: 'Courtesy Visit' },
        ]}
        value={formData.reason_for_visit}
        onSelect={item => handleChange('reason_for_visit', item.value)}
        placeholder="Select Reason"
        searchable={true}
        error={errors.reason_for_visit}
        required={true}
      />

      {/* Scheduled Date of Visit */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Scheduled Date of Visit</Text>
        <TouchableOpacity
          onPress={() => toggleDatePicker('schedule_visit_date')}
          style={[
            styles.input,
            styles.me2,
            errors.schedule_visit_date && {
              borderWidth: 1,
              borderColor: 'red',
            },
          ]}
        >
          <Text
            style={{ color: formData.schedule_visit_date ? '#000' : '#999' }}
          >
            {formData.schedule_visit_date || 'YYYY-MM-DD'}
          </Text>
        </TouchableOpacity>

        <DateTimePickerModal
          isVisible={isDatePickerVisible.scheduled}
          mode="date"
          onConfirm={date => handleDateChange(date, 'schedule_visit_date')}
          onCancel={() =>
            setDatePickerVisibility({ scheduled: false, actual: false })
          }
          minimumDate={new Date()} // Optional: restrict to future dates
        />

        {errors.schedule_visit_date && (
          <Text style={styles.errorText}>{errors.schedule_visit_date}</Text>
        )}
      </View>

      {/* Scheduled Time of Visit */}
      <CustomDropdown
        label="Scheduled Time of Visit"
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
        onSelect={item => {
          const timeValue = moment(item.value, 'hh:mm A').format('HH:mm');
          handleChange('schedule_visit_time', timeValue);
        }}
        placeholder="Select time"
        searchable={true}
        error={errors.schedule_visit_time}
        required={true}
      />

      {/* Clients */}
      <CustomDropdown
        label="Clients"
        options={companies.map(company => ({
          label: company.company_name,
          value: company.client_id,
        }))}
        value={formData.client_id}
        onSelect={item => handleChange('client_id', item.value)}
        placeholder="Select Client"
        searchable={true}
        error={errors.client_id}
        required={true}
      />

      {/* Branch */}
      <CustomDropdown
        label="Branch"
        options={branches.map(branch => ({
          label: branch.branch_name,
          value: branch.branch_id,
        }))}
        value={formData.branch_id}
        onSelect={item => handleChange('branch_id', item.value)}
        placeholder="Select Branch"
        searchable={true}
        error={errors.branch_id}
        required={true}
      />

      <CustomTextInput
        label="Customer Name"
        value={formData.customer_name}
        onChangeText={value => handleChange('customer_name', value)}
        required
        placeholder="Enter name"
        style={styles.fieldContainer}
        labelStyle={styles.label}
        inputStyle={[
          styles.input,
          errors.customer_name && { borderColor: 'red' },
        ]}
        error={errors.customer_name}
        errorStyle={styles.errorText}
      />

      <CustomTextInput
        label="Customer Mobile"
        value={formData.customer_mobile}
        onChangeText={value => handleChange('customer_mobile', value)}
        keyboardType="numeric"
        required
        maxLength={10}
        placeholder="Enter mobile"
        style={styles.fieldContainer}
        labelStyle={styles.label}
        inputStyle={[
          styles.input,
          errors.customer_mobile && { borderColor: 'red' },
        ]}
        error={errors.customer_mobile}
        errorStyle={styles.errorText}
      />

      <CustomTextInput
        label="Customer Email"
        value={formData.customer_email}
        onChangeText={value => handleChange('customer_email', value)}
        placeholder="Enter email"
        style={styles.fieldContainer}
        labelStyle={styles.label}
        inputStyle={styles.input}
        error={errors.customer_email}
        errorStyle={styles.errorText}
      />

      <CustomTextInput
        label="Details for Visit"
        value={formData.details_for_visit}
        onChangeText={value => handleChange('details_for_visit', value)}
        placeholder="Enter note..."
        multiline={true}
        numberOfLines={4}
        style={styles.fieldContainer}
        labelStyle={styles.label}
        inputStyle={[styles.input, styles.textArea]}
      />

      {/* In Progress Visit Fields */}
      {formData.visit_status == 'In Progress' && (
        <>
          {/* Visited By */}
          <CustomDropdown
            label="Visited By"
            options={[
              { label: 'Select Visitor', value: '' },
              ...employees.map(employee => ({
                label: employee.first_name,
                value: employee.employee_id,
              })),
            ]}
            value={formData.visited_by}
            onSelect={item => handleChange('visited_by', item.value)}
            placeholder="Select visitor"
            searchable={true}
            error={errors.visited_by}
          />

          <View style={styles.row}>
            <View style={styles.column}>
              <View style={styles.mb3}>
                <Text style={styles.label}>Actual Date of Visit</Text>
                <TouchableOpacity
                  onPress={() => toggleDatePicker('actual_visit_date')}
                  style={[styles.input, styles.me2]}
                >
                  <Text
                    style={{
                      color: formData.actual_visit_date ? '#000' : '#999',
                    }}
                  >
                    {formData.actual_visit_date || 'YYYY-MM-DD'}
                  </Text>
                </TouchableOpacity>
                {/* Date picker modal for Actual Date */}
                <DateTimePickerModal
                  isVisible={isDatePickerVisible.actual}
                  mode="date"
                  onConfirm={date =>
                    handleDateChange(date, 'actual_visit_date')
                  }
                  onCancel={() =>
                    setDatePickerVisibility({
                      ...isDatePickerVisible,
                      actual: false,
                    })
                  }
                />
              </View>
            </View>
            <View style={styles.column}>
              <View style={styles.mb3}>
                <Text style={styles.label}>Actual Time of Visit</Text>
                <CustomDropdown
                  options={timeOptions}
                  value={
                    formData.actual_visit_time
                      ? timeOptions.find(
                          item =>
                            item.value ===
                            moment(formData.actual_visit_time, 'HH:mm').format(
                              'hh:mm A',
                            ),
                        )?.value
                      : ''
                  }
                  onSelect={item => {
                    const timeValue = moment(item.value, 'hh:mm A').format(
                      'HH:mm',
                    );
                    handleChange('actual_visit_time', timeValue);
                  }}
                  placeholder="Select time"
                  searchable={true}
                  error={errors.actual_visit_time}
                />
              </View>
            </View>
          </View>

          <CustomTextInput
            label="Customer Feedback"
            value={formData.customer_feedback}
            onChangeText={value => handleChange('customer_feedback', value)}
            placeholder="Enter feedback..."
            multiline={true}
            numberOfLines={4}
            style={styles.fieldContainer}
            labelStyle={styles.label}
            inputStyle={[styles.input, styles.textArea]}
          />
        </>
      )}

      <View style={styles.buttonContainer}>
        <View>
          <Button title="Submit" onPress={handleSubmit} />
        </View>
      </View>
    </KeyboardSafeViewRNKC>
  );
};

export default VisitForm;

// import React, { useEffect, useState, useContext } from 'react';
// import {
//   View,
//   Text,
//   Button,
//   TouchableOpacity,
//   ScrollView,
//   ActivityIndicator,
// } from 'react-native';
// import { AuthContext } from '../../AuthContext';
// import {
//   findBranchByClientId,
//   getClients,
//   getEmployees,
//   getOrganizations,
//   findContactsByBranchId,
//   getQuotationById,
//   getAllClients,
// } from '../utils/api';
// import DateTimePickerModal from 'react-native-modal-datetime-picker';
// import moment from 'moment';
// import styles from '../pages/quotation/QuotationFormStyles';
// import { convertEmptyStringsToNull } from '../utils/common';
// import CustomDropdown from './CustomDropdown';
// import CustomTextInput from './CustomTextInput';
// import KeyboardSafeViewRNKC from './KeyboardSafeViewRNKC';

// const QuotationForm = ({
//   onSubmit,
//   onCancel = null,
//   quotationId = null,
//   isEditMode = false,
//   resetForm = null,
//   onResetComplete = null,
//   initialValues = null, // <-- new prop
//   refreshQuotation = null,
// }) => {
//   const [branches, setBranches] = useState([]);
//   const [companies, setCompanies] = useState([]);
//   const [employees, setEmployees] = useState([]);
//   const [contacts, setContacts] = useState([]);
//   const [organizations, setOrganizations] = useState([]);
//   const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const { user } = useContext(AuthContext);

//   const fetchOrganizations = async () => {
//     try {
//       const response = await getOrganizations();
//       const allowedOrganizations = Array.isArray(user?.user?.organizations)
//         ? user?.user?.organizations
//         : [];
//       const filteredOrganizations = response.data.filter(org =>
//         allowedOrganizations.includes(org.organization_id),
//       );
//       setOrganizations(filteredOrganizations);
//     } catch (error) {
//       console.error('Error fetching organization:', error);
//     }
//   };

//   const fetchClients = async () => {
//     try {
//       const response = await getAllClients();
//       setCompanies(response?.data);
//     } catch (error) {
//       console.error('Error fetching clients data:', error);
//     }
//   };

//   const fetchBranches = async companyId => {
//     try {
//       const response = await findBranchByClientId(companyId);
//       const br = response?.data?.data ?? [];
//       setBranches(br);
//       return br;
//     } catch (error) {
//       console.error('Failed to load branches for the selected Client.', error);
//       setBranches([]);
//       return [];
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

//   const fetchContacts = async branch_id => {
//     try {
//       const response = await findContactsByBranchId(branch_id);
//       const ct = response?.data?.data ?? [];
//       setContacts(ct);
//       return ct;
//     } catch (error) {
//       console.error('Failed to load contacts data.', error);
//       setContacts([]);
//       return [];
//     }
//   };

//   const initialFormData = {
//     client_id: '',
//     branch_id: '',
//     contact_id: '',
//     quotation_name: '',
//     quotation_date: '',
//     quotation_validity: '',
//     quotation_delivery: '',
//     transportation: '',
//     reference_no: '',
//     employee_id: '',
//     notes: '',
//     status: '',
//     reason_of_reject: '',
//     organization_id: '',
//   };

//   const [formData, setFormData] = useState(initialFormData);
//   const [errors, setErrors] = useState({});
//   const integerRegex = /^\d+$/;

//   useEffect(() => {
//     if (isEditMode && initialValues) {
//       // use async IIFE to await dependent list loads
//       (async () => {
//         // populate simple fields first (safe)
//         setFormData(prev => ({
//           ...prev,
//           client_id: initialValues.client_id ?? '',
//           quotation_name: initialValues.quotation_name ?? '',
//           quotation_date: initialValues.quotation_date
//             ? moment(initialValues.quotation_date).format('YYYY-MM-DD')
//             : '',
//           quotation_validity:
//             initialValues.quotation_validity?.toString() ?? '',
//           quotation_delivery:
//             initialValues.quotation_delivery?.toString() ?? '',
//           transportation: initialValues.transportation ?? '',
//           reference_no: initialValues.reference_no ?? '',
//           employee_id: initialValues.employee_id ?? '',
//           notes: initialValues.notes ?? '',
//           status: initialValues.status ?? '',
//           reason_of_reject: initialValues.reason_of_reject ?? '',
//           organization_id: initialValues.organization_id ?? '',
//           // branch_id and contact_id intentionally left until lists are loaded
//           branch_id: '',
//           contact_id: '',
//         }));

//         // If we have client_id, fetch branches and then set branch_id (if present)
//         if (initialValues.client_id) {
//           const br = await fetchBranches(initialValues.client_id);
//           // only set branch if the returned list contains it (safe)
//           if (
//             initialValues.branch_id &&
//             br.some(b => b.branch_id === initialValues.branch_id)
//           ) {
//             setFormData(prev => ({
//               ...prev,
//               branch_id: initialValues.branch_id,
//             }));
//           } else {
//             // still set it (some drop-down components show label even if not in list)
//             setFormData(prev => ({
//               ...prev,
//               branch_id: initialValues.branch_id ?? '',
//             }));
//           }
//         }

//         // If branch_id present, fetch contacts and then set contact_id
//         if (initialValues.branch_id) {
//           const ct = await fetchContacts(initialValues.branch_id);
//           if (
//             initialValues.contact_id &&
//             ct.some(c => c.contact_id === initialValues.contact_id)
//           ) {
//             setFormData(prev => ({
//               ...prev,
//               contact_id: initialValues.contact_id,
//             }));
//           } else {
//             setFormData(prev => ({
//               ...prev,
//               contact_id: initialValues.contact_id ?? '',
//             }));
//           }
//         }
//       })();
//     }
//   }, [isEditMode, initialValues]);

//   useEffect(() => {
//     if (resetForm) {
//       setFormData(initialFormData);
//       setErrors({});
//       setBranches([]);
//       setContacts([]);

//       if (onResetComplete) {
//         onResetComplete();
//       }
//     }
//   }, [resetForm, onResetComplete]);

//   // Fetch initial data on component mount
//   useEffect(() => {
//     const initializeData = async () => {
//       await fetchClients();
//       await fetchEmployees();
//       await fetchOrganizations();
//     };

//     initializeData();
//   }, [isEditMode, quotationId]);

//   // Fetch branches when client_id changes
//   useEffect(() => {
//     if (formData.client_id) {
//       fetchBranches(formData.client_id);
//     } else {
//       setBranches([]);
//       setFormData(prev => ({ ...prev, branch_id: '', contact_id: '' }));
//     }
//   }, [formData.client_id]);

//   // Fetch contacts when branch_id changes
//   useEffect(() => {
//     if (formData.branch_id) {
//       fetchContacts(formData.branch_id);
//     } else {
//       setContacts([]);
//       setFormData(prev => ({ ...prev, contact_id: '' }));
//     }
//   }, [formData.branch_id]);

//   const handleChange = (name, value) => {
//     setFormData(prev => ({ ...prev, [name]: value }));
//     setErrors(prev => ({ ...prev, [name]: '' }));
//   };

//   const validate = () => {
//     let tempErrors = {};
//     let isValid = true;

//     const requiredFields = [
//       { name: 'client_id', label: 'Client' },
//       { name: 'branch_id', label: 'Branch' },
//       { name: 'contact_id', label: 'Contact' },
//       { name: 'quotation_name', label: 'Quotation Name' },
//       { name: 'quotation_date', label: 'Quotation Date' },
//       { name: 'organization_id', label: 'Organization' },
//       { name: 'employee_id', label: 'Employee' },
//     ];

//     requiredFields.forEach(field => {
//       if (!formData[field.name] || formData[field.name] === 'Invalid date') {
//         isValid = false;
//         tempErrors[field.name] = `${field.label} is required`;
//       }
//     });

//     if (
//       formData?.quotation_validity &&
//       !integerRegex.test(formData?.quotation_validity)
//     ) {
//       isValid = false;
//       tempErrors['quotation_validity'] =
//         'Quotation Validity must be an integer';
//     }

//     if (
//       formData?.quotation_delivery &&
//       !integerRegex.test(formData?.quotation_delivery)
//     ) {
//       isValid = false;
//       tempErrors['quotation_delivery'] = 'Delivery Time must be an integer';
//     }

//     setErrors(tempErrors);
//     return isValid;
//   };

//   // Modified handleSubmit
//   const handleSubmit = () => {
//     if (validate()) {
//       const cleanedData = convertEmptyStringsToNull(formData);
//       onSubmit(cleanedData);
//     }
//   };

//   const showDatePicker = () => {
//     setDatePickerVisibility(true);
//   };

//   const handleDateChange = selectedDate => {
//     // selectedDate is a JS Date instance from DateTimePickerModal
//     setDatePickerVisibility(false);

//     if (!selectedDate) {
//       // user dismissed — leave value unchanged
//       return;
//     }

//     // store as YYYY-MM-DD (server friendly) in formData
//     const formattedDate = moment(selectedDate).format('YYYY-MM-DD');
//     handleChange('quotation_date', formattedDate);
//   };

//   const formatDisplayDate = dateString => {
//     if (!dateString) return 'dd/mm/yyyy';
//     const mm = moment(dateString, 'YYYY-MM-DD');
//     return mm.isValid() ? mm.format('DD/MM/YYYY') : 'dd/mm/yyyy';
//   };

//   if (isEditMode && !initialValues) return <ActivityIndicator />;

//   return (
//     <KeyboardSafeViewRNKC style={styles.container}>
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

//       <CustomDropdown
//         label="Contact"
//         required={true}
//         data={[
//           ...contacts.map(contact => ({
//             label: contact.name,
//             value: contact.contact_id,
//           })),
//         ]}
//         value={formData.contact_id}
//         onChange={item => handleChange('contact_id', item.value)}
//         placeholder="Select Contact"
//         searchPlaceholder="Search contact..."
//         search={true}
//         placeholderStyle={styles.placeholderStyle}
//         selectedTextStyle={styles.selectedTextStyle}
//         inputSearchStyle={styles.inputSearchStyle}
//         itemTextStyle={styles.itemTextStyle}
//         error={errors.contact_id}
//       />

//       <CustomDropdown
//         label="Organization"
//         required={true}
//         data={[
//           ...organizations.map(org => ({
//             label: org.organization_name + ' - ' + org.branch_name,
//             value: org.organization_id,
//           })),
//         ]}
//         value={formData.organization_id}
//         onChange={item => handleChange('organization_id', item.value)}
//         placeholder="Select Organization"
//         searchPlaceholder="Search organization..."
//         search={true}
//         placeholderStyle={styles.placeholderStyle}
//         selectedTextStyle={styles.selectedTextStyle}
//         inputSearchStyle={styles.inputSearchStyle}
//         itemTextStyle={styles.itemTextStyle}
//         error={errors.organization_id}
//         disable={isEditMode}
//       />

//       <CustomDropdown
//         label="Employee"
//         required={true}
//         data={[
//           ...employees.map(emp => ({
//             label: emp.first_name + ' ' + emp.last_name,
//             value: emp.employee_id,
//           })),
//         ]}
//         value={formData.employee_id}
//         onChange={item => handleChange('employee_id', item.value)}
//         placeholder="Select Employee"
//         searchPlaceholder="Search employee..."
//         search={true}
//         placeholderStyle={styles.placeholderStyle}
//         selectedTextStyle={styles.selectedTextStyle}
//         inputSearchStyle={styles.inputSearchStyle}
//         itemTextStyle={styles.itemTextStyle}
//         error={errors.employee_id}
//       />

//       {/* Quotation Date Field with proper date handling */}
//       <View style={styles.fieldContainer}>
//         <Text style={[styles.label, { color: '#333' }]}>Quotation Date</Text>
//         <TouchableOpacity
//           onPress={showDatePicker}
//           style={[
//             styles.input,
//             styles.me2,
//             errors.quotation_date && { borderWidth: 1, borderColor: 'red' },
//           ]}
//           activeOpacity={0.7}
//         >
//           <Text style={{ color: formData.quotation_date ? '#000' : '#999' }}>
//             {formatDisplayDate(formData.quotation_date)}
//           </Text>
//         </TouchableOpacity>

//         <DateTimePickerModal
//           isVisible={isDatePickerVisible}
//           mode="date"
//           // onConfirm={date => handleDateChange(date, 'quotation_date')}
//           onConfirm={handleDateChange}
//           onCancel={() => setDatePickerVisibility(false)}
//           minimumDate={new Date()}
//           timeZoneOffsetInMinutes={0}
//           display={Platform.OS === 'ios' ? 'spinner' : 'calendar'}
//           textColor="#333"
//         />

//         {errors.quotation_date && (
//           <Text style={styles.errorText}>{errors.quotation_date}</Text>
//         )}
//       </View>

//       <CustomTextInput
//         label="Quotation Name"
//         value={formData.quotation_name}
//         onChangeText={value => handleChange('quotation_name', value)}
//         required
//         placeholder="Enter quotation name"
//         style={styles.fieldContainer}
//         labelStyle={styles.label}
//         inputStyle={[
//           styles.input,
//           errors.quotation_name && { borderColor: 'red' },
//         ]}
//         error={errors.quotation_name}
//         errorStyle={styles.errorText}
//       />

//       <CustomTextInput
//         label="Quotation Validity (in days)"
//         value={formData.quotation_validity}
//         onChangeText={value => handleChange('quotation_validity', value)}
//         placeholder="Enter validity"
//         style={styles.fieldContainer}
//         labelStyle={styles.label}
//         inputStyle={[
//           styles.input,
//           errors.quotation_validity && { borderColor: 'red' },
//         ]}
//         error={errors.quotation_validity}
//         errorStyle={styles.errorText}
//         keyboardType="phone-pad"
//       />

//       <CustomTextInput
//         label="Delivery Time (in days)"
//         value={formData.quotation_delivery}
//         onChangeText={value => handleChange('quotation_delivery', value)}
//         placeholder="Enter validity"
//         style={styles.fieldContainer}
//         labelStyle={styles.label}
//         inputStyle={[
//           styles.input,
//           errors.quotation_delivery && { borderColor: 'red' },
//         ]}
//         error={errors.quotation_delivery}
//         errorStyle={styles.errorText}
//         keyboardType="phone-pad"
//       />

//       <CustomTextInput
//         label="Transportation"
//         value={formData.transportation}
//         onChangeText={value => handleChange('transportation', value)}
//         placeholder="Enter transportation"
//         style={styles.fieldContainer}
//         labelStyle={styles.label}
//         inputStyle={styles.input}
//       />

//       <CustomTextInput
//         label="Reference No"
//         value={formData.reference_no}
//         onChangeText={value => handleChange('reference_no', value)}
//         placeholder="Enter reference no"
//         style={styles.fieldContainer}
//         labelStyle={styles.label}
//         inputStyle={styles.input}
//       />

//       <CustomTextInput
//         label="Notes"
//         value={formData.notes}
//         onChangeText={value => handleChange('notes', value)}
//         placeholder="Enter reference no"
//         style={styles.fieldContainer}
//         labelStyle={styles.label}
//         inputStyle={[styles.input, styles.textArea]}
//         multiline={true}
//         numberOfLines={4}
//       />

//       <View style={styles.buttonContainer}>
//         <View>
//           <Button
//             title={isEditMode ? 'Update' : 'Submit'}
//             onPress={handleSubmit}
//           />
//         </View>
//       </View>
//     </KeyboardSafeViewRNKC>
//   );
// };

// export default QuotationForm;

import React, { useEffect, useState, useContext, useCallback } from 'react';
import {
  View,
  Text,
  Button,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Modal,
  FlatList,
  TextInput,
  TouchableWithoutFeedback,
} from 'react-native';
import { AuthContext } from '../../AuthContext';
import {
  findBranchByClientId,
  getClients,
  getEmployees,
  getOrganizations,
  findContactsByBranchId,
  getQuotationById,
  getAllClients,
} from '../utils/api';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import styles from '../pages/quotation/QuotationFormStyles';
import { convertEmptyStringsToNull } from '../utils/common';
import CustomTextInput from './CustomTextInput';
import KeyboardSafeViewRNKC from './KeyboardSafeViewRNKC';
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
    disabled = false,
  }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLabel, setSelectedLabel] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredOptions, setFilteredOptions] = useState(options);

    useEffect(() => {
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

    const handleOpen = useCallback(() => {
      if (!disabled) {
        setIsOpen(true);
      }
    }, [disabled]);

    return (
      <View style={styles.dropdownContainer}>
        <View style={{ flexDirection: 'row' }}>
          <Text style={styles.label}>{label}</Text>
          {required && <Text style={[styles.label, { color: 'red' }]}> *</Text>}
        </View>
        <TouchableOpacity
          style={[
            styles.dropdown,
            error && { borderColor: 'red' },
            disabled && { backgroundColor: '#f5f5f5' },
          ]}
          onPress={handleOpen}
          activeOpacity={disabled ? 1 : 0.7}
          disabled={disabled}
        >
          <Text
            style={[
              selectedLabel ? styles.dropdownText : styles.dropdownPlaceholder,
              disabled && { color: '#666' },
            ]}
            numberOfLines={1}
          >
            {selectedLabel || placeholder}
          </Text>
          <MaterialIcons
            name={isOpen ? 'arrow-drop-up' : 'arrow-drop-down'}
            size={24}
            color={disabled ? '#999' : '#666'}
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

const QuotationForm = ({
  onSubmit,
  onCancel = null,
  quotationId = null,
  isEditMode = false,
  resetForm = null,
  onResetComplete = null,
  initialValues = null,
  refreshQuotation = null,
}) => {
  const [branches, setBranches] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [organizations, setOrganizations] = useState([]);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useContext(AuthContext);

  const fetchOrganizations = async () => {
    try {
      const response = await getOrganizations();
      const allowedOrganizations = Array.isArray(user?.user?.organizations)
        ? user?.user?.organizations
        : [];
      const filteredOrganizations = response.data.filter(org =>
        allowedOrganizations.includes(org.organization_id),
      );
      setOrganizations(filteredOrganizations);
    } catch (error) {
      console.error('Error fetching organization:', error);
    }
  };

  const fetchClients = async () => {
    try {
      const response = await getAllClients();
      setCompanies(response?.data);
    } catch (error) {
      console.error('Error fetching clients data:', error);
    }
  };

  const fetchBranches = async companyId => {
    try {
      const response = await findBranchByClientId(companyId);
      const br = response?.data?.data ?? [];
      setBranches(br);
      return br;
    } catch (error) {
      console.error('Failed to load branches for the selected Client.', error);
      setBranches([]);
      return [];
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

  const fetchContacts = async branch_id => {
    try {
      const response = await findContactsByBranchId(branch_id);
      const ct = response?.data?.data ?? [];
      setContacts(ct);
      return ct;
    } catch (error) {
      console.error('Failed to load contacts data.', error);
      setContacts([]);
      return [];
    }
  };

  const initialFormData = {
    client_id: '',
    branch_id: '',
    contact_id: '',
    quotation_name: '',
    quotation_date: '',
    quotation_validity: '',
    quotation_delivery: '',
    transportation: '',
    reference_no: '',
    employee_id: '',
    notes: '',
    status: '',
    reason_of_reject: '',
    organization_id: '',
  };

  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const integerRegex = /^\d+$/;

  useEffect(() => {
    if (isEditMode && initialValues) {
      (async () => {
        setFormData(prev => ({
          ...prev,
          client_id: initialValues.client_id ?? '',
          quotation_name: initialValues.quotation_name ?? '',
          quotation_date: initialValues.quotation_date
            ? moment(initialValues.quotation_date).format('YYYY-MM-DD')
            : '',
          quotation_validity:
            initialValues.quotation_validity?.toString() ?? '',
          quotation_delivery:
            initialValues.quotation_delivery?.toString() ?? '',
          transportation: initialValues.transportation ?? '',
          reference_no: initialValues.reference_no ?? '',
          employee_id: initialValues.employee_id ?? '',
          notes: initialValues.notes ?? '',
          status: initialValues.status ?? '',
          reason_of_reject: initialValues.reason_of_reject ?? '',
          organization_id: initialValues.organization_id ?? '',
          branch_id: '',
          contact_id: '',
        }));

        if (initialValues.client_id) {
          const br = await fetchBranches(initialValues.client_id);
          if (
            initialValues.branch_id &&
            br.some(b => b.branch_id === initialValues.branch_id)
          ) {
            setFormData(prev => ({
              ...prev,
              branch_id: initialValues.branch_id,
            }));
          } else {
            setFormData(prev => ({
              ...prev,
              branch_id: initialValues.branch_id ?? '',
            }));
          }
        }

        if (initialValues.branch_id) {
          const ct = await fetchContacts(initialValues.branch_id);
          if (
            initialValues.contact_id &&
            ct.some(c => c.contact_id === initialValues.contact_id)
          ) {
            setFormData(prev => ({
              ...prev,
              contact_id: initialValues.contact_id,
            }));
          } else {
            setFormData(prev => ({
              ...prev,
              contact_id: initialValues.contact_id ?? '',
            }));
          }
        }
      })();
    }
  }, [isEditMode, initialValues]);

  useEffect(() => {
    if (resetForm) {
      setFormData(initialFormData);
      setErrors({});
      setBranches([]);
      setContacts([]);

      if (onResetComplete) {
        onResetComplete();
      }
    }
  }, [resetForm, onResetComplete]);

  // Fetch initial data on component mount
  useEffect(() => {
    const initializeData = async () => {
      await fetchClients();
      await fetchEmployees();
      await fetchOrganizations();
    };

    initializeData();
  }, [isEditMode, quotationId]);

  // Fetch branches when client_id changes
  useEffect(() => {
    if (formData.client_id) {
      fetchBranches(formData.client_id);
    } else {
      setBranches([]);
      setFormData(prev => ({ ...prev, branch_id: '', contact_id: '' }));
    }
  }, [formData.client_id]);

  // Fetch contacts when branch_id changes
  useEffect(() => {
    if (formData.branch_id) {
      fetchContacts(formData.branch_id);
    } else {
      setContacts([]);
      setFormData(prev => ({ ...prev, contact_id: '' }));
    }
  }, [formData.branch_id]);

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    let tempErrors = {};
    let isValid = true;

    const requiredFields = [
      { name: 'client_id', label: 'Client' },
      { name: 'branch_id', label: 'Branch' },
      { name: 'contact_id', label: 'Contact' },
      { name: 'quotation_name', label: 'Quotation Name' },
      { name: 'quotation_date', label: 'Quotation Date' },
      { name: 'organization_id', label: 'Organization' },
      { name: 'employee_id', label: 'Employee' },
    ];

    requiredFields.forEach(field => {
      if (!formData[field.name] || formData[field.name] === 'Invalid date') {
        isValid = false;
        tempErrors[field.name] = `${field.label} is required`;
      }
    });

    if (
      formData?.quotation_validity &&
      !integerRegex.test(formData?.quotation_validity)
    ) {
      isValid = false;
      tempErrors['quotation_validity'] =
        'Quotation Validity must be an integer';
    }

    if (
      formData?.quotation_delivery &&
      !integerRegex.test(formData?.quotation_delivery)
    ) {
      isValid = false;
      tempErrors['quotation_delivery'] = 'Delivery Time must be an integer';
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = () => {
    if (validate()) {
      const cleanedData = convertEmptyStringsToNull(formData);
      onSubmit(cleanedData);
    }
  };

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const handleDateChange = selectedDate => {
    setDatePickerVisibility(false);

    if (!selectedDate) {
      return;
    }

    const formattedDate = moment(selectedDate).format('YYYY-MM-DD');
    handleChange('quotation_date', formattedDate);
  };

  const formatDisplayDate = dateString => {
    if (!dateString) return 'dd/mm/yyyy';
    const mm = moment(dateString, 'YYYY-MM-DD');
    return mm.isValid() ? mm.format('DD/MM/YYYY') : 'dd/mm/yyyy';
  };

  if (isEditMode && !initialValues) return <ActivityIndicator />;

  return (
    <KeyboardSafeViewRNKC style={styles.container}>
      {/* Clients Dropdown */}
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

      {/* Branch Dropdown */}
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

      {/* Contact Dropdown */}
      <CustomDropdown
        label="Contact"
        options={contacts.map(contact => ({
          label: contact.name,
          value: contact.contact_id,
        }))}
        value={formData.contact_id}
        onSelect={item => handleChange('contact_id', item.value)}
        placeholder="Select Contact"
        searchable={true}
        error={errors.contact_id}
        required={true}
      />

      {/* Organization Dropdown */}
      <CustomDropdown
        label="Organization"
        options={organizations.map(org => ({
          label: `${org.organization_name} - ${org.branch_name}`,
          value: org.organization_id,
        }))}
        value={formData.organization_id}
        onSelect={item => handleChange('organization_id', item.value)}
        placeholder="Select Organization"
        searchable={true}
        error={errors.organization_id}
        required={true}
        disabled={isEditMode}
      />

      {/* Employee Dropdown */}
      <CustomDropdown
        label="Employee"
        options={employees.map(emp => ({
          label: `${emp.first_name} ${emp.last_name}`,
          value: emp.employee_id,
        }))}
        value={formData.employee_id}
        onSelect={item => handleChange('employee_id', item.value)}
        placeholder="Select Employee"
        searchable={true}
        error={errors.employee_id}
        required={true}
      />

      {/* Quotation Date Field */}
      <View style={styles.fieldContainer}>
        <Text style={[styles.label, { color: '#333' }]}>Quotation Date</Text>
        <TouchableOpacity
          onPress={showDatePicker}
          style={[
            styles.input,
            styles.me2,
            errors.quotation_date && { borderWidth: 1, borderColor: 'red' },
          ]}
          activeOpacity={0.7}
        >
          <Text style={{ color: formData.quotation_date ? '#000' : '#999' }}>
            {formatDisplayDate(formData.quotation_date)}
          </Text>
        </TouchableOpacity>

        <DateTimePickerModal
          isVisible={isDatePickerVisible}
          mode="date"
          onConfirm={handleDateChange}
          onCancel={() => setDatePickerVisibility(false)}
          minimumDate={new Date()}
          timeZoneOffsetInMinutes={0}
        />

        {errors.quotation_date && (
          <Text style={styles.errorText}>{errors.quotation_date}</Text>
        )}
      </View>

      <CustomTextInput
        label="Quotation Name"
        value={formData.quotation_name}
        onChangeText={value => handleChange('quotation_name', value)}
        required
        placeholder="Enter quotation name"
        style={styles.fieldContainer}
        labelStyle={styles.label}
        inputStyle={[
          styles.input,
          errors.quotation_name && { borderColor: 'red' },
        ]}
        error={errors.quotation_name}
        errorStyle={styles.errorText}
      />

      <CustomTextInput
        label="Quotation Validity (in days)"
        value={formData.quotation_validity}
        onChangeText={value => handleChange('quotation_validity', value)}
        placeholder="Enter validity"
        style={styles.fieldContainer}
        labelStyle={styles.label}
        inputStyle={[
          styles.input,
          errors.quotation_validity && { borderColor: 'red' },
        ]}
        error={errors.quotation_validity}
        errorStyle={styles.errorText}
        keyboardType="phone-pad"
      />

      <CustomTextInput
        label="Delivery Time (in days)"
        value={formData.quotation_delivery}
        onChangeText={value => handleChange('quotation_delivery', value)}
        placeholder="Enter validity"
        style={styles.fieldContainer}
        labelStyle={styles.label}
        inputStyle={[
          styles.input,
          errors.quotation_delivery && { borderColor: 'red' },
        ]}
        error={errors.quotation_delivery}
        errorStyle={styles.errorText}
        keyboardType="phone-pad"
      />

      <CustomTextInput
        label="Transportation"
        value={formData.transportation}
        onChangeText={value => handleChange('transportation', value)}
        placeholder="Enter transportation"
        style={styles.fieldContainer}
        labelStyle={styles.label}
        inputStyle={styles.input}
      />

      <CustomTextInput
        label="Reference No"
        value={formData.reference_no}
        onChangeText={value => handleChange('reference_no', value)}
        placeholder="Enter reference no"
        style={styles.fieldContainer}
        labelStyle={styles.label}
        inputStyle={styles.input}
      />

      <CustomTextInput
        label="Notes"
        value={formData.notes}
        onChangeText={value => handleChange('notes', value)}
        placeholder="Enter reference no"
        style={styles.fieldContainer}
        labelStyle={styles.label}
        inputStyle={[styles.input, styles.textArea]}
        multiline={true}
        numberOfLines={4}
      />

      <View style={styles.buttonContainer}>
        <View>
          <Button
            title={isEditMode ? 'Update' : 'Submit'}
            onPress={handleSubmit}
          />
        </View>
      </View>
    </KeyboardSafeViewRNKC>
  );
};

export default QuotationForm;

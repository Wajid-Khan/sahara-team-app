// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   ScrollView,
//   TouchableOpacity,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Dropdown } from 'react-native-element-dropdown';
// import styles from './ClientFormStyles';
// import CustomTextInput from '../../components/CustomTextInput';
// import KeyboardSafeViewRNKC from '../../components/KeyboardSafeViewRNKC';
// import { whiteBackground } from '../../../theme';

// const ClientForm = ({ onSubmit, onCancel = null, obj, isEditMode = false }) => {
//   // Initial form state
//   const initialFormData = {
//     company_name: '',
//     company_website: '',
//     client_type: '',
//     mobile: '',
//     telephone: '',
//     no_of_employees: null,
//     formed_year: '',
//     note: '',
//   };

//   // Initialize all states
//   const [formData, setFormData] = useState(initialFormData);
//   const [errors, setErrors] = useState({});

//   // Client type options
//   const clientTypeOptions = [
//     { label: 'Dealer', value: 'Dealer' },
//     { label: 'Distributor', value: 'Distributor' },
//     { label: 'End Customer', value: 'End Customer' },
//     { label: 'OEM', value: 'OEM' },
//     { label: 'Projects', value: 'Projects' },
//   ];

//   // Helper function for safer null handling
//   const safeValue = (value, fallback = '') => {
//     return value !== null && value !== undefined ? value : fallback;
//   };

//   // Sync formData when obj changes (for edit mode)
//   useEffect(() => {
//     if (obj) {
//       // Fill form with existing data for edit mode
//       setFormData({
//         company_name: safeValue(obj.company_name),
//         company_website: safeValue(obj.company_website),
//         client_type: safeValue(obj.client_type),
//         mobile: safeValue(obj.mobile),
//         telephone: safeValue(obj.telephone),
//         no_of_employees: safeValue(obj.no_of_employees, null),
//         formed_year: obj.formed_year ? String(obj.formed_year) : '',
//         note: safeValue(obj.note),
//       });
//     } else {
//       // Ensure form is reset for add mode
//       setFormData(initialFormData);
//     }
//     setErrors({});
//   }, [obj]);

//   const mobileNumberRegex = /^\d{10}$/;

//   const validate = () => {
//     let tempErrors = {};
//     let isValid = true;

//     const requiredFields = [
//       { name: 'company_name', label: 'Company Name' },
//       { name: 'mobile', label: 'Mobile Number' },
//       { name: 'client_type', label: 'Client Type' },
//     ];

//     requiredFields.forEach(field => {
//       if (!formData[field.name]) {
//         isValid = false;
//         tempErrors[field.name] = `${field.label} is required`;
//       }
//     });

//     if (formData.mobile && !mobileNumberRegex.test(formData.mobile)) {
//       isValid = false;
//       tempErrors['mobile'] = 'Mobile number must be exactly 10 digits';
//     }

//     if (formData.telephone && !mobileNumberRegex.test(formData.telephone)) {
//       isValid = false;
//       tempErrors['telephone'] = 'Telephone must be exactly 10 digits';
//     }

//     setErrors(tempErrors);
//     return isValid;
//   };

//   const handleChange = (name, value) => {
//     setFormData(prev => ({ ...prev, [name]: value }));
//     setErrors(prev => ({ ...prev, [name]: '' }));
//   };

//   const handleSubmit = () => {
//     if (validate()) {
//       onSubmit(formData);
//     }
//   };

//   return (
//     <KeyboardSafeViewRNKC
//       style={{
//         padding: 16,
//         backgroundColor: whiteBackground,
//       }}
//     >
//       {/* Company Name */}
//       <CustomTextInput
//         label="Company Name"
//         value={formData.company_name}
//         onChangeText={value => handleChange('company_name', value)}
//         placeholder="Enter company name"
//         required
//         error={errors.company_name}
//         style={styles.fieldContainer}
//         inputStyle={[
//           styles.input,
//           errors.company_name && { borderColor: 'red' },
//         ]}
//         labelStyle={styles.label}
//         errorStyle={styles.errorText}
//       />

//       {/* Company Website */}
//       <CustomTextInput
//         label="Company Website"
//         value={formData.company_website}
//         onChangeText={value => handleChange('company_website', value)}
//         placeholder="Enter company website"
//         error={errors.company_website}
//         style={styles.fieldContainer}
//         inputStyle={[
//           styles.input,
//           errors.company_website && { borderColor: 'red' },
//         ]}
//         labelStyle={styles.label}
//       />

//       {/* Client Type */}
//       <View style={styles.fieldContainer}>
//         <View style={{ flexDirection: 'row' }}>
//           <Text style={styles.label}>Client Type</Text>
//           <Text style={[styles.label, { color: 'red' }]}> *</Text>
//         </View>
//         <Dropdown
//           style={[
//             styles.dropdown,
//             errors.client_type && { borderColor: 'red' },
//           ]}
//           data={clientTypeOptions}
//           itemTextStyle={styles.itemTextStyle}
//           selectedTextStyle={styles.selectedTextStyle}
//           inputSearchStyle={styles.inputSearchStyle}
//           placeholderStyle={styles.placeholderStyle}
//           // placeholder="Select Reason"
//           search
//           searchPlaceholder="Search client type..."
//           labelField="label"
//           valueField="value"
//           placeholder="Select Client Type"
//           value={formData.client_type}
//           onChange={item => handleChange('client_type', item.value)}
//         />
//         {errors.client_type && (
//           <Text style={styles.errorText}>{errors.client_type}</Text>
//         )}
//       </View>

//       {/* Mobile */}
//       <CustomTextInput
//         label="Mobile"
//         value={formData.mobile}
//         onChangeText={value => handleChange('mobile', value)}
//         placeholder="Enter mobile number"
//         keyboardType="phone-pad"
//         maxLength={10}
//         required
//         error={errors.mobile}
//         style={styles.fieldContainer}
//         inputStyle={[styles.input, errors.mobile && { borderColor: 'red' }]}
//         labelStyle={styles.label}
//         errorStyle={styles.errorText}
//       />

//       {/* Telephone */}
//       <CustomTextInput
//         label="Telephone"
//         value={formData.telephone}
//         onChangeText={value => handleChange('telephone', value)}
//         placeholder="Enter telephone number"
//         keyboardType="phone-pad"
//         maxLength={10}
//         error={errors.telephone}
//         style={styles.fieldContainer}
//         inputStyle={styles.input}
//         labelStyle={styles.label}
//         errorStyle={styles.errorText}
//       />

//       {/* Number of Employees */}
//       <CustomTextInput
//         label="Number of Employees"
//         value={
//           formData.no_of_employees ? formData.no_of_employees.toString() : ''
//         }
//         onChangeText={value =>
//           handleChange('no_of_employees', value ? parseInt(value) : null)
//         }
//         placeholder="Enter number of employees"
//         keyboardType="numeric"
//         maxLength={10}
//         error={errors.no_of_employees}
//         style={styles.fieldContainer}
//         inputStyle={styles.input}
//         labelStyle={styles.label}
//       />

//       {/* Formed Year */}
//       <CustomTextInput
//         label="Formed Year"
//         value={formData.formed_year}
//         onChangeText={value => handleChange('formed_year', value)}
//         placeholder="Enter formed year"
//         keyboardType="numeric"
//         maxLength={4}
//         error={errors.formed_year}
//         style={styles.fieldContainer}
//         inputStyle={styles.input}
//         labelStyle={styles.label}
//       />

//       {/* Notes */}
//       <CustomTextInput
//         label="Notes"
//         value={formData.note}
//         onChangeText={value => handleChange('note', value)}
//         placeholder="Enter note..."
//         multiline={true}
//         numberOfLines={4}
//         style={styles.fieldContainer}
//         labelStyle={styles.label}
//         inputStyle={[styles.input, styles.textArea]}
//       />

//       {/* Submit Button */}
//       <View style={styles.buttonContainer}>
//         <TouchableOpacity
//           style={[styles.submitButton, isEditMode && styles.updateButton]}
//           onPress={handleSubmit}
//         >
//           <Text style={styles.submitButtonText}>
//             {isEditMode ? 'Update Client' : 'Create Client'}
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </KeyboardSafeViewRNKC>
//   );
// };

// export default ClientForm;

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Modal,
  FlatList,
  TouchableWithoutFeedback,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './ClientFormStyles';
import CustomTextInput from '../../components/CustomTextInput';
import KeyboardSafeViewRNKC from '../../components/KeyboardSafeViewRNKC';
import { whiteBackground } from '../../../theme';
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

const ClientForm = ({ onSubmit, onCancel = null, obj, isEditMode = false }) => {
  // Initial form state
  const initialFormData = {
    company_name: '',
    company_website: '',
    client_type: '',
    mobile: '',
    telephone: '',
    no_of_employees: null,
    formed_year: '',
    note: '',
  };

  // Initialize all states
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});

  // Client type options
  const clientTypeOptions = [
    { label: 'Dealer', value: 'Dealer' },
    { label: 'Distributor', value: 'Distributor' },
    { label: 'End Customer', value: 'End Customer' },
    { label: 'OEM', value: 'OEM' },
    { label: 'Projects', value: 'Projects' },
  ];

  // Helper function for safer null handling
  const safeValue = (value, fallback = '') => {
    return value !== null && value !== undefined ? value : fallback;
  };

  // Sync formData when obj changes (for edit mode)
  useEffect(() => {
    if (obj) {
      // Fill form with existing data for edit mode
      setFormData({
        company_name: safeValue(obj.company_name),
        company_website: safeValue(obj.company_website),
        client_type: safeValue(obj.client_type),
        mobile: safeValue(obj.mobile),
        telephone: safeValue(obj.telephone),
        no_of_employees: safeValue(obj.no_of_employees, null),
        formed_year: obj.formed_year ? String(obj.formed_year) : '',
        note: safeValue(obj.note),
      });
    } else {
      // Ensure form is reset for add mode
      setFormData(initialFormData);
    }
    setErrors({});
  }, [obj]);

  const mobileNumberRegex = /^\d{10}$/;

  const validate = () => {
    let tempErrors = {};
    let isValid = true;

    const requiredFields = [
      { name: 'company_name', label: 'Company Name' },
      { name: 'mobile', label: 'Mobile Number' },
      { name: 'client_type', label: 'Client Type' },
    ];

    requiredFields.forEach(field => {
      if (!formData[field.name]) {
        isValid = false;
        tempErrors[field.name] = `${field.label} is required`;
      }
    });

    if (formData.mobile && !mobileNumberRegex.test(formData.mobile)) {
      isValid = false;
      tempErrors['mobile'] = 'Mobile number must be exactly 10 digits';
    }

    if (formData.telephone && !mobileNumberRegex.test(formData.telephone)) {
      isValid = false;
      tempErrors['telephone'] = 'Telephone must be exactly 10 digits';
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = () => {
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <KeyboardSafeViewRNKC
      style={{
        padding: 16,
        backgroundColor: whiteBackground,
      }}
    >
      {/* Company Name */}
      <CustomTextInput
        label="Company Name"
        value={formData.company_name}
        onChangeText={value => handleChange('company_name', value)}
        placeholder="Enter company name"
        required
        error={errors.company_name}
        style={styles.fieldContainer}
        inputStyle={[
          styles.input,
          errors.company_name && { borderColor: 'red' },
        ]}
        labelStyle={styles.label}
        errorStyle={styles.errorText}
      />

      {/* Company Website */}
      <CustomTextInput
        label="Company Website"
        value={formData.company_website}
        onChangeText={value => handleChange('company_website', value)}
        placeholder="Enter company website"
        error={errors.company_website}
        style={styles.fieldContainer}
        inputStyle={[
          styles.input,
          errors.company_website && { borderColor: 'red' },
        ]}
        labelStyle={styles.label}
      />

      {/* Client Type - Using Custom Dropdown */}
      <CustomDropdown
        label="Client Type"
        options={clientTypeOptions}
        value={formData.client_type}
        onSelect={item => handleChange('client_type', item.value)}
        placeholder="Select Client Type"
        searchable={true}
        error={errors.client_type}
        required={true}
      />

      {/* Mobile */}
      <CustomTextInput
        label="Mobile"
        value={formData.mobile}
        onChangeText={value => handleChange('mobile', value)}
        placeholder="Enter mobile number"
        keyboardType="phone-pad"
        maxLength={10}
        required
        error={errors.mobile}
        style={styles.fieldContainer}
        inputStyle={[styles.input, errors.mobile && { borderColor: 'red' }]}
        labelStyle={styles.label}
        errorStyle={styles.errorText}
      />

      {/* Telephone */}
      <CustomTextInput
        label="Telephone"
        value={formData.telephone}
        onChangeText={value => handleChange('telephone', value)}
        placeholder="Enter telephone number"
        keyboardType="phone-pad"
        maxLength={10}
        error={errors.telephone}
        style={styles.fieldContainer}
        inputStyle={styles.input}
        labelStyle={styles.label}
        errorStyle={styles.errorText}
      />

      {/* Number of Employees */}
      <CustomTextInput
        label="Number of Employees"
        value={
          formData.no_of_employees ? formData.no_of_employees.toString() : ''
        }
        onChangeText={value =>
          handleChange('no_of_employees', value ? parseInt(value) : null)
        }
        placeholder="Enter number of employees"
        keyboardType="numeric"
        maxLength={10}
        error={errors.no_of_employees}
        style={styles.fieldContainer}
        inputStyle={styles.input}
        labelStyle={styles.label}
      />

      {/* Formed Year */}
      <CustomTextInput
        label="Formed Year"
        value={formData.formed_year}
        onChangeText={value => handleChange('formed_year', value)}
        placeholder="Enter formed year"
        keyboardType="numeric"
        maxLength={4}
        error={errors.formed_year}
        style={styles.fieldContainer}
        inputStyle={styles.input}
        labelStyle={styles.label}
      />

      {/* Notes */}
      <CustomTextInput
        label="Notes"
        value={formData.note}
        onChangeText={value => handleChange('note', value)}
        placeholder="Enter note..."
        multiline={true}
        numberOfLines={4}
        style={styles.fieldContainer}
        labelStyle={styles.label}
        inputStyle={[styles.input, styles.textArea]}
      />

      {/* Submit Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.submitButton, isEditMode && styles.updateButton]}
          onPress={handleSubmit}
        >
          <Text style={styles.submitButtonText}>
            {isEditMode ? 'Update Client' : 'Create Client'}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardSafeViewRNKC>
  );
};

export default ClientForm;

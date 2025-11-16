import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { findPincodeByPincode } from '../../utils/api'; // Adjust import path as needed
//

const FormField = React.memo(
  ({
    label,
    field,
    placeholder,
    keyboardType = '',
    required = false,
    editable = true,
    multiline = false,
    value,
    error,
    onChangeText,
  }) => (
    <View style={styles.formGroup}>
      <Text style={styles.label}>
        {label} {required && <Text style={styles.required}>*</Text>}
      </Text>
      <TextInput
        style={[
          styles.input,
          error && styles.inputError,
          !editable && styles.disabledInput,
        ]}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        editable={editable}
        multiline={multiline}
        numberOfLines={multiline ? 3 : 1}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  ),
);

const BranchForm = ({ onSubmit, onCancel, obj = {}, mode = 'add' }) => {
  console.log('obj', obj);
  const [formData, setFormData] = useState({
    branch_name: '',
    gstin: '',
    address_line_1: '',
    address_line_2: '',
    landmark: '',
    pin_code: '',
    city_district: '',
    state: '',
    country: '',
    lat: '',
    lng: '',
    google_map: '',
    is_sez: false,
  });

  const [errors, setErrors] = useState({});
  const [isInitialized, setIsInitialized] = useState(false);
  const [isLoadingPincode, setIsLoadingPincode] = useState(false);

  // Reset form when component mounts or when obj changes
  useEffect(() => {
    const initializeForm = () => {
      if (obj && obj.branch_id) {
        // Edit mode - populate with existing data
        setFormData({
          branch_name: obj.branch_name || '',
          gstin: obj.gstin || '',
          address_line_1: obj.address_line_1 || '',
          address_line_2: obj.address_line_2 || '',
          landmark: obj.landmark || '',
          pin_code: obj.pin_code || '',
          city_district: obj.city_district || '',
          state: obj.state || '',
          country: obj.country || '',
          lat: obj.lat || '',
          lng: obj.lng || '',
          google_map: obj.google_map || '',
          is_sez: obj.is_sez || false,
        });
      } else {
        // Add mode - reset to empty form
        setFormData({
          branch_name: '',
          gstin: '',
          address_line_1: '',
          address_line_2: '',
          landmark: '',
          pin_code: '',
          city_district: '',
          state: '',
          country: '',
          lat: '',
          lng: '',
          google_map: '',
          is_sez: false,
        });
      }

      setErrors({});
      setIsInitialized(true);
    };

    initializeForm();
  }, [obj?.branch_id, mode]); // Only depend on branch_id and mode

  // PIN code auto-fill function
  const handlePinCodeChange = async () => {
    const pinCode = formData.pin_code?.trim();

    if (!pinCode || pinCode.length !== 6) {
      Alert.alert('Error', 'Please enter a valid 6-digit PIN code');
      return;
    }

    setIsLoadingPincode(true);
    try {
      const response = await findPincodeByPincode(pinCode);
      if (response?.data?.success) {
        const pincodeData = response.data.data;
        setFormData(prev => ({
          ...prev,
          city_district: pincodeData.city || '',
          state: pincodeData.state || '',
          country: pincodeData.country || '',
        }));

        // Clear any existing errors for these fields
        setErrors(prev => ({
          ...prev,
          city_district: '',
          state: '',
          country: '',
        }));
      } else {
        Alert.alert('Error', 'Invalid PIN code or no data found');
      }
    } catch (error) {
      console.error('Error fetching pincode data:', error);
      Alert.alert('Error', 'Failed to fetch location data for this PIN code');
    } finally {
      setIsLoadingPincode(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Required fields validation
    if (!formData.branch_name?.trim()) {
      newErrors.branch_name = 'Branch Name is required';
    }
    if (!formData.gstin?.trim()) {
      newErrors.gstin = 'GSTIN is required';
    } else if (!/^[0-9A-Z]{15}$/.test(formData.gstin)) {
      newErrors.gstin = 'GSTIN must be 15 characters';
    }
    if (!formData.address_line_1?.trim()) {
      newErrors.address_line_1 = 'Address Line 1 is required';
    }
    if (!formData.pin_code?.trim()) {
      newErrors.pin_code = 'PIN Code is required';
    } else if (!/^\d{6}$/.test(formData.pin_code)) {
      newErrors.pin_code = 'PIN Code must be 6 digits';
    }
    if (!formData.city_district?.trim()) {
      newErrors.city_district = 'City/District is required';
    }
    if (!formData.state?.trim()) {
      newErrors.state = 'State is required';
    }
    if (!formData.country?.trim()) {
      newErrors.country = 'Country is required';
    }
    if (!formData.lat?.trim()) {
      newErrors.lat = 'latitude is required';
    }
    if (!formData.lng?.trim()) {
      newErrors.lng = 'longitude is required';
    }
    if (!formData.google_map?.trim()) {
      newErrors.google_map = 'Google Map URL is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleInputChange = useCallback((field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));

    // Clear error when user starts typing
    setErrors(prev => ({
      ...prev,
      [field]: '',
    }));
  }, []);

  const handleCancel = () => {
    onCancel();
  };

  //   const FormField = useCallback(
  //     ({
  //       label,
  //       field,
  //       placeholder,
  //       keyboardType = '',
  //       required = false,
  //       editable = true,
  //       multiline = false,
  //     }) => (
  //       <View style={styles.formGroup}>
  //         <Text style={styles.label}>
  //           {label} {required && <Text style={styles.required}>*</Text>}
  //         </Text>
  //         <TextInput
  //           style={[
  //             styles.input,
  //             errors[field] && styles.inputError,
  //             !editable && styles.disabledInput,
  //           ]}
  //           placeholder={placeholder}
  //           value={formData[field]}
  //           onChangeText={text => handleInputChange(field, text)}
  //           keyboardType={keyboardType}
  //           editable={editable}
  //           multiline={multiline}
  //           numberOfLines={multiline ? 3 : 1}
  //         />
  //         {errors[field] && <Text style={styles.errorText}>{errors[field]}</Text>}
  //       </View>
  //     ),
  //     [formData, errors, handleInputChange],
  //   );

  // Don't render until initialized to avoid flash of empty form
  if (!isInitialized) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading form...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* <Text style={styles.sectionTitle}>
        {mode === 'add' ? 'Add Branch Information' : 'Edit Branch Information'}
      </Text> */}

      <FormField
        label="Branch Name"
        field="branch_name"
        placeholder="Enter branch name"
        required
        value={formData.branch_name}
        error={errors.branch_name} // Add this
        onChangeText={text => handleInputChange('branch_name', text)} // Add this
      />

      <FormField
        label="GSTIN"
        field="gstin"
        placeholder="Enter 15-character GSTIN"
        required
        value={formData.gstin}
        error={errors.gstin} // Add this
        onChangeText={text => handleInputChange('gstin', text)} // Add this
      />

      <FormField
        label="Address Line 1"
        field="address_line_1"
        placeholder="Enter address line 1"
        required
        multiline
        value={formData.address_line_1}
        error={errors.address_line_1} // Add this
        onChangeText={text => handleInputChange('address_line_1', text)} // Add this
      />

      <FormField
        label="Address Line 2"
        field="address_line_2"
        placeholder="Enter address line 2 (optional)"
        multiline
        value={formData.address_line_2}
        error={errors.address_line_2} // Add this
        onChangeText={text => handleInputChange('address_line_2', text)} // Add this
      />

      <FormField
        label="Landmark"
        field="landmark"
        placeholder="Enter landmark (optional)"
        value={formData.landmark}
        error={errors.landmark} // Add this
        onChangeText={text => handleInputChange('landmark', text)} // Add this
      />

      <FormField
        label="PIN Code"
        field="pin_code"
        placeholder="Enter 6-digit PIN code"
        keyboardType="numeric"
        required
        value={formData.pin_code}
        error={errors.pin_code} // Add this
        onChangeText={text => handleInputChange('pin_code', text)} // Add this
      />

      <TouchableOpacity
        style={[
          styles.pincodeButton,
          isLoadingPincode && styles.pincodeButtonDisabled,
        ]}
        onPress={handlePinCodeChange}
        disabled={
          isLoadingPincode ||
          !formData.pin_code ||
          formData.pin_code.length !== 6
        }
      >
        <Text style={styles.pincodeButtonText}>
          {isLoadingPincode ? 'Fetching...' : 'Auto-fill from PIN Code'}
        </Text>
      </TouchableOpacity>

      <FormField
        label="City/District"
        field="city_district"
        placeholder="Enter city/district"
        required
        editable={false}
        value={formData.city_district}
        error={errors.city_district} // Add this
        onChangeText={text => handleInputChange('city_district', text)} // Add this
      />

      <FormField
        label="State"
        field="state"
        placeholder="Enter state"
        required
        editable={false}
        value={formData.state}
        error={errors.state} // Add this
        onChangeText={text => handleInputChange('state', text)} // Add this
      />

      <FormField
        label="Country"
        field="country"
        placeholder="Enter country"
        required
        editable={false}
        value={formData.country}
        error={errors.country} // Add this
        onChangeText={text => handleInputChange('country', text)} // Add this
      />

      <View style={styles.coordinatesContainer}>
        <View style={styles.halfWidth}>
          <FormField
            label="Latitude"
            field="lat"
            placeholder="Enter lat"
            keyboardType="numeric"
            required
            value={formData.lat}
            error={errors.lat} // Add this
            onChangeText={text => handleInputChange('lat', text)} // Add this
          />
        </View>
        <View style={styles.halfWidth}>
          <FormField
            label="Longitude"
            field="lng"
            placeholder="Enter lng"
            keyboardType="numeric"
            required
            value={formData.lng}
            error={errors.lng} // Add this
            onChangeText={text => handleInputChange('lng', text)} // Add this
          />
        </View>
      </View>

      <FormField
        label="Google Map URL"
        field="google_map"
        placeholder="Enter Google Maps URL"
        required
        value={formData.google_map}
        error={errors.google_map} // Add this
        onChangeText={text => handleInputChange('google_map', text)} // Add this
      />

      {/* SEZ Toggle */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Is SEZ?</Text>
        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              formData.is_sez && styles.toggleButtonActive,
            ]}
            onPress={() => handleInputChange('is_sez', true)}
          >
            <Text
              style={[
                styles.toggleButtonText,
                formData.is_sez && styles.toggleButtonTextActive,
              ]}
            >
              Yes
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              !formData.is_sez && styles.toggleButtonActive,
            ]}
            onPress={() => handleInputChange('is_sez', false)}
          >
            <Text
              style={[
                styles.toggleButtonText,
                !formData.is_sez && styles.toggleButtonTextActive,
              ]}
            >
              No
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.submitButton]}
          onPress={handleSubmit}
        >
          <Text style={styles.submitButtonText}>
            {mode === 'add' ? 'Add Branch' : 'Update Branch'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
  },
  required: {
    color: '#dc3545',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#333',
  },
  disabledInput: {
    backgroundColor: '#f5f5f5',
    color: '#666',
  },
  inputError: {
    borderColor: '#dc3545',
  },
  errorText: {
    color: '#dc3545',
    fontSize: 12,
    marginTop: 4,
  },
  pincodeButton: {
    backgroundColor: '#395fcf',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 16,
  },
  pincodeButtonDisabled: {
    backgroundColor: '#ccc',
  },
  pincodeButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  coordinatesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfWidth: {
    width: '48%',
  },
  toggleContainer: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    overflow: 'hidden',
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  toggleButtonActive: {
    backgroundColor: '#395fcf',
  },
  toggleButtonText: {
    color: '#333',
    fontWeight: '600',
  },
  toggleButtonTextActive: {
    color: '#fff',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
    marginBottom: 16,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginHorizontal: 6,
  },
  cancelButton: {
    backgroundColor: '#6c757d',
  },
  submitButton: {
    backgroundColor: '#395fcf',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default BranchForm;

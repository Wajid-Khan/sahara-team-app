import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { findContactsByClientId, getBranches } from '../../utils/api';
import { useRoute, useFocusEffect } from '@react-navigation/native';

const ContactForm = ({ onSubmit, obj = null, isEditMode = false }) => {
  const route = useRoute();
  const { client_id } = route.params;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    designation: '',
    branch_id: '',
  });

  const [branches, setBranches] = useState([]);
  const [errors, setErrors] = useState({});
  const mobileRegex = /^\d{10}$/;

  const designationOptions = [
    { label: 'Manager', value: 'Manager' },
    { label: 'Sales Executive', value: 'Sales Executive' },
    { label: 'Support Staff', value: 'Support Staff' },
    { label: 'Technician', value: 'Technician' },
  ];

  // Reset form when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      resetForm();
    }, [obj, client_id]),
  );

  const resetForm = () => {
    if (isEditMode && obj) {
      // Edit mode - populate with existing data
      setFormData({
        name: obj?.name || '',
        email: obj?.email || '',
        mobile: obj?.mobile || '',
        designation: obj?.designation || '',
        branch_id: obj?.branch_id || '',
      });
    } else {
      // Add mode - reset to empty form
      setFormData({
        name: '',
        email: '',
        mobile: '',
        designation: '',
        branch_id: '',
      });
    }
    setErrors({});
  };

  useEffect(() => {
    const fetchBranchData = async () => {
      try {
        const response = await findContactsByClientId(client_id);
        console.log('response', response.data);
        setBranches(
          response.data.data.map(branch => ({
            label: branch.branch_name,
            value: branch.branch_id,
          })),
        );
      } catch (error) {
        console.error('Error fetching branches:', error);
      }
    };
    fetchBranchData();
  }, [client_id]);

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Basic email validation

    // Name validation
    if (!formData.name?.trim()) {
      newErrors.name = 'Name is required';
    }

    // Email validation
    if (!formData.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Mobile validation
    if (!formData.mobile?.trim()) {
      newErrors.mobile = 'Mobile is required';
    } else if (!mobileRegex.test(formData.mobile.trim())) {
      newErrors.mobile = 'Invalid mobile number (must be 10 digits)';
    }

    // Branch validation
    if (!formData.branch_id) {
      newErrors.branch_id = 'Branch is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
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
    <ScrollView contentContainerStyle={styles.container}>
      {/* Name */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Name *</Text>
        <TextInput
          style={[styles.input, errors.name && styles.errorBorder]}
          value={formData.name}
          onChangeText={value => handleChange('name', value)}
          placeholder="Enter contact name"
          placeholderTextColor="#999"
        />
        {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
      </View>

      {/* Email */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Email *</Text>
        <TextInput
          style={[styles.input, errors.email && styles.errorBorder]}
          value={formData.email}
          onChangeText={value => handleChange('email', value)}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="Enter email address"
          placeholderTextColor="#999"
        />
        {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
      </View>

      {/* Mobile */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Mobile *</Text>
        <TextInput
          style={[styles.input, errors.mobile && styles.errorBorder]}
          value={formData.mobile}
          onChangeText={value => handleChange('mobile', value)}
          keyboardType="phone-pad"
          maxLength={10}
          placeholder="Enter 10-digit mobile number"
          placeholderTextColor="#999"
        />
        {errors.mobile && <Text style={styles.errorText}>{errors.mobile}</Text>}
      </View>

      {/* Designation */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Designation *</Text>
        <Dropdown
          style={[styles.dropdown, errors.designation && styles.errorBorder]}
          data={designationOptions}
          labelField="label"
          valueField="value"
          placeholder="Select Designation"
          value={formData.designation}
          onChange={item => handleChange('designation', item.value)}
        />
        {errors.designation && (
          <Text style={styles.errorText}>{errors.designation}</Text>
        )}
      </View>

      {/* Branch */}
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>Branch *</Text>
        <Dropdown
          style={[styles.dropdown, errors.branch_id && styles.errorBorder]}
          data={branches}
          labelField="label"
          valueField="value"
          placeholder="Select Branch"
          value={formData.branch_id}
          onChange={item => handleChange('branch_id', item.value)}
          search
          searchPlaceholder="Search branches..."
        />
        {errors.branch_id && (
          <Text style={styles.errorText}>{errors.branch_id}</Text>
        )}
      </View>

      {/* Submit Button */}
      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitButtonText}>
          {isEditMode ? 'Update Contact' : 'Create Contact'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 32,
  },
  fieldContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    paddingHorizontal: 10,
  },
  dropdown: {
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    paddingHorizontal: 10,
  },
  errorBorder: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
  },
  submitButton: {
    backgroundColor: '#395fcf',
    padding: 12,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 16,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ContactForm;

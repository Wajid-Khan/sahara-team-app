import React, { useState, useEffect, useContext } from 'react';
import { View, Alert, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { AuthContext } from '../../../AuthContext';
import { getContactById, updateContact } from '../../utils/api';
import ContactForm from './ContactForm';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const EditContact = ({ navigation, route }) => {
  const { user } = useContext(AuthContext);
  const { contact_id, client_id } = route.params; // Added client_id if needed
  const [contactData, setContactData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await getContactById(contact_id);
        if (response.data) {
          setContactData(response.data);
        } else {
          throw new Error('No contact data found');
        }
      } catch (error) {
        console.error('Error fetching contact:', error);
        Alert.alert('Error', 'Failed to load contact data');
        navigation.goBack();
      } finally {
        setLoading(false);
      }
    };

    if (contact_id) {
      fetchData();
    }
  }, [contact_id, navigation]);

  const handleFormSubmit = async formData => {
    if (submitting) return;

    setSubmitting(true);
    try {
      formData.client_id = client_id;
      formData.updated_by = user?.user?.employee_id;
      const response = await updateContact(contact_id, formData);

      if (response.success) {
        Alert.alert('Success', response.message, [
          {
            text: 'OK',
            onPress: () => navigation.navigate('Contacts', { client_id }),
          },
        ]);
      } else {
        Alert.alert('Error', response.message || 'Failed to update contact');
      }
    } catch (error) {
      console.error('Update contact error:', error);
      Alert.alert(
        'Error',
        error.response?.data?.message || 'Failed to update contact',
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 10 }}>Loading contact...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.breadcrumb}>
          <Text
            style={styles.breadcrumbLink}
            onPress={() => navigation.navigate('Clients')}
          >
            Clients
          </Text>
          <MaterialIcons name="chevron-right" size={16} color="#666" />
          <Text
            style={styles.breadcrumbLink}
            onPress={() => navigation.navigate('Contacts', { client_id })}
          >
            Contacts
          </Text>
          <MaterialIcons name="chevron-right" size={16} color="#666" />
          <Text style={styles.breadcrumbCurrent}>Edit Contact</Text>
        </View>
      </View>
      <ContactForm
        onSubmit={handleFormSubmit}
        obj={contactData}
        isEditMode={true}
      />
    </View>
  );
};

export default EditContact;

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e3e6f0',
  },
  breadcrumb: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  breadcrumbLink: {
    color: '#395fcf',
    fontSize: 14,
  },
  breadcrumbCurrent: {
    color: '#666',
    fontSize: 14,
    marginLeft: 4,
  },
});

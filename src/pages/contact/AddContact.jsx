import React, { useContext } from 'react';
import { View, Alert, Text } from 'react-native';
import { AuthContext } from '../../../AuthContext';
import { addContact } from '../../utils/api';
import ContactForm from './ContactForm';
import { StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const AddContact = ({ navigation, route }) => {
  const { user } = useContext(AuthContext);
  const { client_id } = route.params;
  const handleFormSubmit = async formData => {
    try {
      formData.client_id = client_id;
      formData.created_by = user?.user?.employee_id;
      const response = await addContact(formData);

      if (response.data.success) {
        Alert.alert('Success', response.data.message, [
          {
            text: 'OK',
            onPress: () =>
              navigation.navigate('Contacts', { client_id: client_id }),
          },
        ]);
      } else {
        Alert.alert('Error', response.data.message);
      }
    } catch (error) {
      Alert.alert(
        'Error',
        error.response?.data?.message || 'Failed to add contact',
      );
    }
  };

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
          <Text style={styles.breadcrumbCurrent}>Add Contact</Text>
        </View>
      </View>
      <ContactForm onSubmit={handleFormSubmit} isEditMode={false} />
    </View>
  );
};

export default AddContact;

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

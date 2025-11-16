import React, { useState, useContext, useCallback } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { AuthContext } from '../../../AuthContext';
import { getContactById } from '../../utils/api';
import theme from '../../../theme';

const ContactDetails = ({ route }) => {
  const { contact_id } = route.params;
  const [contactData, setContactData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchContactDetails = async () => {
    setIsLoading(true);
    try {
      const response = await getContactById(contact_id);
      setContactData(response.data);
    } catch (error) {
      console.error('Error fetching contact:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchContactDetails();
    }, [contact_id]),
  );

  const ThreeColumnLayout = ({ name, value }) => (
    <View style={styles.newRow}>
      <View style={styles.column40}>
        <Text style={styles.key}>{name}</Text>
      </View>
      <View style={styles.column05}>
        <Text style={styles.divider}>:</Text>
      </View>
      <View style={styles.column55}>
        <Text style={styles.value}>{value || 'N/A'}</Text>
      </View>
    </View>
  );

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (!contactData) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No contact data found</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThreeColumnLayout name="Name" value={contactData.name} />
        <ThreeColumnLayout name="Email" value={contactData.email} />
        <ThreeColumnLayout name="Mobile" value={contactData.mobile} />
        <ThreeColumnLayout name="Designation" value={contactData.designation} />
        <ThreeColumnLayout name="Branch" value={contactData.branch} />
        <ThreeColumnLayout
          name="Status"
          value={contactData.status ? 'Active' : 'Inactive'}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f4',
  },
  content: {
    padding: 16,
  },
  newRow: {
    flexDirection: 'row',
    padding: 8,
    marginBottom: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
  },
  column40: {
    width: '40%',
  },
  column05: {
    width: '5%',
  },
  column55: {
    width: '55%',
  },
  key: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  value: {
    fontSize: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
  },
});

export default ContactDetails;

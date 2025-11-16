import React, { useState, useContext } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { AuthContext } from '../../../AuthContext';
import { addBranch } from '../../utils/api';
import BranchForm from './BranchForm';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const AddBranch = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { client_id } = route.params;
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [formKey] = useState(Date.now()); // Static key - let BranchForm handle reset internally

  const handleFormSubmit = async formData => {
    try {
      setLoading(true);

      const branchData = {
        ...formData,
        client_id: client_id,
        created_by: user?.user?.employee_id,
      };
      const response = await addBranch(branchData);

      if (response?.data?.success) {
        Alert.alert('Success', response.data.message);
        navigation.navigate('Branches', { client_id: client_id });
      } else {
        Alert.alert('Error', response?.data?.message || 'Failed to add branch');
      }
    } catch (error) {
      console.error('Error adding branch:', error);
      Alert.alert(
        'Error',
        error?.response?.data?.message ||
          'Failed to add branch. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#395fcf" />
        <Text style={styles.loadingText}>Adding Branch...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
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
            onPress={() => navigation.navigate('Branches', { client_id })}
          >
            Branches
          </Text>
          <MaterialIcons name="chevron-right" size={16} color="#666" />
          <Text style={styles.breadcrumbCurrent}>Add Branch</Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <View style={styles.cardBody}>
            <BranchForm
              key={formKey} // Static key - component will be fresh on each mount
              onSubmit={handleFormSubmit}
              onCancel={handleCancel}
              mode="add"
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

// ... styles remain the same
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e3e6f0',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2e2e2e',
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
  content: {
    flex: 1,
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardBody: {
    padding: 16,
  },
});

export default AddBranch;

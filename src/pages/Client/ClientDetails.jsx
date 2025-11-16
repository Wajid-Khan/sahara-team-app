import React, { useCallback, useContext, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  Button,
  Image,
  TouchableOpacity,
  Linking,
  ActivityIndicator,
  BackHandler,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import { getClientById } from '../../utils/api';
import moment from 'moment';
import { useFocusEffect } from '@react-navigation/native';
import { theme } from '../../../theme';
import Loading from '../../components/Loading';
import { AuthContext } from '../../../AuthContext';
import CustomAlert from '../../components/CustomAlert';
import RescheduleModal from '../../components/RescheduleModal';

const ClientDetails = ({ navigation, route }) => {
  const { user } = useContext(AuthContext);
  const [clientData, setClientData] = useState([]);
  const { client_id, client_no, status } = route.params;
  const [isLoading, setIsLoading] = useState(false);
  const [isAlertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [localStatus, setLocalStatus] = useState('');

  // Fetch visit data by ID
  const fetchClients = async () => {
    setIsLoading(true);
    try {
      const response = await getClientById(client_id);
      console.log('response?.data', response?.data);
      setClientData(response?.data || []);
      setLocalStatus(clientData?.status);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching visits data:', error);
    } finally {
      // setIsLoading(false);
    }
  };

  // Handle hardware back button
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        navigation.navigate('Clients'); // Navigate to Clients instead of Home
        return true; // Prevent default behavior
      },
    );
    return () => backHandler.remove();
  }, [navigation]);

  useFocusEffect(
    useCallback(() => {
      fetchClients();
    }, [client_id]),
  );

  const ThreeColumnLayout = ({ name, value, customStyle = null }) => {
    return (
      <View style={styles.newRow}>
        <View style={styles.column40}>
          <Text style={styles.key}>{name}</Text>
        </View>
        <View style={styles.column05}>
          <Text style={styles.divider}>:</Text>
        </View>
        <View style={styles.column55}>
          <Text style={[styles.value, customStyle]}>{value}</Text>
        </View>
      </View>
    );
  };

  const getStatusColor = status => {
    switch (status) {
      case true:
        return theme.colors.completed; // Blue
      default:
        return '#6c757d'; // Default Gray if no match
    }
  };

  // Function to render each key-value pair
  const renderDetails = () => {
    // Modify your renderDetails function to conditionally render content
    if (isLoading) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={styles.loadingText}>Loading client details...</Text>
        </View>
      );
    }

    // Only render content if we have ClientData and it's not empty
    if (!clientData || Object.keys(clientData).length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No client data available</Text>
        </View>
      );
    }

    return (
      <SafeAreaView>
        <ScrollView>
          <Loading isLoading={isLoading} />
          <ThreeColumnLayout name="Client No" value={clientData?.client_no} />
          <ThreeColumnLayout name="Company" value={clientData?.company_name} />
          <ThreeColumnLayout
            name="Company Webiste"
            value={clientData?.company_website}
          />
          <ThreeColumnLayout
            name="Client Type"
            value={clientData?.client_type}
          />
          <ThreeColumnLayout name="Mobile" value={clientData?.mobile} />
          <ThreeColumnLayout name="Telephone" value={clientData?.telephone} />
          <ThreeColumnLayout
            name="No of Employees"
            value={clientData?.no_of_employees}
          />
          <ThreeColumnLayout
            name="Formed Year"
            value={clientData?.formed_year}
          />
          <ThreeColumnLayout
            name="Status"
            value={clientData?.status ? 'Active' : 'Inactive'}
            customStyle={{
              backgroundColor: getStatusColor(clientData?.status),
              alignSelf: 'flex-start',
              color: '#fff',
              borderRadius: 8,
              paddingHorizontal: 8,
              paddingVertical: 4,
            }}
          />
          <ThreeColumnLayout name="Note" value={clientData?.note} />
          {/* <ThreeColumnLayoutForLongText name="Note" value={clientData?.note} /> */}
          {/* <ThreeColumnLayoutForImage name="Logo" value={`https://api.saharaindustryindia.com${clientData?.company_logo}`} /> */}
        </ScrollView>
      </SafeAreaView>
    );
  };

  const handleConfirmAlert = () => {
    setAlertVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <CustomAlert
        visible={isAlertVisible}
        message={alertMessage}
        onConfirm={handleConfirmAlert}
        onCancel={() => setAlertVisible(false)}
      />
      <ScrollView contentContainerStyle={styles.content}>
        {renderDetails()}
      </ScrollView>
    </SafeAreaView>
  );
};

// Styles for the component
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#f4f4f4',
  },
  content: {
    flexGrow: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    letterSpacing: theme.other.letterSpacing,
  },
  row: {
    flex: 1,
    // flexDirection: 'row',
    marginBottom: 10,
    marginTop: 10,
  },
  key: {
    marginRight: 5,
    textTransform: 'capitalize', // Capitalize the keys for better readability
    flex: 1,
    fontSize: 16,
    color: '#000',
    letterSpacing: theme.other.letterSpacing,
  },
  divider: {
    flex: 1,
    color: '#000',
  },
  value: {
    flex: 2, // Ensures the value text wraps if too long
    color: '#000',
    fontSize: 16,
    letterSpacing: theme.other.letterSpacing,
  },
  newRow: {
    flexDirection: 'row', // Align items in a row
    width: '100%', // Full width of the container
    padding: 8,
  },
  column40: {
    width: '40%',
    justifyContent: 'center',
    alignItems: 'left',
  },
  column05: {
    width: '5%',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  column55: {
    width: '55%',
    justifyContent: 'center',
    alignItems: 'left',
  },
  statusContainer: {
    flex: 1,
    paddingHorizontal: 10,
  },
  buttonContainer: {
    marginTop: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 0,
  },
  width50: { width: '33%', paddingHorizontal: 0, paddingBottom: 8 },
  mapLink: {
    fontSize: 14,
    color: 'blue',
    marginTop: 5,
    textDecorationLine: 'underline',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: theme.colors.text,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
});

export default ClientDetails;

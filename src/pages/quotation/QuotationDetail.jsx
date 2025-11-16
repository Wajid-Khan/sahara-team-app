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
  SafeAreaView,
} from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import {
  getQuotationById,
  getVisitorById,
  reScheduleVisit,
  updateVisitStatus,
} from '../../utils/api';
import moment from 'moment';
import { useFocusEffect } from '@react-navigation/native';
import { theme } from '../../../theme';
import Loading from '../../components/Loading';
import { AuthContext } from '../../../AuthContext';
import CustomAlert from '../../components/CustomAlert';
import RescheduleModal from '../../components/RescheduleModal';
import formatCurrency from '../../utils/formatCurrency';
import QuotationStatusModal from './QuotationStatusModal';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const QuotationDetail = ({ navigation, route }) => {
  const { user } = useContext(AuthContext);
  const [quotationData, setQuotationData] = useState([]);
  const { quotation_id } = route.params;
  const [showFullText, setShowFullText] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isAlertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [localStatus, setLocalStatus] = useState('');
  const [statusModalVisible, setStatusModalVisible] = useState(false);

  const handleStatusUpdate = () => {
    if (quotationData?.quotation_items.length > 0) {
      setStatusModalVisible(true);
    } else {
      Alert.alert(
        'Notification',
        'First add items to the quotation then change status!',
      );
    }
  };

  const handleStatusUpdated = () => {
    setStatusModalVisible(false);
    fetchQuotation(); // reload data after updating
  };

  // const [rescheduleVisible, setRescheduleVisible] = useState(false);
  // Define how many characters to show initially
  const truncateLength = 25;

  // Truncate text if necessary
  function truncateText(longText) {
    return longText?.length > truncateLength
      ? `${longText.substring(0, truncateLength)}...`
      : longText;
  }

  // Function to handle showing full text in alert
  const showFullTextAlert = longText => {
    setAlertMessage(longText);
    setAlertVisible(true);
  };

  // Fetch visit data by ID
  const fetchQuotation = async () => {
    try {
      setIsLoading(true);
      const response = await getQuotationById(quotation_id);
      if (response.success) {
        setQuotationData(response?.data || {});
      } else {
        Alert.alert('Error', 'Failed to fetch quotation details');
        // navigation.goBack();
      }
    } catch (error) {
      console.error('Error fetching quotation:', error);
      Alert.alert('Error', 'Failed to load quotation data');
      // navigation.goBack();
    } finally {
      setIsLoading(false);
    }
  };

  // Handle hardware back button
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        navigation.navigate('Quotations'); // Navigate to Clients instead of Home
        return true; // Prevent default behavior
      },
    );
    return () => backHandler.remove();
  }, [navigation]);

  useFocusEffect(
    useCallback(() => {
      fetchQuotation();
    }, [quotation_id]),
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

  const ThreeColumnLayoutForLongText = ({ name, value }) => (
    <View style={styles.newRow}>
      <View style={styles.column40}>
        <Text style={styles.key}>{name}</Text>
      </View>
      <View style={styles.column05}>
        <Text style={styles.divider}>:</Text>
      </View>
      <View style={styles.column55}>
        <Text style={styles.value}>
          {showFullText ? value : truncateText(value)}
        </Text>
        {!showFullText && value?.length > truncateLength && (
          <TouchableOpacity onPress={() => showFullTextAlert(value)}>
            <Text style={{ color: theme.colors.primary }}>Read More</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  const getStatusColor = status => {
    switch (status) {
      case 'New':
        return '#4e73df'; // Blue
      case 'Convert to PI':
        return '#ffc107';
      case 'Approved':
        return '#1cc88a';
      case 'Rejected':
        return '#dc3545';
      default:
        return '#6c757d';
    }
  };

  // Function to render each key-value pair
  const renderDetails = () => {
    // Modify your renderDetails function to conditionally render content
    if (isLoading) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={styles.loadingText}>Loading quotation details...</Text>
        </View>
      );
    }

    // Only render content if we have visitData and it's not empty
    if (!quotationData || Object.keys(quotationData).length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No quotation data available</Text>
        </View>
      );
    }

    return (
      <SafeAreaView>
        <ScrollView>
          <Loading isLoading={isLoading} />
          <ThreeColumnLayout
            name="Quotation No"
            value={quotationData?.quotation_no}
          />
          <ThreeColumnLayout
            name="Client"
            value={quotationData?.company_name}
          />
          <ThreeColumnLayout name="Branch" value={quotationData?.branch_name} />
          <ThreeColumnLayout
            name="Contact"
            value={quotationData?.contact_name}
          />
          {/* <ThreeColumnLayout name="Organization" value={quotationData?.quotation_no} /> */}
          {/* <ThreeColumnLayout name="Employee" value={quotationData?.quotation_no} /> */}
          <ThreeColumnLayout
            name="Quotation Date"
            value={moment(quotationData?.quotation_date).format('DD-MM-YYYY')}
          />
          <ThreeColumnLayout
            name="Quotation Name"
            value={quotationData?.quotation_name}
          />
          <ThreeColumnLayout
            name="Quotation Validity"
            value={quotationData?.quotation_validity}
          />
          <ThreeColumnLayout
            name="Delivery Time"
            value={quotationData?.quotation_delivery}
          />
          <ThreeColumnLayout
            name="Transportation"
            value={quotationData?.transportation}
          />
          <ThreeColumnLayout
            name="Reference No"
            value={quotationData?.reference_no}
          />
          <ThreeColumnLayoutForLongText
            name="Notes"
            value={quotationData?.notes}
          />
          <ThreeColumnLayout
            name="Status"
            value={quotationData?.status}
            customStyle={{
              backgroundColor: getStatusColor(quotationData?.status),
              alignSelf: 'flex-start',
              color: '#fff',
              borderRadius: 8,
              paddingHorizontal: 8,
              paddingVertical: 4,
            }}
          />
          <ThreeColumnLayout
            name="Items Count"
            value={quotationData?.items_count}
          />
          <ThreeColumnLayout
            name="Grand Total"
            value={formatCurrency(quotationData?.grand_total)}
          />
        </ScrollView>
      </SafeAreaView>
    );
  };
  console.log('quotationData', quotationData);
  const handleConfirmAlert = () => {
    setAlertVisible(false);
  };

  const BottomStatusFooter = ({ items, status, onUpdatePress }) => {
    const insets = useSafeAreaInsets();
    const bg = getStatusColor(status);

    return (
      <View style={[styles.footerWrap, { paddingBottom: insets.bottom || 12 }]}>
        <View style={styles.footerInner}>
          <View style={styles.left}>
            <Text style={styles.label}>Status</Text>
            <View style={[styles.badge, { backgroundColor: bg }]}>
              <Text style={styles.badgeText}>{status ?? 'Unknown'}</Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={onUpdatePress}
            style={styles.updateBtn}
            activeOpacity={0.85}
          >
            <Text style={styles.updateBtnText}>Update Status</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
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
      {/* Sticky footer overlay (shows current status + Update Status button) */}

      {/*<BottomStatusFooter
        items={quotationData?.quotation_items}
        status={quotationData?.status}
        onUpdatePress={handleStatusUpdate}
      /> */}

      {/* Modal (outside ScrollView) */}
      <QuotationStatusModal
        visible={statusModalVisible}
        onClose={() => setStatusModalVisible(false)}
        currentStatus={quotationData?.status}
        quotation_id={quotation_id}
        updated_by={user?.user?.employee_id}
        onUpdate={() => {
          handleStatusUpdated();
        }}
      />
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
  width50: { width: '50%', paddingHorizontal: 0, paddingBottom: 8 },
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

  footerWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    // ensure it's on top of other content
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    backgroundColor: 'transparent',
  },
  footerInner: {
    marginHorizontal: 10,
    marginTop: 6,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    marginRight: 8,
    fontWeight: '600',
    color: '#333',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    color: '#fff',
    fontWeight: '700',
  },
  updateBtn: {
    backgroundColor: '#395fcf', // or theme.colors.primary
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  updateBtnText: {
    color: '#fff',
    fontWeight: '700',
  },
});

export default QuotationDetail;

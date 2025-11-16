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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import {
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

const VisitDetails = ({ navigation, route }) => {
  const { user } = useContext(AuthContext);
  const [visitData, setVisitData] = useState([]);
  const { visit_id, visit_no, visit_status } = route.params;
  const [showFullText, setShowFullText] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isAlertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [localStatus, setLocalStatus] = useState('');
  const [rescheduleVisible, setRescheduleVisible] = useState(false);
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

  // Function to open URL in Google Maps or default map app
  const openMap = async url => {
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      // If the URL can be opened, open it in the map app
      await Linking.openURL(url);
    } else {
      Alert.alert("Don't know how to open this URL: " + url);
    }
  };

  // Fetch visit data by ID
  const fetchVisits = async () => {
    setIsLoading(true);
    try {
      const response = await getVisitorById(visit_id);
      setVisitData(response?.data || []);
      setLocalStatus(visitData?.visit_status);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching visits data:', error);
    } finally {
      // setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchVisits();
    }, [visit_id]),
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

  const ThreeColumnLayoutMapLink = ({ name, value }) => (
    <View style={styles.newRow}>
      <View style={styles.column40}>
        <Text style={styles.key}>{name}</Text>
      </View>
      <View style={styles.column05}>
        <Text style={styles.divider}>:</Text>
      </View>
      <View style={styles.column55}>
        <TouchableOpacity onPress={() => openMap(value)}>
          <Text style={styles.mapLink}>Open in Maps</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const handleEdit = () => {
    navigation.navigate('EditVisit', {
      visit_id: visit_id,
      visit_no: visit_no,
    });
  };

  const handleUpdateStatus = async status => {
    setIsLoading(true);
    const formData = {
      updated_by: user?.user?.employee_id,
      updated_at: moment().format('YYYY-MM-DD HH:mm:ss'),
      visit_status: status,
    };
    try {
      const response = await updateVisitStatus(visit_id, formData); // Adjust API call to match client addition endpoint
      console.log(response?.data);
      if (response?.success) {
        navigation.navigate('RedirectScreen', {
          visit_id: visit_id,
          visit_no: visit_no,
          redirect: 'VisitDetails',
        });
        Alert.alert('Response', response.message);
      }
    } catch (error) {
      console.log('Error creating client:', error); // Log full error
      Alert.alert(error?.response?.data?.message || 'Failed to update status.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInProgress = () => {
    Alert.alert(
      'Confirmation',
      'Are you sure you want to change status of Visit',
      [
        {
          text: 'No',
          style: 'cancel', // iOS styling, just closes the alert
        },
        { text: 'Yes', onPress: () => handleUpdateStatus('In Progress') },
      ],
    );
  };

  const handleCancel = () => {
    Alert.alert('Confirmation', 'Are you sure you want to cancel visit', [
      {
        text: 'No',
        style: 'cancel', // iOS styling, just closes the alert
      },
      {
        text: 'Yes',
        onPress: () => handleUpdateStatus('Cancel'),
      },
    ]);
  };

  const handleRescheduleSubmit = async ({
    schedule_visit_date,
    schedule_visit_time,
  }) => {
    // console.log('Reschedule Data:', schedule_visit_date, schedule_visit_time);
    try {
      const response = await reScheduleVisit({
        visit_id,
        schedule_visit_date,
        schedule_visit_time,
        updated_by: user.user.employee_id,
      });

      if (response.success) {
        Alert.alert('Success', 'Visit rescheduled successfully!');
        navigation.goBack();
      }
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setRescheduleVisible(false);
    }
  };

  const handleReschedule = () => {
    Alert.alert('Confirmation', 'Are you sure you want to Re-Schedule visit', [
      {
        text: 'Cancel',
        style: 'cancel', // This styles it appropriately on iOS
        onPress: () => {},
      },
      { text: 'OK', onPress: () => setRescheduleVisible(true) },
    ]);
  };

  const handleComplete = () => {
    Alert.alert(
      'Confirmation',
      'Are you sure you want to complete this visit?',
      [
        {
          text: 'Cancel',
          style: 'cancel', // This styles it appropriately on iOS
          onPress: () => console.log('Completion cancelled'),
        },
        {
          text: 'OK',
          onPress: () => handleCompleteVisit(),
          style: 'default', // You can also use "destructive" for red text
        },
      ],
      { cancelable: true }, // Allows dismissing by tapping outside on Android
    );
  };

  const handleCompleteVisit = () => {
    navigation.navigate('VisitComplete', { visit_id: visit_id });
  };

  const getStatusColor = status => {
    switch (status) {
      case 'Scheduled':
        return theme.colors.schedule; // Blue
      case 'In Progress':
        return theme.colors.in_progress;
      case 'Completed':
        return theme.colors.completed; // Green
      case 'Cancel':
        return theme.colors.cancelled; // Red
      case 'Rescheduled':
        return theme.colors.rescheduled; // Yellow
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
          <Text style={styles.loadingText}>Loading visit details...</Text>
        </View>
      );
    }

    // Only render content if we have visitData and it's not empty
    if (!visitData || Object.keys(visitData).length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No visit data available</Text>
        </View>
      );
    }
    // Better handling of empty/missing names
    const getVisitName = user => {
      if (!user?.user) return 'Unknown Visitor';

      const { first_name, middle_name, last_name } = user.user;

      // Filter out empty/null/undefined names and join with spaces
      return (
        [first_name, middle_name, last_name]
          .filter(name => name?.trim()) // Remove empty/whitespace-only names
          .join(' ')
          .trim() || 'Unknown Visitor'
      ); // Fallback if all names are empty
    };
    const visit_name = getVisitName(user);

    return (
      <SafeAreaView>
        <ScrollView>
          <Loading isLoading={isLoading} />
          <RescheduleModal
            visible={rescheduleVisible}
            onClose={() => setRescheduleVisible(false)}
            onReschedule={handleRescheduleSubmit}
            visitData={visitData}
          />
          <ThreeColumnLayout name="Visit No" value={visitData?.visit_no} />
          <ThreeColumnLayout
            name="Reason for Visit"
            value={visitData?.reason_for_visit}
          />
          <ThreeColumnLayout
            name="Visit Date"
            value={moment(visitData?.schedule_visit_date).format('DD-MM-YYYY')}
          />
          <ThreeColumnLayout
            name="Visit Time"
            value={
              visitData?.schedule_visit_time
                ? moment(visitData?.schedule_visit_time, 'HH:mm').format(
                    'hh:mm A',
                  )
                : null
            }
          />

          <ThreeColumnLayout
            name="Company"
            value={visitData?.company_name?.toUpperCase()}
          />
          <ThreeColumnLayout name="Branch" value={visitData?.branch_name} />
          <ThreeColumnLayout name="Latitude" value={visitData?.lat} />
          <ThreeColumnLayout name="Longitude" value={visitData?.lng} />
          <ThreeColumnLayoutMapLink
            name="Google Map Link"
            value={visitData?.google_map}
          />
          <ThreeColumnLayout name="Name" value={visitData?.customer_name} />
          <ThreeColumnLayout name="Mobile" value={visitData?.customer_mobile} />
          <ThreeColumnLayout name="Email" value={visitData?.customer_email} />

          <ThreeColumnLayoutForLongText
            name="Details for Visit"
            value={visitData?.details_for_visit}
          />
          <ThreeColumnLayout
            name="Status"
            value={visitData?.visit_status}
            customStyle={{
              backgroundColor: getStatusColor(visitData?.visit_status),
              alignSelf: 'flex-start',
              color: '#fff',
              borderRadius: 8,
              paddingHorizontal: 8,
              paddingVertical: 4,
            }}
          />
          <ThreeColumnLayout name="Visited By" value={visit_name} />
          <ThreeColumnLayoutForLongText
            name="Feedback"
            value={visitData?.customer_feedback}
          />

          <View style={styles.statusContainer}>
            {visitData?.visit_status === 'Scheduled' && (
              <View style={styles.buttonContainer}>
                <View style={styles.buttonRow}>
                  <View style={[styles.width50, { paddingRight: 4 }]}>
                    <Button title="Edit" color="#6c757d" onPress={handleEdit} />
                  </View>
                  <View style={[styles.width50, { paddingLeft: 4 }]}>
                    <Button
                      title="In-progress"
                      color={theme?.colors?.in_progress}
                      onPress={handleInProgress}
                    />
                  </View>
                </View>
                <View style={styles.buttonRow}>
                  <View style={[styles.width50, { paddingRight: 4 }]}>
                    <Button
                      title="Cancel"
                      color={theme?.colors?.cancelled}
                      onPress={handleCancel}
                    />
                  </View>
                  <View style={[styles.width50, { paddingLeft: 4 }]}>
                    <Button
                      title="Re-schedule"
                      color={theme?.colors?.rescheduled}
                      onPress={() => setRescheduleVisible(true)}
                    />
                  </View>
                </View>
              </View>
            )}

            {visitData?.visit_status === 'In Progress' && (
              <View style={styles.buttonContainer}>
                <View style={styles.buttonRow}>
                  <View style={[styles.width50, { paddingRight: 4 }]}>
                    <Button title="Edit" color="#6c757d" onPress={handleEdit} />
                  </View>
                  <View style={[styles.width50, { paddingLeft: 4 }]}>
                    <Button
                      title="Cancel"
                      color={theme?.colors?.cancelled}
                      onPress={handleCancel}
                    />
                  </View>
                </View>
                <View style={styles.buttonRow}>
                  <View style={[styles.width50, { paddingRight: 4 }]}>
                    <Button
                      title="Re-schedule"
                      color={theme?.colors?.rescheduled}
                      onPress={() => setRescheduleVisible(true)}
                    />
                  </View>
                  <View style={[styles.width50, { paddingLeft: 4 }]}>
                    <Button
                      title="Complete"
                      color={theme?.colors?.completed}
                      onPress={handleComplete}
                    />
                  </View>
                </View>
              </View>
            )}

            {visitData?.visit_status === 'Complete' && null}
          </View>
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
});

export default VisitDetails;

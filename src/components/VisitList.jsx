import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme, whiteBackground } from '../../theme';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';

const VisitList = ({ item, index }) => {
  const navigation = useNavigation();
  const [showFullText, setShowFullText] = useState(false);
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
    Alert.alert('Detail', longText, [
      { text: 'OK', onPress: () => console.log('OK Pressed') },
    ]);
  };

  const viewDetailHandler = data => {
    navigation.navigate('VisitDetails', {
      visit_id: item?.visit_id,
      visit_no: item?.visit_no,
      visit_status: item?.visit_status,
      redirect: '',
    });
  };

  const ThreeColumnLayout = ({ name, value, customStyle = null }) => (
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

  return (
    <View style={styles.card} key={item?.visit_id}>
      {/* Added index display at the top right */}
      <View style={styles.indexContainer}>
        <Text style={styles.indexText}>#{index + 1}</Text>
      </View>
      <ThreeColumnLayout name="Visit No" value={item?.visit_no} />
      <Text style={styles.divider}></Text>
      <ThreeColumnLayout
        name="Reason for Visit"
        value={item?.reason_for_visit}
      />
      <Text style={styles.divider}></Text>
      <ThreeColumnLayout
        name="Company"
        value={item?.company_name?.toUpperCase()}
      />
      <Text style={styles.divider}></Text>
      <ThreeColumnLayout
        name="Branch"
        value={item?.branch_name?.toUpperCase()}
      />
      <Text style={styles.divider}></Text>
      <ThreeColumnLayout
        name="Status"
        value={item?.visit_status}
        customStyle={{
          backgroundColor: getStatusColor(item?.visit_status),
          alignSelf: 'flex-start',
          color: '#fff',
          borderRadius: 8,
          paddingHorizontal: 8,
          paddingVertical: 4,
        }}
      />
      <Text style={styles.divider}></Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => viewDetailHandler(item)}
      >
        <Text style={styles.buttonText}>View Details</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: whiteBackground,
    borderRadius: 8,
    padding: 16,
    marginTop: 8,
    marginBottom: 8,
    marginHorizontal: 16,
    elevation: 4,
  },

  key: {
    marginRight: 5,
    textTransform: 'capitalize', // Capitalize the keys for better readability
    flex: 1,
    fontSize: 14,
    color: '#000',
    letterSpacing: theme.other.letterSpacing,
  },
  value: {
    flex: 2, // Ensures the value text wraps if too long
    color: '#000',
    fontSize: 14,
    letterSpacing: theme.other.letterSpacing,
  },
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: 8,
    padding: 8,
    marginTop: 5,
  },
  divider: {
    backgroundColor: '#999',
    height: 1,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontFamily: theme.fontFamily.bold,
    letterSpacing: theme.other.letterSpacing,
  },
  newRow: {
    flexDirection: 'row', // Align items in a row
    width: '100%', // Full width of the container
    padding: 0,
    paddingVertical: 5,
  },
  column40: {
    width: '40%',
    justifyContent: 'center',
    alignItems: 'left',
  },
  column05: {
    width: '2%',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  column55: {
    width: '58%',
    justifyContent: 'center',
    alignItems: 'left',
  },
  indexContainer: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  indexText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#666',
  },
});

export default VisitList;

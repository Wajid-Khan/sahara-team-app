// import React, { useContext, useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   //   SafeAreaView,
//   ScrollView,
//   TouchableOpacity,
//   StyleSheet,
// } from 'react-native';
// import { AuthContext } from '../../AuthContext';
// import { theme } from '../../theme';
// import Icon from 'react-native-vector-icons/Ionicons';
// import {
//   getClientsCount,
//   getLatestVisit,
//   getQuotationsCount,
//   getVisitsCount,
// } from '../utils/api';
// import { SafeAreaView } from 'react-native-safe-area-context';
// const ThreeColumnLayout = ({ name, value, customStyle = null }) => (
//   <View style={[styles.newRow]}>
//     <View style={styles.column40}>
//       <Text style={styles.key}>{name}</Text>
//     </View>
//     <View style={styles.column05}>
//       <Text style={styles.key}>-</Text>
//     </View>
//     <View style={styles.column55}>
//       <Text style={[styles.value, customStyle]} numberOfLines={3}>
//         {value ?? '-'}
//       </Text>
//     </View>
//   </View>
// );

// const HomeScreen = ({ navigation }) => {
//   const { user } = useContext(AuthContext);
//   const [visit, setVisit] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [visitsCount, setVisitsCount] = useState(0);
//   const [clientsCount, setClientsCount] = useState(0);
//   const [quotationCount, setQuotationCount] = useState(0);

//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         setLoading(true);
//         const visitsResponse = await getVisitsCount(user.user.created_by);
//         const clientsResponse = await getClientsCount(user.user.created_by);
//         const quotationResponse = await getQuotationsCount();
//         if (visitsResponse.success) setVisitsCount(visitsResponse.count);
//         if (clientsResponse.success) setClientsCount(clientsResponse.count);
//         if (quotationResponse.success)
//           setQuotationCount(quotationResponse.count);
//       } catch (err) {
//         console.log(err.message || 'Failed to load statistics');
//       } finally {
//         setLoading(false);
//       }
//     };

//     const fetchVisit = async () => {
//       try {
//         setLoading(true);
//         const response = await getLatestVisit(user.user.created_by);
//         if (response.success) {
//           setVisit(response.data);
//         }
//       } catch (err) {
//         console.error('Fetch visit error:', err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchVisit();
//     fetchStats();
//   }, [user.user.created_by]);

//   const handleVisits = () => {
//     navigation.navigate('Visits');
//   };
//   const getStatusColor = status => {
//     switch (status) {
//       case 'Scheduled':
//         return theme.colors.schedule; // Blue
//       case 'In Progress':
//         return theme.colors.in_progress;
//       case 'Completed':
//         return theme.colors.completed; // Green
//       case 'Cancel':
//         return theme.colors.cancelled; // Red
//       case 'Rescheduled':
//         return theme.colors.rescheduled; // Yellow
//       default:
//         return '#6c757d'; // Default Gray if no match
//     }
//   };
//   const handleQuotations = () => {
//     navigation.navigate('Quotations');
//   };
//   const handleVisit = () => {
//     navigation.navigate('Visits');
//   };
//   return (
//     <>
//       <SafeAreaView style={{ flex: 1, backgroundColor: '#395fcf' }}>
//         <ScrollView>
//           <View style={styles.container}>
//             {/* First Row */}
//             {loading ? (
//               <View style={styles.firstRow}>
//                 <View style={styles.assignmentCard}>
//                   <Text style={styles.assignmentText}>Recent Visit</Text>
//                   <View style={styles.subjectsContainer}>
//                     <ThreeColumnLayout name="Visit No" value="....." />
//                     <Text style={styles.divider} />
//                     <ThreeColumnLayout name="Reason for Visit" value="....." />
//                     <Text style={styles.divider} />
//                     <ThreeColumnLayout name="Company" value="....." />
//                     <Text style={styles.divider} />
//                     <ThreeColumnLayout name="Branch" value="....." />
//                     <Text style={styles.divider} />
//                     <ThreeColumnLayout name="Status" value="....." />
//                   </View>
//                   <View style={[styles.viewButton, { opacity: 0.5 }]}>
//                     <View
//                       style={{
//                         backgroundColor: '#e1e1e1',
//                         flexDirection: 'row',
//                         padding: 5,
//                         borderRadius: 5,
//                       }}
//                     >
//                       <Text style={[styles.viewText, { color: 'transparent' }]}>
//                         VIEW
//                       </Text>
//                     </View>
//                   </View>
//                 </View>
//               </View>
//             ) : (
//               <View style={styles.firstRow}>
//                 <View style={styles.assignmentCard}>
//                   <Text style={styles.assignmentText}>Recent Visit</Text>
//                   <View style={styles.subjectsContainer}>
//                     <ThreeColumnLayout
//                       name="Visit No"
//                       value={visit?.visit_no}
//                     />
//                     <View style={styles.divider} />
//                     <ThreeColumnLayout
//                       name="Reason for Visit"
//                       value={visit?.reason_for_visit}
//                     />
//                     <View style={styles.divider} />
//                     <ThreeColumnLayout
//                       name="Company"
//                       value={visit?.company_name?.toUpperCase()}
//                     />
//                     {/* <ThreeColumnLayout
//                       name="Company"
//                       value={visit?.company_name?.toUpperCase()}
//                     /> */}
//                     <View style={styles.divider} />
//                     <ThreeColumnLayout
//                       name="Branch"
//                       value={visit?.branch_name?.toUpperCase()}
//                     />
//                     <View style={styles.divider} />
//                     <ThreeColumnLayout
//                       name="Status"
//                       value={visit?.visit_status}
//                       customStyle={{
//                         backgroundColor: getStatusColor(visit?.visit_status),
//                         alignSelf: 'flex-start',
//                         color: '#fff',
//                         borderRadius: 8,
//                         paddingHorizontal: 8,
//                         paddingVertical: 4,
//                       }}
//                     />
//                   </View>
//                   <TouchableOpacity
//                     style={styles.viewButton}
//                     onPress={() =>
//                       navigation.navigate('VisitDetails', {
//                         visit_id: visit?.visit_id,
//                         visit_no: visit?.visit_no,
//                         visit_status: visit?.visit_status,
//                       })
//                     }
//                   >
//                     <View
//                       style={{
//                         backgroundColor: theme.colors.primary,
//                         flexDirection: 'row',
//                         padding: 5,
//                         borderRadius: 5,
//                       }}
//                     >
//                       <Text style={[styles.viewText, { color: '#fff' }]}>
//                         VIEW
//                       </Text>
//                       <Icon
//                         name="arrow-forward-outline"
//                         size={20}
//                         color="#fff"
//                       />
//                     </View>
//                   </TouchableOpacity>
//                 </View>
//               </View>
//             )}

//             {/* Second Row */}
//             <View style={styles.secondRow}>
//               <View style={styles.smallCard}>
//                 <View style={{ flexDirection: 'row' }}>
//                   <Icon name="people-outline" size={24} color="#000" />
//                   <Text style={[styles.smallCardText, { paddingLeft: 5 }]}>
//                     Clients
//                   </Text>
//                 </View>
//                 <Text style={styles.smallCardCount}>{clientsCount}</Text>
//                 <TouchableOpacity
//                   style={styles.viewButton}
//                   onPress={() => navigation.navigate('Clients')}
//                 >
//                   <View
//                     style={{
//                       backgroundColor: theme.colors.primary,
//                       flexDirection: 'row',
//                       padding: 5,
//                       borderRadius: 5,
//                     }}
//                   >
//                     {/* <Text style={[styles.viewText, { color: '#fff' }]}>VIEW</Text> */}
//                     <Icon name="arrow-forward-outline" size={20} color="#fff" />
//                   </View>
//                 </TouchableOpacity>
//               </View>

//               <View style={styles.smallCard}>
//                 <View style={{ flexDirection: 'row' }}>
//                   <Icon name="business-outline" size={24} color="#000" />
//                   <Text style={[styles.smallCardText, { paddingLeft: 5 }]}>
//                     Visits
//                   </Text>
//                 </View>
//                 <Text style={styles.smallCardCount}>{visitsCount}</Text>
//                 <TouchableOpacity
//                   style={styles.viewButton}
//                   onPress={handleVisit}
//                 >
//                   <View
//                     style={{
//                       backgroundColor: theme.colors.primary,
//                       flexDirection: 'row',
//                       padding: 5,
//                       borderRadius: 5,
//                     }}
//                   >
//                     <Icon name="arrow-forward-outline" size={20} color="#fff" />
//                   </View>
//                 </TouchableOpacity>
//               </View>
//             </View>

//             {/* Third Row */}
//             <View style={[styles.secondRow, { marginVertical: 10 }]}>
//               <View style={styles.smallCard}>
//                 <View style={{ flexDirection: 'row' }}>
//                   <Icon name="receipt-outline" size={24} color="#000" />
//                   <Text style={[styles.smallCardText, { paddingLeft: 5 }]}>
//                     Quotations
//                   </Text>
//                 </View>
//                 <Text style={styles.smallCardCount}>{quotationCount}</Text>
//                 <TouchableOpacity
//                   style={styles.viewButton}
//                   onPress={handleQuotations}
//                 >
//                   <View
//                     style={{
//                       backgroundColor: theme.colors.primary,
//                       flexDirection: 'row',
//                       padding: 5,
//                       borderRadius: 5,
//                     }}
//                   >
//                     <Icon name="arrow-forward-outline" size={20} color="#fff" />
//                   </View>
//                 </TouchableOpacity>
//               </View>
//             </View>
//           </View>
//         </ScrollView>
//       </SafeAreaView>
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#395fcf',
//     paddingVertical: 16,
//     paddingHorizontal: 10,
//   },
//   firstRow: {
//     flex: 0,
//     marginBottom: 10,
//     // minHeight: 200,
//   },
//   secondRow: {
//     flex: 1,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 10,
//   },
//   assignmentCard: {
//     backgroundColor: '#ffffff',
//     borderRadius: 10,
//     padding: 12,
//     marginHorizontal: 5,
//     alignSelf: 'stretch',
//   },
//   assignmentCount: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   assignmentText: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#000',
//     marginBottom: 15,
//     letterSpacing: theme.other.letterSpacing,
//   },
//   subjectsContainer: {
//     // flexDirection: 'row',
//     // justifyContent: 'space-between',
//     marginBottom: 6,
//   },
//   subject: {
//     backgroundColor: '#f3f3f3',
//     borderRadius: 8,
//     padding: 10,
//     alignItems: 'center',
//   },
//   subjectTitle: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   subjectTime: {
//     fontSize: 12,
//     color: '#555',
//   },
//   viewButton: {
//     flexDirection: 'row',
//     marginTop: 8,
//     justifyContent: 'flex-end',
//   },
//   viewText: {
//     color: '#395fcf',
//     fontWeight: 'bold',
//   },
//   smallCard: {
//     backgroundColor: '#ffffff',
//     flex: 1,
//     borderRadius: 10,
//     padding: 15,
//     marginHorizontal: 5,
//     justifyContent: 'space-between',
//   },
//   smallCardCount: {
//     fontSize: 30,
//     fontWeight: 'bold',
//     color: '#000',
//   },
//   smallCardText: {
//     fontSize: 18,
//     color: '#000',
//     marginBottom: 10,
//   },
//   newRow: {
//     flexDirection: 'row',
//     width: '100%',
//     paddingVertical: 4, // tighter spacing between rows
//     alignItems: 'center',
//   },
//   column40: {
//     width: '40%',
//     justifyContent: 'center',
//     alignItems: 'flex-start',
//   },
//   column05: {
//     width: '2%',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 10,
//   },
//   column55: {
//     width: '58%',
//     justifyContent: 'center',
//     alignItems: 'flex-start',
//   },
//   divider: {
//     backgroundColor: '#e6e6e6',
//     height: 1,
//   },
//   key: {
//     marginRight: 5,
//     textTransform: 'capitalize', // Capitalize the keys for better readability
//     flex: 1,
//     fontSize: 14,
//     color: '#000',
//     letterSpacing: theme.other.letterSpacing,
//   },
//   value: {
//     flex: 2, // Ensures the value text wraps if too long
//     color: '#000',
//     fontSize: 14,
//     letterSpacing: theme.other.letterSpacing,
//   },
//   loadingPlaceholder: {
//     height: 20,
//     backgroundColor: '#e1e1e1',
//     borderRadius: 4,
//     marginVertical: 2,
//   },
// });

// export default HomeScreen;

import React, { useContext, useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  FlatList,
} from 'react-native';
// Note: Assuming these imports are correct based on your previous code
import { AuthContext } from '../../AuthContext';
import { theme } from '../../theme';
import Icon from 'react-native-vector-icons/Ionicons';
import {
  getClientsCount,
  getLatestVisit,
  getQuotationsCount,
  getVisitsCount,
} from '../utils/api';
import { SafeAreaView } from 'react-native-safe-area-context';

// --- Reusable Components for the New Design ---

// 1. Quick Action Button (Horizontal Scroll)
const QuickActionButton = ({ iconName, label, color, onPress }) => (
  <TouchableOpacity style={styles.quickActionCard} onPress={onPress}>
    <View style={[styles.quickActionIconContainer, { backgroundColor: color }]}>
      <Icon name={iconName} size={28} color="#fff" />
    </View>
    <Text style={styles.quickActionLabel}>{label}</Text>
  </TouchableOpacity>
);

// 2. KPI Summary Card
const KPICard = ({ iconName, label, count, color, onPress }) => (
  <TouchableOpacity style={styles.kpiCard} onPress={onPress}>
    <View style={styles.kpiHeader}>
      <Text style={styles.kpiCount}>{count}</Text>
      <Icon name={iconName} size={24} color={color} />
    </View>
    <Text style={styles.kpiLabel}>{label}</Text>
  </TouchableOpacity>
);

// 3. Recent Activity/Visit Card
const RecentActivityCard = ({ visit, statusColor, onPress }) => {
  // Simple mock function to get a human-readable time difference
  const getTimeAgo = () => {
    if (!visit?.created_at) return 'Just now';
    // Mock logic: assumes created_at exists
    return '1 hour ago';
  };

  return (
    <TouchableOpacity style={styles.activityCard} onPress={onPress}>
      <View style={styles.activityIconContainer}>
        <Icon name="calendar-outline" size={24} color={theme.colors.primary} />
      </View>
      <View style={styles.activityContent}>
        <Text style={styles.activityTitle} numberOfLines={1}>
          Visit: {visit?.company_name?.toUpperCase() || 'N/A'}
        </Text>
        <Text style={styles.activityDetail} numberOfLines={1}>
          Reason: {visit?.reason_for_visit || 'No reason provided'}
        </Text>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 4,
          }}
        >
          <Text
            style={[
              styles.activityStatus,
              { backgroundColor: statusColor, color: '#fff' },
            ]}
          >
            {visit?.visit_status || 'Unknown'}
          </Text>
          <Text style={styles.activityTime}>{getTimeAgo()}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

// --- Main HomeScreen Component ---
const HomeScreen = ({ navigation }) => {
  const { user } = useContext(AuthContext);
  const [visit, setVisit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [visitsCount, setVisitsCount] = useState(0);
  const [clientsCount, setClientsCount] = useState(0);
  // Using quotationCount as a proxy for "Pending Quotations" count in the KPI
  const [quotationCount, setQuotationCount] = useState(0);
  const [latestActivities, setLatestActivities] = useState([]); // Array for activity feed

  // Map module actions to navigation
  const handleNavigate = (screenName, params = {}) => {
    navigation.navigate(screenName, params);
  };

  const getStatusColor = status => {
    switch (status) {
      case 'Scheduled':
        return theme.colors.schedule || '#395fcf'; // Blue
      case 'In Progress':
        return theme.colors.in_progress || '#ffc107'; // Yellow
      case 'Completed':
        return theme.colors.completed || '#28a745'; // Green
      case 'Cancel':
        return theme.colors.cancelled || '#dc3545'; // Red
      case 'Rescheduled':
        return theme.colors.rescheduled || '#ff9800'; // Orange
      default:
        return '#6c757d'; // Default Gray if no match
    }
  };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const userId = user?.user?.created_by;
        if (!userId) {
          console.error('User ID not available.');
          return;
        }

        const [
          visitsResponse,
          clientsResponse,
          quotationResponse,
          latestVisitResponse,
        ] = await Promise.all([
          getVisitsCount(userId),
          getClientsCount(userId),
          // Assuming a function exists to get Pending count, but using total for now
          getQuotationsCount(),
          getLatestVisit(userId),
        ]);

        // Update states
        if (visitsResponse.success) setVisitsCount(visitsResponse.count);
        if (clientsResponse.success) setClientsCount(clientsResponse.count);
        if (quotationResponse.success)
          setQuotationCount(quotationResponse.count); // Pending Qty

        if (latestVisitResponse.success && latestVisitResponse.data) {
          const latestVisitData = latestVisitResponse.data;
          setVisit(latestVisitData);

          // Populate a simple activity feed with the latest visit for design purposes
          setLatestActivities([
            {
              id: latestVisitData.visit_id,
              type: 'Visit',
              data: latestVisitData,
              timestamp: latestVisitData.created_at || new Date().toISOString(),
            },
          ]);
        }
      } catch (err) {
        console.error('Failed to load dashboard data:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user.user.created_by]);

  if (loading) {
    return (
      <SafeAreaView
        style={[
          styles.flexContainer,
          { justifyContent: 'center', alignItems: 'center' },
        ]}
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={{ marginTop: 10 }}>Loading Dashboard...</Text>
      </SafeAreaView>
    );
  }

  // Define Quick Actions
  const quickActions = [
    {
      label: 'New Quotation',
      icon: 'receipt-outline',
      color: '#395fcf', // Blue
      onPress: () => handleNavigate('AddQuotation'),
    },
    {
      label: 'New Client',
      icon: 'person-add-outline',
      color: '#28a745', // Green
      onPress: () => handleNavigate('AddClient'),
    },
    {
      label: 'Schedule Visit',
      icon: 'calendar-outline',
      color: '#ff9800', // Orange
      onPress: () => handleNavigate('AddVisit'),
    },
  ];

  // Define KPI Data
  const kpiData = [
    {
      label: 'Total Clients',
      count: clientsCount,
      icon: 'people-outline',
      color: '#395fcf',
      onPress: () => handleNavigate('Clients'),
    },
    {
      label: 'Total Visits',
      count: visitsCount,
      icon: 'calendar-sharp',
      color: '#ff9800',
      onPress: () => handleNavigate('Visits'),
    },
    {
      label: 'Pending Quotations',
      // Assuming quotationCount is total, use it here. Ideally, this would be a separate API call.
      count: quotationCount,
      icon: 'document-text-outline',
      color: '#dc3545', // Red for pending/alert
      onPress: () => handleNavigate('Quotations', { filter: 'Pending' }),
    },
    {
      label: 'Delivery Challans',
      count: 0, // Placeholder as no API for this exists yet
      icon: 'car-outline',
      color: '#28a745',
      onPress: () => handleNavigate('DeliveryChallan'),
    },
  ];

  return (
    <SafeAreaView style={styles.flexContainer}>
      {/* 1. Header (Mocked to simulate App Bar) */}
      {/* <View style={styles.header}>
        <Text style={styles.headerTitle}>BizFlow</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.headerIconWrapper}>
            <Icon name="search-outline" size={24} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIconWrapper}>
            <Icon name="notifications-outline" size={24} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIconWrapper}>
            <Icon name="person-circle-outline" size={24} color="#000" />
          </TouchableOpacity>
        </View>
      </View> */}

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* 2. Quick Action Cards (Horizontal Scroll) */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <FlatList
          horizontal
          data={quickActions}
          renderItem={({ item }) => (
            <QuickActionButton
              iconName={item.icon}
              label={item.label}
              color={item.color}
              onPress={item.onPress}
            />
          )}
          keyExtractor={item => item.label}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.quickActionsContainer}
        />

        {/* 3. KPI Summary (2x2 Grid) */}
        <Text style={styles.sectionTitle}>Performance Summary</Text>
        <View style={styles.kpiGrid}>
          {kpiData.map(kpi => (
            <KPICard
              key={kpi.label}
              iconName={kpi.icon}
              label={kpi.label}
              count={kpi.count}
              color={kpi.color}
              onPress={kpi.onPress}
            />
          ))}
        </View>

        {/* 4. Recent Activity Feed (Using the Latest Visit) */}
        {/* <Text style={styles.sectionTitle}>Recent Activity</Text>
        <View style={styles.recentActivityContainer}>
          {visit ? (
            <RecentActivityCard
              visit={visit}
              statusColor={getStatusColor(visit?.visit_status)}
              onPress={() =>
                handleNavigate('VisitDetails', {
                  visit_id: visit.visit_id,
                  visit_no: visit.visit_no,
                  visit_status: visit.visit_status,
                })
              }
            />
          ) : (
            <View style={styles.noActivityCard}>
              <Text style={styles.noActivityText}>No recent visits found.</Text>
            </View>
          )}
        </View> */}
      </ScrollView>
      {/* The bottom tab bar would typically be outside this component, 
          managed by a Tab Navigator, but the design is complete above. */}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  flexContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5', // Light background
  },
  scrollContainer: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },

  // --- Header Styles ---
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000',
  },
  headerIcons: {
    flexDirection: 'row',
  },
  headerIconWrapper: {
    marginLeft: 15,
  },

  // --- General Section Styles ---
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginTop: 20,
    marginBottom: 10,
    paddingHorizontal: 5,
  },

  // --- 2. Quick Actions Styles ---
  quickActionsContainer: {
    paddingVertical: 5,
  },
  quickActionCard: {
    alignItems: 'center',
    marginHorizontal: 8,
  },
  quickActionIconContainer: {
    width: 65,
    height: 65,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  quickActionLabel: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '500',
    color: '#444',
    textAlign: 'center',
  },

  // --- 3. KPI Summary Styles ---
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 5,
  },
  kpiCard: {
    backgroundColor: '#fff',
    width: '47%', // Allows for two columns with spacing
    marginBottom: 15,
    borderRadius: 12,
    padding: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    justifyContent: 'space-between',
    minHeight: 100,
  },
  kpiHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  kpiCount: {
    fontSize: 32,
    fontWeight: '700',
    color: '#000',
  },
  kpiLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
    marginTop: 5,
  },

  // --- 4. Recent Activity Styles (Replacing Assignment Card) ---
  recentActivityContainer: {
    paddingHorizontal: 5,
  },
  activityCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  activityIconContainer: {
    marginRight: 15,
    backgroundColor: '#f0f8ff', // Very light background for icon
    borderRadius: 8,
    padding: 8,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  activityDetail: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  activityStatus: {
    fontSize: 12,
    fontWeight: 'bold',
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
    textTransform: 'uppercase',
  },
  activityTime: {
    fontSize: 12,
    color: '#999',
  },
  noActivityCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eee',
  },
  noActivityText: {
    color: '#999',
    fontSize: 14,
  },

  // Note: Old styles (like ThreeColumnLayout styles) were removed or replaced
  // for a cleaner, modern layout.
});

export default HomeScreen;

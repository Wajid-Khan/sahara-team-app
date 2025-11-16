// import {
//   ScrollView,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
//   Alert,
//   Button,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { theme, whiteBackground } from '../../theme';
// import { useNavigation } from '@react-navigation/native';
// import { useState } from 'react';
// import { useRoute } from '@react-navigation/native';

// const ClientList = ({ item }) => {
//   const navigation = useNavigation();

//   const viewDetailHandler = data => {
//     navigation.navigate('ClientDetails', {
//       client_id: item?.client_id,
//       client_no: item?.client_no,
//       status: item?.status,
//       redirect: '',
//     });
//   };

//   const ThreeColumnLayout = ({ name, value, customStyle = null }) => (
//     <View style={styles.newRow}>
//       <View style={styles.column40}>
//         <Text style={styles.key}>{name}</Text>
//       </View>
//       <View style={styles.column05}>
//         <Text style={styles.divider}>:</Text>
//       </View>
//       <View style={styles.column55}>
//         <Text style={[styles.value, customStyle]}>{value}</Text>
//       </View>
//     </View>
//   );

//   const getStatusColor = status => {
//     switch (status) {
//       case true:
//         return theme.colors.completed; // Blue
//       default:
//         return '#6c757d'; // Default Gray if no match
//     }
//   };

//   const handleEditClient = () => {
//     navigation.navigate('EditClient', { client_id: item.client_id });
//   };

//   const handleContacts = () => {
//     navigation.navigate('Contacts', { client_id: item.client_id });
//   };

//   const handleBranches = () => {
//     navigation.navigate('Branches', { client_id: item.client_id });
//   };

//   return (
//     <View style={styles.card} key={item?.cient_id}>
//       <ThreeColumnLayout name="Client No" value={item?.client_no} />
//       <Text style={styles.divider}></Text>
//       <ThreeColumnLayout name="Company Name" value={item?.company_name} />
//       <Text style={styles.divider}></Text>
//       <ThreeColumnLayout name="Client Type" value={item?.client_type} />
//       <Text style={styles.divider}></Text>
//       <ThreeColumnLayout name="Mobile" value={item?.mobile} />
//       <Text style={styles.divider}></Text>
//       <ThreeColumnLayout
//         name="Client Status"
//         value={item?.status ? 'Active' : 'Inactive'}
//         customStyle={{
//           backgroundColor: getStatusColor(item?.status),
//           alignSelf: 'flex-start',
//           color: '#fff',
//           borderRadius: 8,
//           paddingHorizontal: 8,
//           paddingVertical: 4,
//         }}
//       />
//       <Text style={styles.divider}></Text>

//       <View style={{ marginTop: 10 }}>
//         <View style={styles.buttonRow}>
//           <View style={[styles.width50, { paddingRight: 1 }]}>
//             <Button
//               title="View More"
//               color={theme?.colors?.schedule}
//               onPress={() => viewDetailHandler(item)}
//             />
//           </View>
//           <View style={[styles.width50, { paddingLeft: 1 }]}>
//             <Button
//               title="Edit"
//               color={theme?.colors?.schedule}
//               onPress={handleEditClient}
//             />
//           </View>
//         </View>
//         <View style={styles.buttonRow}>
//           <View style={[styles.width50, { paddingRight: 1 }]}>
//             <Button
//               title="Contacts"
//               color={theme?.colors?.schedule}
//               onPress={handleContacts}
//             />
//           </View>
//           <View style={[styles.width50, { paddingLeft: 1 }]}>
//             <Button
//               title="Branches"
//               color={theme?.colors?.schedule}
//               onPress={handleBranches}
//             />
//           </View>
//         </View>
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: whiteBackground,
//     borderRadius: 8,
//     padding: 16,
//     marginTop: 16,
//     marginBottom: 8,
//     marginHorizontal: 16,
//     elevation: 4,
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
//   button: {
//     backgroundColor: theme.colors.primary,
//     borderRadius: 8,
//     padding: 8,
//     marginTop: 5,
//   },
//   divider: {
//     backgroundColor: '#999',
//     height: 1,
//   },
//   buttonText: {
//     color: '#fff',
//     textAlign: 'center',
//     fontSize: 16,
//     fontFamily: theme.fontFamily.bold,
//     letterSpacing: theme.other.letterSpacing,
//   },
//   newRow: {
//     flexDirection: 'row', // Align items in a row
//     width: '100%', // Full width of the container
//     padding: 0,
//     paddingVertical: 5,
//   },
//   column40: {
//     width: '40%',
//     justifyContent: 'center',
//     alignItems: 'left',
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
//     alignItems: 'left',
//   },
//   buttonRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginVertical: 0,
//     marginBottom: 0,
//   },
//   width50: { width: '50%', paddingHorizontal: 0, paddingBottom: 2 },
// });

// export default ClientList;

import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { whiteBackground, theme } from '../../theme';

const ClientList = ({ item, index }) => {
  const navigation = useNavigation();

  const viewDetailHandler = data => {
    navigation.navigate('ClientDetails', {
      client_id: item?.client_id,
      client_no: item?.client_no,
      status: item?.status,
      redirect: '',
    });
  };

  const handleEditClient = () => {
    navigation.navigate('EditClient', { client_id: item.client_id });
  };

  const handleContacts = () => {
    navigation.navigate('Contacts', { client_id: item.client_id });
  };

  const handleBranches = () => {
    navigation.navigate('Branches', { client_id: item.client_id });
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
    return status ? theme.colors.completed : '#6c757d';
  };

  return (
    <View style={styles.card}>
      {/* Index display at top right - matches Visits pattern */}
      <View style={styles.indexContainer}>
        <Text style={styles.indexText}>#{index + 1}</Text>
      </View>

      <ThreeColumnLayout name="Client No" value={item?.client_no} />
      <View style={styles.dividerLine} />
      <ThreeColumnLayout name="Company Name" value={item?.company_name} />
      <View style={styles.dividerLine} />
      <ThreeColumnLayout name="Client Type" value={item?.client_type} />
      <View style={styles.dividerLine} />
      <ThreeColumnLayout name="Mobile" value={item?.mobile} />
      <View style={styles.dividerLine} />
      <ThreeColumnLayout
        name="Client Status"
        value={item?.status ? 'Active' : 'Inactive'}
        customStyle={{
          backgroundColor: getStatusColor(item?.status),
          alignSelf: 'flex-start',
          color: '#fff',
          borderRadius: 8,
          paddingHorizontal: 8,
          paddingVertical: 4,
        }}
      />
      <View style={styles.dividerLine} />

      {/* Action buttons - converted to TouchableOpacity for better styling */}
      <View style={styles.actionsContainer}>
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.actionButton, styles.viewMoreButton]}
            onPress={() => viewDetailHandler(item)}
          >
            <Text style={styles.actionButtonText}>View More</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.editButton]}
            onPress={handleEditClient}
          >
            <Text style={styles.actionButtonText}>Edit</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.actionButton, styles.branchesButton]}
            onPress={handleBranches}
          >
            <Text style={styles.actionButtonText}>Branches</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.contactsButton]}
            onPress={handleContacts}
          >
            <Text style={styles.actionButtonText}>Contacts</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: whiteBackground,
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 8,
    elevation: 4,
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
  key: {
    marginRight: 5,
    textTransform: 'capitalize',
    flex: 1,
    fontSize: 14,
    color: '#000',
    letterSpacing: theme.other.letterSpacing,
  },
  value: {
    flex: 2,
    color: '#000',
    fontSize: 14,
    letterSpacing: theme.other.letterSpacing,
  },
  dividerLine: {
    backgroundColor: '#999',
    height: 1,
    marginVertical: 4,
  },
  newRow: {
    flexDirection: 'row',
    width: '100%',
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
  actionsContainer: {
    marginTop: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 3,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
    marginHorizontal: 2,
  },
  viewMoreButton: {
    backgroundColor: theme.colors.primary,
  },
  editButton: {
    backgroundColor: theme.colors.primary,
  },
  contactsButton: {
    backgroundColor: theme.colors.primary,
  },
  branchesButton: {
    backgroundColor: theme.colors.primary,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default ClientList;

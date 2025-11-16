// import React, {
//   useState,
//   useEffect,
//   useRef,
//   useContext,
//   useCallback,
// } from 'react';
// import {
//   View,
//   ScrollView,
//   TouchableOpacity,
//   Text,
//   StyleSheet,
//   FlatList,
//   ActivityIndicator,
//   Alert,
//   BackHandler,
// } from 'react-native';
// import { useFocusEffect, useNavigation } from '@react-navigation/native';
// import { AuthContext } from '../../../AuthContext';
// import { getContacts } from '../../utils/api';
// import ContactList from './ContactList';
// import Search from '../../components/Search';
// import Loading from '../../components/Loading';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import FilterModal from '../../components/ContactFilterModal';

// const Contacts = ({ navigation, route }) => {
//   const [data, setData] = useState([]);
//   const [page, setPage] = useState(1);
//   const [isLoading, setIsLoading] = useState(false);
//   const [hasMore, setHasMore] = useState(true);
//   const [totalRecords, setTotalRecords] = useState(0);
//   const [searchQuery, setSearchQuery] = useState('');
//   const filterModalRef = useRef();
//   const { user } = useContext(AuthContext);
//   const { client_id } = route.params;

//   const [filters, setFilters] = useState({
//     name: '',
//     email: '',
//     mobile: '',
//     branch: '', // Added branch to filters
//   });

//   const handleSearch = query => {
//     setSearchQuery(query);
//   };

//   const fetchContactsData = async (pageNum = 1, resetData = false) => {
//     if (isLoading) return;
//     setIsLoading(true);

//     try {
//       const pageSize = 10;
//       const params = {
//         // ...appliedFilters,
//         page: pageNum,
//         pageSize,
//         client_id,
//       };

//       // Remove empty filter values
//       Object.keys(params).forEach(key => {
//         if (params[key] === '') {
//           delete params[key];
//         }
//       });

//       const response = await getContacts(params);
//       console.log('Contacts Response:', response);
//       if (response.data.length > 0) {
//         const newData = resetData ? response.data : [...data, ...response.data];
//         setData(newData);
//         setTotalRecords(response.totalRecords);
//         setPage(pageNum + 1);
//         setHasMore(newData.length < response.totalRecords);
//       } else {
//         setHasMore(false);
//         if (resetData) setData([]);
//       }
//     } catch (error) {
//       console.error('Error fetching contacts:', error);
//       Alert.alert('Error', 'Failed to fetch contacts', error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const loadMoreData = () => {
//     if (hasMore && !isLoading) {
//       fetchContactsData(page);
//     }
//   };

//   useFocusEffect(
//     useCallback(() => {
//       setData([]);
//       setPage(1); // Reset to first page
//       setHasMore(true);
//       fetchContactsData(1, true);
//     }, [user, filters]), // Added filters to dependencies
//   );

//   useEffect(() => {
//     const backHandler = BackHandler.addEventListener(
//       'hardwareBackPress',
//       () => {
//         // navigation.goBack();
//         navigation.navigate('Clients'); // Navigate to Clients instead of Home
//         return true; // Prevent default behavior
//       },
//     );
//     return () => backHandler.remove();
//   }, [navigation]);

//   // Optimized filtering for local search
//   const filteredData = searchQuery
//     ? data.filter(
//         contact =>
//           contact.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//           contact.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
//           contact.mobile?.includes(searchQuery),
//       )
//     : data;

//   // Reset filters and refresh data
//   // const handleResetFilters = () => {
//   //     const defaultFilters = {
//   //         name: '',
//   //         email: '',
//   //         mobile: '',
//   //         branch: ''
//   //     };
//   //     setFilters(defaultFilters);
//   //     setSearchQuery('');
//   //     setData([]);
//   //     setPage(1);
//   //     setHasMore(true);
//   //     fetchContactsData(1, true, defaultFilters);
//   // };

//   // // Apply new filters and refresh data
//   // const handleApplyFilters = (newFilters) => {
//   //     setFilters(newFilters);
//   //     setSearchQuery(''); // Clear search query when applying filters
//   //     setData([]);
//   //     setPage(1);
//   //     setHasMore(true);
//   //     fetchContactsData(1, true, newFilters);
//   // };

//   return (
//     <View style={{ flex: 1 }}>
//       <View style={styles.searchRow}>
//         <View style={{ flex: 1 }}>
//           <Search
//             searchText="Search Contact..."
//             onSearch={handleSearch}
//             value={searchQuery}
//           />
//         </View>
//         <TouchableOpacity
//           style={styles.filterButton}
//           onPress={() => filterModalRef.current?.open()}
//         >
//           <MaterialIcons
//             name="filter-alt"
//             size={22}
//             color={
//               Object.values(filters).some(f => f !== '') ? '#395fcf' : '#fff'
//             }
//           />
//         </TouchableOpacity>
//       </View>

//       <FlatList
//         data={filteredData}
//         keyExtractor={(item, index) => `${item.id}_${index}`}
//         renderItem={({ item }) => <ContactList item={item} />}
//         onEndReached={loadMoreData}
//         onEndReachedThreshold={0.5}
//         ListFooterComponent={
//           <>
//             {isLoading && <ActivityIndicator style={{ marginVertical: 20 }} />}
//             {!hasMore && data.length > 0 && (
//               <Text style={styles.endOfList}>End of list</Text>
//             )}
//             {data.length === 0 && !isLoading && (
//               <Text style={styles.noResults}>No contacts found</Text>
//             )}
//           </>
//         }
//         contentContainerStyle={{ paddingBottom: 80 }}
//       />

//       {/* <FilterModal
//                 ref={filterModalRef}
//                 initialFilters={filters}
//                 onApply={handleApplyFilters}
//                 onReset={handleResetFilters}
//             /> */}

//       {/* <TouchableOpacity
//                 style={styles.floatingButton}
//                 onPress={() => navigation.navigate('AddContact')}
//             >
//                 <MaterialIcons name="add" size={24} color="#fff" />
//             </TouchableOpacity> */}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   floatingButton: {
//     position: 'absolute',
//     bottom: 16,
//     right: 16,
//     backgroundColor: '#395fcf',
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     alignItems: 'center',
//     justifyContent: 'center',
//     elevation: 8,
//     shadowColor: '#000',
//     shadowOpacity: 0.3,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 4,
//   },
//   loadMoreButton: {
//     marginVertical: 16,
//     marginHorizontal: 20,
//     paddingVertical: 10,
//     backgroundColor: '#395fcf',
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   loadMoreText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   searchRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 8,
//   },
//   filterButton: {
//     backgroundColor: '#395fcf',
//     padding: 10,
//     borderRadius: 5,
//     marginLeft: 8,
//     marginTop: -10,
//   },
//   endOfList: {
//     textAlign: 'center',
//     color: '#333',
//     marginVertical: 20,
//     fontSize: 16,
//     letterSpacing: 1.5,
//   },
//   noResults: {
//     color: '#333',
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//   },
// });

// export default Contacts;

import React, {
  useState,
  useCallback,
  useRef,
  useContext,
  useEffect,
} from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
  Alert,
  ActivityIndicator,
  BackHandler,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { AuthContext } from '../../../AuthContext';
import { getContacts } from '../../utils/api';
import ContactList from './ContactList';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { whiteBackground } from '../../../theme';

const PAGE_SIZE = 10;

const Contacts = ({ route }) => {
  const { client_id } = route.params;
  const [search, setSearch] = useState('');
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const { user } = useContext(AuthContext);
  const navigation = useNavigation();
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    handleRefresh(); // This will reset pagination and fetch fresh data
  }, [refreshKey]);

  const handleBranchDeleted = () => {
    setRefreshKey(prev => prev + 1);
  };

  // Memoized filtered data - matches Visits pattern
  const filteredData = React.useMemo(() => {
    if (!search) return data;
    return data.filter(
      contact =>
        contact.name?.toLowerCase().includes(search.toLowerCase()) ||
        contact.email?.toLowerCase().includes(search.toLowerCase()) ||
        contact.mobile?.toLowerCase().includes(search.toLowerCase()) ||
        contact.designation?.toLowerCase().includes(search.toLowerCase()) ||
        contact.branch_name?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [data, search]);

  // Fetch data - matches Visits pattern
  const fetchContactsData = useCallback(
    async (pageNum = 1, resetData = false) => {
      if (isLoading) return;

      setIsLoading(true);
      try {
        const params = {
          page: pageNum,
          pageSize: PAGE_SIZE,
          client_id,
        };

        const response = await getContacts(params);
        if (response?.data) {
          const newData = resetData
            ? response.data
            : [...data, ...response.data];
          setData(newData);
          setPage(pageNum + 1);
          setHasMore(newData.length < (response.totalRecords || 0));
        } else {
          setHasMore(false);
        }
      } catch (error) {
        console.error('Error fetching contacts:', error);
        Alert.alert('Error', 'Failed to load contacts. Please try again.');
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [isLoading, data, client_id],
  );

  // Handlers - matches Visits pattern
  const loadMoreData = useCallback(() => {
    if (hasMore && !isLoading) {
      fetchContactsData(page);
    }
  }, [hasMore, isLoading, page, fetchContactsData]);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setData([]);
    setPage(1);
    setHasMore(true);
    fetchContactsData(1, true);
  }, [fetchContactsData]);

  // Back handler
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        navigation.navigate('Clients');
        return true;
      },
    );
    return () => backHandler.remove();
  }, [navigation]);

  // Focus effect - matches Visits pattern
  useFocusEffect(
    useCallback(() => {
      handleRefresh();
    }, [client_id, user]),
  );

  // Render functions - matches Visits pattern
  const renderItem = useCallback(
    ({ item, index }) => (
      <ContactList
        item={item}
        index={index}
        onBranchDeleted={handleBranchDeleted}
      />
    ),
    [],
  );

  const renderFooter = useCallback(() => {
    if (isLoading && !isRefreshing && page > 1) {
      return (
        <View style={styles.loadingFooter}>
          <ActivityIndicator size="small" color="#0000ff" />
        </View>
      );
    }
    return null;
  }, [isLoading, isRefreshing, page]);

  return (
    <View style={styles.container}>
      {/* Search row - matches Visits pattern */}
      <View style={styles.searchRow}>
        <View style={[styles.searchContainer, { flex: 1 }]}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search contacts..."
            placeholderTextColor="#999"
            value={search}
            onChangeText={setSearch}
            editable={!isLoading}
            includeFontPadding={false}
            textAlignVertical="center"
          />
          {search.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearch('')}
              style={styles.clearButton}
              disabled={isLoading}
            >
              <MaterialIcons name="clear" size={20} color="#999" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* FlatList - matches Visits pattern */}
      <FlatList
        data={filteredData}
        keyExtractor={(item, index) =>
          String(item.contact_id ?? item.id ?? index)
        }
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={renderFooter}
        onEndReached={loadMoreData}
        onEndReachedThreshold={0.5}
        refreshing={isRefreshing}
        onRefresh={handleRefresh}
        scrollEventThrottle={16}
        ListEmptyComponent={() =>
          !isLoading ? (
            <View style={{ padding: 24, alignItems: 'center' }}>
              <Text style={{ color: '#666' }}>
                {search ? 'No contacts match your search' : 'No contacts found'}
              </Text>
            </View>
          ) : null
        }
      />

      {/* Floating button - matches Visits pattern */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() =>
          navigation.navigate('AddContact', { client_id: client_id })
        }
      >
        <MaterialIcons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eee',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 16,
    paddingBottom: 16,
    backgroundColor: whiteBackground,
    marginBottom: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    height: 40,
  },
  searchInput: {
    flex: 1,
    padding: 0,
    margin: 0,
    paddingLeft: 16,
    paddingRight: 40,
    fontSize: 16,
    color: '#333',
    height: '100%',
  },
  clearButton: {
    position: 'absolute',
    right: 12,
    height: '100%',
    justifyContent: 'center',
  },
  loadingFooter: {
    paddingVertical: 20,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 36,
    right: 16,
    backgroundColor: '#395fcf',
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  listContent: {
    paddingBottom: 80,
  },
});

export default Contacts;

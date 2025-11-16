// // import {
// //   View,
// //   ScrollView,
// //   StyleSheet,
// //   Text,
// //   TouchableOpacity,
// // } from 'react-native';
// // import { SafeAreaView } from 'react-native-safe-area-context';
// // import React, {
// //   useEffect,
// //   useState,
// //   useCallback,
// //   useRef,
// //   useContext,
// // } from 'react';
// // import { getClients, getVisitors } from '../../utils/api';
// // import { useFocusEffect, useNavigation } from '@react-navigation/native';
// // import VisitList from '../../components/VisitList';
// // import Search from '../../components/Search';
// // import Loading from '../../components/Loading';
// // import Icon from 'react-native-vector-icons/Ionicons';
// // import FilterModal from '../../components/ClientFilterModal';
// // import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// // import { AuthContext } from '../../../AuthContext';
// // import moment from 'moment';
// // import ClientList from '../../components/ClientList';

// // const Clients = ({ navigation }) => {
// //   const [data, setData] = useState([]);
// //   const [page, setPage] = useState(1);
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [hasMore, setHasMore] = useState(true);
// //   const [totalRecords, setTotalRecords] = useState(0);
// //   const [searchQuery, setSearchQuery] = useState('');
// //   const filterModalRef = useRef();
// //   const { user } = useContext(AuthContext);

// //   const [filters, setFilters] = useState({
// //     client_no: '',
// //     client_ty: '',
// //   });

// //   const handleSearch = query => {
// //     setSearchQuery(query);
// //   };

// //   const fetchVisitorsData2 = async (
// //     pageNum = 1,
// //     resetData = false,
// //     appliedFilters = filters,
// //   ) => {
// //     if (isLoading || !hasMore) return;
// //     setIsLoading(true);

// //     try {
// //       const pageSize = 10;
// //       const params = {
// //         ...appliedFilters,
// //         page: pageNum,
// //         pageSize,
// //       };
// //       const response = await getClients(params);
// //       if (response.data.length > 0) {
// //         const newData = resetData ? response.data : [...data, ...response.data];
// //         setData(newData);
// //         setTotalRecords(response.totalRecords);
// //         setPage(pageNum + 1);

// //         if (newData.length >= response.totalRecords) {
// //           setHasMore(false);
// //         }
// //       } else {
// //         setHasMore(false);
// //       }
// //     } catch (error) {
// //       console.log('Error fetching data:', error);
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   const loadMoreData = () => {
// //     if (hasMore && !isLoading) {
// //       fetchVisitorsData2(page, false, filters);
// //     }
// //   };

// //   useFocusEffect(
// //     useCallback(() => {
// //       setData([]);
// //       setPage(2);
// //       setHasMore(true);
// //       fetchVisitorsData2(1, true);
// //     }, [user, filters]), // run when user context is ready
// //   );

// //   const filteredData = data.filter(
// //     client =>
// //       client.company_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
// //       client.client_no.includes(searchQuery.toLowerCase()) ||
// //       client.client_type.toLowerCase().includes(searchQuery.toLowerCase()),
// //   );

// //   return (
// //     <>
// //       <ScrollView contentContainerStyle={{ paddingBottom: 60 }}>
// //         <View style={{ flex: 1 }}>
// //           <Loading isLoading={isLoading && data.length === 0} />

// //           <View style={styles.searchRow}>
// //             <View style={{ flex: 1 }}>
// //               <Search searchText="Search Client..." onSearch={handleSearch} />
// //             </View>
// //             <TouchableOpacity
// //               style={styles.filterButton}
// //               onPress={() => filterModalRef.current?.open()}
// //             >
// //               <MaterialIcons name="filter-alt" size={20} color="#fff" />
// //             </TouchableOpacity>
// //           </View>

// //           {filteredData.map((item, index) => (
// //             <ClientList item={item} key={index} />
// //           ))}

// //           {/* Load More Button */}
// //           {hasMore && !isLoading && (
// //             <TouchableOpacity
// //               style={styles.loadMoreButton}
// //               onPress={loadMoreData}
// //             >
// //               <Text style={styles.loadMoreText}>Load More</Text>
// //             </TouchableOpacity>
// //           )}

// //           {isLoading && (
// //             <Text style={{ textAlign: 'center', marginVertical: 10 }}>
// //               Loading...
// //             </Text>
// //           )}
// //         </View>
// //       </ScrollView>
// //       <FilterModal
// //         ref={filterModalRef}
// //         initialFilters={filters}
// //         onApply={filterParams => {
// //           setFilters(filterParams);
// //           setData([]);
// //           setPage(2);
// //           setHasMore(true);
// //           fetchVisitorsData2(1, true, filterParams);
// //           console.log('filterParams: ' + JSON.stringify(filterParams));
// //         }}
// //         onReset={() => {
// //           const defaultFilters = {
// //             client_id: '',
// //             schedule_visit_date_from: '',
// //             schedule_visit_date_to: '',
// //             visit_no: '',
// //             visit_status: '',
// //           };
// //           setFilters(defaultFilters);
// //           setData([]);
// //           setPage(2);
// //           setHasMore(true);
// //           fetchVisitorsData2(1, true, defaultFilters);
// //         }}
// //       />
// //       {/* Floating Button positioned outside the ScrollView */}
// //       <TouchableOpacity
// //         style={styles.floatingButton}
// //         onPress={() => navigation.navigate('AddClient')}
// //       >
// //         <MaterialIcons name="add" size={30} color="#fff" />
// //       </TouchableOpacity>
// //     </>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   floatingButton: {
// //     position: 'absolute',
// //     bottom: 36,
// //     right: 16,
// //     backgroundColor: '#395fcf',
// //     width: 50,
// //     height: 50,
// //     borderRadius: 25,
// //     alignItems: 'center',
// //     justifyContent: 'center',
// //     elevation: 8, // Shadow for Android
// //     shadowColor: '#000', // Shadow for iOS
// //     shadowOpacity: 0.3,
// //     shadowOffset: { width: 0, height: 2 },
// //     shadowRadius: 4,
// //   },
// //   loadMoreButton: {
// //     marginVertical: 16,
// //     marginHorizontal: 20,
// //     paddingVertical: 10,
// //     backgroundColor: '#395fcf',
// //     borderRadius: 8,
// //     alignItems: 'center',
// //   },
// //   loadMoreText: {
// //     color: '#fff',
// //     fontSize: 16,
// //     fontWeight: 'bold',
// //   },
// //   searchRow: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     padding: 8,
// //   },
// //   filterButton: {
// //     backgroundColor: '#395fcf',
// //     padding: 10,
// //     borderRadius: 5,
// //     marginLeft: 4,
// //     marginTop: 0,
// //   },
// // });

// // export default Clients;

// import {
//   View,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   TextInput,
//   FlatList,
//   Alert,
//   ActivityIndicator,
// } from 'react-native';
// import React, { useState, useCallback, useRef, useContext } from 'react';
// import { getClients } from '../../utils/api';
// import { useFocusEffect } from '@react-navigation/native';
// import ClientList from '../../components/ClientList';
// import FilterModal from '../../components/ClientFilterModal';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import { AuthContext } from '../../../AuthContext';
// import { whiteBackground } from '../../../theme';

// const PAGE_SIZE = 10;

// const Clients = ({ navigation }) => {
//   // State management - matches Visits pattern
//   const [search, setSearch] = useState('');
//   const [data, setData] = useState([]);
//   const [page, setPage] = useState(1);
//   const [isLoading, setIsLoading] = useState(false);
//   const [isRefreshing, setIsRefreshing] = useState(false);
//   const [hasMore, setHasMore] = useState(true);
//   const filterModalRef = useRef();
//   const { user } = useContext(AuthContext);

//   const [filters, setFilters] = useState({
//     client_no: '',
//     client_ty: '',
//   });

//   // Memoized filtered data - matches Visits pattern
//   const filteredData = React.useMemo(() => {
//     if (!search) return data;
//     return data.filter(
//       client =>
//         client.client_no?.toLowerCase().includes(search.toLowerCase()) ||
//         client.company_name?.toLowerCase().includes(search.toLowerCase()) ||
//         client.client_type?.toLowerCase().includes(search.toLowerCase()) ||
//         client.mobile?.toLowerCase().includes(search.toLowerCase()),
//     );
//   }, [data, search]);

//   // Fetch data - matches Visits pattern
//   const fetchClientsData = useCallback(
//     async (pageNum = 1, resetData = false, appliedFilters = filters) => {
//       if (isLoading) return;

//       setIsLoading(true);
//       try {
//         const params = {
//           ...appliedFilters,
//           page: pageNum,
//           pageSize: PAGE_SIZE,
//         };

//         const response = await getClients(params);
//         if (response?.data) {
//           const newData = resetData
//             ? response.data
//             : [...data, ...response.data];
//           setData(newData);
//           setPage(pageNum + 1);
//           setHasMore(newData.length < (response.totalRecords || 0));
//         } else {
//           setHasMore(false);
//         }
//       } catch (error) {
//         console.error('Error fetching clients:', error);
//         Alert.alert('Error', 'Failed to load clients. Please try again.');
//       } finally {
//         setIsLoading(false);
//         setIsRefreshing(false);
//       }
//     },
//     [isLoading, data, filters],
//   );

//   // Handlers - matches Visits pattern
//   const loadMoreData = useCallback(() => {
//     if (hasMore && !isLoading) {
//       fetchClientsData(page);
//     }
//   }, [hasMore, isLoading, page, fetchClientsData]);

//   const handleRefresh = useCallback(() => {
//     setIsRefreshing(true);
//     setData([]);
//     setPage(1);
//     setHasMore(true);
//     fetchClientsData(1, true);
//   }, [fetchClientsData]);

//   // Render functions - matches Visits pattern
//   const renderItem = useCallback(
//     ({ item, index }) => <ClientList item={item} index={index} />,
//     [],
//   );

//   const renderFooter = useCallback(() => {
//     if (isLoading && !isRefreshing && page > 1) {
//       return (
//         <View style={styles.loadingFooter}>
//           <ActivityIndicator size="small" color="#0000ff" />
//         </View>
//       );
//     }
//     return null;
//   }, [isLoading, isRefreshing, page]);

//   // Focus effect - matches Visits pattern
//   useFocusEffect(
//     useCallback(() => {
//       handleRefresh();
//     }, [user, filters]),
//   );

//   return (
//     <View style={styles.container}>
//       {/* Search row - matches Visits pattern */}
//       <View style={styles.searchRow}>
//         <View style={[styles.searchContainer, { flex: 1 }]}>
//           <TextInput
//             style={styles.searchInput}
//             placeholder="Search clients..."
//             placeholderTextColor="#999"
//             value={search}
//             onChangeText={setSearch}
//             editable={!isLoading}
//             includeFontPadding={false}
//             textAlignVertical="center"
//           />
//           {search.length > 0 && (
//             <TouchableOpacity
//               onPress={() => setSearch('')}
//               style={styles.clearButton}
//               disabled={isLoading}
//             >
//               <MaterialIcons name="clear" size={20} color="#999" />
//             </TouchableOpacity>
//           )}
//         </View>
//         <TouchableOpacity
//           style={styles.filterButton}
//           onPress={() => filterModalRef.current?.open()}
//         >
//           <MaterialIcons name="filter-alt" size={16} color="#fff" />
//         </TouchableOpacity>
//       </View>

//       {/* FlatList - matches Visits pattern */}
//       <FlatList
//         data={filteredData}
//         keyExtractor={(item, index) =>
//           String(item.client_id ?? item.client_no ?? index)
//         }
//         renderItem={renderItem}
//         contentContainerStyle={styles.listContent}
//         ListFooterComponent={renderFooter}
//         onEndReached={loadMoreData}
//         onEndReachedThreshold={0.5}
//         refreshing={isRefreshing}
//         onRefresh={handleRefresh}
//         scrollEventThrottle={16}
//         ListEmptyComponent={() =>
//           !isLoading ? (
//             <View style={{ padding: 24, alignItems: 'center' }}>
//               <Text style={{ color: '#666' }}>
//                 {search ? 'No clients match your search' : 'No clients found'}
//               </Text>
//             </View>
//           ) : null
//         }
//       />

//       {/* Filter modal - matches Visits pattern */}
//       <FilterModal
//         ref={filterModalRef}
//         initialFilters={filters}
//         onApply={async filterParams => {
//           setFilters(filterParams);
//           setIsRefreshing(true);
//           setData([]);
//           setPage(1);
//           setHasMore(true);
//           await fetchClientsData(1, true, filterParams);
//         }}
//         onReset={async () => {
//           const defaultFilters = { client_no: '', client_ty: '' };
//           setFilters(defaultFilters);
//           setIsRefreshing(true);
//           setData([]);
//           setPage(1);
//           setHasMore(true);
//           await fetchClientsData(1, true, defaultFilters);
//         }}
//       />

//       {/* Floating button - matches Visits pattern */}
//       <TouchableOpacity
//         style={styles.floatingButton}
//         onPress={() => navigation.navigate('AddClient')}
//       >
//         <MaterialIcons name="add" size={30} color="#fff" />
//       </TouchableOpacity>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#eee',
//   },
//   searchRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 15,
//     paddingTop: 16,
//     paddingBottom: 16,
//     backgroundColor: whiteBackground,
//     marginBottom: 8,
//   },
//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     position: 'relative',
//     backgroundColor: '#fff',
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: '#ddd',
//     height: 40,
//   },
//   searchInput: {
//     flex: 1,
//     padding: 0,
//     margin: 0,
//     paddingLeft: 16,
//     paddingRight: 40,
//     fontSize: 16,
//     color: '#333',
//     height: '100%',
//   },
//   clearButton: {
//     position: 'absolute',
//     right: 12,
//     height: '100%',
//     justifyContent: 'center',
//   },
//   filterButton: {
//     backgroundColor: '#395fcf',
//     padding: 10,
//     borderRadius: 5,
//     marginLeft: 8,
//     marginTop: 0,
//   },
//   loadingFooter: {
//     paddingVertical: 20,
//   },
//   floatingButton: {
//     position: 'absolute',
//     bottom: 36,
//     right: 16,
//     backgroundColor: '#395fcf',
//     width: 50,
//     height: 50,
//     borderRadius: 25,
//     alignItems: 'center',
//     justifyContent: 'center',
//     elevation: 8,
//     shadowColor: '#000',
//     shadowOpacity: 0.3,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 4,
//   },
//   listContent: {
//     paddingBottom: 80,
//   },
// });

// export default Clients;

import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
  Alert,
  ActivityIndicator,
} from 'react-native';
import React, { useState, useCallback, useRef, useContext } from 'react';
import { getClients } from '../../utils/api';
import { useFocusEffect } from '@react-navigation/native';
import ClientList from '../../components/ClientList';
import FilterModal from '../../components/ClientFilterModal';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { AuthContext } from '../../../AuthContext';
import { whiteBackground } from '../../../theme';

const PAGE_SIZE = 10;

const Clients = ({ navigation }) => {
  // State management - matches Visits pattern
  const [search, setSearch] = useState('');
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const filterModalRef = useRef();
  const { user } = useContext(AuthContext);

  const [filters, setFilters] = useState({
    client_no: '',
    client_type: '',
  });

  // Memoized filtered data - matches Visits pattern
  const filteredData = React.useMemo(() => {
    if (!search) return data;
    return data.filter(
      client =>
        client.client_no?.toLowerCase().includes(search.toLowerCase()) ||
        client.company_name?.toLowerCase().includes(search.toLowerCase()) ||
        client.client_type?.toLowerCase().includes(search.toLowerCase()) ||
        client.mobile?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [data, search]);

  // Fetch data - FIXED: Remove filters from dependencies
  const fetchClientsData = useCallback(
    async (pageNum = 1, resetData = false, appliedFilters = null) => {
      if (isLoading) return;

      setIsLoading(true);
      try {
        // Use appliedFilters if provided, otherwise use current filters state
        const currentFilters =
          appliedFilters !== null ? appliedFilters : filters;

        const params = {
          ...currentFilters,
          page: pageNum,
          pageSize: PAGE_SIZE,
        };

        const response = await getClients(params);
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
        console.error('Error fetching clients:', error);
        Alert.alert('Error', 'Failed to load clients. Please try again.');
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [isLoading, data, user], // Remove filters from dependencies
  );

  // Handlers - matches Visits pattern
  const loadMoreData = useCallback(() => {
    if (hasMore && !isLoading) {
      fetchClientsData(page);
    }
  }, [hasMore, isLoading, page, fetchClientsData]);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setData([]);
    setPage(1);
    setHasMore(true);
    fetchClientsData(1, true);
  }, [fetchClientsData]);

  // Render functions - matches Visits pattern
  const renderItem = useCallback(
    ({ item, index }) => <ClientList item={item} index={index} />,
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

  // Focus effect - matches Visits pattern
  useFocusEffect(
    useCallback(() => {
      handleRefresh();
    }, [user]), // Remove filters from dependencies
  );

  return (
    <View style={styles.container}>
      {/* Search row - matches Visits pattern */}
      <View style={styles.searchRow}>
        <View style={[styles.searchContainer, { flex: 1 }]}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search clients..."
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
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => filterModalRef.current?.open()}
        >
          <MaterialIcons name="filter-alt" size={16} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* FlatList - matches Visits pattern */}
      <FlatList
        data={filteredData}
        keyExtractor={(item, index) =>
          String(item.client_id ?? item.client_no ?? index)
        }
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          !isLoading ? (
            <View style={styles.emptyContainer}>
              <MaterialIcons name="search-off" size={48} color="#ccc" />
              <Text style={styles.emptyText}>
                {search || Object.values(filters).some(f => f)
                  ? 'No clients match your search'
                  : 'No clients found'}
              </Text>
            </View>
          ) : null
        }
        onEndReached={loadMoreData}
        onEndReachedThreshold={0.5}
        refreshing={isRefreshing}
        onRefresh={handleRefresh}
        scrollEventThrottle={16}
      />

      {/* Filter modal - FIXED: Pass filters directly */}
      <FilterModal
        ref={filterModalRef}
        initialFilters={filters}
        onApply={filterParams => {
          setFilters(filterParams);
          setData([]);
          setPage(1);
          setHasMore(true);
          fetchClientsData(1, true, filterParams); // Pass filters directly
        }}
        onReset={() => {
          const defaultFilters = { client_no: '', client_type: '' };
          setFilters(defaultFilters);
          setData([]);
          setPage(1);
          setHasMore(true);
          fetchClientsData(1, true, defaultFilters); // Pass filters directly
        }}
      />

      {/* Floating button - matches Visits pattern */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => navigation.navigate('AddClient')}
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
  filterButton: {
    backgroundColor: '#395fcf',
    padding: 10,
    borderRadius: 5,
    marginLeft: 8,
    marginTop: 0,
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 16,
  },
});

export default Clients;

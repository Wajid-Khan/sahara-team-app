import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, {
  useEffect,
  useState,
  useCallback,
  useRef,
  useContext,
} from 'react';
import { getVisitors } from '../../utils/api';
import { useFocusEffect } from '@react-navigation/native';
import VisitList from '../../components/VisitList';
import FilterModal from '../../components/VisitFilterModal';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { AuthContext } from '../../../AuthContext';
import moment from 'moment';
import { whiteBackground } from '../../../theme';

const PAGE_SIZE = 10; // Consistent with Quotations component

const Visits = ({ navigation }) => {
  // State management - now matches Quotations pattern
  const [search, setSearch] = useState('');
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const filterModalRef = useRef();
  const { user } = useContext(AuthContext);

  const [filters, setFilters] = useState({
    client_id: '',
    schedule_visit_date_from: '', // Today
    schedule_visit_date_to: '', // 30 days from today
    visit_no: '',
    visit_status: '',
  });

  // Memoized filtered data - matches Quotations pattern
  const filteredData = React.useMemo(() => {
    if (!search) return data;
    return data.filter(
      visit =>
        visit.visit_no?.toLowerCase().includes(search.toLowerCase()) ||
        visit.company_name?.toLowerCase().includes(search.toLowerCase()) ||
        visit.branch_name?.toLowerCase().includes(search.toLowerCase()) ||
        visit.visit_status?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [data, search]);

  // Fetch data - FIXED: Remove filters from dependencies and handle properly
  const fetchVisitsData = useCallback(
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
          employee_id: user?.user?.employee_id || '',
          // employee_id: '98803dcb-f181-4e03-905e-77a5b81de082',
        };

        const response = await getVisitors(params);
        if (response?.data) {
          const newData = resetData
            ? response.data
            : [...data, ...response.data];
          console.log('data: ', newData);
          setData(newData);
          setPage(pageNum + 1);
          setHasMore(newData.length < response.totalRecords);
        } else {
          setHasMore(false);
        }
      } catch (error) {
        console.error('Error fetching visits:', error);
        Alert.alert('Error', 'Failed to load visits. Please try again.');
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [isLoading, data, user], // Remove filters from dependencies
  );

  // Handlers - matches Quotations pattern
  const loadMoreData = useCallback(() => {
    if (hasMore && !isLoading) {
      fetchVisitsData(page);
    }
  }, [hasMore, isLoading, page, fetchVisitsData]);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setData([]);
    setPage(1);
    setHasMore(true);
    fetchVisitsData(1, true);
  }, [fetchVisitsData]);

  // Render functions - matches Quotations pattern
  const renderItem = useCallback(
    ({ item, index }) => <VisitList item={item} index={index} />,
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

  // Focus effect - matches Quotations pattern
  useFocusEffect(
    useCallback(() => {
      handleRefresh();
    }, [user, filters]),
  );

  return (
    <View style={styles.container}>
      {/* Search row - matches Quotations pattern */}
      <View style={styles.searchRow}>
        <View style={[styles.searchContainer, { flex: 1 }]}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search visits..."
            placeholderTextColor="#999"
            value={search}
            onChangeText={setSearch}
            editable={!isLoading}
            includeFontPadding={false} // Fixes vertical alignment
            textAlignVertical="center" // Ensures proper vertical centering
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

      {/* FlatList - matches Quotations pattern */}
      <FlatList
        data={filteredData}
        keyExtractor={item => item.visit_id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          !isLoading ? (
            <View style={styles.emptyContainer}>
              {/* <MaterialIcons name="search-off" size={48} color="#ccc" /> */}
              <Text style={styles.emptyText}>
                {search || Object.values(filters).some(f => f)
                  ? 'No visits match your search'
                  : 'No visits found'}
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

      {/* Filter modal - matches Quotations pattern */}
      <FilterModal
        ref={filterModalRef}
        initialFilters={filters}
        onApply={filterParams => {
          setFilters(filterParams);
          // Reset and fetch with new filters immediately
          setData([]);
          setPage(1);
          setHasMore(true);
          fetchVisitsData(1, true, filterParams); // Pass filters directly
        }}
        onReset={() => {
          const defaultFilters = {
            client_id: '',
            visit_no: '',
            visit_status: '',
          };
          setFilters(defaultFilters);
          // Reset and fetch with default filters
          setData([]);
          setPage(1);
          setHasMore(true);
          fetchVisitsData(1, true, defaultFilters); // Pass default filters directly
        }}
      />

      {/* Floating button - matches Quotations pattern */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => navigation.navigate('AddVisit')}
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
    padding: 0, // Remove default padding
    margin: 0, // Remove default margins
    paddingLeft: 16, // Space for search icon
    paddingRight: 40, // Space for clear button
    fontSize: 16,
    color: '#333',
    height: '100%', // Take full container height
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
    elevation: 8, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  listContent: {
    paddingBottom: 20,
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

export default Visits;

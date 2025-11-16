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
import React, {
  useState,
  useCallback,
  useRef,
  useContext,
  useEffect,
} from 'react';
import { getTasksByEmpId } from '../../utils/api';
import { useFocusEffect } from '@react-navigation/native';
import FilterModal from './TaskFilterModal';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { AuthContext } from '../../../AuthContext';
import { whiteBackground } from '../../../theme';
import TaskList from './TaskList';

const PAGE_SIZE = 10;

const Task = ({ navigation }) => {
  // State management
  const [search, setSearch] = useState('');
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const filterModalRef = useRef();
  const { user } = useContext(AuthContext);

  const [filters, setFilters] = useState({
    task_no: '',
    priority: '',
    status: '',
  });

  // Client-side filtered data
  const filteredData = React.useMemo(() => {
    if (!search) return data;
    return data.filter(
      task =>
        task.task_no?.toLowerCase().includes(search.toLowerCase()) ||
        task.task_title?.toLowerCase().includes(search.toLowerCase()) ||
        task.task_priority?.toLowerCase().includes(search.toLowerCase()) ||
        task.task_status?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [data, search]);

  // Fetch data - server-side filtering for task_no, priority and status
  const fetchTasks = useCallback(
    async (pageNum = 1, resetData = false, appliedFilters = filters) => {
      if (isLoading) return;

      setIsLoading(true);
      try {
        const employee_id = user?.user?.employee_id || '';

        // Prepare API parameters with all filters including task_no
        const params = {
          page: pageNum,
          pageSize: PAGE_SIZE,
          employee_id: employee_id,
          ...(appliedFilters.task_no && { task_no: appliedFilters.task_no }),
          ...(appliedFilters.priority && { priority: appliedFilters.priority }),
          ...(appliedFilters.status && { status: appliedFilters.status }),
        };

        console.log('API Params:', params);

        const response = await getTasksByEmpId(params);

        if (response?.data?.success) {
          const payload = response.data.data;
          const items = payload?.items || [];
          const totalRecords = payload?.total || 0;

          const newData = resetData ? items : [...data, ...items];
          setData(newData);
          setPage(pageNum + 1);
          setHasMore(newData.length < totalRecords);
        } else {
          setHasMore(false);
          if (resetData) {
            setData([]);
          }
        }
      } catch (error) {
        console.error('Error fetching tasks:', error);
        Alert.alert('Error', 'Failed to load tasks. Please try again.');
        if (resetData) {
          setData([]);
        }
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [isLoading, data, filters, user],
  );

  // Search handler with debouncing for server-side task_no search
  const searchTimeoutRef = useRef(null);
  const handleSearch = useCallback(
    text => {
      setSearch(text);

      // Clear previous timeout
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }

      // Set new timeout for API call with task_no filter
      searchTimeoutRef.current = setTimeout(() => {
        setFilters(prev => ({ ...prev, task_no: text }));
        setIsRefreshing(true);
        setData([]);
        setPage(1);
        setHasMore(true);
        fetchTasks(1, true, { ...filters, task_no: text });
      }, 500);
    },
    [filters, fetchTasks],
  );

  // Clear search
  const handleClearSearch = () => {
    setSearch('');
    setFilters(prev => ({ ...prev, task_no: '' }));
    setIsRefreshing(true);
    setData([]);
    setPage(1);
    setHasMore(true);
    fetchTasks(1, true, { ...filters, task_no: '' });
  };

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

  //   // Render item callback
  const renderItem = useCallback(
    ({ item, index }) => (
      <TaskList item={item} index={index} navigation={navigation} />
    ),
    [navigation],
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

  //   // Handlers
  const loadMoreData = useCallback(() => {
    if (hasMore && !isLoading) {
      fetchTasks(page);
    }
  }, [hasMore, isLoading, page, fetchTasks]);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setData([]);
    setPage(1);
    setHasMore(true);
    fetchTasks(1, true);
  }, [fetchTasks]);

  // Focus effect - only fetch when component mounts
  useFocusEffect(
    useCallback(() => {
      handleRefresh();
    }, [user]), // Remove filters from dependency to prevent unnecessary calls
  );

  // Rest of the component remains the same...
  return (
    <View style={styles.container}>
      {/* Search row */}
      <View style={styles.searchRow}>
        <View style={[styles.searchContainer, { flex: 1 }]}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search tasks..."
            placeholderTextColor="#999"
            value={search}
            onChangeText={setSearch}
            editable={!isLoading}
            includeFontPadding={false}
            textAlignVertical="center"
          />
          {search.length > 0 && (
            <TouchableOpacity
              onPress={handleClearSearch}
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
          disabled={isLoading}
        >
          <MaterialIcons name="filter-alt" size={16} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* FlatList with filteredData for client-side search */}
      <FlatList
        data={filteredData}
        keyExtractor={(item, index) =>
          String(item.task_id ?? item.task_no ?? index)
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
                {search ? 'No tasks match your search' : 'No tasks found'}
              </Text>
            </View>
          ) : null
        }
      />

      {/* Filter modal */}
      <FilterModal
        ref={filterModalRef}
        initialFilters={filters}
        onApply={async filterParams => {
          setFilters(filterParams);
          setIsRefreshing(true);
          setData([]);
          setPage(1);
          setHasMore(true);
          await fetchTasks(1, true, filterParams);
        }}
        onReset={async () => {
          const defaultFilters = { task_no: '', priority: '', status: '' };
          setFilters(defaultFilters);
          setSearch(''); // Also clear search input
          setIsRefreshing(true);
          setData([]);
          setPage(1);
          setHasMore(true);
          await fetchTasks(1, true, defaultFilters);
        }}
      />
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
  listContent: {
    paddingBottom: 80,
  },
});

export default Task;

import React, {
  useEffect,
  useState,
  useContext,
  useRef,
  useCallback,
} from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import moment from 'moment';
import { useFocusEffect } from '@react-navigation/native';
import { AuthContext } from '../../../AuthContext';
import { deleteQuotation, getQuotations } from '../../utils/api';
import Loading from '../../components/Loading';
import QuotationFilterModal from '../../components/QuotationFilterModal';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { theme } from '../../../theme';
import QuotationList from './QuotationList';
import styles from './QuotationStyles';

const PAGE_SIZE = 10; // Moved to constant for easy modification
const Quotations = ({ navigation }) => {
  // State management
  const [search, setSearch] = useState('');
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [filters, setFilters] = useState({
    quotation_no: '',
    client_id: '',
    status: '',
  });
  const filterModalRef = useRef();
  const { user } = useContext(AuthContext);

  // Memoized filtered data
  const filteredData = React.useMemo(() => {
    if (!search) return data;
    return data.filter(
      item =>
        item.quotation_name?.toLowerCase().includes(search.toLowerCase()) ||
        item.company_name?.toLowerCase().includes(search.toLowerCase()) ||
        item.branch_name?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [data, search]);

  // Fetch data - FIXED: Remove filters from dependencies and handle properly
  const fetchQuotationData = useCallback(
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
        };

        const response = await getQuotations(params);
        if (response?.data) {
          const newData = resetData
            ? response.data
            : [...data, ...response.data];
          setData(newData);
          setPage(pageNum + 1);
          setHasMore(newData.length < response.pagination.totalRecords);
        } else {
          setHasMore(false);
        }
      } catch (error) {
        console.error('Error fetching quotations:', error);
        Alert.alert('Error', 'Failed to load quotations. Please try again.');
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [isLoading, data, user], // Remove filters from dependencies
  );

  // Handlers
  const loadMoreData = useCallback(() => {
    if (hasMore && !isLoading) {
      fetchQuotationData(page);
    }
  }, [hasMore, isLoading, page, fetchQuotationData]);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setData([]);
    setPage(1);
    setHasMore(true);
    fetchQuotationData(1, true);
  }, [fetchQuotationData]);

  const handleConfirmDelete = async quotation_id => {
    try {
      const response = await deleteQuotation(quotation_id, {
        updated_by: user?.employee_id,
      });

      if (response?.data?.success) {
        Alert.alert('Success', response.data.message);
        handleRefresh();
      } else {
        Alert.alert(
          'Error',
          response.data.message || 'Failed to delete quotation',
        );
      }
    } catch (error) {
      Alert.alert(
        'Error',
        error?.response?.data?.message || 'Failed to delete quotation.',
      );
    }
  };

  const handleDeleteClick = useCallback(
    quotation_id => {
      Alert.alert(
        'Confirm Delete',
        'Are you sure you want to delete this quotation?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: () => handleConfirmDelete(quotation_id),
          },
        ],
        { cancelable: true },
      );
    },
    [handleConfirmDelete],
  );

  // Focus effect
  useFocusEffect(
    useCallback(() => {
      handleRefresh();
    }, [user, filters]),
  );

  // Render functions
  const renderItem = useCallback(
    ({ item, index }) => (
      <QuotationList
        item={item}
        isLoading={isLoading}
        onDelete={handleDeleteClick}
        index={index}
        onUpdateStatus={loadMoreData}
      />
    ),
    [isLoading, handleDeleteClick],
  );

  const renderFooter = useCallback(() => {
    if (isLoading && !isRefreshing && page > 1) {
      return (
        <View style={styles.loadingFooter}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      );
    }
    return null;
  }, [isLoading, isRefreshing, page]);

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <View style={{ flex: 1 }}>
          <TextInput
            style={[styles.searchInput, { flex: 1 }]}
            placeholder="Search..."
            value={search}
            onChangeText={setSearch}
            editable={!isLoading}
            placeholderTextColor="#333"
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

      <FlatList
        data={filteredData}
        keyExtractor={item => item.quotation_id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          !isLoading ? (
            <View style={styles.emptyContainer}>
              <MaterialIcons name="search-off" size={48} color="#ccc" />
              <Text style={styles.emptyText}>
                {search || Object.values(filters).some(f => f)
                  ? 'No quotations match your search'
                  : 'No quotations found'}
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

      <QuotationFilterModal
        ref={filterModalRef}
        initialFilters={filters}
        onApply={filterParams => {
          setFilters(filterParams);
          // Reset and fetch with new filters immediately
          setData([]);
          setPage(1);
          setHasMore(true);
          fetchQuotationData(1, true, filterParams); // Pass filters directly
        }}
        onReset={() => {
          const defaultFilters = {
            quotation_no: '',
            client_id: '',
            status: '',
          };
          setFilters(defaultFilters);
          // Reset and fetch with default filters
          setData([]);
          setPage(1);
          setHasMore(true);
          fetchQuotationData(1, true, defaultFilters); // Pass default filters directly
        }}
      />

      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => navigation.navigate('AddQuotation')}
      >
        <MaterialIcons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

export default Quotations;

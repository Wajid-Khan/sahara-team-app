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
import React, { useState, useCallback, useRef, useContext } from 'react';
import { getProformaInvoices } from '../../utils/api';
import { useFocusEffect } from '@react-navigation/native';
import FilterModal from './ProformaFilterModal';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { AuthContext } from '../../../AuthContext';
import { whiteBackground } from '../../../theme';
import ProformaList from './ProformaList';

const PAGE_SIZE = 10; // Consistent with Proforma component

const Proforma = ({ navigation }) => {
  // State management - now matches Proforma pattern
  const [search, setSearch] = useState('');
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const filterModalRef = useRef();
  const { user } = useContext(AuthContext);

  const [filters, setFilters] = useState({ client_id: '', pi_no: '' });

  // Memoized filtered data - matches Proforma pattern
  const filteredData = React.useMemo(() => {
    if (!search) return data;
    return data.filter(
      visit =>
        visit.pi_no?.toLowerCase().includes(search.toLowerCase()) ||
        visit.company_name?.toLowerCase().includes(search.toLowerCase()) ||
        visit.branch_name?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [data, search]);

  // Fetch data - now matches Proforma pattern
  const fetchProformaInvoive = useCallback(
    async (pageNum = 1, resetData = false, appliedFilters = filters) => {
      if (isLoading) return;

      setIsLoading(true);
      try {
        const params = {
          ...appliedFilters,
          page: pageNum,
          pageSize: PAGE_SIZE,
          employee_id: user?.user?.employee_id || '',
        };

        const response = await getProformaInvoices(params);
        if (response?.data) {
          const payload = response?.data ?? {};
          const items = payload?.items ?? [];
          const newData = resetData ? items : [...data, ...items];
          setData(newData);
          setPage(pageNum + 1);
          setHasMore(newData.length < (payload.total || 0));
        } else {
          setHasMore(false);
        }
      } catch (error) {
        console.error('Error fetching profor:', error);
        Alert.alert('Error', 'Failed to load profor. Please try again.');
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [isLoading, data, filters, user],
  );

  // Handlers - matches Proforma pattern
  const loadMoreData = useCallback(() => {
    if (hasMore && !isLoading) {
      fetchProformaInvoive(page);
    }
  }, [hasMore, isLoading, page, fetchProformaInvoive]);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setData([]);
    setPage(1);
    setHasMore(true);
    fetchProformaInvoive(1, true);
  }, [fetchProformaInvoive]);

  const renderItem = useCallback(
    ({ item, index }) => <ProformaList item={item} index={index} />,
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

  // Focus effect - matches Proforma pattern
  useFocusEffect(
    useCallback(() => {
      handleRefresh();
    }, [user, filters]),
  );

  return (
    <View style={styles.container}>
      {/* Search row - matches Proforma pattern */}
      <View style={styles.searchRow}>
        <View style={[styles.searchContainer, { flex: 1 }]}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search PI..."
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
      {/* <Text>{JSON.stringify(filteredData)}</Text> */}
      {/* FlatList - matches Proforma pattern */}
      <FlatList
        data={filteredData}
        keyExtractor={(item, index) =>
          String(item.proforma_invoice_id ?? item.pi_no ?? index)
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
              <Text style={{ color: '#666' }}>No records found.</Text>
            </View>
          ) : null
        }

        // contentContainerStyle={{ paddingBottom: 140 }}
      />

      <FilterModal
        ref={filterModalRef}
        initialFilters={filters}
        onApply={async filterParams => {
          // update UI filter state and fetch immediately using the new params
          setFilters(filterParams);
          setIsRefreshing(true);
          setData([]);
          setPage(1);
          setHasMore(true);
          await fetchProformaInvoive(1, true, filterParams); // pass new filters directly
          setIsRefreshing(false);
        }}
        onReset={async () => {
          const defaultFilters = { client_id: '', pi_no: '' };
          setFilters(defaultFilters);
          setIsRefreshing(true);
          setData([]);
          setPage(1);
          setHasMore(true);
          await fetchProformaInvoive(1, true, defaultFilters);
          setIsRefreshing(false);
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

  listContent: {
    paddingBottom: 80,
  },
});

export default Proforma;

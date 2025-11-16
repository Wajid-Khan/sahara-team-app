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
import { getDeliveryChallan } from '../../utils/api';
import { useFocusEffect } from '@react-navigation/native';
import FilterModal from './DeliveryChallanFilterModal';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { AuthContext } from '../../../AuthContext';
import { whiteBackground } from '../../../theme';
import DeliveryChallanList from './DeliveryChallanList';
import SearchPIModal from './SearchPIModal';

const PAGE_SIZE = 10;

const DeliveryChallan = ({ navigation }) => {
  // State management
  const [search, setSearch] = useState('');
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const filterModalRef = useRef();
  const { user } = useContext(AuthContext);
  const [showModal, setShowModal] = useState(false);

  const [filters, setFilters] = useState({ dc_no: '' });

  // Memoized filtered data
  const filteredData = React.useMemo(() => {
    if (!search) return data;
    return data.filter(dc =>
      dc.dc_no?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [data, search]);

  // Fetch data
  const fetchDeliveryChallan = useCallback(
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

        const response = await getDeliveryChallan(params);
        if (response?.data) {
          const payload = response?.data ?? {};
          const items = payload ?? [];
          const newData = resetData ? items : [...data, ...items];
          setData(newData);
          setPage(pageNum + 1);
          setHasMore(newData.length < (payload.total || 0));
        } else {
          setHasMore(false);
        }
      } catch (error) {
        console.error('Error fetching delivery challans:', error);
        Alert.alert(
          'Error',
          'Failed to load delivery challans. Please try again.',
        );
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [isLoading, data, filters, user],
  );

  // Handlers
  const loadMoreData = useCallback(() => {
    if (hasMore && !isLoading) {
      fetchDeliveryChallan(page);
    }
  }, [hasMore, isLoading, page, fetchDeliveryChallan]);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setData([]);
    setPage(1);
    setHasMore(true);
    fetchDeliveryChallan(1, true);
  }, [fetchDeliveryChallan]);

  const renderItem = useCallback(
    ({ item, index }) => (
      <DeliveryChallanList item={item} index={index} navigation={navigation} />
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

  // Focus effect
  useFocusEffect(
    useCallback(() => {
      handleRefresh();
    }, [user, filters]),
  );

  const handleAddDeliveryChallan = () => {};

  return (
    <View style={styles.container}>
      {/* Search row */}
      <View style={styles.searchRow}>
        <View style={[styles.searchContainer, { flex: 1 }]}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search DC..."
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
      {/* FlatList */}
      <FlatList
        data={filteredData}
        keyExtractor={(item, index) =>
          String(item.dc_id ?? item.dc_no ?? index)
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
          await fetchDeliveryChallan(1, true, filterParams);
          setIsRefreshing(false);
        }}
        onReset={async () => {
          const defaultFilters = { dc_no: '' };
          setFilters(defaultFilters);
          setIsRefreshing(true);
          setData([]);
          setPage(1);
          setHasMore(true);
          await fetchDeliveryChallan(1, true, defaultFilters);
          setIsRefreshing(false);
        }}
      />
      {/* Floating button - matches Quotations pattern */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => setShowModal(true)}
      >
        <MaterialIcons name="add" size={30} color="#fff" />
      </TouchableOpacity>
      <SearchPIModal visible={showModal} onClose={() => setShowModal(false)} />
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
});

export default DeliveryChallan;

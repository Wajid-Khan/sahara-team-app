import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useContext,
} from 'react';
import {
  SafeAreaView,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Alert,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useFocusEffect } from '@react-navigation/native';
import axios from 'axios';

import styles from '../quotation/QuotationStyles';
import { getProformaInvoices } from '../../utils/api';
import { AuthContext } from '../../../AuthContext';
import ProformaInvoiceList from './ProformaInvoiceList';
import FilterModalPI from './FilterModalPI';

const PAGE_SIZE = 10;

const ProformaInvoice = ({ navigation }) => {
  const { user } = useContext(AuthContext);
  const employeeId = user?.user?.employee_id;

  const [search, setSearch] = useState('');
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(PAGE_SIZE);
  const [isLoading, setIsLoading] = useState(false); // still useful for UI
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [filters, setFilters] = useState({ pi_no: '', client_id: '' });
  const [error, setError] = useState(null);

  const filterModalRef = useRef();
  const cancelSourceRef = useRef(null);
  const mountedRef = useRef(false); // prevents double-run on mount+focus

  // new ref to avoid stale closure on isLoading
  const loadingRef = useRef(false);

  // helper to build params
  const buildParams = useCallback(
    (pageNum = 1, appliedFilters = filters) => {
      const params = {
        page: pageNum,
        pageSize,
        employee_id: employeeId,
      };
      if (appliedFilters?.pi_no) params.pi_no = appliedFilters.pi_no;
      if (appliedFilters?.client_id)
        params.client_id = appliedFilters.client_id;
      return params;
    },
    [employeeId, pageSize, filters],
  );

  // stable fetch function (uses loadingRef to avoid stale closure)
  const fetchProformaData = useCallback(
    async (pageNum = 1, resetData = false, appliedFilters = filters) => {
      // guard using ref (no stale closure)
      if (loadingRef.current) return;
      loadingRef.current = true;
      setIsLoading(true);
      setError(null);

      // cancel previous
      if (cancelSourceRef.current) {
        try {
          cancelSourceRef.current.cancel('Cancelled previous request');
        } catch {}
      }
      cancelSourceRef.current = axios.CancelToken.source();

      try {
        const params = buildParams(pageNum, appliedFilters);
        const response = await getProformaInvoices(params, {
          cancelToken: cancelSourceRef.current.token,
        });

        const payload = response?.data ?? response;
        const items =
          payload?.items ??
          payload?.data ??
          (Array.isArray(payload) ? payload : []);
        const pagination = payload?.pagination ?? null;

        setData(prev => (resetData ? items : [...prev, ...items]));
        setPage(pageNum + 1);

        if (pagination && typeof pagination.totalRecords === 'number') {
          setHasMore(
            items.length + (resetData ? 0 : data.length) <
              pagination.totalRecords,
          );
        } else {
          setHasMore(Array.isArray(items) && items.length === pageSize);
        }
      } catch (err) {
        if (!axios.isCancel(err)) {
          console.error('Error fetching proforma invoices:', err);
          Alert.alert('Error', 'Failed to load proforma invoices.');
          setError(err.message || 'Failed to load');
        }
      } finally {
        loadingRef.current = false;
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [buildParams, pageSize, data.length], // data.length used only to compute hasMore reliably
  );

  // Use focus effect to load on mount and when screen refocuses.
  useFocusEffect(
    useCallback(() => {
      if (!mountedRef.current) {
        mountedRef.current = true;
        // initial load
        setData([]);
        setPage(1);
        setHasMore(true);
        fetchProformaData(1, true, filters);
        return () => {};
      }

      // on subsequent focuses, refresh (optional)
      setData([]);
      setPage(1);
      setHasMore(true);
      fetchProformaData(1, true, filters);

      return () => {};
    }, [fetchProformaData, filters]),
  );

  const loadMoreData = useCallback(() => {
    // use loadingRef to prevent race triggers
    if (hasMore && !loadingRef.current) {
      fetchProformaData(page, false, filters);
    }
  }, [hasMore, page, fetchProformaData, filters]);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setData([]);
    setPage(1);
    setHasMore(true);
    fetchProformaData(1, true, filters);
  }, [fetchProformaData, filters]);

  const handleApplyFilters = filterParams => {
    const applied = { ...filterParams };
    setFilters(applied);
    setData([]);
    setPage(1);
    setHasMore(true);
    fetchProformaData(1, true, applied);
    filterModalRef.current?.close?.();
  };

  const handleClearFilters = () => {
    const reset = { pi_no: '', client_id: '' };
    setFilters(reset);
    setData([]);
    setPage(1);
    setHasMore(true);
    fetchProformaData(1, true, reset);
    filterModalRef.current?.close?.();
  };

  const handleRowPress = row => {
    navigation.navigate('ProformaDetail', { id: row.proforma_invoice_id });
  };

  const renderFooter = () => {
    if (isLoading && !isRefreshing && data.length > 0) {
      return (
        <View style={styles.loadMoreButton}>
          <ActivityIndicator color="#fff" />
        </View>
      );
    }
    return null;
  };

  const renderItem = useCallback(
    ({ item, index }) => (
      <ProformaInvoiceList
        item={item}
        isLoading={isLoading}
        onRowPress={handleRowPress}
        index={index}
      />
    ),
    [isLoading],
  );

  const filteredData = useMemo(() => {
    if (!search) return data;
    const q = search.toLowerCase();
    return data.filter(
      item =>
        (item.pi_no ?? '').toLowerCase().includes(q) ||
        (item.company_name ?? '').toLowerCase().includes(q) ||
        (item.branch_name ?? '').toLowerCase().includes(q),
    );
  }, [data, search]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchRow}>
        <View style={{ flex: 1 }}>
          <TextInput
            style={[styles.searchInput, { flex: 1 }]}
            placeholder="Search by PI no, client or branch..."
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
          onPress={() => filterModalRef.current?.open?.()}
        >
          <MaterialIcons name="filter-alt" size={16} color="#fff" />
        </TouchableOpacity>
      </View>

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
      />

      <FilterModalPI
        ref={filterModalRef}
        initialValues={{ ...filters, pageSize }}
        onApply={handleApplyFilters}
        onClear={handleClearFilters}
      />

      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => navigation.navigate('AddProformaInvoice')}
      >
        <MaterialIcons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default ProformaInvoice;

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
import BranchList from './BranchList';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { getBranches } from '../../utils/api';
import { whiteBackground } from '../../../theme';

const PAGE_SIZE = 10;

const Branches = ({ route }) => {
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
      branch =>
        branch.branch_name?.toLowerCase().includes(search.toLowerCase()) ||
        branch.branch_code?.toLowerCase().includes(search.toLowerCase()) ||
        branch.city_district?.toLowerCase().includes(search.toLowerCase()) ||
        branch.state?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [data, search]);

  // Fetch data - FIXED: Add proper dependency management
  const fetchBranchesData = useCallback(
    async (pageNum = 1, resetData = false) => {
      if (isLoading) return;

      setIsLoading(true);
      try {
        const params = {
          page: pageNum,
          pageSize: PAGE_SIZE,
          client_id,
        };

        const response = await getBranches(params);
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
        console.error('Error fetching branches:', error);
        Alert.alert('Error', 'Failed to load branches. Please try again.');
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
      fetchBranchesData(page);
    }
  }, [hasMore, isLoading, page, fetchBranchesData]);

  // FIXED: Make sure handleRefresh properly resets everything
  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setData([]); // Clear existing data
    setPage(1); // Reset to first page
    setHasMore(true); // Reset hasMore
    fetchBranchesData(1, true); // Fetch fresh data from page 1
  }, [fetchBranchesData]);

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
      <BranchList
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
            placeholder="Search branches..."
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
          String(item.branch_id ?? item.branch_no ?? index)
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
                {search ? 'No branches match your search' : 'No branches found'}
              </Text>
            </View>
          ) : null
        }
      />

      {/* Floating button - matches Visits pattern */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => navigation.navigate('AddBranch', { client_id })}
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

export default Branches;

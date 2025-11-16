import React, { useEffect, useState, useCallback } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Platform,
  SafeAreaView,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native';
import { theme } from '../../../theme';
import {
  getAllProductLookups,
  getProducts,
  getServices,
} from '../../utils/api';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Icon from 'react-native-vector-icons/Ionicons';
import { formatNumber } from '../../utils/numberFormat';

// Custom Dropdown Component
const CustomDropdown = React.memo(
  ({
    label,
    options,
    value,
    onSelect,
    placeholder = 'Select...',
    searchable = false,
    error = '',
    required = false,
  }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLabel, setSelectedLabel] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredOptions, setFilteredOptions] = useState(options);

    useEffect(() => {
      const selectedOption = options.find(option => option.value === value);
      setSelectedLabel(selectedOption ? selectedOption.label : '');
      setFilteredOptions(options);
    }, [value, options]);

    useEffect(() => {
      if (searchable && searchQuery) {
        const filtered = options.filter(option =>
          option.label.toLowerCase().includes(searchQuery.toLowerCase()),
        );
        setFilteredOptions(filtered);
      } else {
        setFilteredOptions(options);
      }
    }, [searchQuery, options, searchable]);

    const handleSelect = useCallback(
      item => {
        onSelect(item);
        setIsOpen(false);
        setSearchQuery('');
      },
      [onSelect],
    );

    const handleClose = useCallback(() => {
      setIsOpen(false);
      setSearchQuery('');
    }, []);

    // Improved keyExtractor to prevent duplicate keys
    const keyExtractor = useCallback(
      (item, index) => {
        // Use a combination of value, index, and label to ensure uniqueness
        const itemValue = item.value || 'empty';
        const itemLabel = item.label || 'no-label';
        return `dropdown-${label}-${itemValue}-${itemLabel}-${index}`;
      },
      [label],
    );

    return (
      <View style={styles.dropdownContainer}>
        <View style={{ flexDirection: 'row' }}>
          <Text style={styles.label}>{label}</Text>
          {required && <Text style={[styles.label, { color: 'red' }]}> *</Text>}
        </View>
        <TouchableOpacity
          style={[styles.dropdown, error && { borderColor: 'red' }]}
          onPress={() => setIsOpen(true)}
          activeOpacity={0.7}
        >
          <Text
            style={
              selectedLabel ? styles.dropdownText : styles.dropdownPlaceholder
            }
            numberOfLines={1}
          >
            {selectedLabel || placeholder}
          </Text>
          <MaterialIcons
            name={isOpen ? 'arrow-drop-up' : 'arrow-drop-down'}
            size={24}
            color="#666"
          />
        </TouchableOpacity>

        {/* Custom Dropdown Modal */}
        <Modal
          visible={isOpen}
          transparent
          animationType="fade"
          onRequestClose={handleClose}
        >
          <TouchableWithoutFeedback onPress={handleClose}>
            <View style={styles.modalOverlay}>
              <TouchableWithoutFeedback>
                <View style={styles.dropdownModal}>
                  <View style={styles.dropdownHeader}>
                    <Text style={styles.dropdownModalTitle}>{label}</Text>
                    <TouchableOpacity
                      onPress={handleClose}
                      style={styles.closeButton}
                    >
                      <MaterialIcons name="close" size={20} color="#666" />
                    </TouchableOpacity>
                  </View>

                  {/* Search Input for searchable dropdowns */}
                  {searchable && (
                    <View style={styles.searchContainer}>
                      <MaterialIcons
                        name="search"
                        size={20}
                        color="#666"
                        style={styles.searchIcon}
                      />
                      <TextInput
                        style={styles.searchInput}
                        placeholder="Search..."
                        placeholderTextColor="#999"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                      />
                      {searchQuery ? (
                        <TouchableOpacity onPress={() => setSearchQuery('')}>
                          <MaterialIcons name="clear" size={20} color="#666" />
                        </TouchableOpacity>
                      ) : null}
                    </View>
                  )}

                  <FlatList
                    data={filteredOptions}
                    keyExtractor={keyExtractor}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={[
                          styles.dropdownItem,
                          value === item.value && styles.dropdownItemSelected,
                        ]}
                        onPress={() => handleSelect(item)}
                      >
                        <Text
                          style={[
                            styles.dropdownItemText,
                            value === item.value &&
                              styles.dropdownItemTextSelected,
                          ]}
                          numberOfLines={1}
                        >
                          {item.label}
                        </Text>
                        {value === item.value && (
                          <MaterialIcons
                            name="check"
                            size={18}
                            color="#395fcf"
                          />
                        )}
                      </TouchableOpacity>
                    )}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                      <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No options found</Text>
                      </View>
                    }
                  />
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
      </View>
    );
  },
);

export default function AddQuotationItemModal({
  visible,
  onClose,
  onItemSubmit,
}) {
  // Form state
  const [itemType, setItemType] = useState('Product'); // 'Product' | 'Service'
  const [formData, setFormData] = useState({
    category_id: '',
    subcategory_id: '',
    product_name: '',
  });

  const [products, setProducts] = useState([]);
  const [services, setServices] = useState([]);
  const [lookups, setLookups] = useState({ categories: [], subcategories: [] });
  const [results, setResults] = useState([]);
  const [errors, setErrors] = useState({});

  // replace web select modal (optional)
  const [selectVisible, setSelectVisible] = useState(false);
  const [selectOptions, setSelectOptions] = useState([]);
  const [selectOnChoose, setSelectOnChoose] = useState(() => () => {});
  const [selectTitle, setSelectTitle] = useState('');

  useEffect(() => {
    if (visible) {
      setResults([]);
      setFormData({ category_id: '', subcategory_id: '', product_name: '' });
      setItemType('Product');
      setErrors({});
    }
  }, [visible]);

  // Load lookup data
  const loadAllLookUp = async () => {
    try {
      const response = await getAllProductLookups();
      // expect response.data to contain { categories: [...], subcategories: [...] }
      setLookups(response?.data ?? { categories: [], subcategories: [] });
    } catch (error) {
      console.log('Error loading lookups', error);
      setLookups({ categories: [], subcategories: [] });
    }
  };

  useEffect(() => {
    loadAllLookUp();
  }, []);

  // API fetches
  const fetchProductsData = async () => {
    try {
      const filters = {
        category_id: formData.category_id || '',
        subcategory_id: formData.subcategory_id || '',
        product_name: formData.product_name || '',
      };
      const response = await getProducts(filters);
      // normalize: support { data: [...] } or [...]
      const data = response?.data ?? response ?? [];
      setProducts(data);
      setResults(data);
    } catch (error) {
      console.log('getProducts error', error?.response?.data ?? error);
      setProducts([]);
      setResults([]);
    }
  };

  const closeSelect = () => {
    setSelectVisible(false);
    setSelectOptions([]);
    setSelectTitle('');
    setSelectOnChoose(() => () => {});
  };

  const fetchServicesData = async () => {
    try {
      const params = {
        category_id: formData.category_id || '',
        subcategory_id: formData.subcategory_id || '',
        service_name: formData.product_name || '',
      };
      const response = await getServices(params);
      const data = response?.data ?? response ?? [];
      setServices(data);
      setResults(data);
    } catch (error) {
      console.log('getServices error', error?.response?.data ?? error);
      setServices([]);
      setResults([]);
    }
  };

  // handlers
  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleClear = () => {
    setFormData({ category_id: '', subcategory_id: '', product_name: '' });
    setProducts([]);
    setServices([]);
    setResults([]);
  };

  const handleSearch = () => {
    // call server side search
    if (itemType === 'Product') fetchProductsData();
    else fetchServicesData();
  };

  const handleAdd = item => {
    const item_id = itemType === 'Product' ? item.product_id : item.service_id;
    const qty = 1;
    if (typeof onItemSubmit === 'function') {
      onItemSubmit({ itemType, item_id, qty });
    }

    // keep modal open to add more or close: your choice
  };

  // Improved keyExtractor for results
  const resultsKeyExtractor = useCallback((item, index) => {
    const id = item.product_id ?? item.service_id ?? index;
    const type = item.product_id ? 'product' : 'service';
    return `result-${type}-${id}-${index}`;
  }, []);

  // Improved keyExtractor for select options
  const selectKeyExtractor = useCallback((item, index) => {
    const value = item.value || 'empty';
    const label = item.label || 'no-label';
    return `select-${value}-${label}-${index}`;
  }, []);

  // Render row (same as before)
  const renderRow = ({ item }) => (
    <View style={styles.rowCard}>
      <View style={{ flex: 1 }}>
        <View style={styles.rowHeader}>
          <Text style={styles.boldText}>
            {item.product_no ? 'Product# ' : 'Service# '}{' '}
            {item.product_no ?? item.service_no ?? ''}
          </Text>
          <Text style={styles.titleText}>
            {item.product_name ?? item.service_name}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.smallText}>
            Category: {item.category_name ?? '-'}
          </Text>
          <Text style={styles.smallText}>
            Subcategory: {item.subcategory_name ?? '-'}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.smallText}>Brand: {item.brand_name ?? '-'}</Text>
          <Text style={styles.smallText}>Model: {item.model ?? '-'}</Text>
          <Text style={styles.smallText}>UOM: {item.uom_name ?? '-'}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.smallText}>HSN: {item.hsn ?? '-'}</Text>
          <Text style={styles.smallText}>
            Pack: {item.pack_size_name ?? '-'}
          </Text>
          <Text style={styles.smallText}>Color: {item.color ?? '-'}</Text>
        </View>

        <View style={[styles.infoRow, { marginTop: 6 }]}>
          <Text style={styles.priceText}>
            Selling Price: {formatNumber(item.selling_price_with_tax) ?? '-'}
          </Text>
          {/* <Text style={styles.priceText}>
            OP: {item.offer_price_with_tax ?? '-'}
          </Text> */}
        </View>
      </View>

      <TouchableOpacity style={styles.addBtn} onPress={() => handleAdd(item)}>
        <Text style={styles.addBtnText}>
          <Icon name="add-circle" size={30} color="#007bff" />
        </Text>
      </TouchableOpacity>
    </View>
  );

  // category/subcategory lists for dropdowns
  const categoryOptions = (lookups?.categories ?? []).map(c => ({
    label: c.category_name,
    value: c.category_id,
  }));

  const filteredSubcats = (lookups?.subcategories ?? []).filter(sc =>
    !formData.category_id ? true : sc.category_id === formData.category_id,
  );

  const subcategoryOptions = [
    { label: 'Select Subcategory', value: '' },
    ...filteredSubcats.map(sc => ({
      label: sc.subcategory_name,
      value: sc.subcategory_id,
    })),
  ];

  return (
    <>
      <Modal
        visible={visible}
        animationType="slide"
        transparent={false}
        onRequestClose={onClose}
      >
        <SafeAreaView style={styles.safe}>
          <View style={styles.sheet}>
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Add New Item</Text>
              <TouchableOpacity onPress={onClose}>
                <Text style={styles.closeText}>Close</Text>
              </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
              {/* Item Type */}
              <View style={styles.row}>
                <Text style={styles.label}>Item Type *</Text>
                <View style={styles.typeRow}>
                  <TouchableOpacity
                    style={[
                      styles.typeBtn,
                      itemType === 'Product' && styles.typeBtnActive,
                    ]}
                    onPress={() => {
                      setItemType('Product');
                      setResults([]);
                      setProducts([]);
                      setFormData(prev => ({
                        ...prev,
                        category_id: '',
                        subcategory_id: '',
                        product_name: '',
                      }));
                    }}
                  >
                    <Text
                      style={[
                        styles.typeBtnText,
                        itemType === 'Product' && styles.typeBtnTextActive,
                      ]}
                    >
                      Product
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.typeBtn,
                      itemType === 'Service' && styles.typeBtnActive,
                    ]}
                    onPress={() => {
                      setItemType('Service');
                      setResults([]);
                      setServices([]);
                      setFormData(prev => ({
                        ...prev,
                        category_id: '',
                        subcategory_id: '',
                        product_name: '',
                      }));
                    }}
                  >
                    <Text
                      style={[
                        styles.typeBtnText,
                        itemType === 'Service' && styles.typeBtnTextActive,
                      ]}
                    >
                      Service
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Category Dropdown */}
              <CustomDropdown
                label="Category"
                options={categoryOptions}
                value={formData.category_id}
                onSelect={item => {
                  setFormData(prev => ({
                    ...prev,
                    category_id: item.value,
                    subcategory_id: '',
                  }));
                  setResults([]);
                }}
                placeholder="Select Category"
                searchable={true}
                required={true}
              />

              {/* Subcategory Dropdown */}
              <CustomDropdown
                label="Sub Category"
                options={subcategoryOptions}
                value={formData.subcategory_id}
                onSelect={item => {
                  setFormData(prev => ({
                    ...prev,
                    subcategory_id: item.value,
                  }));
                  setResults([]);
                }}
                placeholder="Select Subcategory"
                searchable={true}
              />

              {/* Name */}
              <View style={styles.row}>
                <Text style={styles.label}>{itemType} Name</Text>
                <TextInput
                  value={formData.product_name}
                  onChangeText={text => handleChange('product_name', text)}
                  placeholder={`${itemType} Name`}
                  style={styles.input}
                  returnKeyType="search"
                  onSubmitEditing={handleSearch}
                />
              </View>

              {/* Buttons */}
              <View style={styles.buttonsRow}>
                <TouchableOpacity
                  style={styles.searchBtn}
                  onPress={handleSearch}
                >
                  <Text style={styles.searchBtnText}>Search</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.clearBtn} onPress={handleClear}>
                  <Text style={styles.clearBtnText}>Clear</Text>
                </TouchableOpacity>
              </View>

              {/* Results */}
              <View style={{ marginTop: 12 }}>
                <Text style={styles.resultsCount}>
                  Results: {results.length}
                </Text>
                <FlatList
                  data={results}
                  keyExtractor={resultsKeyExtractor}
                  renderItem={renderRow}
                  ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
                  ListEmptyComponent={() => (
                    <View style={{ padding: 12 }}>
                      <Text style={{ color: '#666' }}>
                        There are no records to display
                      </Text>
                    </View>
                  )}
                  nestedScrollEnabled={true}
                  keyboardShouldPersistTaps="handled"
                  style={{ maxHeight: 350 }}
                  contentContainerStyle={{ paddingBottom: 12 }}
                />
              </View>
            </ScrollView>
          </View>
        </SafeAreaView>
      </Modal>

      {/* Select modal (legacy) */}
      <Modal
        visible={selectVisible}
        animationType="slide"
        transparent
        onRequestClose={closeSelect}
      >
        <SafeAreaView style={styles.safe}>
          <View style={styles.overlay}>
            <View style={[styles.sheet, { maxHeight: '70%' }]}>
              <View style={styles.header}>
                <Text style={styles.headerTitle}>{selectTitle}</Text>
                <TouchableOpacity onPress={closeSelect}>
                  <Text style={styles.closeText}>Close</Text>
                </TouchableOpacity>
              </View>

              <FlatList
                data={selectOptions}
                keyExtractor={selectKeyExtractor}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.selectRow}
                    onPress={() => {
                      selectOnChoose(item.value);
                      closeSelect();
                    }}
                  >
                    <Text style={styles.selectRowText}>{item.label}</Text>
                  </TouchableOpacity>
                )}
                ItemSeparatorComponent={() => (
                  <View style={{ height: 1, backgroundColor: '#eee' }} />
                )}
              />
            </View>
          </View>
        </SafeAreaView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: 'transparent' },
  overlay: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    padding: 12,
  },
  sheet: { flex: 1, backgroundColor: '#fff', padding: 16 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerTitle: { fontSize: 18, fontWeight: '700' },
  closeText: { color: '#007aff' },
  row: { marginVertical: 6 },
  label: { fontSize: 14, marginBottom: 6, fontWeight: '600' },
  typeRow: { flexDirection: 'row' },
  typeBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 8,
  },
  typeBtnActive: {
    backgroundColor: theme?.colors?.primary ?? '#111',
    borderColor: theme?.colors?.primary ?? '#111',
  },
  typeBtnText: { color: '#111' },
  typeBtnTextActive: { color: '#fff' },
  selectBox: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  selectText: { color: '#111' },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingVertical: Platform.OS === 'ios' ? 12 : 8,
    paddingHorizontal: 12,
    height: 48,
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginTop: 12,
  },
  searchBtn: {
    backgroundColor: theme?.colors?.primary ?? '#000',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
    marginRight: 8,
  },
  searchBtnText: { color: '#fff', fontWeight: '600' },
  clearBtn: {
    backgroundColor: '#eee',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
  },
  clearBtnText: { color: '#333', fontWeight: '600' },
  resultsCount: { marginBottom: 8, color: '#333', fontWeight: '600' },
  rowCard: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 10,
    padding: 10,
    backgroundColor: '#fff',
  },
  rowHeader: { marginBottom: 8 },
  boldText: { color: '#666', fontWeight: '700' },
  titleText: { fontSize: 16, fontWeight: '700' },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 4,
  },
  smallText: { fontSize: 12, color: '#444' },
  priceText: { fontSize: 13, fontWeight: '700', marginRight: 8 },
  addBtnText: { color: '#fff', fontWeight: '700' },
  selectRow: { paddingVertical: 14, paddingHorizontal: 12 },
  selectRowText: { fontSize: 16 },

  // Custom Dropdown Styles
  dropdownContainer: {
    marginBottom: 16,
  },
  dropdown: {
    height: 42,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 6,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  dropdownPlaceholder: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  // Dropdown Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  dropdownModal: {
    backgroundColor: '#fff',
    borderRadius: 12,
    width: '100%',
    maxHeight: '70%',
    overflow: 'hidden',
  },
  dropdownHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  dropdownModalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 4,
  },
  // Search styles
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    padding: 0,
    margin: 0,
  },
  // Dropdown item styles
  dropdownItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f8f9fa',
  },
  dropdownItemSelected: {
    backgroundColor: '#f8f9fa',
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  dropdownItemTextSelected: {
    color: '#395fcf',
    fontWeight: '600',
  },
  // Empty state
  emptyContainer: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    fontStyle: 'italic',
  },
});

import React, {
  useRef,
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal,
  FlatList,
  TouchableWithoutFeedback,
} from 'react-native';
import { Modalize } from 'react-native-modalize';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Icon from 'react-native-vector-icons/Ionicons';
import moment from 'moment';
import {
  getAllClients,
  getClients,
  getEmployees,
  getQuotationtatus,
  getVisitStatus,
} from '../utils/api';
import { theme } from '../../theme';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

// Custom Dropdown Component
const CustomDropdown = ({
  label,
  options,
  value,
  onSelect,
  placeholder = 'Select...',
  searchable = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredOptions, setFilteredOptions] = useState(options);

  useEffect(() => {
    // Find the label for the current value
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

  const handleSelect = item => {
    onSelect(item);
    setIsOpen(false);
    setSearchQuery('');
  };

  const handleClose = () => {
    setIsOpen(false);
    setSearchQuery('');
  };

  return (
    <View style={styles.dropdownContainer}>
      <TouchableOpacity
        style={styles.dropdown}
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
                  keyExtractor={(item, index) => item.value + index}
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
                        <MaterialIcons name="check" size={18} color="#395fcf" />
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
    </View>
  );
};

const QuotationFilterModal = forwardRef(
  ({ initialFilters, onApply, onReset }, ref) => {
    const modalRef = useRef(null);
    const [filter, setFilter] = useState(initialFilters);
    const [companies, setCompanies] = useState([]);
    const [status, setStatus] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const minDate = moment();
    const maxDate = moment().add(30, 'days');

    const [showFromPicker, setShowFromPicker] = useState(false);
    const [showToPicker, setShowToPicker] = useState(false);

    useEffect(() => {
      setFilter(initialFilters);
    }, [initialFilters]);

    const openModal = () => {
      setFilter(initialFilters);
      setIsModalOpen(true);
      modalRef.current?.open();
    };

    const closeModal = () => {
      setIsModalOpen(false);
      modalRef.current?.close();
    };

    // Expose open/close methods to parent
    useImperativeHandle(ref, () => ({
      open: openModal,
      close: closeModal,
    }));

    const handleApply = () => {
      onApply(filter);
      closeModal();
    };

    const handleReset = () => {
      const defaultFilters = {
        client_id: '',
        status: '',
        quotation_no: '',
      };
      setFilter(defaultFilters);
      onReset();
      closeModal();
    };

    const fetchData = async () => {
      try {
        const response = await getAllClients();
        setCompanies(response?.data);
      } catch (error) {
        console.error('Error fetching clients data:', error);
      }
    };

    const fetchQuotationStatus = async () => {
      try {
        const response = await getQuotationtatus();
        setStatus(response?.data);
      } catch (error) {
        console.error('Error fetching status data:', error);
      }
    };

    useEffect(() => {
      fetchData();
      fetchQuotationStatus();
    }, []);

    const handleFromDateConfirm = date => {
      const selected = moment(date);
      setFilter(prev => ({
        ...prev,
        from_date: selected.format('YYYY-MM-DD'),
      }));
      setShowFromPicker(false);
    };

    const handleToDateConfirm = date => {
      const selected = moment(date);

      // Validate that To Date is not before From Date
      if (filter.from_date && selected.isBefore(moment(filter.from_date))) {
        Alert.alert(
          'Invalid Date',
          'To Date cannot be earlier than From Date',
          [
            {
              text: 'OK',
              onPress: () => setShowToPicker(true), // Reopen picker on OK
            },
          ],
        );
        return;
      }

      setFilter(prev => ({
        ...prev,
        to_date: selected.format('YYYY-MM-DD'),
      }));
      setShowToPicker(false);
    };

    // Prepare dropdown options
    const clientOptions = [
      { label: 'Select Client', value: '' },
      ...companies.map(company => ({
        label: company.company_name,
        value: company.client_id,
      })),
    ];

    const statusOptions = [
      { label: 'Select Status', value: '' },
      ...status.map(item => ({
        label: item.status,
        value: item.status,
      })),
    ];

    // Check if any filter is active
    const isAnyFilterActive =
      filter.client_id || filter.status || filter.quotation_no;

    return (
      <Modalize
        ref={modalRef}
        adjustToContentHeight={false}
        onOpened={() => setIsModalOpen(true)}
        onClosed={() => setIsModalOpen(false)}
      >
        <View style={styles.modalContent}>
          <View style={styles.filterHeader}>
            <Text style={styles.heading}>Filter Quotations</Text>
            <TouchableOpacity onPress={closeModal}>
              <MaterialIcons name="cancel" size={26} color="#666" />
            </TouchableOpacity>
          </View>

          {/* Client Dropdown */}
          <View style={styles.fieldContainer}>
            <CustomDropdown
              options={clientOptions}
              value={filter.client_id}
              onSelect={item => setFilter({ ...filter, client_id: item.value })}
              placeholder="Select Client"
              searchable={true}
            />
          </View>

          {/* Status Dropdown */}
          <View style={styles.fieldContainer}>
            <CustomDropdown
              options={statusOptions}
              value={filter.status}
              onSelect={item => setFilter({ ...filter, status: item.value })}
              placeholder="Select Status"
            />
          </View>

          {/* Quotation No */}
          <View style={styles.fieldContainer}>
            <TextInput
              style={styles.input}
              placeholder="Enter quotation no"
              value={filter.quotation_no}
              onChangeText={text =>
                setFilter({ ...filter, quotation_no: text })
              }
              placeholderTextColor="#666"
            />
          </View>

          {/* From Date Picker */}
          {/* <View style={styles.fieldContainer}>
            <TouchableOpacity
              onPress={() => setShowFromPicker(true)}
              style={styles.dateInput}
            >
              <Text style={styles.dateText}>
                {filter.from_date
                  ? moment(filter.from_date).format('DD MMM YYYY')
                  : 'Select from date'}
              </Text>
              <MaterialIcons name="calendar-today" size={20} color="#666" />
            </TouchableOpacity>
          </View>

          <DateTimePickerModal
            isVisible={showFromPicker}
            mode="date"
            onConfirm={handleFromDateConfirm}
            onCancel={() => setShowFromPicker(false)}
          /> */}

          {/* To Date Picker */}
          {/* <View style={styles.fieldContainer}>
            <TouchableOpacity
              onPress={() => {
                if (!filter.from_date) {
                  Alert.alert('Please select From Date first');
                  return;
                }
                setShowToPicker(true);
              }}
              style={styles.dateInput}
            >
              <Text style={styles.dateText}>
                {filter.to_date
                  ? moment(filter.to_date).format('DD MMM YYYY')
                  : 'Select to date'}
              </Text>
              <MaterialIcons name="calendar-today" size={20} color="#666" />
            </TouchableOpacity>
          </View>

          <DateTimePickerModal
            isVisible={showToPicker}
            mode="date"
            minimumDate={
              filter.from_date ? moment(filter.from_date).toDate() : undefined
            }
            onConfirm={handleToDateConfirm}
            onCancel={() => setShowToPicker(false)}
          /> */}

          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={[
                styles.resetBtn,
                { opacity: isAnyFilterActive ? 1 : 0.6 },
              ]}
              onPress={handleReset}
              disabled={!isAnyFilterActive}
            >
              <Text
                style={[
                  styles.resetBtnText,
                  { color: isAnyFilterActive ? '#000' : '#999' },
                ]}
              >
                Reset
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.applyBtn,
                { opacity: isAnyFilterActive ? 1 : 0.6 },
              ]}
              onPress={handleApply}
              disabled={!isAnyFilterActive}
            >
              <Text style={styles.applyBtnText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modalize>
    );
  },
);

const styles = StyleSheet.create({
  modalContent: {
    flex: 1,
    padding: 20,
    paddingBottom: 30,
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  fieldContainer: {
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  // Custom Dropdown styles
  dropdownContainer: {
    width: '100%',
  },
  dropdown: {
    height: 50,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  dropdownPlaceholder: {
    fontSize: 16,
    color: '#666',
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
  // Input styles
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#333',
  },
  // Date input styles
  dateInput: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dateText: {
    fontSize: 16,
    color: '#333',
  },
  // Button styles
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  resetBtn: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 8,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  applyBtn: {
    backgroundColor: '#395fcf',
    padding: 16,
    borderRadius: 8,
    flex: 1,
    marginLeft: 10,
    alignItems: 'center',
  },
  resetBtnText: {
    fontWeight: 'bold',
  },
  applyBtnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default QuotationFilterModal;

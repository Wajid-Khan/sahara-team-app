// import React, {
//   useRef,
//   useState,
//   useEffect,
//   forwardRef,
//   useImperativeHandle,
// } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
// } from 'react-native';
// import { Modalize } from 'react-native-modalize';
// import DateTimePickerModal from 'react-native-modal-datetime-picker';
// import Icon from 'react-native-vector-icons/Ionicons';
// import moment from 'moment';
// import { getClients, getEmployees, getVisitStatus } from '../utils/api';
// import { Dropdown } from 'react-native-element-dropdown';
// import { theme } from '../../theme';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

// const VisitFilterModal = forwardRef(
//   ({ initialFilters, onApply, onReset }, ref) => {
//     const modalRef = useRef(null);
//     const [filter, setFilter] = useState(initialFilters);
//     const [companies, setCompanies] = useState([]);
//     const [status, setStatus] = useState([]);
//     const minDate = moment();
//     const maxDate = moment().add(30, 'days');

//     useEffect(() => {
//       setFilter(initialFilters);
//     }, [initialFilters]);

//     const [showFromPicker, setShowFromPicker] = useState(false);
//     const [showToPicker, setShowToPicker] = useState(false);

//     const openModal = () => modalRef.current?.open();
//     const closeModal = () => modalRef.current?.close();

//     // Expose open/close methods to parent
//     useImperativeHandle(ref, () => ({
//       open: openModal,
//       close: closeModal,
//     }));

//     const handleApply = () => {
//       onApply(filter);
//       closeModal();
//     };

//     const handleReset = () => {
//       onReset();
//       closeModal();
//     };

//     const fetchData = async () => {
//       try {
//         const response = await getClients();
//         setCompanies(response?.data);
//       } catch (error) {
//         console.error('Error fetching clients data:', error);
//       }
//     };

//     const fetchVisitStatus = async () => {
//       try {
//         const response = await getVisitStatus();
//         setStatus(response?.data);
//       } catch (error) {
//         console.error('Error fetching clients data:', error);
//       }
//     };

//     useEffect(() => {
//       fetchData();
//       fetchVisitStatus();
//     }, []);

//     const handleToDateConfirm = date => {
//       const selected = moment(date);

//       if (
//         selected.isBefore(minDate, 'day') ||
//         selected.isAfter(maxDate, 'day')
//       ) {
//         Alert.alert(
//           'Invalid Date',
//           `Please select a date between ${minDate.format(
//             'YYYY-MM-DD',
//           )} and ${maxDate.format('YYYY-MM-DD')}`,
//           [{ text: 'OK', onPress: () => setShowToPicker(false) }], // Dismiss on alert close
//         );
//         return;
//       }

//       setFilter({
//         ...filter,
//         schedule_visit_date_to: selected.format('YYYY-MM-DD'),
//       });
//       setShowToPicker(false);
//     };

//     const handleFromDateConfirm = date => {
//       const selected = moment(date);

//       if (
//         selected.isBefore(minDate, 'day') ||
//         selected.isAfter(maxDate, 'day')
//       ) {
//         Alert.alert(
//           'Invalid Date',
//           `Please select a date between ${minDate.format(
//             'YYYY-MM-DD',
//           )} and ${maxDate.format('YYYY-MM-DD')}`,
//         );
//         return;
//       }

//       setFilter({
//         ...filter,
//         schedule_visit_date_from: selected.format('YYYY-MM-DD'),
//       });
//       setShowFromPicker(false);
//     };

//     return (
//       <Modalize ref={modalRef} adjustToContentHeight={false}>
//         <View style={styles.modalContent}>
//           {/* <Text style={styles.heading}>Filter</Text> */}
//           <View style={styles.filterHeader}>
//             <Text style={styles.heading}>Filter</Text>
//             <TouchableOpacity onPress={() => closeModal()}>
//               <Text style={{ fontSize: 16 }}>
//                 <MaterialIcons name="cancel" size={26} />
//               </Text>
//             </TouchableOpacity>
//           </View>

//           {/* Client Dropdown */}
//           <Dropdown
//             style={styles.dropdown}
//             placeholderStyle={styles.placeholderStyle}
//             selectedTextStyle={styles.selectedTextStyle}
//             renderItem={(item, selected) => (
//               <View
//                 style={{
//                   height: 40, // ✅ use fixed height instead of maxHeight
//                   justifyContent: 'center',
//                   paddingHorizontal: 10,
//                   backgroundColor: selected ? '#999' : '#fff',
//                 }}
//               >
//                 <Text
//                   style={{ fontSize: 16, color: selected ? '#fff' : '#333' }}
//                 >
//                   {item.label}
//                 </Text>
//               </View>
//             )}
//             data={[
//               { label: 'Select Client', value: '' },
//               ...companies.map(company => ({
//                 label: company.company_name,
//                 value: company.client_id,
//               })),
//             ]}
//             labelField="label"
//             valueField="value"
//             placeholder="Select Company"
//             value={filter.client_id}
//             onChange={item => setFilter({ ...filter, client_id: item.value })}
//           />

//           {/* Visit Status Dropdown */}
//           <Dropdown
//             style={styles.dropdown}
//             placeholderStyle={styles.placeholderStyle}
//             selectedTextStyle={styles.selectedTextStyle}
//             renderItem={(item, selected) => (
//               <View
//                 style={{
//                   height: 40, // ✅ fixed height instead of maxHeight
//                   justifyContent: 'center',
//                   paddingHorizontal: 10,
//                   backgroundColor: selected ? '#999' : '#fff',
//                 }}
//               >
//                 <Text
//                   style={{ fontSize: 16, color: selected ? '#fff' : '#333' }}
//                 >
//                   {item.label}
//                 </Text>
//               </View>
//             )}
//             data={[
//               { label: 'Select Status', value: '' },
//               ...status.map(item => ({
//                 label: item.status,
//                 value: item.status,
//               })),
//             ]}
//             labelField="label"
//             valueField="value"
//             placeholderTextColor="#333"
//             placeholder="Select Status"
//             value={filter.visit_status}
//             onChange={item =>
//               setFilter({ ...filter, visit_status: item.value })
//             }
//           />

//           {/* Visit No */}
//           <TextInput
//             style={styles.input}
//             placeholder="Visit No"
//             placeholderTextColor="#333"
//             value={filter.visit_no}
//             onChangeText={text => setFilter({ ...filter, visit_no: text })}
//           />

//           {/* Dates & Other Inputs here... same as your current implementation */}
//           <View style={{ marginVertical: 15 }}>
//             {/* Custom-styled Touchable Trigger */}
//             <TouchableOpacity
//               onPress={() => setShowFromPicker(true)}
//               style={[
//                 styles.input,
//                 !filter.schedule_visit_date_from && styles.placeholderStyle,
//               ]}
//               activeOpacity={0.8}
//             >
//               <Text
//                 style={[
//                   styles.text,
//                   !filter.schedule_visit_date_from && styles.placeholderText,
//                 ]}
//               >
//                 {filter.schedule_visit_date_from || 'From Date'}
//               </Text>
//             </TouchableOpacity>

//             {/* Styled Date Picker Modal */}
//             <DateTimePickerModal
//               isVisible={showFromPicker}
//               mode="date"
//               onConfirm={handleFromDateConfirm}
//               onCancel={() => setShowFromPicker(false)}
//               minimumDate={minDate.toDate()}
//               maximumDate={maxDate.toDate()}
//               accentColor="#FF6B6B" // Selected date highlight
//               buttonTextColorIOS="#FF6B6B" // iOS button color
//               headerTextIOS="Select From Date"
//               confirmText="Confirm"
//               cancelText="Cancel"
//               themeVariant="light" // Force light theme
//               textColor="#333" // Picker text color
//               modalStyleIOS={{
//                 backgroundColor: 'white',
//                 borderRadius: 12,
//                 padding: 20,
//               }}
//             />
//           </View>

//           <View>
//             {/* Custom-styled TextInput (acts as the trigger) */}
//             <TouchableOpacity onPress={() => setShowToPicker(true)}>
//               <View pointerEvents="none">
//                 <TextInput
//                   style={[
//                     styles.input,
//                     !filter.schedule_visit_date_to && { color: '#333' },
//                   ]}
//                   placeholder="To Date"
//                   placeholderTextColor="#333"
//                   value={filter.schedule_visit_date_to || ''}
//                   editable={false}
//                 />
//               </View>
//             </TouchableOpacity>

//             {/* Themed DateTimePickerModal */}
//             <DateTimePickerModal
//               isVisible={showToPicker}
//               mode="date"
//               onConfirm={handleToDateConfirm}
//               onCancel={() => setShowToPicker(false)}
//               accentColor="#FF6B6B"
//               buttonTextColorIOS="#FF6B6B"
//               headerTextIOS="Select Date"
//               themeVariant="light"
//               modalStyleIOS={{
//                 backgroundColor: 'white',
//                 borderRadius: 10,
//                 padding: 20,
//               }}
//             />
//           </View>

//           <View
//             style={{
//               flexDirection: 'row',
//               justifyContent: 'space-between',
//               marginTop: 20,
//             }}
//           >
//             <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
//               <Text style={{ color: '#000', fontWeight: 'bold' }}>Reset</Text>
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.applyBtn} onPress={handleApply}>
//               <Text style={{ color: '#fff', fontWeight: 'bold' }}>Apply</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modalize>
//     );
//   },
// );

// const styles = StyleSheet.create({
//   filterHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   filterIcon: {
//     position: 'absolute',
//     right: 16,
//     top: 8,
//     zIndex: 10,
//     padding: 8,
//   },
//   modalContent: {
//     flex: 1,
//     padding: 20,
//   },
//   heading: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 15,
//     color: '#333',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     padding: 10,
//     borderRadius: 5,
//     marginBottom: 15,
//     fontSize: 16,
//     color: '#333',
//     fontWeight: '500',
//   },

//   resetBtn: {
//     backgroundColor: '#eee',
//     padding: 12,
//     borderRadius: 6,
//     flex: 1,
//     marginRight: 10,
//     alignItems: 'center',
//   },
//   applyBtn: {
//     backgroundColor: '#395fcf',
//     padding: 12,
//     borderRadius: 6,
//     flex: 1,
//     marginLeft: 10,
//     alignItems: 'center',
//   },
//   dropdown: {
//     padding: 10,
//     marginBottom: 15,
//     // height: 50,
//     borderColor: '#ccc',
//     borderWidth: 1,
//     borderRadius: 5,
//     // paddingHorizontal: 8,
//   },
//   placeholderStyle: {
//     fontSize: 16,
//     color: '#333',
//   },
//   selectedTextStyle: {
//     fontSize: 16,
//     color: '#333',
//   },
//   input: {
//     height: 50,
//     borderWidth: 1,
//     borderColor: '#DDD',
//     borderRadius: 8,
//     paddingHorizontal: 15,
//     justifyContent: 'center',
//     backgroundColor: 'white',
//   },
//   text: {
//     fontSize: 14,
//     color: '#000',
//   },
//   placeholderStyle: {
//     borderColor: '#ddd',
//   },
//   placeholderText: {
//     color: '#333',
//   },
// });

// export default VisitFilterModal;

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
import moment from 'moment';
import {
  getAllClients,
  getClients,
  getEmployees,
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

const VisitFilterModal = forwardRef(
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
        visit_status: '',
        visit_no: '',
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

    const fetchVisitStatus = async () => {
      try {
        const response = await getVisitStatus();
        setStatus(response?.data);
      } catch (error) {
        console.error('Error fetching clients data:', error);
      }
    };

    useEffect(() => {
      fetchData();
      fetchVisitStatus();
    }, []);

    const handleToDateConfirm = date => {
      const selected = moment(date);

      if (
        selected.isBefore(minDate, 'day') ||
        selected.isAfter(maxDate, 'day')
      ) {
        Alert.alert(
          'Invalid Date',
          `Please select a date between ${minDate.format(
            'YYYY-MM-DD',
          )} and ${maxDate.format('YYYY-MM-DD')}`,
          [{ text: 'OK', onPress: () => setShowToPicker(false) }],
        );
        return;
      }
      setShowToPicker(false);
    };

    const handleFromDateConfirm = date => {
      const selected = moment(date);

      if (
        selected.isBefore(minDate, 'day') ||
        selected.isAfter(maxDate, 'day')
      ) {
        Alert.alert(
          'Invalid Date',
          `Please select a date between ${minDate.format(
            'YYYY-MM-DD',
          )} and ${maxDate.format('YYYY-MM-DD')}`,
        );
        return;
      }
      setShowFromPicker(false);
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
      filter.client_id || filter.visit_status || filter.visit_no;

    return (
      <Modalize
        ref={modalRef}
        adjustToContentHeight={false}
        onOpened={() => setIsModalOpen(true)}
        onClosed={() => setIsModalOpen(false)}
      >
        <View style={styles.modalContent}>
          <View style={styles.filterHeader}>
            <Text style={styles.heading}>Filter Visits</Text>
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

          {/* Visit Status Dropdown */}
          <View style={styles.fieldContainer}>
            <CustomDropdown
              options={statusOptions}
              value={filter.visit_status}
              onSelect={item =>
                setFilter({ ...filter, visit_status: item.value })
              }
              placeholder="Select Status"
            />
          </View>

          {/* Visit No */}
          <View style={styles.fieldContainer}>
            <TextInput
              style={styles.input}
              placeholder="Enter visit no"
              placeholderTextColor="#666"
              value={filter.visit_no}
              onChangeText={text => setFilter({ ...filter, visit_no: text })}
            />
          </View>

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

export default VisitFilterModal;

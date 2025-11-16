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
//   Platform,
//   KeyboardAvoidingView,
//   ScrollView,
// } from 'react-native';
// import { Modalize } from 'react-native-modalize';
// import { getAllClients } from '../../utils/api';
// import { Dropdown } from 'react-native-element-dropdown';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// const ProformaFilterModal = forwardRef(
//   ({ initialFilters, onApply, onReset }, ref) => {
//     const insets = useSafeAreaInsets();
//     const modalRef = useRef(null);
//     const [filter, setFilter] = useState(initialFilters);
//     const [companies, setCompanies] = useState([]);

//     useEffect(() => setFilter(initialFilters), [initialFilters]);

//     useImperativeHandle(ref, () => ({
//       open: () => modalRef.current?.open?.(),
//       close: () => modalRef.current?.close?.(),
//     }));

//     useEffect(() => {
//       (async () => {
//         try {
//           const resp = await getAllClients();
//           setCompanies(resp?.data ?? []);
//         } catch (e) {
//           console.error('Error fetching clients:', e);
//         }
//       })();
//     }, []);

//     const handleApply = () => {
//       onApply?.(filter);
//       modalRef.current?.close?.();
//     };

//     const handleReset = () => {
//       onReset?.();
//       modalRef.current?.close?.();
//     };

//     const keyboardOffset = Platform.select({
//       ios: 80,
//       android: insets.bottom + 80,
//     });

//     return (
//       <Modalize
//         ref={modalRef}
//         modalStyle={{ flex: 1, overflow: 'visible' }} // allow dropdown escape
//         alwaysOpen={null}
//         adjustToContentHeight={false}
//         withHandle={false}
//         keyboardAvoidingBehavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//         keyboardAvoidingOffset={keyboardOffset}
//         scrollViewProps={{
//           keyboardShouldPersistTaps: 'handled',
//         }}
//       >
//         <View
//           style={[styles.modalContent, { paddingBottom: insets.bottom + 20 }]}
//         >
//           {/* Header */}
//           <View style={styles.filterHeader}>
//             <Text style={styles.heading}>Filter</Text>
//             <TouchableOpacity onPress={() => modalRef.current?.close?.()}>
//               <MaterialIcons name="cancel" size={26} />
//             </TouchableOpacity>
//           </View>

//           {/* Top inputs */}
//           <View style={{ flex: 1, alignItems: 'flex-start' }}>
//             {/* wrapper must sit above other content */}
//             <View style={[styles.dropdownWrapper, styles.dropdownTop]}>
//               <Dropdown
//                 style={styles.dropdown}
//                 placeholderStyle={styles.placeholderStyle}
//                 selectedTextStyle={styles.selectedTextStyle}
//                 data={[
//                   { label: 'Select Client', value: '' },
//                   ...companies.map(c => ({
//                     label: c.company_name,
//                     value: c.client_id,
//                   })),
//                 ]}
//                 search
//                 searchPlaceholder="Search client..."
//                 labelField="label"
//                 valueField="value"
//                 placeholder="Select Client"
//                 value={filter.client_id}
//                 onChange={item =>
//                   setFilter({ ...filter, client_id: item.value })
//                 }
//                 // <-- NEW: display the list using a native modal (no clipping)
//                 listMode="MODAL"
//                 // UI tweaks for the modal list
//                 modalProps={{
//                   animationType: 'slide',
//                   presentationStyle: 'pageSheet',
//                 }}
//                 // keep the input's dropDownContainerStyle too (safe)
//                 dropDownContainerStyle={{
//                   borderColor: '#ddd',
//                   borderRadius: 8,
//                 }}
//               />
//             </View>

//             <TextInput
//               style={styles.input}
//               placeholder="PI No"
//               placeholderTextColor="#333"
//               value={filter.pi_no}
//               onChangeText={text => setFilter({ ...filter, pi_no: text })}
//             />
//           </View>

//           {/* Bottom buttons */}
//           <View style={styles.buttonsWrapper}>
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
//   modalContent: {
//     flex: 1,
//     padding: 20,
//     borderRadius: 0,
//     flexDirection: 'column',
//     justifyContent: 'space-between',
//     overflow: 'visible',
//   },
//   dropdownTop: {
//     zIndex: 99999,
//     elevation: 99999,
//     // keep position relative so dropDownContainer absolute positioning works properly
//     position: 'relative',
//   },
//   filterHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 16,
//     alignItems: 'center',
//   },
//   heading: { fontSize: 18, fontWeight: 'bold', color: '#333' },

//   dropdownWrapper: { width: '100%', marginBottom: 16, zIndex: 10 },

//   dropdown: {
//     borderColor: '#ccc',
//     borderWidth: 1,
//     borderRadius: 6,
//     padding: 10,
//     backgroundColor: '#fff',
//   },
//   placeholderStyle: { fontSize: 16, color: '#666' },
//   selectedTextStyle: { fontSize: 16, color: '#000' },

//   input: {
//     width: '100%',
//     height: 48,
//     borderWidth: 1,
//     borderColor: '#DDD',
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     marginBottom: 20,
//     fontSize: 16,
//     backgroundColor: '#fff',
//   },

//   buttonsWrapper: {
//     flexDirection: 'column',
//     justifyContent: 'flex-end',
//     alignItems: 'stretch',
//   },
//   resetBtn: {
//     backgroundColor: '#eee',
//     padding: 14,
//     borderRadius: 6,
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   applyBtn: {
//     backgroundColor: '#395fcf',
//     padding: 14,
//     borderRadius: 6,
//     alignItems: 'center',
//   },
// });

// export default ProformaFilterModal;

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
  Platform,
  Modal,
  FlatList,
  TouchableWithoutFeedback,
} from 'react-native';
import { Modalize } from 'react-native-modalize';
import { getAllClients } from '../../utils/api';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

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
      {/* <Text style={styles.dropdownLabel}>{label}</Text> */}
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

const ProformaFilterModal = forwardRef(
  ({ initialFilters, onApply, onReset }, ref) => {
    const insets = useSafeAreaInsets();
    const modalRef = useRef(null);
    const [filter, setFilter] = useState(initialFilters);
    const [companies, setCompanies] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
      setFilter(initialFilters);
    }, [initialFilters]);

    useImperativeHandle(ref, () => ({
      open: () => {
        setFilter(initialFilters);
        setIsModalOpen(true);
        modalRef.current?.open?.();
      },
      close: () => {
        setIsModalOpen(false);
        modalRef.current?.close?.();
      },
    }));

    useEffect(() => {
      const fetchCompanies = async () => {
        try {
          const resp = await getAllClients();
          setCompanies(resp?.data ?? []);
        } catch (e) {
          console.error('Error fetching clients:', e);
        }
      };
      fetchCompanies();
    }, []);

    const handleApply = () => {
      onApply?.(filter);
      setIsModalOpen(false);
      modalRef.current?.close?.();
    };

    const handleReset = () => {
      const defaultFilters = { client_id: '', pi_no: '' };
      setFilter(defaultFilters);
      onReset?.();
      setIsModalOpen(false);
      modalRef.current?.close?.();
    };

    const keyboardOffset = Platform.select({
      ios: 80,
      android: insets.bottom + 80,
    });

    // Check if any filter is active
    const isAnyFilterActive = filter.client_id || filter.pi_no;

    // Prepare company options
    const companyOptions = [
      { label: 'Select Client', value: '' },
      ...companies.map(c => ({
        label: c.company_name,
        value: c.client_id,
      })),
    ];

    return (
      <Modalize
        ref={modalRef}
        modalStyle={{ flex: 1, overflow: 'visible' }}
        adjustToContentHeight={false}
        withHandle={false}
        keyboardAvoidingBehavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardAvoidingOffset={keyboardOffset}
        scrollViewProps={{
          keyboardShouldPersistTaps: 'handled',
        }}
        onOpened={() => setIsModalOpen(true)}
        onClosed={() => setIsModalOpen(false)}
      >
        <View
          style={[styles.modalContent, { paddingBottom: insets.bottom + 20 }]}
        >
          {/* Header */}
          <View style={styles.filterHeader}>
            <Text style={styles.heading}>Filter Proforma Invoices</Text>
            <TouchableOpacity
              onPress={() => {
                setIsModalOpen(false);
                modalRef.current?.close?.();
              }}
            >
              <MaterialIcons name="cancel" size={26} color="#666" />
            </TouchableOpacity>
          </View>

          {/* Filter Fields */}
          <View style={styles.fieldsContainer}>
            {/* Client Dropdown */}
            <CustomDropdown
              label="Client"
              options={companyOptions}
              value={filter.client_id}
              onSelect={item => setFilter({ ...filter, client_id: item.value })}
              placeholder="Select Client"
              searchable={true}
            />

            {/* PI No Input */}
            <View style={styles.inputContainer}>
              {/* <Text style={styles.inputLabel}>PI No</Text> */}
              <TextInput
                style={styles.input}
                placeholder="Enter PI number"
                placeholderTextColor="#666"
                value={filter.pi_no}
                onChangeText={text => setFilter({ ...filter, pi_no: text })}
              />
            </View>
          </View>

          {/* Bottom buttons */}
          <View style={styles.buttonsWrapper}>
            <TouchableOpacity
              style={[
                styles.resetBtn,
                { opacity: isAnyFilterActive ? 1 : 0.6 },
              ]}
              onPress={handleReset}
              disabled={!isAnyFilterActive}
            >
              <Text
                style={{
                  color: isAnyFilterActive ? '#000' : '#999',
                  fontWeight: 'bold',
                }}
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
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>Apply</Text>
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
    borderRadius: 0,
    flexDirection: 'column',
    justifyContent: 'space-between',
    overflow: 'visible',
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    alignItems: 'center',
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  fieldsContainer: {
    flex: 1,
    width: '100%',
  },
  // Input styles
  inputContainer: {
    width: '100%',
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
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
  // Custom Dropdown styles
  dropdownContainer: {
    width: '100%',
    marginBottom: 20,
  },
  dropdownLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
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
  // Button styles
  buttonsWrapper: {
    flexDirection: 'column',
    justifyContent: 'flex-end',
    alignItems: 'stretch',
    marginTop: 20,
  },
  resetBtn: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  applyBtn: {
    backgroundColor: '#395fcf',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
});

export default ProformaFilterModal;

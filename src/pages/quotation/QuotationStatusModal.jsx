// import React, { useEffect, useState, useCallback } from 'react';
// import {
//   Modal,
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ActivityIndicator,
//   Alert,
//   TextInput,
//   Platform,
//   KeyboardAvoidingView,
//   SafeAreaView,
//   FlatList,
//   TouchableWithoutFeedback,
// } from 'react-native';
// import {
//   addQuotationToProformaInvoice,
//   getQuotationStatuses,
//   quotationStatusUpdate,
// } from '../../utils/api';
// import { theme } from '../../../theme';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

// // Custom Dropdown Component
// const CustomDropdown = React.memo(
//   ({
//     label,
//     options,
//     value,
//     onSelect,
//     placeholder = 'Select...',
//     searchable = false,
//     error = '',
//     required = false,
//   }) => {
//     const [isOpen, setIsOpen] = useState(false);
//     const [selectedLabel, setSelectedLabel] = useState('');
//     const [searchQuery, setSearchQuery] = useState('');
//     const [filteredOptions, setFilteredOptions] = useState(options);

//     useEffect(() => {
//       const selectedOption = options.find(option => option.value === value);
//       setSelectedLabel(selectedOption ? selectedOption.label : '');
//       setFilteredOptions(options);
//     }, [value, options]);

//     useEffect(() => {
//       if (searchable && searchQuery) {
//         const filtered = options.filter(option =>
//           option.label.toLowerCase().includes(searchQuery.toLowerCase()),
//         );
//         setFilteredOptions(filtered);
//       } else {
//         setFilteredOptions(options);
//       }
//     }, [searchQuery, options, searchable]);

//     const handleSelect = useCallback(
//       item => {
//         onSelect(item);
//         setIsOpen(false);
//         setSearchQuery('');
//       },
//       [onSelect],
//     );

//     const handleClose = useCallback(() => {
//       setIsOpen(false);
//       setSearchQuery('');
//     }, []);

//     // Improved keyExtractor to prevent duplicate keys
//     const keyExtractor = useCallback(
//       (item, index) => {
//         const itemValue = item.value || 'empty';
//         const itemLabel = item.label || 'no-label';
//         return `dropdown-${label}-${itemValue}-${itemLabel}-${index}`;
//       },
//       [label],
//     );

//     return (
//       <View style={styles.dropdownContainer}>
//         <View style={{ flexDirection: 'row' }}>
//           <Text style={styles.label}>{label}</Text>
//           {required && <Text style={[styles.label, { color: 'red' }]}> *</Text>}
//         </View>
//         <TouchableOpacity
//           style={[styles.dropdown, error && { borderColor: 'red' }]}
//           onPress={() => setIsOpen(true)}
//           activeOpacity={0.7}
//         >
//           <Text
//             style={
//               selectedLabel ? styles.dropdownText : styles.dropdownPlaceholder
//             }
//             numberOfLines={1}
//           >
//             {selectedLabel || placeholder}
//           </Text>
//           <MaterialIcons
//             name={isOpen ? 'arrow-drop-up' : 'arrow-drop-down'}
//             size={24}
//             color="#666"
//           />
//         </TouchableOpacity>

//         {/* Custom Dropdown Modal */}
//         <Modal
//           visible={isOpen}
//           transparent
//           animationType="fade"
//           onRequestClose={handleClose}
//         >
//           <TouchableWithoutFeedback onPress={handleClose}>
//             <View style={styles.modalOverlay}>
//               <TouchableWithoutFeedback>
//                 <View style={styles.dropdownModal}>
//                   <View style={styles.dropdownHeader}>
//                     <Text style={styles.dropdownModalTitle}>{label}</Text>
//                     <TouchableOpacity
//                       onPress={handleClose}
//                       style={styles.closeButton}
//                     >
//                       <MaterialIcons name="close" size={20} color="#666" />
//                     </TouchableOpacity>
//                   </View>

//                   {/* Search Input for searchable dropdowns */}
//                   {searchable && (
//                     <View style={styles.searchContainer}>
//                       <MaterialIcons
//                         name="search"
//                         size={20}
//                         color="#666"
//                         style={styles.searchIcon}
//                       />
//                       <TextInput
//                         style={styles.searchInput}
//                         placeholder="Search..."
//                         placeholderTextColor="#999"
//                         value={searchQuery}
//                         onChangeText={setSearchQuery}
//                       />
//                       {searchQuery ? (
//                         <TouchableOpacity onPress={() => setSearchQuery('')}>
//                           <MaterialIcons name="clear" size={20} color="#666" />
//                         </TouchableOpacity>
//                       ) : null}
//                     </View>
//                   )}

//                   <FlatList
//                     data={filteredOptions}
//                     keyExtractor={keyExtractor}
//                     renderItem={({ item }) => (
//                       <TouchableOpacity
//                         style={[
//                           styles.dropdownItem,
//                           value === item.value && styles.dropdownItemSelected,
//                         ]}
//                         onPress={() => handleSelect(item)}
//                       >
//                         <Text
//                           style={[
//                             styles.dropdownItemText,
//                             value === item.value &&
//                               styles.dropdownItemTextSelected,
//                           ]}
//                           numberOfLines={1}
//                         >
//                           {item.label}
//                         </Text>
//                         {value === item.value && (
//                           <MaterialIcons
//                             name="check"
//                             size={18}
//                             color="#395fcf"
//                           />
//                         )}
//                       </TouchableOpacity>
//                     )}
//                     showsVerticalScrollIndicator={false}
//                     ListEmptyComponent={
//                       <View style={styles.emptyContainer}>
//                         <Text style={styles.emptyText}>No options found</Text>
//                       </View>
//                     }
//                   />
//                 </View>
//               </TouchableWithoutFeedback>
//             </View>
//           </TouchableWithoutFeedback>
//         </Modal>
//         {error ? <Text style={styles.errorText}>{error}</Text> : null}
//       </View>
//     );
//   },
// );

// const QuotationStatusModal = ({
//   visible,
//   onClose,
//   currentStatus,
//   quotation_id,
//   updated_by,
//   onUpdate = () => {},
// }) => {
//   const [loading, setLoading] = useState(false);
//   const [statuses, setStatuses] = useState([]);
//   const [status, setStatus] = useState('');
//   const [reason, setReason] = useState('');
//   const [saving, setSaving] = useState(false);

//   useEffect(() => {
//     if (visible) {
//       fetchStatuses();
//       // reset local fields when modal opens
//       setStatus('');
//       setReason('');
//     }
//   }, [visible]);

//   const fetchStatuses = async () => {
//     setLoading(true);
//     try {
//       const res = await getQuotationStatuses();
//       // normalize response
//       const allStatuses =
//         (res && res.data && Array.isArray(res.data.data) && res.data.data) ||
//         (res && Array.isArray(res.data) && res.data) ||
//         (Array.isArray(res) && res) ||
//         [];

//       // apply the same filtering rules as your web version
//       let filtered = allStatuses;
//       if (currentStatus === 'New') {
//         filtered = allStatuses.filter(
//           s => (s.status ?? s) === 'Approved' || (s.status ?? s) === 'Rejected',
//         );
//       } else if (currentStatus === 'Approved') {
//         filtered = allStatuses.filter(s => (s.status ?? s) === 'Convert to PI');
//       }

//       // map into objects suitable for CustomDropdown
//       const mapped = filtered.map(s => {
//         // s might be a string or object: support both
//         const v = typeof s === 'string' ? s : s.status ?? s.value ?? '';
//         const label =
//           (typeof s === 'string' && s) || s.label || s.status || s.name || v;
//         return { label, value: v };
//       });

//       setStatuses(mapped);
//     } catch (err) {
//       console.error('fetchStatuses error', err);
//       Alert.alert('Error', 'Failed to load statuses.');
//       setStatuses([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSave = async () => {
//     if (!status) {
//       Alert.alert('Validation', 'Please select a status.');
//       return;
//     }

//     if (status === 'Rejected' && !reason.trim()) {
//       Alert.alert('Validation', 'Please enter a reason for rejection.');
//       return;
//     }

//     setSaving(true);
//     try {
//       if (status === 'Convert to PI') {
//         const formData = { quotation_id, status, created_by: updated_by };
//         const res = await addQuotationToProformaInvoice(formData);
//         if (res && (res.success || (res.data && res.data.success))) {
//           onUpdate?.();
//           onClose?.();
//         } else {
//           const message =
//             res?.data?.message || res?.message || 'Failed to convert to PI';
//           Alert.alert('Error', message);
//         }
//       } else {
//         const formData = { status, reason, updated_by };
//         const res = await quotationStatusUpdate(quotation_id, formData);
//         if (res && (res.success || (res.data && res.data.success))) {
//           onUpdate?.();
//           onClose?.();
//         } else {
//           const message =
//             res?.data?.message || res?.message || 'Failed to update status';
//           Alert.alert('Error', message);
//         }
//       }
//     } catch (err) {
//       console.error('handleSave error', err);
//       Alert.alert(
//         'Error',
//         err?.response?.data?.message || err?.message || 'Operation failed',
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleStatusSelect = useCallback(item => {
//     setStatus(item.value);
//     if (item.value !== 'Rejected') setReason('');
//   }, []);

//   // Prepare dropdown options with "Select" placeholder
//   const statusOptions = [{ label: 'Select', value: '' }, ...statuses];

//   return (
//     <Modal
//       visible={visible}
//       transparent
//       animationType="fade"
//       onRequestClose={() => {
//         if (!saving) onClose?.();
//       }}
//     >
//       <SafeAreaView style={styles.safe}>
//         <KeyboardAvoidingView
//           behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//           style={styles.wrapper}
//         >
//           <View style={styles.backdrop} />

//           <View style={styles.modal}>
//             <Text style={styles.title}>Update Status</Text>

//             {loading ? (
//               <View style={styles.center}>
//                 <ActivityIndicator
//                   size="small"
//                   color={theme?.colors?.primary || '#1976d2'}
//                 />
//               </View>
//             ) : (
//               <>
//                 <CustomDropdown
//                   label="Status"
//                   options={statusOptions}
//                   value={status}
//                   onSelect={handleStatusSelect}
//                   placeholder="Select status"
//                   searchable={true}
//                   required={true}
//                 />

//                 {status === 'Rejected' && (
//                   <View style={styles.field}>
//                     <Text style={styles.label}>Reason for Rejection</Text>
//                     <TextInput
//                       value={reason}
//                       onChangeText={setReason}
//                       style={styles.textArea}
//                       multiline
//                       numberOfLines={4}
//                       placeholder="Enter reason..."
//                       editable={!saving}
//                     />
//                   </View>
//                 )}
//               </>
//             )}

//             <View style={styles.footer}>
//               <TouchableOpacity
//                 onPress={() => !saving && onClose?.()}
//                 style={[styles.btn, styles.btnSecondary]}
//                 disabled={saving}
//               >
//                 <Text style={styles.btnTextSecondary}>Close</Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 onPress={handleSave}
//                 style={[styles.btn, styles.btnPrimary]}
//                 disabled={saving || loading}
//               >
//                 {saving ? (
//                   <ActivityIndicator color="#fff" />
//                 ) : (
//                   <Text style={styles.btnTextPrimary}>Save</Text>
//                 )}
//               </TouchableOpacity>
//             </View>
//           </View>
//         </KeyboardAvoidingView>
//       </SafeAreaView>
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   safe: { flex: 1 },
//   wrapper: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   backdrop: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: 'rgba(0,0,0,0.35)',
//   },
//   modal: {
//     width: '92%',
//     maxWidth: 600,
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     padding: 16,
//     elevation: 6,
//     shadowColor: '#000',
//     shadowOpacity: 0.12,
//     shadowRadius: 8,
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: '700',
//     marginBottom: 12,
//     textAlign: 'center',
//   },
//   center: { alignItems: 'center', justifyContent: 'center', padding: 12 },
//   field: { marginBottom: 12 },
//   label: { fontSize: 14, marginBottom: 6, fontWeight: '600' },
//   textArea: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 6,
//     padding: 8,
//     textAlignVertical: 'top',
//     backgroundColor: '#fff',
//     minHeight: 100,
//   },
//   footer: {
//     marginTop: 8,
//     flexDirection: 'row',
//     justifyContent: 'flex-end',
//   },
//   btn: {
//     paddingVertical: 10,
//     paddingHorizontal: 14,
//     borderRadius: 6,
//     marginLeft: 8,
//     minWidth: 90,
//     alignItems: 'center',
//   },
//   btnPrimary: {
//     backgroundColor: theme?.colors?.primary || '#1976d2',
//   },
//   btnSecondary: {
//     backgroundColor: '#f0f0f0',
//   },
//   btnTextPrimary: {
//     color: '#fff',
//     fontWeight: '700',
//   },
//   btnTextSecondary: {
//     color: '#333',
//     fontWeight: '600',
//   },

//   // Custom Dropdown Styles
//   dropdownContainer: {
//     marginBottom: 16,
//   },
//   dropdown: {
//     height: 42,
//     borderWidth: 1,
//     borderColor: '#DDD',
//     borderRadius: 6,
//     paddingHorizontal: 16,
//     backgroundColor: '#fff',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginTop: 8,
//   },
//   dropdownText: {
//     fontSize: 16,
//     color: '#333',
//     flex: 1,
//   },
//   dropdownPlaceholder: {
//     fontSize: 16,
//     color: '#999',
//     flex: 1,
//   },
//   // Dropdown Modal styles
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//   },
//   dropdownModal: {
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     width: '100%',
//     maxHeight: '70%',
//     overflow: 'hidden',
//   },
//   dropdownHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 16,
//     borderBottomWidth: 1,
//     borderBottomColor: '#f0f0f0',
//   },
//   dropdownModalTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   closeButton: {
//     padding: 4,
//   },
//   // Search styles
//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: '#f0f0f0',
//   },
//   searchIcon: {
//     marginRight: 8,
//   },
//   searchInput: {
//     flex: 1,
//     fontSize: 16,
//     color: '#333',
//     padding: 0,
//     margin: 0,
//   },
//   // Dropdown item styles
//   dropdownItem: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding: 16,
//     borderBottomWidth: 1,
//     borderBottomColor: '#f8f9fa',
//   },
//   dropdownItemSelected: {
//     backgroundColor: '#f8f9fa',
//   },
//   dropdownItemText: {
//     fontSize: 16,
//     color: '#333',
//     flex: 1,
//   },
//   dropdownItemTextSelected: {
//     color: '#395fcf',
//     fontWeight: '600',
//   },
//   // Empty state
//   emptyContainer: {
//     padding: 20,
//     alignItems: 'center',
//   },
//   emptyText: {
//     fontSize: 16,
//     color: '#666',
//     fontStyle: 'italic',
//   },
// });

// export default QuotationStatusModal;

import React, { useEffect, useState, useCallback } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  Platform,
  KeyboardAvoidingView,
  SafeAreaView,
  FlatList,
  TouchableWithoutFeedback,
} from 'react-native';
import {
  addQuotationToProformaInvoice,
  getQuotationStatuses,
  quotationStatusUpdate,
} from '../../utils/api';
import { theme } from '../../../theme';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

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

const QuotationStatusModal = ({
  visible,
  onClose,
  currentStatus,
  quotation_id,
  updated_by,
  onUpdate = () => {},
}) => {
  const [loading, setLoading] = useState(false);
  const [statuses, setStatuses] = useState([]);
  const [status, setStatus] = useState('');
  const [reason, setReason] = useState('');
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({
    status: '',
    reason: '',
  });

  useEffect(() => {
    if (visible) {
      fetchStatuses();
      // reset local fields when modal opens
      setStatus('');
      setReason('');
      setErrors({ status: '', reason: '' });
    }
  }, [visible]);

  const fetchStatuses = async () => {
    setLoading(true);
    try {
      const res = await getQuotationStatuses();
      // normalize response
      const allStatuses =
        (res && res.data && Array.isArray(res.data.data) && res.data.data) ||
        (res && Array.isArray(res.data) && res.data) ||
        (Array.isArray(res) && res) ||
        [];

      // apply the same filtering rules as your web version
      let filtered = allStatuses;
      if (currentStatus === 'New') {
        filtered = allStatuses.filter(
          s => (s.status ?? s) === 'Approved' || (s.status ?? s) === 'Rejected',
        );
      } else if (currentStatus === 'Approved') {
        filtered = allStatuses.filter(s => (s.status ?? s) === 'Convert to PI');
      }

      // map into objects suitable for CustomDropdown
      const mapped = filtered.map(s => {
        // s might be a string or object: support both
        const v = typeof s === 'string' ? s : s.status ?? s.value ?? '';
        const label =
          (typeof s === 'string' && s) || s.label || s.status || s.name || v;
        return { label, value: v };
      });

      setStatuses(mapped);
    } catch (err) {
      console.error('fetchStatuses error', err);
      setStatuses([]);
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors = {
      status: '',
      reason: '',
    };

    let isValid = true;

    if (!status) {
      newErrors.status = 'Please select a status';
      isValid = false;
    }

    if (status === 'Rejected' && !reason.trim()) {
      newErrors.reason = 'Please enter a reason for rejection';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const clearError = fieldName => {
    setErrors(prev => ({
      ...prev,
      [fieldName]: '',
    }));
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    setSaving(true);
    try {
      if (status === 'Convert to PI') {
        const formData = { quotation_id, status, created_by: updated_by };
        const res = await addQuotationToProformaInvoice(formData);
        if (res && (res.success || (res.data && res.data.success))) {
          onUpdate?.();
          onClose?.();
        } else {
          const message =
            res?.data?.message || res?.message || 'Failed to convert to PI';
          // Show API error as alert since it's not a validation error
          alert('Error', message);
        }
      } else {
        const formData = { status, reason, updated_by };
        const res = await quotationStatusUpdate(quotation_id, formData);
        if (res && (res.success || (res.data && res.data.success))) {
          onUpdate?.();
          onClose?.();
        } else {
          const message =
            res?.data?.message || res?.message || 'Failed to update status';
          // Show API error as alert since it's not a validation error
          alert('Error', message);
        }
      }
    } catch (err) {
      console.error('handleSave error', err);
      // Show API error as alert since it's not a validation error
      alert(
        'Error',
        err?.response?.data?.message || err?.message || 'Operation failed',
      );
    } finally {
      setSaving(false);
    }
  };

  const handleStatusSelect = useCallback(item => {
    setStatus(item.value);
    clearError('status');
    if (item.value !== 'Rejected') {
      setReason('');
      clearError('reason');
    }
  }, []);

  const handleReasonChange = text => {
    setReason(text);
    if (text.trim()) {
      clearError('reason');
    }
  };

  // Prepare dropdown options with "Select" placeholder
  const statusOptions = [{ label: 'Select', value: '' }, ...statuses];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={() => {
        if (!saving) onClose?.();
      }}
    >
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.wrapper}
        >
          <View style={styles.backdrop} />

          <View style={styles.modal}>
            <Text style={styles.title}>Update Status</Text>

            {loading ? (
              <View style={styles.center}>
                <ActivityIndicator
                  size="small"
                  color={theme?.colors?.primary || '#1976d2'}
                />
              </View>
            ) : (
              <>
                <CustomDropdown
                  label="Status"
                  options={statusOptions}
                  value={status}
                  onSelect={handleStatusSelect}
                  placeholder="Select status"
                  searchable={true}
                  required={true}
                  error={errors.status}
                />

                {status === 'Rejected' && (
                  <View style={styles.field}>
                    <Text style={styles.label}>Reason for Rejection</Text>
                    <TextInput
                      value={reason}
                      onChangeText={handleReasonChange}
                      style={[
                        styles.textArea,
                        errors.reason && styles.errorInput,
                      ]}
                      multiline
                      numberOfLines={4}
                      placeholder="Enter reason..."
                      editable={!saving}
                    />
                    {errors.reason && (
                      <Text style={styles.errorText}>{errors.reason}</Text>
                    )}
                  </View>
                )}
              </>
            )}

            <View style={styles.footer}>
              <TouchableOpacity
                onPress={() => !saving && onClose?.()}
                style={[styles.btn, styles.btnSecondary]}
                disabled={saving}
              >
                <Text style={styles.btnTextSecondary}>Close</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleSave}
                style={[styles.btn, styles.btnPrimary]}
                disabled={saving || loading}
              >
                {saving ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.btnTextPrimary}>Save</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  modal: {
    width: '92%',
    maxWidth: 600,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  center: { alignItems: 'center', justifyContent: 'center', padding: 12 },
  field: { marginBottom: 12 },
  label: { fontSize: 14, marginBottom: 6, fontWeight: '600' },
  textArea: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 8,
    textAlignVertical: 'top',
    backgroundColor: '#fff',
    minHeight: 100,
  },
  errorInput: {
    borderColor: 'red',
  },
  footer: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  btn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 6,
    marginLeft: 8,
    minWidth: 90,
    alignItems: 'center',
  },
  btnPrimary: {
    backgroundColor: theme?.colors?.primary || '#1976d2',
  },
  btnSecondary: {
    backgroundColor: '#f0f0f0',
  },
  btnTextPrimary: {
    color: '#fff',
    fontWeight: '700',
  },
  btnTextSecondary: {
    color: '#333',
    fontWeight: '600',
  },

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
    color: '#999',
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
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
  },
});

export default QuotationStatusModal;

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
// } from 'react-native';
// import { Modalize } from 'react-native-modalize';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// const DeliveryChallanFilterModal = forwardRef(
//   ({ initialFilters, onApply, onReset }, ref) => {
//     const insets = useSafeAreaInsets();
//     const modalRef = useRef(null);
//     const [filter, setFilter] = useState(initialFilters);

//     useEffect(() => setFilter(initialFilters), [initialFilters]);

//     useImperativeHandle(ref, () => ({
//       open: () => modalRef.current?.open?.(),
//       close: () => modalRef.current?.close?.(),
//     }));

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
//         modalStyle={{ flex: 1, overflow: 'visible' }}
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

//           {/* Input field */}
//           <View style={{ flex: 1, alignItems: 'flex-start' }}>
//             <TextInput
//               style={styles.input}
//               placeholder="DC No"
//               placeholderTextColor="#333"
//               value={filter.dc_no}
//               onChangeText={text => setFilter({ ...filter, dc_no: text })}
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
//   filterHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 16,
//     alignItems: 'center',
//   },
//   heading: { fontSize: 18, fontWeight: 'bold', color: '#333' },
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

// export default DeliveryChallanFilterModal;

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
// } from 'react-native';
// import { Modalize } from 'react-native-modalize';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// const DeliveryChallanFilterModal = forwardRef(
//   ({ initialFilters, onApply, onReset }, ref) => {
//     const insets = useSafeAreaInsets();
//     const modalRef = useRef(null);
//     const [filter, setFilter] = useState(initialFilters);

//     useEffect(() => {
//       setFilter(initialFilters);
//     }, [initialFilters]);

//     useImperativeHandle(ref, () => ({
//       open: () => modalRef.current?.open?.(),
//       close: () => modalRef.current?.close?.(),
//     }));

//     const handleApply = async () => {
//       try {
//         onApply?.(filter);
//         modalRef.current?.close?.();
//       } catch (error) {
//         console.error('Error applying filters:', error);
//       }
//     };

//     const handleReset = async () => {
//       try {
//         // First reset the local state immediately
//         const defaultFilters = { dc_no: '' };
//         setFilter(defaultFilters);

//         // Then call the onReset callback
//         onReset?.();

//         // Close the modal after a small delay to ensure state is updated
//         setTimeout(() => {
//           modalRef.current?.close?.();
//         }, 100);
//       } catch (error) {
//         console.error('Error resetting filters:', error);
//       }
//     };

//     const keyboardOffset = Platform.select({
//       ios: 80,
//       android: insets.bottom + 80,
//     });

//     return (
//       <Modalize
//         ref={modalRef}
//         modalStyle={{ flex: 1, overflow: 'visible' }}
//         alwaysOpen={null}
//         adjustToContentHeight={false}
//         withHandle={false}
//         keyboardAvoidingBehavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//         keyboardAvoidingOffset={keyboardOffset}
//         scrollViewProps={{
//           keyboardShouldPersistTaps: 'handled',
//         }}
//         onClosed={() => {
//           // Reset to initial filters when modal is closed without applying
//           setFilter(initialFilters);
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

//           {/* Input field */}
//           <View style={{ flex: 1, alignItems: 'flex-start' }}>
//             <TextInput
//               style={styles.input}
//               placeholder="DC No"
//               placeholderTextColor="#333"
//               value={filter.dc_no}
//               onChangeText={text => setFilter({ ...filter, dc_no: text })}
//             />
//           </View>

//           {/* Bottom buttons */}
//           <View style={styles.buttonsWrapper}>
//             <TouchableOpacity
//               style={styles.resetBtn}
//               onPress={handleReset}
//               disabled={!filter.dc_no} // Disable if no filter is applied
//             >
//               <Text
//                 style={{
//                   color: filter.dc_no ? '#000' : '#999',
//                   fontWeight: 'bold',
//                 }}
//               >
//                 Reset
//               </Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={[styles.applyBtn, { opacity: filter.dc_no ? 1 : 0.6 }]}
//               onPress={handleApply}
//               disabled={!filter.dc_no} // Disable if no filter value
//             >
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
//   filterHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 16,
//     alignItems: 'center',
//   },
//   heading: { fontSize: 18, fontWeight: 'bold', color: '#333' },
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

// export default DeliveryChallanFilterModal;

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
} from 'react-native';
import { Modalize } from 'react-native-modalize';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const DeliveryChallanFilterModal = forwardRef(
  ({ initialFilters, onApply, onReset }, ref) => {
    const insets = useSafeAreaInsets();
    const modalRef = useRef(null);
    const [filter, setFilter] = useState(initialFilters);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
      if (isModalOpen) {
        setFilter(initialFilters);
      }
    }, [initialFilters, isModalOpen]);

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

    const handleApply = async () => {
      try {
        onApply?.(filter);
        setIsModalOpen(false);
        modalRef.current?.close?.();
      } catch (error) {
        console.error('Error applying filters:', error);
      }
    };

    const handleReset = async () => {
      try {
        const defaultFilters = { dc_no: '' };
        setFilter(defaultFilters);
        onReset?.();
        setIsModalOpen(false);
        modalRef.current?.close?.();
      } catch (error) {
        console.error('Error resetting filters:', error);
      }
    };

    const keyboardOffset = Platform.select({
      ios: 80,
      android: insets.bottom + 80,
    });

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
        onOpened={() => {
          setIsModalOpen(true);
        }}
        onClosed={() => {
          setIsModalOpen(false);
        }}
      >
        <View
          style={[styles.modalContent, { paddingBottom: insets.bottom + 20 }]}
        >
          {/* Header */}
          <View style={styles.filterHeader}>
            <Text style={styles.heading}>Filter</Text>
            <TouchableOpacity
              onPress={() => {
                setIsModalOpen(false);
                modalRef.current?.close?.();
              }}
            >
              <MaterialIcons name="cancel" size={26} />
            </TouchableOpacity>
          </View>

          {/* Input field */}
          <View style={{ flex: 1, alignItems: 'flex-start' }}>
            <TextInput
              style={styles.input}
              placeholder="DC No"
              placeholderTextColor="#333"
              value={filter.dc_no}
              onChangeText={text => setFilter({ ...filter, dc_no: text })}
            />
          </View>

          {/* Bottom buttons */}
          <View style={styles.buttonsWrapper}>
            <TouchableOpacity
              style={styles.resetBtn}
              onPress={handleReset}
              disabled={!filter.dc_no}
            >
              <Text
                style={{
                  color: filter.dc_no ? '#000' : '#999',
                  fontWeight: 'bold',
                }}
              >
                Reset
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.applyBtn, { opacity: filter.dc_no ? 1 : 0.6 }]}
              onPress={handleApply}
              disabled={!filter.dc_no}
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
    marginBottom: 16,
    alignItems: 'center',
  },
  heading: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  input: {
    width: '100%',
    height: 48,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 20,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  buttonsWrapper: {
    flexDirection: 'column',
    justifyContent: 'flex-end',
    alignItems: 'stretch',
  },
  resetBtn: {
    backgroundColor: '#eee',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 12,
  },
  applyBtn: {
    backgroundColor: '#395fcf',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
});

export default DeliveryChallanFilterModal;

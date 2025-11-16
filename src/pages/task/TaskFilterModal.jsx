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
// import { Dropdown } from 'react-native-element-dropdown';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// const TaskFilterModal = forwardRef(
//   ({ initialFilters, onApply, onReset }, ref) => {
//     const insets = useSafeAreaInsets();
//     const modalRef = useRef(null);
//     const [filter, setFilter] = useState(initialFilters);

//     // Priority options
//     const priorityOptions = [
//       { label: 'Select Priority', value: '' },
//       { label: 'High', value: 'High' },
//       { label: 'Medium', value: 'Medium' },
//       { label: 'Low', value: 'Low' },
//     ];

//     // Status options
//     const statusOptions = [
//       { label: 'Select Status', value: '' },
//       { label: 'New', value: 'New' },
//       { label: 'Completed', value: 'Completed' },
//     ];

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
//         const defaultFilters = { task_no: '', priority: '', status: '' };
//         setFilter(defaultFilters);
//         onReset?.();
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
//           setFilter(initialFilters);
//         }}
//       >
//         <View
//           style={[styles.modalContent, { paddingBottom: insets.bottom + 20 }]}
//         >
//           {/* Header */}
//           <View style={styles.filterHeader}>
//             <Text style={styles.heading}>Filter Tasks</Text>
//             <TouchableOpacity onPress={() => modalRef.current?.close?.()}>
//               <MaterialIcons name="cancel" size={26} />
//             </TouchableOpacity>
//           </View>

//           {/* Filter Fields */}
//           <View style={{ flex: 1, alignItems: 'flex-start' }}>
//             {/* Task No Input */}
//             <TextInput
//               style={styles.input}
//               placeholder="Task No"
//               placeholderTextColor="#333"
//               value={filter.task_no}
//               onChangeText={text => setFilter({ ...filter, task_no: text })}
//             />

//             {/* Priority Dropdown */}
//             <View style={[styles.dropdownWrapper, { zIndex: 1000 }]}>
//               <Dropdown
//                 style={styles.dropdown}
//                 placeholderStyle={styles.placeholderStyle}
//                 selectedTextStyle={styles.selectedTextStyle}
//                 data={priorityOptions}
//                 labelField="label"
//                 valueField="value"
//                 placeholder="Select Priority"
//                 value={filter.priority}
//                 onChange={item =>
//                   setFilter({ ...filter, priority: item.value })
//                 }
//                 listMode="MODAL"
//                 modalProps={{
//                   animationType: 'slide',
//                   presentationStyle: 'pageSheet',
//                 }}
//                 dropDownContainerStyle={{
//                   borderColor: '#ddd',
//                   borderRadius: 8,
//                 }}
//               />
//             </View>

//             {/* Status Dropdown */}
//             <View style={[styles.dropdownWrapper, { zIndex: 900 }]}>
//               <Dropdown
//                 style={styles.dropdown}
//                 placeholderStyle={styles.placeholderStyle}
//                 selectedTextStyle={styles.selectedTextStyle}
//                 data={statusOptions}
//                 labelField="label"
//                 valueField="value"
//                 placeholder="Select Status"
//                 value={filter.status}
//                 onChange={item => setFilter({ ...filter, status: item.value })}
//                 listMode="MODAL"
//                 modalProps={{
//                   animationType: 'slide',
//                   presentationStyle: 'pageSheet',
//                 }}
//                 dropDownContainerStyle={{
//                   borderColor: '#ddd',
//                   borderRadius: 8,
//                 }}
//               />
//             </View>
//           </View>

//           {/* Bottom buttons */}
//           <View style={styles.buttonsWrapper}>
//             <TouchableOpacity
//               style={styles.resetBtn}
//               onPress={handleReset}
//               disabled={!filter.task_no && !filter.priority && !filter.status}
//             >
//               <Text
//                 style={{
//                   color:
//                     filter.task_no || filter.priority || filter.status
//                       ? '#000'
//                       : '#999',
//                   fontWeight: 'bold',
//                 }}
//               >
//                 Reset
//               </Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={[
//                 styles.applyBtn,
//                 {
//                   opacity:
//                     filter.task_no || filter.priority || filter.status
//                       ? 1
//                       : 0.6,
//                 },
//               ]}
//               onPress={handleApply}
//               disabled={!filter.task_no && !filter.priority && !filter.status}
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
//   dropdownWrapper: {
//     width: '100%',
//     marginBottom: 16,
//   },
//   dropdown: {
//     borderColor: '#ccc',
//     borderWidth: 1,
//     borderRadius: 6,
//     padding: 10,
//     backgroundColor: '#fff',
//     width: '100%',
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
//     marginBottom: 16,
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

// export default TaskFilterModal;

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
// import { Dropdown } from 'react-native-element-dropdown';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// const TaskFilterModal = forwardRef(
//   ({ initialFilters, onApply, onReset }, ref) => {
//     const insets = useSafeAreaInsets();
//     const modalRef = useRef(null);
//     const [filter, setFilter] = useState(initialFilters);
//     const [isModalOpen, setIsModalOpen] = useState(false);

//     // Priority options
//     const priorityOptions = [
//       { label: 'Select Priority', value: '' },
//       { label: 'High', value: 'High' },
//       { label: 'Medium', value: 'Medium' },
//       { label: 'Low', value: 'Low' },
//     ];

//     // Status options
//     const statusOptions = [
//       { label: 'Select Status', value: '' },
//       { label: 'New', value: 'New' },
//       { label: 'Completed', value: 'Completed' },
//     ];

//     useEffect(() => {
//       if (isModalOpen) {
//         setFilter(initialFilters);
//       }
//     }, [initialFilters, isModalOpen]);

//     useImperativeHandle(ref, () => ({
//       open: () => {
//         setFilter(initialFilters);
//         setIsModalOpen(true);
//         modalRef.current?.open?.();
//       },
//       close: () => {
//         setIsModalOpen(false);
//         modalRef.current?.close?.();
//       },
//     }));

//     const handleApply = async () => {
//       try {
//         onApply?.(filter);
//         setIsModalOpen(false);
//         modalRef.current?.close?.();
//       } catch (error) {
//         console.error('Error applying filters:', error);
//       }
//     };

//     const handleReset = async () => {
//       try {
//         const defaultFilters = { task_no: '', priority: '', status: '' };
//         setFilter(defaultFilters);
//         onReset?.();
//         setIsModalOpen(false);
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

//     // Check if any filter is active
//     const isAnyFilterActive =
//       filter.task_no || filter.priority || filter.status;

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
//         onOpened={() => {
//           setIsModalOpen(true);
//         }}
//         onClosed={() => {
//           setIsModalOpen(false);
//         }}
//       >
//         <View
//           style={[styles.modalContent, { paddingBottom: insets.bottom + 20 }]}
//         >
//           {/* Header */}
//           <View style={styles.filterHeader}>
//             <Text style={styles.heading}>Filter Tasks</Text>
//             <TouchableOpacity
//               onPress={() => {
//                 setIsModalOpen(false);
//                 modalRef.current?.close?.();
//               }}
//             >
//               <MaterialIcons name="cancel" size={26} />
//             </TouchableOpacity>
//           </View>

//           {/* Filter Fields */}
//           <View style={{ flex: 1, alignItems: 'flex-start' }}>
//             {/* Task No Input */}
//             <TextInput
//               style={styles.input}
//               placeholder="Task No"
//               placeholderTextColor="#333"
//               value={filter.task_no}
//               onChangeText={text => setFilter({ ...filter, task_no: text })}
//             />

//             {/* Priority Dropdown */}
//             <View style={[styles.dropdownWrapper, { zIndex: 1000 }]}>
//               <Dropdown
//                 style={styles.dropdown}
//                 placeholderStyle={styles.placeholderStyle}
//                 selectedTextStyle={styles.selectedTextStyle}
//                 data={priorityOptions}
//                 labelField="label"
//                 valueField="value"
//                 placeholder="Select Priority"
//                 value={filter.priority}
//                 onChange={item =>
//                   setFilter({ ...filter, priority: item.value })
//                 }
//                 listMode="MODAL"
//                 modalProps={{
//                   animationType: 'slide',
//                   presentationStyle: 'pageSheet',
//                 }}
//                 dropDownContainerStyle={{
//                   borderColor: '#ddd',
//                   borderRadius: 8,
//                 }}
//               />
//             </View>

//             {/* Status Dropdown */}
//             <View style={[styles.dropdownWrapper, { zIndex: 900 }]}>
//               <Dropdown
//                 style={styles.dropdown}
//                 placeholderStyle={styles.placeholderStyle}
//                 selectedTextStyle={styles.selectedTextStyle}
//                 data={statusOptions}
//                 labelField="label"
//                 valueField="value"
//                 placeholder="Select Status"
//                 value={filter.status}
//                 onChange={item => setFilter({ ...filter, status: item.value })}
//                 listMode="MODAL"
//                 modalProps={{
//                   animationType: 'slide',
//                   presentationStyle: 'pageSheet',
//                 }}
//                 dropDownContainerStyle={{
//                   borderColor: '#ddd',
//                   borderRadius: 8,
//                 }}
//               />
//             </View>
//           </View>

//           {/* Bottom buttons */}
//           <View style={styles.buttonsWrapper}>
//             <TouchableOpacity
//               style={[
//                 styles.resetBtn,
//                 { opacity: isAnyFilterActive ? 1 : 0.6 },
//               ]}
//               onPress={handleReset}
//               disabled={!isAnyFilterActive}
//             >
//               <Text
//                 style={{
//                   color: isAnyFilterActive ? '#000' : '#999',
//                   fontWeight: 'bold',
//                 }}
//               >
//                 Reset
//               </Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={[
//                 styles.applyBtn,
//                 { opacity: isAnyFilterActive ? 1 : 0.6 },
//               ]}
//               onPress={handleApply}
//               disabled={!isAnyFilterActive}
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
//   dropdownWrapper: {
//     width: '100%',
//     marginBottom: 16,
//   },
//   dropdown: {
//     borderColor: '#ccc',
//     borderWidth: 1,
//     borderRadius: 6,
//     padding: 10,
//     backgroundColor: '#fff',
//     width: '100%',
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
//     marginBottom: 16,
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

// export default TaskFilterModal;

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
// import { Dropdown } from 'react-native-element-dropdown';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// const TaskFilterModal = forwardRef(
//   ({ initialFilters, onApply, onReset }, ref) => {
//     // All hooks must be at the top level - no conditional calls
//     const insets = useSafeAreaInsets();
//     const modalRef = useRef(null);
//     const [filter, setFilter] = useState(initialFilters);
//     const [isModalOpen, setIsModalOpen] = useState(false);

//     // Priority options - moved to top level
//     const priorityOptions = [
//       { label: 'Select Priority', value: '' },
//       { label: 'High', value: 'High' },
//       { label: 'Medium', value: 'Medium' },
//       { label: 'Low', value: 'Low' },
//     ];

//     // Status options - moved to top level
//     const statusOptions = [
//       { label: 'Select Status', value: '' },
//       { label: 'New', value: 'New' },
//       { label: 'Completed', value: 'Completed' },
//     ];

//     // Check if any filter is active - moved to top level
//     const isAnyFilterActive =
//       filter.task_no || filter.priority || filter.status;

//     // Effects - at top level
//     useEffect(() => {
//       if (isModalOpen) {
//         setFilter(initialFilters);
//       }
//     }, [initialFilters, isModalOpen]);

//     useImperativeHandle(ref, () => ({
//       open: () => {
//         setFilter(initialFilters);
//         setIsModalOpen(true);
//         modalRef.current?.open?.();
//       },
//       close: () => {
//         setIsModalOpen(false);
//         modalRef.current?.close?.();
//       },
//     }));

//     const handleApply = async () => {
//       try {
//         onApply?.(filter);
//         setIsModalOpen(false);
//         modalRef.current?.close?.();
//       } catch (error) {
//         console.error('Error applying filters:', error);
//       }
//     };

//     const handleReset = async () => {
//       try {
//         const defaultFilters = { task_no: '', priority: '', status: '' };
//         setFilter(defaultFilters);
//         onReset?.();
//         setIsModalOpen(false);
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
//         onOpened={() => {
//           setIsModalOpen(true);
//         }}
//         onClosed={() => {
//           setIsModalOpen(false);
//         }}
//       >
//         <View
//           style={[styles.modalContent, { paddingBottom: insets.bottom + 20 }]}
//         >
//           {/* Header */}
//           <View style={styles.filterHeader}>
//             <Text style={styles.heading}>Filter Tasks</Text>
//             <TouchableOpacity
//               onPress={() => {
//                 setIsModalOpen(false);
//                 modalRef.current?.close?.();
//               }}
//             >
//               <MaterialIcons name="cancel" size={26} />
//             </TouchableOpacity>
//           </View>

//           {/* Filter Fields */}
//           <View style={{ flex: 1, alignItems: 'flex-start' }}>
//             {/* Task No Input */}
//             <TextInput
//               style={styles.input}
//               placeholder="Task No"
//               placeholderTextColor="#333"
//               value={filter.task_no}
//               onChangeText={text => setFilter({ ...filter, task_no: text })}
//             />

//             {/* Priority Dropdown */}
//             <View style={[styles.dropdownWrapper, { zIndex: 1000 }]}>
//               <Dropdown
//                 style={styles.dropdown}
//                 placeholderStyle={styles.placeholderStyle}
//                 selectedTextStyle={styles.selectedTextStyle}
//                 data={priorityOptions}
//                 labelField="label"
//                 valueField="value"
//                 placeholder="Select Priority"
//                 value={filter.priority}
//                 onChange={item =>
//                   setFilter({ ...filter, priority: item.value })
//                 }
//                 listMode="MODAL"
//                 modalProps={{
//                   animationType: 'slide',
//                   presentationStyle: 'pageSheet',
//                 }}
//                 dropDownContainerStyle={{
//                   borderColor: '#ddd',
//                   borderRadius: 8,
//                 }}
//               />
//             </View>

//             {/* Status Dropdown */}
//             <View style={[styles.dropdownWrapper, { zIndex: 900 }]}>
//               <Dropdown
//                 style={styles.dropdown}
//                 placeholderStyle={styles.placeholderStyle}
//                 selectedTextStyle={styles.selectedTextStyle}
//                 data={statusOptions}
//                 labelField="label"
//                 valueField="value"
//                 placeholder="Select Status"
//                 value={filter.status}
//                 onChange={item => setFilter({ ...filter, status: item.value })}
//                 listMode="MODAL"
//                 modalProps={{
//                   animationType: 'slide',
//                   presentationStyle: 'pageSheet',
//                 }}
//                 dropDownContainerStyle={{
//                   borderColor: '#ddd',
//                   borderRadius: 8,
//                 }}
//               />
//             </View>
//           </View>

//           {/* Bottom buttons */}
//           <View style={styles.buttonsWrapper}>
//             <TouchableOpacity
//               style={[
//                 styles.resetBtn,
//                 { opacity: isAnyFilterActive ? 1 : 0.6 },
//               ]}
//               onPress={handleReset}
//               disabled={!isAnyFilterActive}
//             >
//               <Text
//                 style={{
//                   color: isAnyFilterActive ? '#000' : '#999',
//                   fontWeight: 'bold',
//                 }}
//               >
//                 Reset
//               </Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={[
//                 styles.applyBtn,
//                 { opacity: isAnyFilterActive ? 1 : 0.6 },
//               ]}
//               onPress={handleApply}
//               disabled={!isAnyFilterActive}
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
//   dropdownWrapper: {
//     width: '100%',
//     marginBottom: 16,
//   },
//   dropdown: {
//     borderColor: '#ccc',
//     borderWidth: 1,
//     borderRadius: 6,
//     padding: 10,
//     backgroundColor: '#fff',
//     width: '100%',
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
//     marginBottom: 16,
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

// export default TaskFilterModal;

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
// import { Dropdown } from 'react-native-element-dropdown';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// const TaskFilterModal = forwardRef(
//   ({ initialFilters, onApply, onReset }, ref) => {
//     // All hooks must be at the top level - no conditional calls
//     const insets = useSafeAreaInsets();
//     const modalRef = useRef(null);
//     const [filter, setFilter] = useState(initialFilters);
//     const [isModalOpen, setIsModalOpen] = useState(false);

//     // Priority options - moved to top level
//     const priorityOptions = [
//       { label: 'Select Priority', value: '' },
//       { label: 'High', value: 'High' },
//       { label: 'Medium', value: 'Medium' },
//       { label: 'Low', value: 'Low' },
//     ];

//     // Status options - moved to top level
//     const statusOptions = [
//       { label: 'Select Status', value: '' },
//       { label: 'New', value: 'New' },
//       { label: 'Completed', value: 'Completed' },
//     ];

//     // Check if any filter is active - moved to top level
//     const isAnyFilterActive =
//       filter.task_no || filter.priority || filter.status;

//     // Effects - at top level
//     useEffect(() => {
//       if (isModalOpen) {
//         setFilter(initialFilters);
//       }
//     }, [initialFilters, isModalOpen]);

//     useImperativeHandle(ref, () => ({
//       open: () => {
//         setFilter(initialFilters);
//         setIsModalOpen(true);
//         modalRef.current?.open?.();
//       },
//       close: () => {
//         setIsModalOpen(false);
//         modalRef.current?.close?.();
//       },
//     }));

//     const handleApply = async () => {
//       try {
//         onApply?.(filter);
//         setIsModalOpen(false);
//         modalRef.current?.close?.();
//       } catch (error) {
//         console.error('Error applying filters:', error);
//       }
//     };

//     const handleReset = async () => {
//       try {
//         const defaultFilters = { task_no: '', priority: '', status: '' };
//         setFilter(defaultFilters);
//         onReset?.();
//         setIsModalOpen(false);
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
//         onOpened={() => {
//           setIsModalOpen(true);
//         }}
//         onClosed={() => {
//           setIsModalOpen(false);
//         }}
//       >
//         <View
//           style={[styles.modalContent, { paddingBottom: insets.bottom + 20 }]}
//         >
//           {/* Header */}
//           <View style={styles.filterHeader}>
//             <Text style={styles.heading}>Filter Tasks</Text>
//             <TouchableOpacity
//               onPress={() => {
//                 setIsModalOpen(false);
//                 modalRef.current?.close?.();
//               }}
//             >
//               <MaterialIcons name="cancel" size={26} />
//             </TouchableOpacity>
//           </View>

//           {/* Filter Fields */}
//           <View style={{ flex: 1, alignItems: 'flex-start' }}>
//             {/* Task No Input */}
//             <TextInput
//               style={styles.input}
//               placeholder="Task No"
//               placeholderTextColor="#333"
//               value={filter.task_no}
//               onChangeText={text => setFilter({ ...filter, task_no: text })}
//             />

//             {/* Priority Dropdown */}
//             {/* <View style={[styles.dropdownWrapper, { zIndex: 1000 }]}>
//               <Dropdown
//                 style={styles.dropdown}
//                 placeholderStyle={styles.placeholderStyle}
//                 selectedTextStyle={styles.selectedTextStyle}
//                 data={priorityOptions}
//                 labelField="label"
//                 valueField="value"
//                 placeholder="Select Priority"
//                 value={filter.priority}
//                 onChange={item =>
//                   setFilter({ ...filter, priority: item.value })
//                 }
//                 listMode="MODAL"
//                 modalProps={{
//                   animationType: 'slide',
//                   presentationStyle: 'pageSheet',
//                 }}
//                 dropDownContainerStyle={{
//                   borderColor: '#ddd',
//                   borderRadius: 8,
//                 }}
//               />
//             </View> */}

//             {/* Status Dropdown */}
//             {/* <View style={[styles.dropdownWrapper, { zIndex: 900 }]}>
//               <Dropdown
//                 style={styles.dropdown}
//                 placeholderStyle={styles.placeholderStyle}
//                 selectedTextStyle={styles.selectedTextStyle}
//                 data={statusOptions}
//                 labelField="label"
//                 valueField="value"
//                 placeholder="Select Status"
//                 value={filter.status}
//                 onChange={item => setFilter({ ...filter, status: item.value })}
//                 listMode="MODAL"
//                 modalProps={{
//                   animationType: 'slide',
//                   presentationStyle: 'pageSheet',
//                 }}
//                 dropDownContainerStyle={{
//                   borderColor: '#ddd',
//                   borderRadius: 8,
//                 }}
//               />
//             </View> */}
//             {/* Priority Dropdown */}
//             <View style={styles.dropdownContainer}>
//               <Dropdown
//                 style={styles.dropdown}
//                 placeholderStyle={styles.placeholderStyle}
//                 selectedTextStyle={styles.selectedTextStyle}
//                 data={priorityOptions}
//                 labelField="label"
//                 valueField="value"
//                 placeholder="Select Priority"
//                 value={filter.priority}
//                 onChange={item =>
//                   setFilter({ ...filter, priority: item.value })
//                 }
//                 maxHeight={300}
//                 // Use SIMPLE mode with manual z-index management
//                 listMode="SCROLLVIEW"
//                 scrollViewProps={{
//                   nestedScrollEnabled: true,
//                 }}
//                 dropDownContainerStyle={{
//                   borderColor: '#ddd',
//                   borderRadius: 8,
//                   marginTop: 4,
//                   zIndex: 1000, // Higher z-index for priority dropdown
//                 }}
//               />
//             </View>

//             {/* Status Dropdown */}
//             <View style={styles.dropdownContainer}>
//               <Dropdown
//                 style={styles.dropdown}
//                 placeholderStyle={styles.placeholderStyle}
//                 selectedTextStyle={styles.selectedTextStyle}
//                 data={statusOptions}
//                 labelField="label"
//                 valueField="value"
//                 placeholder="Select Status"
//                 value={filter.status}
//                 onChange={item => setFilter({ ...filter, status: item.value })}
//                 maxHeight={300}
//                 // Use SIMPLE mode with manual z-index management
//                 listMode="SCROLLVIEW"
//                 scrollViewProps={{
//                   nestedScrollEnabled: true,
//                 }}
//                 dropDownContainerStyle={{
//                   borderColor: '#ddd',
//                   borderRadius: 8,
//                   marginTop: 4,
//                   zIndex: 900, // Lower z-index for status dropdown
//                 }}
//               />
//             </View>
//           </View>

//           {/* Bottom buttons */}
//           <View style={styles.buttonsWrapper}>
//             <TouchableOpacity
//               style={[
//                 styles.resetBtn,
//                 { opacity: isAnyFilterActive ? 1 : 0.6 },
//               ]}
//               onPress={handleReset}
//               disabled={!isAnyFilterActive}
//             >
//               <Text
//                 style={{
//                   color: isAnyFilterActive ? '#000' : '#999',
//                   fontWeight: 'bold',
//                 }}
//               >
//                 Reset
//               </Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={[
//                 styles.applyBtn,
//                 { opacity: isAnyFilterActive ? 1 : 0.6 },
//               ]}
//               onPress={handleApply}
//               disabled={!isAnyFilterActive}
//             >
//               <Text style={{ color: '#fff', fontWeight: 'bold' }}>Apply</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modalize>
//     );
//   },
// );

// const TaskFilterModal = forwardRef(
//   ({ initialFilters, onApply, onReset }, ref) => {
//     const insets = useSafeAreaInsets();
//     const modalRef = useRef(null);
//     const [filter, setFilter] = useState(initialFilters);
//     const [isModalOpen, setIsModalOpen] = useState(false);

//     const priorityOptions = [
//       { label: 'Select Priority', value: '' },
//       { label: 'High', value: 'High' },
//       { label: 'Medium', value: 'Medium' },
//       { label: 'Low', value: 'Low' },
//     ];

//     const statusOptions = [
//       { label: 'Select Status', value: '' },
//       { label: 'New', value: 'New' },
//       { label: 'Completed', value: 'Completed' },
//     ];

//     const isAnyFilterActive =
//       filter.task_no || filter.priority || filter.status;

//     useEffect(() => {
//       if (isModalOpen) {
//         setFilter(initialFilters);
//       }
//     }, [initialFilters, isModalOpen]);

//     useImperativeHandle(ref, () => ({
//       open: () => {
//         setFilter(initialFilters);
//         setIsModalOpen(true);
//         modalRef.current?.open?.();
//       },
//       close: () => {
//         setIsModalOpen(false);
//         modalRef.current?.close?.();
//       },
//     }));

//     const handleApply = async () => {
//       try {
//         onApply?.(filter);
//         setIsModalOpen(false);
//         modalRef.current?.close?.();
//       } catch (error) {
//         console.error('Error applying filters:', error);
//       }
//     };

//     const handleReset = async () => {
//       try {
//         const defaultFilters = { task_no: '', priority: '', status: '' };
//         setFilter(defaultFilters);
//         onReset?.();
//         setIsModalOpen(false);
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
//         adjustToContentHeight={false}
//         withHandle={false}
//         keyboardAvoidingBehavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//         keyboardAvoidingOffset={keyboardOffset}
//         scrollViewProps={{
//           keyboardShouldPersistTaps: 'handled',
//         }}
//         onOpened={() => setIsModalOpen(true)}
//         onClosed={() => setIsModalOpen(false)}
//       >
//         <View
//           style={[styles.modalContent, { paddingBottom: insets.bottom + 20 }]}
//         >
//           <View style={styles.filterHeader}>
//             <Text style={styles.heading}>Filter Tasks</Text>
//             <TouchableOpacity onPress={() => modalRef.current?.close?.()}>
//               <MaterialIcons name="cancel" size={26} color="#666" />
//             </TouchableOpacity>
//           </View>

//           <View style={styles.fieldsContainer}>
//             <TextInput
//               style={styles.input}
//               placeholder="Task No"
//               placeholderTextColor="#666"
//               value={filter.task_no}
//               onChangeText={text => setFilter({ ...filter, task_no: text })}
//             />

//             <View style={styles.dropdownContainer}>
//               <Text style={styles.dropdownLabel}>Priority</Text>
//               <Dropdown
//                 style={styles.dropdown}
//                 placeholderStyle={styles.placeholderStyle}
//                 selectedTextStyle={styles.selectedTextStyle}
//                 data={priorityOptions}
//                 labelField="label"
//                 valueField="value"
//                 placeholder="Select Priority"
//                 value={filter.priority}
//                 onChange={item =>
//                   setFilter({ ...filter, priority: item.value })
//                 }
//                 listMode="MODAL"
//                 modalProps={{
//                   animationType: 'slide',
//                   statusBarTranslucent: true,
//                 }}
//               />
//             </View>

//             <View style={styles.dropdownContainer}>
//               <Text style={styles.dropdownLabel}>Status</Text>
//               <Dropdown
//                 style={styles.dropdown}
//                 placeholderStyle={styles.placeholderStyle}
//                 selectedTextStyle={styles.selectedTextStyle}
//                 data={statusOptions}
//                 labelField="label"
//                 valueField="value"
//                 placeholder="Select Status"
//                 value={filter.status}
//                 onChange={item => setFilter({ ...filter, status: item.value })}
//                 listMode="MODAL"
//                 modalProps={{
//                   animationType: 'slide',
//                   statusBarTranslucent: true,
//                 }}
//               />
//             </View>
//           </View>

//           <View style={styles.buttonsWrapper}>
//             <TouchableOpacity
//               style={[
//                 styles.resetBtn,
//                 { opacity: isAnyFilterActive ? 1 : 0.6 },
//               ]}
//               onPress={handleReset}
//               disabled={!isAnyFilterActive}
//             >
//               <Text
//                 style={{
//                   color: isAnyFilterActive ? '#000' : '#999',
//                   fontWeight: 'bold',
//                 }}
//               >
//                 Reset
//               </Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={[
//                 styles.applyBtn,
//                 { opacity: isAnyFilterActive ? 1 : 0.6 },
//               ]}
//               onPress={handleApply}
//               disabled={!isAnyFilterActive}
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
//   dropdownWrapper: {
//     width: '100%',
//     marginBottom: 16,
//   },
//   dropdownContainer: {
//     width: '100%',
//     marginBottom: 20,
//     position: 'relative',
//     // Additional options:
//     // zIndex: 1, // Add if needed for specific layouts
//   },
//   dropdownLabel: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#2e2e2e', // Darker color for better contrast
//     marginBottom: 8,
//     // Additional options:
//     // fontFamily: 'System', // Use system font
//     // letterSpacing: 0.5, // Slightly increased letter spacing
//   },

//   // Enhanced dropdown styles
//   dropdown: {
//     height: 50,
//     borderWidth: 1,
//     borderColor: '#DDD',
//     borderRadius: 8,
//     paddingHorizontal: 16,
//     backgroundColor: '#fff',
//     // Additional options for better appearance:
//     // shadowColor: '#000',
//     // shadowOffset: { width: 0, height: 1 },
//     // shadowOpacity: 0.1,
//     // shadowRadius: 2,
//     // elevation: 2,
//   },

//   //   dropdown: {
//   //     borderColor: '#ccc',
//   //     borderWidth: 1,
//   //     borderRadius: 6,
//   //     padding: 10,
//   //     backgroundColor: '#fff',
//   //     width: '100%',
//   //   },
//   placeholderStyle: { fontSize: 16, color: '#666' },
//   selectedTextStyle: { fontSize: 16, color: '#000' },
//   input: {
//     width: '100%',
//     height: 48,
//     borderWidth: 1,
//     borderColor: '#DDD',
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     marginBottom: 16,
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

// export default TaskFilterModal;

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
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Custom Dropdown Component
const CustomDropdown = ({
  label,
  options,
  value,
  onSelect,
  placeholder = 'Select...',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState('');

  useEffect(() => {
    // Find the label for the current value
    const selectedOption = options.find(option => option.value === value);
    setSelectedLabel(selectedOption ? selectedOption.label : '');
  }, [value, options]);

  const handleSelect = item => {
    onSelect(item);
    setIsOpen(false);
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
        onRequestClose={() => setIsOpen(false)}
      >
        <TouchableWithoutFeedback onPress={() => setIsOpen(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.dropdownModal}>
                <View style={styles.dropdownHeader}>
                  <Text style={styles.dropdownModalTitle}>{label}</Text>
                  <TouchableOpacity
                    onPress={() => setIsOpen(false)}
                    style={styles.closeButton}
                  >
                    <MaterialIcons name="close" size={20} color="#666" />
                  </TouchableOpacity>
                </View>
                <FlatList
                  data={options}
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
                      >
                        {item.label}
                      </Text>
                      {value === item.value && (
                        <MaterialIcons name="check" size={18} color="#395fcf" />
                      )}
                    </TouchableOpacity>
                  )}
                  showsVerticalScrollIndicator={false}
                />
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

const TaskFilterModal = forwardRef(
  ({ initialFilters, onApply, onReset }, ref) => {
    const insets = useSafeAreaInsets();
    const modalRef = useRef(null);
    const [filter, setFilter] = useState(initialFilters);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Priority options
    const priorityOptions = [
      { label: 'Select Priority', value: '' },
      { label: 'High', value: 'High' },
      { label: 'Medium', value: 'Medium' },
      { label: 'Low', value: 'Low' },
    ];

    // Status options
    const statusOptions = [
      { label: 'Select Status', value: '' },
      { label: 'New', value: 'New' },
      { label: 'Completed', value: 'Completed' },
    ];

    // Check if any filter is active
    const isAnyFilterActive =
      filter.task_no || filter.priority || filter.status;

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
        const defaultFilters = { task_no: '', priority: '', status: '' };
        setFilter(defaultFilters);
        onReset?.();
        setIsModalOpen(false);
        setTimeout(() => {
          modalRef.current?.close?.();
        }, 100);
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
            <Text style={styles.heading}>Filter Tasks</Text>
            <TouchableOpacity
              onPress={() => {
                setIsModalOpen(false);
                modalRef.current?.close?.();
              }}
            >
              <MaterialIcons name="cancel" size={26} />
            </TouchableOpacity>
          </View>

          {/* Filter Fields */}
          <View style={styles.fieldsContainer}>
            {/* Task No Input */}
            <TextInput
              style={styles.input}
              placeholder="Task No"
              placeholderTextColor="#666"
              value={filter.task_no}
              onChangeText={text => setFilter({ ...filter, task_no: text })}
            />

            {/* Priority Dropdown */}
            <CustomDropdown
              label="Priority"
              options={priorityOptions}
              value={filter.priority}
              onSelect={item => setFilter({ ...filter, priority: item.value })}
              placeholder="Select Priority"
            />

            {/* Status Dropdown */}
            <CustomDropdown
              label="Status"
              options={statusOptions}
              value={filter.status}
              onSelect={item => setFilter({ ...filter, status: item.value })}
              placeholder="Select Status"
            />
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
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 20,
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
  },
  dropdownPlaceholder: {
    fontSize: 16,
    color: '#666',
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
    maxHeight: '60%',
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
  },
  dropdownItemTextSelected: {
    color: '#395fcf',
    fontWeight: '600',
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

export default TaskFilterModal;

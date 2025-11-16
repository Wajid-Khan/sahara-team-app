// import React, { useEffect, useState, useRef } from 'react';
// import {
//   Modal,
//   View,
//   Text,
//   TouchableOpacity,
//   TextInput,
//   FlatList,
//   ActivityIndicator,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// // import { Picker } from '@react-native-picker/picker';
// import Icon from 'react-native-vector-icons/MaterialIcons';

// export default function QuotationItemModal({
//   visible,
//   onClose,
//   onItemSubmit, // function(itemType, item_id, qty) -> parent handler
//   getAllProductLookups,
//   getProducts,
//   getServices,
// }) {
//   const [itemType, setItemType] = useState('Product');
//   const [lookups, setLookups] = useState({ categories: [], subcategories: [] });
//   const [formData, setFormData] = useState({
//     category_id: '',
//     subcategory_id: '',
//     product_name: '',
//   });
//   const [products, setProducts] = useState([]);
//   const [services, setServices] = useState([]);
//   const [loadingLookups, setLoadingLookups] = useState(false);
//   const [loadingResults, setLoadingResults] = useState(false);
//   const mountedRef = useRef(true);

//   useEffect(() => {
//     mountedRef.current = true;
//     fetchLookupData();
//     return () => {
//       mountedRef.current = false;
//     };
//   }, []);

//   // When modal opens, reset state (optional)
//   useEffect(() => {
//     if (!visible) {
//       // Clear search/results when modal closed
//       setProducts([]);
//       setServices([]);
//       setFormData({ category_id: '', subcategory_id: '', product_name: '' });
//       setItemType('Product');
//     }
//   }, [visible]);

//   const fetchLookupData = async () => {
//     if (typeof getAllProductLookups !== 'function') return;
//     try {
//       setLoadingLookups(true);
//       const res = await getAllProductLookups();
//       if (!mountedRef.current) return;
//       const payload = res?.data ?? res ?? {};
//       setLookups({
//         categories: payload.categories ?? [],
//         subcategories: payload.subcategories ?? [],
//         brands: payload.brands ?? [],
//         // add other lookup slices if present
//       });
//     } catch (err) {
//       console.error('Failed to load lookups', err);
//     } finally {
//       if (mountedRef.current) setLoadingLookups(false);
//     }
//   };

//   const fetchProductsData = async () => {
//     if (typeof getProducts !== 'function') return;
//     try {
//       setLoadingResults(true);
//       const params = {
//         category_id: formData.category_id || '',
//         subcategory_id: formData.subcategory_id || '',
//         product_name: formData.product_name || '',
//       };
//       const res = await getProducts(params);
//       if (!mountedRef.current) return;
//       setProducts(res?.data ?? res ?? []);
//     } catch (err) {
//       console.error('Error fetching products', err);
//     } finally {
//       if (mountedRef.current) setLoadingResults(false);
//     }
//   };

//   const fetchServicesData = async () => {
//     if (typeof getServices !== 'function') return;
//     try {
//       setLoadingResults(true);
//       const params = {
//         category_id: formData.category_id || '',
//         subcategory_id: formData.subcategory_id || '',
//         service_name: formData.product_name || '',
//       };
//       const res = await getServices(params);
//       if (!mountedRef.current) return;
//       setServices(res?.data ?? res ?? []);
//     } catch (err) {
//       console.error('Error fetching services', err);
//     } finally {
//       if (mountedRef.current) setLoadingResults(false);
//     }
//   };

//   const handleSearch = () => {
//     if (itemType === 'Product') fetchProductsData();
//     else fetchServicesData();
//   };

//   const handleClear = () => {
//     setFormData({ category_id: '', subcategory_id: '', product_name: '' });
//     setProducts([]);
//     setServices([]);
//   };

//   const handleAdd = item => {
//     // default qty 1
//     const id =
//       itemType === 'Product'
//         ? item.product_id ?? item.id
//         : item.service_id ?? item.id;
//     onItemSubmit?.(itemType, id, 1, item);
//     // optionally close modal after add:
//     // onClose && onClose();
//   };

//   // Render rows for product/service
//   const renderRow = ({ item }) => {
//     const keyLabel =
//       itemType === 'Product'
//         ? item.product_name ?? item.product_no
//         : item.service_name ?? item.service_no;
//     // show a compact summary similar to your web version
//     return (
//       <View style={styles.row}>
//         <View style={{ flex: 1 }}>
//           <Text style={styles.rowTitle}>{keyLabel}</Text>

//           <View style={styles.rowMeta}>
//             {item.product_no ? (
//               <Text style={styles.metaText}># {item.product_no}</Text>
//             ) : null}
//             {item.category_name ? (
//               <Text style={styles.metaText}> | {item.category_name}</Text>
//             ) : null}
//             {item.subcategory_name ? (
//               <Text style={styles.metaText}> | {item.subcategory_name}</Text>
//             ) : null}
//           </View>

//           <View style={styles.rowMeta}>
//             {item.brand_name ? (
//               <Text style={styles.metaText}>{item.brand_name}</Text>
//             ) : null}
//             {item.model ? (
//               <Text style={styles.metaText}> | {item.model}</Text>
//             ) : null}
//             {item.hsn ? (
//               <Text style={styles.metaText}> | HSN: {item.hsn}</Text>
//             ) : null}
//           </View>
//         </View>

//         <View style={styles.rowRight}>
//           {item.selling_price_with_tax || item.selling_price ? (
//             <Text style={styles.priceText}>
//               SP: {String(item.selling_price_with_tax ?? item.selling_price)}
//             </Text>
//           ) : null}

//           <TouchableOpacity
//             style={styles.addBtn}
//             onPress={() => handleAdd(item)}
//           >
//             <Text style={styles.addBtnText}>Add</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     );
//   };

//   return (
//     <Modal
//       visible={visible}
//       animationType="slide"
//       onRequestClose={onClose}
//       presentationStyle="pageSheet"
//       transparent={Platform.OS === 'ios' ? true : false}
//     >
//       <SafeAreaView style={styles.safe}>
//         <KeyboardAvoidingView
//           behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//           style={styles.flex}
//         >
//           <View style={styles.header}>
//             <View style={styles.headerLeft}>
//               <TouchableOpacity onPress={onClose} style={styles.iconBtn}>
//                 <Icon name="close" size={22} color="#222" />
//               </TouchableOpacity>
//               <Text style={styles.headerTitle}>Add New Item</Text>
//             </View>
//           </View>

//           <View style={styles.container}>
//             {loadingLookups ? (
//               <ActivityIndicator />
//             ) : (
//               <>
//                 {/* controls */}
//                 <View style={styles.rowControls}>
//                   <View style={styles.radioRow}>
//                     <TouchableOpacity
//                       onPress={() => setItemType('Product')}
//                       style={styles.radioItem}
//                     >
//                       <View
//                         style={[
//                           styles.radioDot,
//                           itemType === 'Product' ? styles.radioDotActive : null,
//                         ]}
//                       />
//                       <Text style={styles.radioLabel}>Product</Text>
//                     </TouchableOpacity>
//                     <TouchableOpacity
//                       onPress={() => setItemType('Service')}
//                       style={styles.radioItem}
//                     >
//                       <View
//                         style={[
//                           styles.radioDot,
//                           itemType === 'Service' ? styles.radioDotActive : null,
//                         ]}
//                       />
//                       <Text style={styles.radioLabel}>Service</Text>
//                     </TouchableOpacity>
//                   </View>

//                   <View style={styles.pickersRow}>
//                     <View style={styles.pickerWrap}>
//                       <Picker
//                         selectedValue={formData.category_id}
//                         onValueChange={val =>
//                           setFormData(prev => ({
//                             ...prev,
//                             category_id: val,
//                             subcategory_id: '',
//                           }))
//                         }
//                       >
//                         <Picker.Item label="All Categories" value="" />
//                         {(lookups.categories || []).map(c => (
//                           <Picker.Item
//                             key={c.category_id ?? c.id}
//                             label={c.category_name}
//                             value={c.category_id ?? c.id}
//                           />
//                         ))}
//                       </Picker>
//                     </View>

//                     <View style={styles.pickerWrap}>
//                       <Picker
//                         selectedValue={formData.subcategory_id}
//                         onValueChange={val =>
//                           setFormData(prev => ({
//                             ...prev,
//                             subcategory_id: val,
//                           }))
//                         }
//                       >
//                         <Picker.Item label="All Subcategories" value="" />
//                         {(lookups.subcategories || [])
//                           .filter(
//                             s =>
//                               !formData.category_id ||
//                               s.category_id === formData.category_id,
//                           )
//                           .map(sc => (
//                             <Picker.Item
//                               key={sc.subcategory_id ?? sc.id}
//                               label={sc.subcategory_name}
//                               value={sc.subcategory_id ?? sc.id}
//                             />
//                           ))}
//                       </Picker>
//                     </View>
//                   </View>

//                   <View style={styles.searchRow}>
//                     <TextInput
//                       placeholder={`${itemType} name...`}
//                       value={formData.product_name}
//                       onChangeText={text =>
//                         setFormData(prev => ({ ...prev, product_name: text }))
//                       }
//                       style={styles.searchInput}
//                       returnKeyType="search"
//                       onSubmitEditing={handleSearch}
//                     />
//                     <View style={styles.searchButtons}>
//                       <TouchableOpacity
//                         style={styles.btnPrimary}
//                         onPress={handleSearch}
//                       >
//                         <Text style={styles.btnPrimaryText}>Search</Text>
//                       </TouchableOpacity>
//                       <TouchableOpacity
//                         style={styles.btnSecondary}
//                         onPress={handleClear}
//                       >
//                         <Text style={styles.btnSecondaryText}>Clear</Text>
//                       </TouchableOpacity>
//                     </View>
//                   </View>
//                 </View>

//                 {/* results */}
//                 <View style={styles.resultsWrap}>
//                   {loadingResults ? (
//                     <ActivityIndicator />
//                   ) : (
//                     <>
//                       {itemType === 'Product' ? (
//                         <FlatList
//                           ref={list => /* optional ref set */ null}
//                           data={products}
//                           keyExtractor={(it, idx) =>
//                             it.product_id ?? it.id ?? String(idx)
//                           }
//                           renderItem={renderRow}
//                           ItemSeparatorComponent={() => (
//                             <View style={{ height: 10 }} />
//                           )}
//                           contentContainerStyle={{ paddingBottom: 32 }}
//                           ListEmptyComponent={() => (
//                             <Text style={styles.emptyText}>
//                               No products found.
//                             </Text>
//                           )}
//                         />
//                       ) : (
//                         <FlatList
//                           data={services}
//                           keyExtractor={(it, idx) =>
//                             it.service_id ?? it.id ?? String(idx)
//                           }
//                           renderItem={renderRow}
//                           ItemSeparatorComponent={() => (
//                             <View style={{ height: 10 }} />
//                           )}
//                           contentContainerStyle={{ paddingBottom: 32 }}
//                           ListEmptyComponent={() => (
//                             <Text style={styles.emptyText}>
//                               No services found.
//                             </Text>
//                           )}
//                         />
//                       )}
//                     </>
//                   )}
//                 </View>
//               </>
//             )}
//           </View>
//         </KeyboardAvoidingView>
//       </SafeAreaView>
//     </Modal>
//   );
// }

// const styles = StyleSheet.create({
//   safe: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)' },
//   flex: { flex: 1 },
//   header: {
//     height: 56,
//     backgroundColor: '#fff',
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   headerLeft: { flexDirection: 'row', alignItems: 'center' },
//   headerTitle: { fontSize: 18, fontWeight: '700', marginLeft: 8 },
//   iconBtn: { padding: 6 },

//   container: { flex: 1, backgroundColor: '#fff', padding: 12 },

//   rowControls: { marginBottom: 8 },
//   radioRow: { flexDirection: 'row', marginBottom: 12 },
//   radioItem: { flexDirection: 'row', alignItems: 'center', marginRight: 16 },
//   radioDot: {
//     width: 16,
//     height: 16,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: '#999',
//     marginRight: 8,
//   },
//   radioDotActive: { backgroundColor: '#222', borderColor: '#222' },
//   radioLabel: { fontSize: 14 },

//   pickersRow: { flexDirection: 'row', marginBottom: 12 },
//   pickerWrap: {
//     flex: 1,
//     borderWidth: 1,
//     borderColor: '#eee',
//     borderRadius: 6,
//     overflow: 'hidden',
//     marginRight: 8,
//     backgroundColor: '#fafafa',
//   },

//   searchRow: { flexDirection: 'column', marginBottom: 8 },
//   searchInput: {
//     borderWidth: 1,
//     borderColor: '#eee',
//     borderRadius: 6,
//     paddingHorizontal: 12,
//     paddingVertical: Platform.OS === 'ios' ? 12 : 8,
//     marginBottom: 8,
//   },
//   searchButtons: { flexDirection: 'row', justifyContent: 'flex-end' },
//   btnPrimary: {
//     backgroundColor: '#007AFF',
//     paddingVertical: 8,
//     paddingHorizontal: 12,
//     borderRadius: 6,
//     marginRight: 8,
//   },
//   btnPrimaryText: { color: '#fff', fontWeight: '700' },
//   btnSecondary: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     paddingVertical: 8,
//     paddingHorizontal: 12,
//     borderRadius: 6,
//   },
//   btnSecondaryText: { color: '#333' },

//   resultsWrap: { flex: 1, marginTop: 4 },

//   row: {
//     flexDirection: 'row',
//     padding: 12,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: '#eee',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//   },
//   rowTitle: { fontWeight: '700', fontSize: 14, marginBottom: 6 },
//   rowMeta: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 4 },
//   metaText: { color: '#666', marginRight: 8, fontSize: 12 },

//   rowRight: { width: 120, alignItems: 'flex-end' },
//   priceText: { fontSize: 13, fontWeight: '600', marginBottom: 8 },

//   addBtn: {
//     backgroundColor: '#000',
//     paddingHorizontal: 12,
//     paddingVertical: 8,
//     borderRadius: 6,
//   },
//   addBtnText: { color: '#fff', fontWeight: '700' },

//   emptyText: { textAlign: 'center', color: '#666', marginTop: 12 },
// });

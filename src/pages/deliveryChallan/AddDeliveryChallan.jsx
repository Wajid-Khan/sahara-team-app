// import React, { useEffect, useState, useContext, useCallback } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   SafeAreaView,
//   ScrollView,
//   KeyboardAvoidingView,
//   Platform,
//   FlatList,
//   TextInput,
//   TouchableOpacity,
//   ActivityIndicator,
//   Alert,
//   Dimensions,
// } from 'react-native';
// import { useRoute, useNavigation } from '@react-navigation/native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { AuthContext } from '../../../AuthContext'; // adjust path
// import {
//   getProformaInvoiceById,
//   getProformaInvoiceItemsForDC,
//   addDeliveryChallan,
// } from '../../utils/api'; // adjust path
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import moment from 'moment';

// const SCREEN_WIDTH = Dimensions.get('window').width;

// export default function AddDeliveryChallan() {
//   const navigation = useNavigation();
//   const route = useRoute();
//   const insets = useSafeAreaInsets();
//   const { user } = useContext(AuthContext);
//   const pi_id = route?.params?.pi_id; // pass pi_id when navigating to this screen

//   const [loading, setLoading] = useState(true);
//   const [formData, setFormData] = useState({
//     client_id: '',
//     branch_id: '',
//     shipping_branch_id: '',
//     contact_id: '',
//     organization_id: '',
//     employee_id: '',
//     created_by: user?.user?.employee_id ?? '',
//     pi_no: '',
//     company_name: '',
//     branch_name: '',
//     contact_name: '',
//   });

//   const [items, setItems] = useState([]); // array of proforma items for DC
//   const [saving, setSaving] = useState(false);

//   useEffect(() => {
//     if (!pi_id) {
//       setLoading(false);
//       return;
//     }
//     loadData();
//   }, [pi_id]);

//   const loadData = async () => {
//     setLoading(true);
//     try {
//       const resp = await getProformaInvoiceById(pi_id);
//       const payload = resp?.data ?? resp;
//       // adjust shape depending on your api shape
//       if (payload && payload.success !== false) {
//         const data = payload.data || payload;
//         setFormData(prev => ({
//           ...prev,
//           client_id: data.client_id ?? prev.client_id,
//           branch_id: data.branch_id ?? prev.branch_id,
//           shipping_branch_id:
//             data.shipping_branch_id ??
//             data.branch_id ??
//             prev.shipping_branch_id,
//           contact_id: data.contact_id ?? prev.contact_id,
//           organization_id: data.organization_id ?? prev.organization_id,
//           employee_id: data.employee_id ?? prev.employee_id,
//           created_by: data.created_by ?? prev.created_by,
//           pi_no: data.pi_no ?? prev.pi_no,
//           company_name: data.company_name,
//           branch_name: data.branch_name,
//           contact_name: data.contact_name,
//         }));
//       }

//       // fetch items
//       const resItems = await getProformaInvoiceItemsForDC(pi_id);
//       // You may get { success, data } or data directly
//       const itemList = (resItems && (resItems.data ?? resItems)) || [];
//       // Ensure each item has dc_quantity (deliver qty) default 0
//       const normalized = itemList.map(it => ({
//         ...it,
//         dc_quantity: Number(it.dc_quantity ?? 0),
//         pi_quantity: Number(it.pi_quantity ?? it.quantity ?? 0),
//         delivered_quantity: Number(it.delivered_quantity ?? it.delivered ?? 0),
//         balance_quantity: Number(
//           it.balance_quantity ??
//             Number(it.pi_quantity ?? 0) - Number(it.delivered_quantity ?? 0) ??
//             0,
//         ),
//       }));
//       setItems(normalized);
//     } catch (err) {
//       console.error('loadData error', err);
//       Alert.alert('Error', 'Failed to load delivery challan data');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleQtyChange = useCallback((index, value) => {
//     // sanitize input: only integers >= 0 and <= balance_quantity
//     let num = parseInt(String(value).replace(/[^0-9]/g, ''), 10);
//     if (isNaN(num)) num = 0;

//     setItems(prev =>
//       prev.map((it, i) => {
//         if (i !== index) return it;
//         const max = Number(it.balance_quantity ?? 0);
//         const dc_quantity = Math.min(num, max);
//         return { ...it, dc_quantity };
//       }),
//     );
//   }, []);

//   const handleCreate = async () => {
//     // validate: at least one delivering > 0
//     const any = items.some(it => Number(it.dc_quantity) > 0);
//     console.log('any: ', any);
//     if (!any) {
//       Alert.alert(
//         'Validation',
//         'Please enter at least one delivering quantity.',
//       );
//       return;
//     }
//     // return;
//     setSaving(true);
//     try {
//       const totalItemsCount = items.reduce(
//         (s, it) => s + (Number(it.dc_quantity) || 0),
//         0,
//       );
//       const payload = {
//         client_id: formData.client_id,
//         branch_id: formData.shipping_branch_id || formData.branch_id,
//         contact_id: formData.contact_id,
//         organization_id: formData.organization_id,
//         employee_id: formData.employee_id,
//         created_by: formData.created_by,
//         pi_id,
//         items: items
//           .filter(it => Number(it.dc_quantity) > 0)
//           .map(it => ({
//             pi_item_id: it.pi_item_id ?? it.quotation_item_id ?? it.id,
//             item_id: it.item_id ?? it.item_id,
//             item_name: it.item_name ?? it.item_description ?? '',
//             ordered_quantity: Number(it.pi_quantity),
//             delivered_quantity: Number(it.delivered_quantity ?? 0),
//             delivering_quantity: Number(it.dc_quantity || 0),
//             balance_quantity: Number(it.balance_quantity ?? 0),
//           })),
//         items_count: totalItemsCount,
//       };

//       const res = await addDeliveryChallan(payload);
//       // adapt to your response shape
//       const success = res?.success || res?.data?.success || false;
//       if (success) {
//         Alert.alert('Success', 'Delivery Challan created successfully.');
//         // navigate to view; adjust route name as you have
//         const newId = res?.data ?? res?.data?.id ?? res?.data?.dc_id;
//         if (newId) navigation.navigate('DeliveryChallanView', { dc_id: newId });
//         else navigation.goBack();
//       } else {
//         Alert.alert(
//           'Error',
//           res?.data?.message || res?.message || 'Failed to create.',
//         );
//       }
//     } catch (err) {
//       console.error('create error', err);
//       Alert.alert('Error', 'Failed to create delivery challan.');
//     } finally {
//       setSaving(false);
//     }
//   };

//   // Row renderer for FlatList
//   const renderItem = ({ item, index }) => {
//     return (
//       <View style={styles.row}>
//         <View style={styles.colNumber}>
//           <Text style={styles.cellText}>{item.pi_quantity ?? '-'}</Text>
//         </View>

//         <View style={styles.colNumber}>
//           <Text style={styles.cellText}>{item.delivered_quantity ?? 0}</Text>
//         </View>

//         <View style={styles.colInput}>
//           <TextInput
//             keyboardType="numeric"
//             value={String(item.dc_quantity ?? 0)}
//             onChangeText={text => handleQtyChange(index, text)}
//             style={styles.input}
//             placeholder="0"
//             maxLength={6}
//           />
//         </View>

//         <View style={styles.colNumber}>
//           <Text style={styles.cellText}>{item.balance_quantity ?? '-'}</Text>
//         </View>
//       </View>
//     );
//   };

//   if (loading) {
//     return (
//       <SafeAreaView style={styles.full}>
//         <ActivityIndicator
//           style={{ marginTop: 40 }}
//           size="large"
//           color="#395fcf"
//         />
//       </SafeAreaView>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.full}>
//       <KeyboardAvoidingView
//         style={{ flex: 1 }}
//         behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//         keyboardVerticalOffset={Platform.OS === 'ios' ? 88 : 0}
//       >
//         <ScrollView
//           contentContainerStyle={styles.container}
//           keyboardShouldPersistTaps="handled"
//         >
//           {/* Header card */}
//           <View style={styles.card}>
//             {/* <Text style={styles.cardTitle}>Add Delivery Challan</Text> */}
//             <View style={styles.rowTop}>
//               <View style={styles.fieldBox}>
//                 <Text style={styles.label}>Client</Text>
//                 <View style={styles.valueBox}>
//                   <Text style={styles.valueText}>
//                     {formData.company_name || '-'}
//                   </Text>
//                 </View>
//               </View>

//               <View style={styles.fieldBox}>
//                 <Text style={styles.label}>Shipping Branch</Text>
//                 <View style={styles.valueBox}>
//                   <Text style={styles.valueText}>
//                     {formData.branch_name || '-'}
//                   </Text>
//                 </View>
//               </View>

//               <View style={styles.fieldBox}>
//                 <Text style={styles.label}>Contact</Text>
//                 <View style={styles.valueBox}>
//                   <Text style={styles.valueText}>
//                     {formData.contact_name || '-'}
//                   </Text>
//                 </View>
//               </View>
//             </View>
//           </View>

//           {/* Items */}
//           <View style={[styles.card, { marginTop: 16, paddingBottom: 12 }]}>
//             <Text style={styles.sectionTitle}>Delivery Challan Items</Text>

//             <View style={styles.tableHeader}>
//               <Text style={[styles.headerText, styles.colNumber]}>PI Qty</Text>
//               <Text style={[styles.headerText, styles.colNumber]}>
//                 Delivered Qty
//               </Text>
//               <Text style={[styles.headerText, styles.colInput]}>
//                 Delivering Qty
//               </Text>
//               <Text style={[styles.headerText, styles.colNumber]}>
//                 Balance Qty
//               </Text>
//             </View>

//             {items.length === 0 ? (
//               <View style={{ padding: 24, alignItems: 'center' }}>
//                 <Text style={{ color: '#666' }}>
//                   No items available for this PI.
//                 </Text>
//               </View>
//             ) : (
//               <FlatList
//                 data={items}
//                 keyExtractor={(it, i) => String(it.pi_item_id ?? it.id ?? i)}
//                 renderItem={renderItem}
//                 scrollEnabled={false} // let parent scroll
//                 ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
//                 contentContainerStyle={{ paddingTop: 8 }}
//               />
//             )}
//           </View>

//           {/* Spacer so content not hidden under sticky button */}
//           <View style={{ height: insets.bottom + 88 }} />
//         </ScrollView>

//         {/* Sticky footer button */}
//         {items.length != 0 ? (
//           <View style={[styles.footer, { paddingBottom: insets.bottom || 12 }]}>
//             <TouchableOpacity
//               onPress={handleCreate}
//               style={[styles.ctaButton, saving ? { opacity: 0.7 } : null]}
//               disabled={saving}
//             >
//               {saving ? (
//                 <ActivityIndicator color="#fff" />
//               ) : (
//                 <Text style={styles.ctaText}>Create Delivery Challan</Text>
//               )}
//             </TouchableOpacity>
//           </View>
//         ) : (
//           ''
//         )}
//       </KeyboardAvoidingView>
//     </SafeAreaView>
//   );
// }

// const basePadding = 14;
// const styles = StyleSheet.create({
//   full: { flex: 1, backgroundColor: '#f4f4f4' },
//   container: { padding: 12, paddingBottom: 0 },
//   card: {
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     padding: basePadding,
//     shadowColor: '#000',
//     shadowOpacity: 0.06,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 6,
//     elevation: 3,
//   },
//   cardTitle: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
//   sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },

//   rowTop: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
//   fieldBox: { flex: 1, marginRight: 8 },
//   label: { fontSize: 13, fontWeight: '600', marginBottom: 6, color: '#444' },
//   valueBox: {
//     backgroundColor: '#f2f2f2',
//     borderRadius: 8,
//     paddingVertical: 12,
//     paddingHorizontal: 12,
//   },
//   valueText: { color: '#222', fontSize: 15 },

//   // Table styles
//   tableHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderBottomWidth: 0,
//     paddingBottom: 8,
//   },
//   headerText: {
//     fontWeight: '700',
//     color: '#333',
//     fontSize: 13,
//     textAlign: 'center',
//   },

//   row: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 0,
//     // borderBottomWidth: 1,
//     // borderColor: '#eee',
//   },

//   // colSN: { width: 40, textAlign: 'center' },
//   colDesc: { flex: 1, paddingHorizontal: 8 },
//   colNumber: { width: 80, alignItems: 'center', justifyContent: 'center' },
//   colInput: { width: 110, alignItems: 'center', justifyContent: 'center' },

//   cellText: { fontSize: 15, color: '#111', textAlign: 'center' },
//   itemName: { fontSize: 15, color: '#111' },

//   input: {
//     width: 80,
//     height: 40,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: '#e0e0e0',
//     paddingHorizontal: 10,
//     textAlign: 'center',
//     backgroundColor: '#fff',
//   },

//   // Sticky footer
//   footer: {
//     position: 'absolute',
//     left: 12,
//     right: 12,
//     bottom: 12,
//     // Provide a subtle shadow
//     shadowColor: '#000',
//     shadowOpacity: 0.12,
//     shadowOffset: { width: 0, height: -2 },
//     shadowRadius: 8,
//     elevation: 6,
//   },
//   ctaButton: {
//     backgroundColor: '#198754', // green like web
//     paddingVertical: 14,
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   ctaText: { color: '#fff', fontWeight: '700', fontSize: 16 },
// });

// AddDeliveryChallan.jsx
import React, { useEffect, useState, useContext, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Dimensions,
} from 'react-native';
import {
  useRoute,
  useNavigation,
  useFocusEffect,
} from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuthContext } from '../../../AuthContext'; // adjust path
import {
  getProformaInvoiceById,
  getProformaInvoiceItemsForDC,
  addDeliveryChallan,
} from '../../utils/api'; // adjust path
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import moment from 'moment';

const SCREEN_WIDTH = Dimensions.get('window').width;

export default function AddDeliveryChallan() {
  const navigation = useNavigation();
  const route = useRoute();
  const insets = useSafeAreaInsets();
  const { user } = useContext(AuthContext);
  const pi_id = route?.params?.pi_id; // pass pi_id when navigating to this screen

  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    client_id: '',
    branch_id: '',
    shipping_branch_id: '',
    contact_id: '',
    organization_id: '',
    employee_id: '',
    created_by: user?.user?.employee_id ?? '',
    pi_no: '',
    company_name: '',
    branch_name: '',
    contact_name: '',
  });

  const [items, setItems] = useState([]); // array of proforma items for DC
  const [saving, setSaving] = useState(false);

  // loadData wrapped in useCallback so focus effect deps are stable
  const loadData = useCallback(async () => {
    if (!pi_id) {
      setItems([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      // fetch header
      const resp = await getProformaInvoiceById(pi_id);
      const payload = resp?.data ?? resp;
      if (payload && payload.success !== false) {
        const data = payload.data || payload;
        setFormData(prev => ({
          ...prev,
          client_id: data.client_id ?? prev.client_id,
          branch_id: data.branch_id ?? prev.branch_id,
          shipping_branch_id:
            data.shipping_branch_id ??
            data.branch_id ??
            prev.shipping_branch_id,
          contact_id: data.contact_id ?? prev.contact_id,
          organization_id: data.organization_id ?? prev.organization_id,
          employee_id: data.employee_id ?? prev.employee_id,
          created_by: data.created_by ?? prev.created_by,
          pi_no: data.pi_no ?? prev.pi_no,
          company_name: data.company_name ?? prev.company_name,
          branch_name: data.branch_name ?? prev.branch_name,
          contact_name: data.contact_name ?? prev.contact_name,
        }));
      } else {
        // if no payload found, clear header fields
        setFormData(prev => ({
          ...prev,
          client_id: '',
          branch_id: '',
          shipping_branch_id: '',
          contact_id: '',
          organization_id: '',
          pi_no: '',
          company_name: '',
          branch_name: '',
          contact_name: '',
        }));
      }

      // fetch items
      const resItems = await getProformaInvoiceItemsForDC(pi_id);
      const itemList = (resItems && (resItems.data ?? resItems)) || [];

      const normalized = itemList.map(it => {
        const pi_qty = Number(it.pi_quantity ?? it.quantity ?? 0);
        const delivered = Number(it.delivered_quantity ?? it.delivered ?? 0);
        const balance = Number(it.balance_quantity ?? pi_qty - delivered ?? 0);

        return {
          ...it,
          dc_quantity: Number(it.dc_quantity ?? 0),
          pi_quantity: pi_qty,
          delivered_quantity: delivered,
          balance_quantity: balance,
        };
      });

      setItems(normalized);
    } catch (err) {
      console.error('loadData error', err);
      Alert.alert('Error', 'Failed to load delivery challan data');
      // clear to avoid stale values if fetch failed
      setFormData(prev => ({
        ...prev,
        client_id: '',
        branch_id: '',
        shipping_branch_id: '',
        contact_id: '',
        organization_id: '',
        pi_no: '',
        company_name: '',
        branch_name: '',
        contact_name: '',
      }));
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [pi_id]);

  // Use useFocusEffect so screen reloads every time it becomes active
  useFocusEffect(
    useCallback(() => {
      // clear stale fields immediately so user doesn't see previous data
      setFormData(prev => ({
        ...prev,
        // keep created_by and employee_id as they are user-specific
        created_by: prev.created_by,
        employee_id: prev.employee_id,
        client_id: '',
        branch_id: '',
        shipping_branch_id: '',
        contact_id: '',
        organization_id: '',
        pi_no: '',
        company_name: '',
        branch_name: '',
        contact_name: '',
      }));
      setItems([]);
      // then fetch fresh data
      loadData();

      // optional cleanup on blur/unmount: nothing needed here
      return () => {};
    }, [loadData]),
  );

  const handleQtyChange = useCallback((index, value) => {
    // sanitize input: only integers >= 0 and <= balance_quantity
    let num = parseInt(String(value).replace(/[^0-9]/g, ''), 10);
    if (isNaN(num)) num = 0;

    setItems(prev =>
      prev.map((it, i) => {
        if (i !== index) return it;
        const max = Number(it.balance_quantity ?? 0);
        const dc_quantity = Math.min(num, max);
        return { ...it, dc_quantity };
      }),
    );
  }, []);

  const handleCreate = async () => {
    // validate: at least one delivering > 0
    const any = items.some(it => Number(it.dc_quantity) > 0);
    if (!any) {
      Alert.alert(
        'Validation',
        'Please enter at least one delivering quantity.',
      );
      return;
    }

    setSaving(true);
    try {
      const totalItemsCount = items.reduce(
        (s, it) => s + (Number(it.dc_quantity) || 0),
        0,
      );
      const payload = {
        client_id: formData.client_id,
        branch_id: formData.shipping_branch_id || formData.branch_id,
        contact_id: formData.contact_id,
        organization_id: formData.organization_id,
        employee_id: formData.employee_id,
        created_by: formData.created_by,
        pi_id,
        items: items
          .filter(it => Number(it.dc_quantity) > 0)
          .map(it => ({
            pi_item_id: it.pi_item_id ?? it.quotation_item_id ?? it.id,
            item_id: it.item_id ?? it.item_id,
            item_name: it.item_name ?? it.item_description ?? '',
            ordered_quantity: Number(it.pi_quantity),
            delivered_quantity: Number(it.delivered_quantity ?? 0),
            delivering_quantity: Number(it.dc_quantity || 0),
            balance_quantity: Number(it.balance_quantity ?? 0),
          })),
        items_count: totalItemsCount,
      };

      const res = await addDeliveryChallan(payload);
      const success = res?.success || res?.data?.success || false;
      if (success) {
        Alert.alert('Success', 'Delivery Challan created successfully.');
        const newId = res?.data ?? res?.data?.id ?? res?.data?.dc_id;
        if (newId) navigation.navigate('DeliveryChallanView', { dc_id: newId });
        else navigation.goBack();
      } else {
        Alert.alert(
          'Error',
          res?.data?.message || res?.message || 'Failed to create.',
        );
      }
    } catch (err) {
      console.error('create error', err);
      Alert.alert('Error', 'Failed to create delivery challan.');
    } finally {
      setSaving(false);
    }
  };

  // Row renderer for FlatList
  const renderItem = ({ item, index }) => {
    return (
      <View style={styles.row}>
        <View style={styles.colNumber}>
          <Text style={styles.cellText}>{item.pi_quantity ?? '-'}</Text>
        </View>

        <View style={styles.colNumber}>
          <Text style={styles.cellText}>{item.delivered_quantity ?? 0}</Text>
        </View>

        <View style={styles.colInput}>
          <TextInput
            keyboardType="numeric"
            value={String(item.dc_quantity ?? 0)}
            onChangeText={text => handleQtyChange(index, text)}
            style={styles.input}
            placeholder="0"
            maxLength={6}
          />
        </View>

        <View style={styles.colNumber}>
          <Text style={styles.cellText}>{item.balance_quantity ?? '-'}</Text>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.full}>
        <ActivityIndicator
          style={{ marginTop: 40 }}
          size="large"
          color="#395fcf"
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.full}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 88 : 0}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header card */}
          <View style={styles.card}>
            <View style={styles.rowTop}>
              <View style={styles.fieldBox}>
                <Text style={styles.label}>Client</Text>
                <View style={styles.valueBox}>
                  <Text style={styles.valueText}>
                    {formData.company_name || '-'}
                  </Text>
                </View>
              </View>

              <View style={styles.fieldBox}>
                <Text style={styles.label}>Shipping Branch</Text>
                <View style={styles.valueBox}>
                  <Text style={styles.valueText}>
                    {formData.branch_name || '-'}
                  </Text>
                </View>
              </View>

              <View style={styles.fieldBox}>
                <Text style={styles.label}>Contact</Text>
                <View style={styles.valueBox}>
                  <Text style={styles.valueText}>
                    {formData.contact_name || '-'}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Items */}
          <View style={[styles.card, { marginTop: 16, paddingBottom: 12 }]}>
            <Text style={styles.sectionTitle}>Delivery Challan Items</Text>

            <View style={styles.tableHeader}>
              <Text style={[styles.headerText, styles.colNumber]}>PI Qty</Text>
              <Text style={[styles.headerText, styles.colNumber]}>
                Delivered Qty
              </Text>
              <Text style={[styles.headerText, styles.colInput]}>
                Delivering Qty
              </Text>
              <Text style={[styles.headerText, styles.colNumber]}>
                Balance Qty
              </Text>
            </View>

            {items.length === 0 ? (
              <View style={{ padding: 24, alignItems: 'center' }}>
                <Text style={{ color: '#666' }}>
                  No items available for this PI.
                </Text>
              </View>
            ) : (
              <FlatList
                data={items}
                keyExtractor={(it, i) => String(it.pi_item_id ?? it.id ?? i)}
                renderItem={renderItem}
                scrollEnabled={false} // let parent scroll
                ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
                contentContainerStyle={{ paddingTop: 8 }}
              />
            )}
          </View>

          {/* Spacer so content not hidden under sticky button */}
          <View style={{ height: insets.bottom + 88 }} />
        </ScrollView>

        {/* Sticky footer button */}
        {items.length !== 0 ? (
          <View style={[styles.footer, { paddingBottom: insets.bottom || 12 }]}>
            <TouchableOpacity
              onPress={handleCreate}
              style={[styles.ctaButton, saving ? { opacity: 0.7 } : null]}
              disabled={saving}
            >
              {saving ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.ctaText}>Create Delivery Challan</Text>
              )}
            </TouchableOpacity>
          </View>
        ) : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const basePadding = 14;
const styles = StyleSheet.create({
  full: { flex: 1, backgroundColor: '#f4f4f4' },
  container: { padding: 12, paddingBottom: 0 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: basePadding,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  cardTitle: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },

  rowTop: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  fieldBox: { flex: 1, marginRight: 8 },
  label: { fontSize: 13, fontWeight: '600', marginBottom: 6, color: '#444' },
  valueBox: {
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  valueText: { color: '#222', fontSize: 15 },

  // Table styles
  tableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 0,
    paddingBottom: 8,
  },
  headerText: {
    fontWeight: '700',
    color: '#333',
    fontSize: 13,
    textAlign: 'center',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 0,
  },

  colDesc: { flex: 1, paddingHorizontal: 8 },
  colNumber: { width: 80, alignItems: 'center', justifyContent: 'center' },
  colInput: { width: 110, alignItems: 'center', justifyContent: 'center' },

  cellText: { fontSize: 15, color: '#111', textAlign: 'center' },
  itemName: { fontSize: 15, color: '#111' },

  input: {
    width: 80,
    height: 40,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    paddingHorizontal: 10,
    textAlign: 'center',
    backgroundColor: '#fff',
  },

  // Sticky footer
  footer: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: -2 },
    shadowRadius: 8,
    elevation: 6,
  },
  ctaButton: {
    backgroundColor: '#198754',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  ctaText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});

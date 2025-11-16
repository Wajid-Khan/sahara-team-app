import {
  ActivityIndicator,
  Alert,
  BackHandler,
  ScrollView,
  Animated,
  Dimensions,
  TouchableOpacity,
  Text,
  View,
  Easing,
  StyleSheet,
  Button,
  Linking,
} from 'react-native';
import React, { useContext, useEffect, useState, useRef } from 'react';
import {
  addUpdateQuotationItem,
  editQuotation,
  generateQuotation,
  getQuotationById,
  updateQuotationItemByQuotationItemId,
} from '../../utils/api';
import { AuthContext } from '../../../AuthContext';
import QuotationForm from '../../components/QuotationForm';
import QuotationItemsResponsive from './QuotationItemsResponsive';
import { amountToWords } from '../../utils/amountToWords';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { formatNumber } from '../../utils/numberFormat';
import AddQuotationItemModal from './AddQuotationItemModal';
import { theme } from '../../../theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const PANEL_HEIGHT = Math.min(520, Math.round(SCREEN_HEIGHT * 0.62)); // panel total height when open
const HEADER_HEIGHT = 56; // always visible header height

const EditQuotation = ({ navigation, route }) => {
  const { user } = useContext(AuthContext);
  const { quotation_id } = route.params;
  const [isLoading, setIsLoading] = useState(false);
  const [initialValues, setInitialValues] = useState(null);
  const [items, setItems] = useState([]);
  const [totals, setTotals] = useState({
    igst: '0.00',
    netPrice: '0.00',
    totalPrice: '0.00',
  });

  const [amountInWords, setAmountInWords] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isLocal, setIsLocal] = useState('');
  const [quotation, setQuotation] = useState(null);
  const [addItemModalVisible, setAddItemModalVisible] = useState(false);
  const handleAdditem = () => setAddItemModalVisible(true);
  const [itemsVisible, setItemsVisible] = useState(false); // start closed
  const anim = useRef(new Animated.Value(itemsVisible ? 1 : 0)).current;
  const insets = useSafeAreaInsets();
  useEffect(() => {
    Animated.timing(anim, {
      toValue: itemsVisible ? 1 : 0,
      duration: 300,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [itemsVisible, anim]);

  const NAV_BAR_SAFE = insets.bottom || 0;
  // prefer same logic as before but subtract nav safe area so sheet doesn't underlap buttons
  const panelHeight = Math.min(
    520,
    Math.round((Dimensions.get('window').height - NAV_BAR_SAFE) * 0.62),
  );

  // interpolation: when closed translateY should hide everything except the header
  const closedTranslate = PANEL_HEIGHT - HEADER_HEIGHT; // positive => moved down
  const slideTranslateY = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [closedTranslate, 0],
  });

  // adjust opacity as before
  const panelOpacity = anim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.95, 0.98, 1],
  });

  const parseNumber = v => {
    if (typeof v === 'number') return v;
    if (!v) return 0;
    return Number(String(v).replace(/[^0-9.-]+/g, '')) || 0;
  };

  const formatCurrency = n => `${Number(n).toFixed(2)}`;

  const numberToWords = n => `${amountToWords(n)}`; // replace with real util if available

  // not in use
  const recalcTotals = itemsList => {
    const igst = itemsList.reduce(
      (s, it) => s + parseNumber(it.net_igst_value ?? it.net_tax_value ?? 0),
      0,
    );
    const netPrice = itemsList.reduce(
      (s, it) =>
        s + parseNumber(it.net_actual_selling_price ?? it.netPrice ?? 0),
      0,
    );
    const totalPrice = itemsList.reduce((s, it) => {
      const perItem = parseNumber(
        it.price_with_tax ?? it.unit_tax_value ?? it.unit_value ?? 0,
      );
      const qty = parseNumber(it.quantity ?? 1);
      return s + perItem * qty;
    }, 0);

    setTotals({
      igst: formatCurrency(igst),
      netPrice: formatCurrency(netPrice),
      totalPrice: formatCurrency(totalPrice),
    });

    setAmountInWords(numberToWords(totalPrice));
  };

  // Load header + items together
  const loadQuotation = async () => {
    if (!quotation_id) return;
    setLoading(true);
    setError(null);
    try {
      const res = await getQuotationById(quotation_id); // returns { success, data }
      const payload = res?.data ?? res; // support both shapes if your helper returns res.data or data

      setQuotation(payload);
      if (!payload) {
        setError('Quotation not found');
        setInitialValues(null);
        setItems([]);
        return;
      }
      setIsLocal(payload.is_local);
      // create initialValues for QuotationForm
      setInitialValues({
        client_id: payload.client_id ?? '',
        branch_id: payload.branch_id ?? '',
        contact_id: payload.contact_id ?? '',
        quotation_name: payload.quotation_name ?? '',
        quotation_date: payload.quotation_date ?? '',
        quotation_validity: payload.quotation_validity?.toString() ?? '',
        quotation_delivery: payload.quotation_delivery?.toString() ?? '',
        transportation: payload.transportation ?? '',
        reference_no: payload.reference_no ?? '',
        employee_id: payload.employee_id ?? '',
        notes: payload.notes ?? '',
        status: payload.status ?? '',
        reason_of_reject: payload.reason_of_reject ?? '',
        organization_id: payload.organization_id ?? '',
      });

      const itemsArr = Array.isArray(payload.quotation_items)
        ? payload.quotation_items
        : [];
      setItems(itemsArr);
      setTotals({
        igst: formatCurrency(payload.total_tax ?? 0),
        netPrice: formatCurrency(payload.sub_total ?? 0),
        totalPrice: formatCurrency(payload.grand_total ?? 0),
      });
      setAmountInWords(amountToWords(payload.grand_total ?? 0));
      // recalcTotals(itemsArr);
    } catch (err) {
      console.error('Error loading quotation:', err);
      setError(err.message || 'Failed to load quotation');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!quotation_id) return;
    loadQuotation();
  }, [quotation_id]);

  // hardware back handler
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        navigation.navigate('Quotations');
        return true;
      },
    );
    return () => backHandler.remove();
  }, [navigation]);

  const handleFormUpdate = async formData => {
    setIsLoading(true);
    try {
      const updatedData = { ...formData, updated_by: user?.user?.employee_id };
      const response = await editQuotation(quotation_id, updatedData);
      if (response?.data?.success) {
        Alert.alert(
          'Success',
          response?.data?.message || 'Quotation updated successfully',
        );
        await loadQuotation(); // refresh header + items
        navigation.navigate('Quotations');
      } else {
        Alert.alert(
          'Error',
          response?.data?.message || 'Failed to update quotation',
        );
      }
    } catch (error) {
      console.error('Error updating quotation:', error);
      Alert.alert(
        'Error',
        error?.response?.data?.message || 'Failed to update quotation',
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleItemUpdated = async () => {
    try {
      // optional: show a loader if you want
      setLoading(true);
      await loadQuotation(); // this function already sets items, totals, etc.
    } catch (e) {
      console.error('Failed to reload quotation after item update', e);
    } finally {
      setLoading(false);
    }
  };

  // Add Quotation item
  const handleAddQuotationitem = async submittedData => {
    if (!quotation_id) {
      Alert.alert('Error', 'Missing quotation ID');
      return;
    }

    setIsLoading(true);

    // use quantity from submittedData or default 1
    const payload = {
      item_type: submittedData?.itemType || '',
      item_id: submittedData?.item_id || '',
      quantity: submittedData?.qty || 1,
      created_by: user?.user?.employee_id || '',
    };

    try {
      // 👇 call API with quotation_id + payload
      const res = await addUpdateQuotationItem(quotation_id, payload);

      if (res?.success) {
        Alert.alert('Success', res?.message || 'Item added to quotation');

        setAddItemModalVisible(false);
        // refresh your quotation items here
        await loadQuotation(); // your existing function that reloads items
      } else {
        Alert.alert('Error', res?.message || 'Failed to add item');
      }
    } catch (error) {
      console.log('error: ', error);
      console.error('handleAddQuotationitem error', error);
      Alert.alert(
        'Error',
        error?.response?.data?.message || 'Failed to add item to quotation',
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (totals?.totalPrice) {
      const value = parseFloat(totals.totalPrice);
      if (!isNaN(value)) setAmountInWords(amountToWords(value));
    }
  }, [totals.totalPrice]);

  const handlePrint = async () => {
    try {
      setLoading(true);
      const response = await generateQuotation(quotation_id);
      if (response?.data?.success) {
        setLoading(false);
        Linking.openURL(response?.data?.data).catch(err => {
          Alert.alert('Error', 'Failed to open PDF');
          console.error('Error opening PDF:', err);
        });
        // window.open(response?.data?.data, '_blank');
      } else {
        setLoading(false);
        Alert.alert('Error', 'Failed to update quotation');
      }
    } catch (error) {
      setLoading(false);
      Alert.alert(
        'Error',
        error?.response?.data?.message || 'Failed to update quotation',
      );
    }
  };

  if (loading) return <ActivityIndicator />;

  return (
    <>
      <View style={styles.screenContainer}>
        {/* <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
          }}
        > */}
        <QuotationForm
          onSubmit={handleFormUpdate}
          onCancel={() => navigation.goBack()}
          quotationId={quotation_id}
          isEditMode={true}
          initialValues={quotation}
          refreshQuotation={loadQuotation}
        />
        {/* </ScrollView> */}

        {/* Animated Bottom Panel */}
        <Animated.View
          pointerEvents="box-none"
          style={[
            styles.panelWrapper,
            {
              height: PANEL_HEIGHT,
              transform: [{ translateY: slideTranslateY }],
              opacity: panelOpacity,
              bottom: NAV_BAR_SAFE,
            },
          ]}
        >
          {/* Panel content container */}
          <View
            style={[styles.panelInner, { paddingBottom: NAV_BAR_SAFE + 12 }]}
          >
            {/* Panel header (always visible even when panel is closed) */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setItemsVisible(v => !v)}
              style={styles.panelHeader}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Icon
                  name={
                    itemsVisible ? 'keyboard-arrow-down' : 'keyboard-arrow-up'
                  }
                  size={28}
                  color="#333"
                />
                <Text style={styles.panelTitle}>Items ({items.length})</Text>
              </View>
              {/* add item button */}
              <Button title="Add Item" onPress={handleAdditem} />

              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.panelSummary}>
                  ₹ {formatNumber(totals.totalPrice)}
                </Text>
                {/* optional caret is already on left; you can remove duplicates */}
              </View>
            </TouchableOpacity>

            {/* Panel body: should scroll internally */}
            <View style={styles.panelBody}>
              <QuotationItemsResponsive
                items={items}
                totals={totals}
                amountInWords={amountInWords}
                isLocal={isLocal}
                onItemUpdated={handleItemUpdated}
              />
            </View>
          </View>
        </Animated.View>
      </View>
      <AddQuotationItemModal
        visible={addItemModalVisible}
        onClose={() => setAddItemModalVisible(false)}
        onItemSubmit={handleAddQuotationitem}
      />

      {quotation?.items_count > 0 && (
        <TouchableOpacity style={styles.floatingButton} onPress={handlePrint}>
          <MaterialIcons name="print" size={25} color="#fff" />
        </TouchableOpacity>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  screenContainer: { flex: 1, backgroundColor: '#fff' },

  // Floating action button
  fab: {
    position: 'absolute',
    right: 16,
    bottom: PANEL_HEIGHT + 24, // position above the panel when closed; tweak if panel hidden by default
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },

  // bottom sliding panel
  panelContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.primary,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 10,
    paddingBottom: 12,
  },

  panelHeader: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    // borderBottomWidth: StyleSheet.hairlineWidth,
    // borderBottomColor: '#eee',
  },
  panelTitle: { flex: 1, fontSize: 16, fontWeight: '600', color: '#222' },
  panelCloseBtn: { padding: 6 },
  panelWrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    // height set dynamically by inline style
  },

  panelInner: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 12,
  },

  panelHeader: {
    height: HEADER_HEIGHT,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e6e6e6',
    backgroundColor: '#fafafa',
  },

  panelTitle: {
    marginLeft: 6,
    fontSize: 15,
    fontWeight: '600',
    color: '#222',
  },

  panelSummary: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111',
    marginRight: 6,
  },

  panelBody: {
    flex: 1,
    // internal padding for items list
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 20,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 10,
    right: 6,
    backgroundColor: '#395fcf',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
});

export default EditQuotation;

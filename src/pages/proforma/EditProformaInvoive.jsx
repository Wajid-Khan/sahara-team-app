import React, {
  useContext,
  useEffect,
  useState,
  useRef,
  useCallback,
} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Dimensions,
  BackHandler,
  Animated,
  Button,
  Easing,
  Linking,
} from 'react-native';
// add this import near other imports
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { convertEmptyStringsToNull } from '../../utils/common';
import {
  editProformaInvoice,
  generateProformaInvoice,
  getEmployees,
  getOrganizations,
  getProformaInvoiceById,
} from '../../utils/api';
import { toastConfig } from '../../components/ToastConfig';
import Toast from 'react-native-toast-message';
import { AuthContext } from '../../../AuthContext';
import { theme, whiteBackground } from '../../../theme';
import { useFocusEffect } from '@react-navigation/native';
import { amountToWords } from '../../utils/amountToWords';
import { formatNumber } from '../../utils/numberFormat';
import Icon from 'react-native-vector-icons/MaterialIcons';
import PITable from './PITable';
import AuthorizeModal from './AuthorizeModal';
import KeyboardSafeViewRNKC from '../../components/KeyboardSafeViewRNKC';

const SCREEN_WIDTH = Dimensions.get('window').width;
const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const PANEL_HEIGHT = Math.min(520, Math.round(SCREEN_HEIGHT * 0.62)); // panel total height when open
const HEADER_HEIGHT = 56; // always visible header height

const NonEditableFields = ({ label, value }) => {
  return (
    <>
      <View style={styles.nonEditableContainer}>
        <Text style={styles.nonEditableLabel}>{label}</Text>
        <View style={styles.nonEditableInput}>
          <Text style={styles.nonEditableText}>{value}</Text>
        </View>
      </View>
    </>
  );
};

export default function EditProformaInvoice({ navigation, route }) {
  const { pi_id } = route.params ?? {}; // only use id from params
  const { user } = useContext(AuthContext);

  const insets = useSafeAreaInsets();

  // compute panel height dynamically so it never overlaps the device navigation bar
  const panelHeight = Math.min(
    520,
    Math.round((SCREEN_HEIGHT - insets.bottom) * 0.62),
  );
  const HEADER_HEIGHT = 56;
  const closedTranslate = panelHeight - HEADER_HEIGHT;

  // local editable inputs (start empty)
  const [poNumber, setPoNumber] = useState('');
  const [poDate, setPoDate] = useState(null); // JS Date
  const [vehicleNo, setVehicleNo] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [datePickerVisible, setDatePickerVisible] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [isLocal, setIsLocal] = useState('');
  const [itemsVisible, setItemsVisible] = useState(false); // start closed
  const [totals, setTotals] = useState({
    igst: '0.00',
    netPrice: '0.00',
    totalPrice: '0.00',
  });
  const [amountInWords, setAmountInWords] = useState('');
  const anim = useRef(new Animated.Value(itemsVisible ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: itemsVisible ? 1 : 0,
      duration: 300,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [itemsVisible, anim]);

  // interpolation using runtime panelHeight / closedTranslate
  const slideTranslateY = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [closedTranslate, 0], // closedTranslate computed above
  });
  const panelOpacity = anim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.95, 0.98, 1],
  });

  const [proformaInvoiceItem, setProformaInvoiceItem] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [organizations, setOrganizations] = useState([]);
  const [formData, setFormData] = useState({
    company_name: '',
    branch_name: '',
    contact_name: '',
    client_id: '',
    billing_branch_id: '',
    shipping_branch_id: '',
    contact_id: '',
    pi_date: '',
    transportation: '',
    vehicle_no: '',
    po_no: '',
    po_date: '',
    authorized_date: '',
    reference_no: '',
    employee_id: '',
    notes: '',
    status: '',
    organization_id: '',
    reason_of_reject: '',
    authorized_by: '',
    updated_by: user?.user?.employee_id ?? null,
  });
  const formatCurrency = n => `${Number(n).toFixed(2)}`;
  const [isAuthorizeModalOpen, setIsAuthorizeModalOpen] = useState(false);

  // handler to open modal
  const handleAuthorization = () => {
    setIsAuthorizeModalOpen(true);
  };
  const handleAuthorizeModalClose = () => setIsAuthorizeModalOpen(false);

  // callback passed to modal so parent can refresh data after successful auth
  const handleAfterAuthorize = async () => {
    // re-fetch server data so UI reflects new authorized_by etc.
    await fetchProformaInvoiceData();
  };

  const validate = () => {
    const e = {};
    if (!poNumber) e.po_number = 'Please enter PO number';
    if (!poDate) e.po_date = 'Please select PO date';
    if (!vehicleNo) e.vehicle_no = 'Please enter vehicle number';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const fetchProformaInvoiceData = useCallback(async () => {
    if (!pi_id) return;
    setLoading(true);
    try {
      const response = await getProformaInvoiceById(pi_id);

      // Normalize response -> payload object (same mapping logic you already have)
      let payload = null;
      if (!response) {
        payload = null;
      } else if (response?.data?.success && response?.data?.data) {
        payload = response.data.data;
      } else if (response?.data && typeof response.data === 'object') {
        payload = response.data;
      } else if (typeof response === 'object') {
        payload = response;
      } else {
        payload = null;
      }

      if (!payload) {
        console.warn('getProformaInvoiceById returned empty payload', response);
        setLoading(false);
        return;
      }

      // Map server fields into formData safely
      const mapped = {
        company_name: payload.company_name ?? '',
        branch_name: payload.branch_name ?? '',
        contact_name: payload.contact_name ?? '',
        client_id: payload.client_id ?? '',
        billing_branch_id: payload.billing_branch_id ?? payload.branch_id ?? '',
        shipping_branch_id: payload.shipping_branch_id ?? '',
        contact_id: payload.contact_id ?? '',
        pi_date: payload.pi_date ?? '',
        transportation: payload.transportation ?? '',
        vehicle_no: payload.vehicle_no ?? '',
        po_no: payload.po_no ?? '',
        po_date: payload.po_date ?? '',
        authorized_date: payload.authorized_date ?? '',
        reference_no: payload.reference_no ?? '',
        employee_id: payload.employee_id ?? '',
        notes: payload.notes ?? '',
        status: payload.status ?? '',
        organization_id: payload.organization_id ?? '',
        reason_of_reject: payload.reason_of_reject ?? '',
        updated_by: user?.user?.employee_id ?? null,
        authorized_by: payload?.authorized_by || null,
      };

      // Update formData and local editable inputs
      setFormData(prev => ({ ...prev, ...mapped }));

      setPoNumber(mapped.po_no || '');

      const candidateDate = mapped.po_date || null;
      let parsedDate = null;
      if (!candidateDate) parsedDate = null;
      else if (candidateDate instanceof Date) parsedDate = candidateDate;
      else {
        const mm = moment(candidateDate);
        parsedDate = mm.isValid() ? mm.toDate() : null;
      }
      setPoDate(parsedDate);

      setVehicleNo(mapped.vehicle_no || '');

      const itemsArr =
        payload.pi_items ?? payload.items ?? payload.quotation_items ?? [];
      setProformaInvoiceItem(Array.isArray(itemsArr) ? itemsArr : []);

      setTotals({
        igst: formatCurrency(payload.total_tax ?? 0),
        netPrice: formatCurrency(payload.sub_total ?? 0),
        totalPrice: formatCurrency(payload.grand_total ?? 0),
      });
    } catch (err) {
      console.warn('Failed to fetch proforma invoice', err);
    } finally {
      setLoading(false);
    }
  }, [pi_id, user?.user?.employee_id]);

  const fetchOrganizations = async () => {
    try {
      const response = await getOrganizations();
      setOrganizations(response.data);
    } catch (error) {
      console.error('Error fetching organization:', error);
    }
  };

  const fetchEmployees = async () => {
    try {
      const response = await getEmployees();
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };

  useEffect(() => {
    fetchProformaInvoiceData();
    fetchOrganizations();
    fetchEmployees();
    setErrors(prev => ({
      ...prev,
      po_number: undefined,
      po_date: undefined,
      vehicle_no: undefined,
    }));
  }, [pi_id]);

  const handleSubmit = async () => {
    if (!validate()) return;
    const payload = {
      po_no: poNumber.trim() || null,
      po_date: poDate ? moment(poDate).format('YYYY-MM-DD') : null,
      vehicle_no: vehicleNo.trim() || null,
      updated_by: user?.user?.employee_id || null,
    };

    try {
      setSubmitting(true);

      const cleanedData = convertEmptyStringsToNull(payload);
      const response = await editProformaInvoice(pi_id, cleanedData);

      if (response?.success) {
        Toast.show({
          type: 'success',
          text1: response?.message ?? 'Updated successfully',
        });
        await fetchProformaInvoiceData(); // sync actual data from API
      } else {
        Toast.show({
          type: 'error',
          text1: response?.data?.message ?? 'Update failed',
        });
      }
    } catch (err) {
      console.warn('Update proforma error', err);
      Toast.show({ type: 'error', text1: err?.message ?? 'Error updating' });
    } finally {
      setSubmitting(false);
    }
  };

  const onConfirmDate = date => {
    setPoDate(date); // JS Date
    setDatePickerVisible(false);
    setErrors(prev => ({ ...prev, po_date: undefined }));
  };

  const getOrganizationName = orgId => {
    if (!orgId) return '';
    const found = organizations.find(o => {
      // support both id field names just in case
      return (
        o.organization_id === orgId ||
        o.id === orgId ||
        o.organizationId === orgId
      );
    });
    return found?.organization_name ?? found?.name ?? String(orgId);
  };

  const getEmployeeName = empId => {
    if (!empId) return '';
    const found = employees.find(
      e => e.employee_id === empId || e.id === empId || e.employeeId === empId,
    );

    if (!found) return String(empId);

    // Combine first and last name if both exist
    const fullName = [found.first_name, found.last_name]
      .filter(Boolean)
      .join(' ');

    return fullName || found.name || found.employee_name || String(empId);
  };

  // hardware back handler
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        navigation.navigate('Proforma');
        return true;
      },
    );
    return () => backHandler.remove();
  }, [navigation]);

  const isWide = SCREEN_WIDTH >= 760; // keep your responsive logic

  const handleItemUpdated = () => {};

  const handlePrint = async () => {
    try {
      setLoading(true);
      const response = await generateProformaInvoice(pi_id);
      if (response?.data?.success) {
        console.log(response?.data?.data);
        setLoading(false);
        Linking.openURL(response?.data?.data).catch(err => {
          Alert.alert('Error', 'Failed to open PDF');
          console.error('Error opening PDF:', err);
        });
        // window.open(response?.data?.data, '_blank');
      } else {
        setLoading(false);
      }
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  // Small UI: display loading while fetching first time
  if (loading) {
    return (
      <SafeAreaView
        style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
      >
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  return (
    <>
      <KeyboardSafeViewRNKC style={styles.container}>
        <View style={{ backgroundColor: '#fff', padding: 16, borderRadius: 8 }}>
          {/* You can keep your non-editable fields — ensure they read from formData */}
          <NonEditableFields
            label="Company Name"
            value={formData?.company_name}
          />
          <NonEditableFields
            label="Billing Branch"
            value={formData?.branch_name}
          />
          <NonEditableFields
            label="Shipping Branch"
            value={formData?.branch_name}
          />
          <NonEditableFields label="Contact" value={formData?.contact_name} />
          <NonEditableFields
            label="Organization"
            value={getOrganizationName(formData?.organization_id)}
          />
          {/* <NonEditableFields label="Employee" value={formData?.employee_id} /> */}
          <NonEditableFields
            label="Employee"
            value={getEmployeeName(formData?.employee_id)}
          />
          <NonEditableFields
            label="PI Date"
            value={moment(formData?.pi_date).format('DD-MM-YYYY')}
          />
          <NonEditableFields
            label="Transportation"
            value={formData?.transportation}
          />

          {/* Three-field row */}
          <View
            style={[
              {
                flexDirection: isWide ? 'row' : 'column',
                justifyContent: 'space-between',
              },
            ]}
          >
            {/* PO Number */}
            <View
              style={{
                flex: 1,
                marginRight: isWide ? 8 : 0,
                marginBottom: 8,
              }}
            >
              {/* <Text>PO Number</Text> */}
              <TextInput
                value={poNumber}
                onChangeText={t => {
                  setPoNumber(t);
                  setErrors(prev => ({ ...prev, po_number: undefined }));
                }}
                placeholder="PO Number"
                placeholderTextColor="#999"
                editable={!formData.po_no}
                style={[
                  styles.input,
                  {
                    borderWidth: 1,
                    padding: 8,
                    borderRadius: 6,
                    backgroundColor: '#fff',
                  },
                ]}
              />
              {errors.po_number && (
                <Text style={{ color: 'red', fontSize: 12, marginTop: 2 }}>
                  {errors.po_number}
                </Text>
              )}
            </View>

            {/* PO Date */}
            <View
              style={{
                flex: 1,
                marginHorizontal: isWide ? 8 : 0,
                marginBottom: 8,
              }}
            >
              {/* <Text>PO Date</Text> */}
              <TouchableOpacity
                onPress={() => {
                  if (!formData.po_date) setDatePickerVisible(true); // ✅ disable if already saved
                }}
                disabled={!!formData.po_date}
              >
                <View
                  style={{
                    borderWidth: 1,
                    borderColor: '#ddd',
                    padding: 12,
                    borderRadius: 6,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: '#fff',
                  }}
                >
                  {poDate ? (
                    <Text style={{ color: '#333' }}>
                      {moment(poDate).format('DD/MM/YYYY')}
                    </Text>
                  ) : (
                    <Text style={{ color: '#999' }}>dd/mm/yyyy</Text>
                  )}

                  <MaterialIcons name="calendar-today" size={18} />
                </View>
              </TouchableOpacity>
              {errors.po_date && (
                <Text style={{ color: 'red', fontSize: 12, marginTop: 2 }}>
                  {errors.po_date}
                </Text>
              )}
            </View>

            {/* Vehicle No */}
            <View
              style={{ flex: 1, marginLeft: isWide ? 8 : 0, marginBottom: 8 }}
            >
              {/* <Text>Vehicle No</Text> */}
              <TextInput
                value={vehicleNo}
                onChangeText={t => {
                  setVehicleNo(t);
                  setErrors(prev => ({ ...prev, vehicle_no: undefined }));
                }}
                placeholder="Vehicle no"
                placeholderTextColor="#999"
                editable={!formData.vehicle_no}
                style={[
                  styles.input,
                  {
                    borderWidth: 1,
                    padding: 8,
                    borderRadius: 6,
                    backgroundColor: '#fff',
                  },
                ]}
              />
              {errors.vehicle_no && (
                <Text style={{ color: 'red', fontSize: 12, marginTop: 2 }}>
                  {errors.vehicle_no}
                </Text>
              )}
            </View>
          </View>
          {/* Update button */}
          {!(formData.po_no && formData.po_date && formData.vehicle_no) && (
            <View style={{ marginTop: 16, alignItems: 'center' }}>
              <TouchableOpacity
                onPress={handleSubmit}
                style={{
                  backgroundColor: theme?.colors?.primary,
                  paddingVertical: 6,
                  paddingHorizontal: 24,
                  borderRadius: 6,
                }}
              >
                {submitting ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={{ color: '#fff' }}>Update</Text>
                )}
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Animated Bottom Panel */}
        <Animated.View
          pointerEvents="box-none"
          style={[
            styles.panelWrapper,
            {
              height: PANEL_HEIGHT,
              transform: [{ translateY: slideTranslateY }],
              opacity: panelOpacity,
              bottom: insets.bottom || 0,
            },
          ]}
        >
          {/* Panel content container */}
          <View style={styles.panelInner}>
            {/* Panel header (always visible even when panel is closed) */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setItemsVisible(v => !v)}
              style={[
                styles.panelHeader,
                {
                  backgroundColor: '#ddd',
                },
              ]}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Icon
                  name={
                    itemsVisible ? 'keyboard-arrow-down' : 'keyboard-arrow-up'
                  }
                  size={28}
                  color="#333"
                />
                <Text style={styles.panelTitle}>
                  Items ({proformaInvoiceItem.length})
                </Text>
              </View>
              {/* {formData?.authorized_by == null && <Button title="Authorize" />} */}
              {!formData?.authorized_by && (
                <View style={{ marginTop: 0 }}>
                  <TouchableOpacity
                    onPress={handleAuthorization}
                    style={{
                      backgroundColor: '#198754',
                      paddingVertical: 6,
                      paddingHorizontal: 16,
                      borderRadius: 6,
                      alignSelf: 'flex-start',
                    }}
                  >
                    <Text style={{ color: '#fff', fontWeight: '700' }}>
                      Authorize
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
              {formData?.authorized_by && (
                <View style={{ marginTop: 0 }}>
                  <TouchableOpacity
                    style={{
                      backgroundColor: '#333',
                      paddingVertical: 6,
                      paddingHorizontal: 16,
                      borderRadius: 6,
                      alignSelf: 'flex-start',
                    }}
                  >
                    <Text style={{ color: '#fff', fontWeight: '700' }}>
                      Authorized
                    </Text>
                  </TouchableOpacity>
                </View>
              )}

              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.panelSummary}>
                  ₹ {formatNumber(totals.totalPrice)}
                </Text>
              </View>
            </TouchableOpacity>

            {/* Panel body: should scroll internally */}
            <View style={styles.panelBody}>
              <PITable
                items={proformaInvoiceItem}
                totals={totals}
                amountInWords={amountInWords}
                isLocal={isLocal}
                onItemUpdated={handleItemUpdated}
              />
            </View>
          </View>
        </Animated.View>
      </KeyboardSafeViewRNKC>
      <AuthorizeModal
        visible={isAuthorizeModalOpen}
        onClose={handleAuthorizeModalClose}
        pi_id={pi_id}
        onSuccess={handleAfterAuthorize}
      />

      <DateTimePickerModal
        isVisible={datePickerVisible}
        mode="date"
        onConfirm={onConfirmDate}
        onCancel={() => setDatePickerVisible(false)}
      />

      {formData?.authorized_by && (
        <TouchableOpacity style={styles.floatingButton} onPress={handlePrint}>
          <MaterialIcons name="print" size={25} color="#fff" />
        </TouchableOpacity>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: {
    paddingVertical: 16,
    paddingHorizontal: 8,
    backgroundColor: whiteBackground,
  },
  heading: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    // shadow/elevation if desired
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },

  row: { width: '100%' },
  rowHorizontal: { flexDirection: 'row', justifyContent: 'space-between' },
  rowVertical: { flexDirection: 'column' },

  field: {
    flex: 1,
    marginBottom: 12,
    marginHorizontal: 6,
    minWidth: 120,
  },
  label: { fontSize: 13, color: '#333', marginBottom: 6 },
  input: {
    height: 40,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fafafa',
    fontSize: 14,
    color: '#333',
  },
  dateInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateText: { color: '#111' },
  placeholder: { color: '#9aa0a6' },

  clearDate: { marginTop: 6 },
  clearText: { fontSize: 12, color: '#888' },

  error: { color: '#c0392b', marginTop: 6, fontSize: 12 },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 14,
  },
  button: {
    minWidth: 120,
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 8,
    marginHorizontal: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  cancelText: { color: '#333', fontWeight: '600' },

  primaryButton: {
    backgroundColor: '#395fcf',
  },
  primaryText: { color: '#fff', fontWeight: '700' },
  nonEditableInput: {
    paddingVertical: 4,
    backgroundColor: '#fafafa',
    paddingHorizontal: 8,
    marginHorizontal: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    width: '60%',
    justifyContent: 'center',
  },
  nonEditableContainer: {
    flexDirection: 'row',
    marginBottom: 8,
    alignItems: 'center',
    width: '100%',
  },
  nonEditableText: { fontSize: 13, color: '#333' },
  nonEditableLabel: {
    fontSize: 14,
    color: '#333',
    marginBottom: 6,
    marginLeft: 6,
    width: '35%',
    justifyContent: 'center',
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
    overflow: 'visible',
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
    shadowOpacity: 0.22,
    shadowRadius: 12,
    elevation: 20,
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

import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Linking,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { AuthContext } from '../../../AuthContext';
import {
  getDCById,
  deleteDeliveryChallan,
  generatedeliverychallan,
} from '../../utils/api';
// import DeliveryChallanForm from './DeliveryChallanForm';
import ConfirmationDialog from '../../components/ConfirmationDialog';

const DeliveryChallanView = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { dc_id, item } = route.params || {};
  const { user } = useContext(AuthContext);
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    dc_id: '',
    pi_id: '',
    dc_no: '',
    dc_date: '',
    items_count: '',
    branch_id: '',
    client_id: '',
    organization_id: '',
    fy: '',
    contact_id: '',
    created_at: '',
    created_by: '',
  });

  const [dcItem, setDCItem] = useState([]);

  const fetchDCData = async () => {
    try {
      setLoading(true);
      const response = await getDCById(dc_id);
      if (response?.data?.success) {
        setFormData(response.data.data?.deliveryChallan || {});
        setDCItem(response?.data?.data?.deliveryChallanItems || []);
      } else {
        Alert.alert('Error', 'Failed to load delivery challan details.');
      }
    } catch (error) {
      console.error('Error fetching DC data:', error);
      Alert.alert('Error', 'Failed to fetch delivery challan details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (dc_id) {
      fetchDCData();
    } else if (item) {
      setFormData(item);
    }
  }, [dc_id, item]);

  const handleDeleteClick = () => {
    setDialogOpen(true);
  };

  const handleCancelDelete = () => {
    setDialogOpen(false);
  };

  const handleConfirmDelete = async () => {
    setDialogOpen(false);
    if (dc_id) {
      try {
        setLoading(true);
        const response = await deleteDeliveryChallan(dc_id);
        if (response?.data.success) {
          Alert.alert('Success', response?.data?.message);
          navigation.navigate('DeliveryChallan');
        } else {
          Alert.alert(
            'Error',
            response?.data?.message || 'Failed to delete delivery challan.',
          );
        }
      } catch (error) {
        console.error('Delete error:', error);
        Alert.alert(
          'Error',
          error?.response?.data?.message ||
            'Failed to delete delivery challan.',
        );
      } finally {
        setLoading(false);
      }
    }
  };

  const handlePrint = async () => {
    try {
      setLoading(true);
      const response = await generatedeliverychallan(dc_id);
      if (response?.data?.success) {
        const pdfUrl = response?.data?.data;
        // Open PDF in browser or PDF viewer
        Linking.openURL(pdfUrl).catch(err => {
          Alert.alert('Error', 'Failed to open PDF');
          console.error('Error opening PDF:', err);
        });
      } else {
        Alert.alert('Error', 'Failed to generate delivery challan PDF.');
      }
    } catch (error) {
      console.error('Print error:', error);
      Alert.alert('Error', 'Failed to fetch delivery challan PDF.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#395fcf" />
        <Text style={styles.loadingText}>Loading Delivery Challan...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.breadcrumb}>
          <TouchableOpacity
            onPress={() => navigation.navigate('DeliveryChallan')}
          >
            <Text style={styles.breadcrumbLink}>Delivery Challans</Text>
          </TouchableOpacity>
          <MaterialIcons name="chevron-right" size={16} color="#666" />
          <Text style={styles.breadcrumbCurrent}>
            {formData?.dc_no || 'DC Details'}
          </Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Delivery Challan Form */}
        {/* <View style={styles.card}>
          <View style={styles.cardBody}>
            <DeliveryChallanForm obj={formData} />
          </View>
        </View> */}

        {/* Delivery Challan Items */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Items</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardBody}>
            {/* Table Header */}
            <View style={styles.tableHeader}>
              <Text style={[styles.tableHeaderCell, styles.serialNo]}>
                S.No
              </Text>
              <Text style={[styles.tableHeaderCell, styles.itemDesc]}>
                Item Desc
              </Text>
              <Text style={[styles.tableHeaderCell, styles.quantity]}>
                Ordered Qty
              </Text>
              <Text style={[styles.tableHeaderCell, styles.quantity]}>
                Delivered Qty
              </Text>
              <Text style={[styles.tableHeaderCell, styles.quantity]}>
                Balance Qty
              </Text>
            </View>

            {/* Table Rows */}
            {dcItem.map((item, index) => (
              <View key={index} style={styles.tableRow}>
                <Text style={[styles.tableCell, styles.serialNo]}>
                  {index + 1}
                </Text>
                <Text style={[styles.tableCell, styles.itemDesc]}>
                  {item?.item_name}
                </Text>
                <Text
                  style={[styles.tableCell, styles.quantity, styles.rightAlign]}
                >
                  {item?.pi_quantity}
                </Text>
                <Text
                  style={[styles.tableCell, styles.quantity, styles.rightAlign]}
                >
                  {Number(item?.dc_quantity) + Number(item?.delivered_quantity)}
                </Text>
                <Text
                  style={[
                    styles.tableCell,
                    styles.quantity,
                    styles.centerAlign,
                  ]}
                >
                  {item?.balance_quantity}
                </Text>
              </View>
            ))}

            {dcItem.length === 0 && (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>No items found</Text>
              </View>
            )}

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={[styles.button, styles.deleteButton]}
                onPress={handleDeleteClick}
              >
                <MaterialIcons name="delete" size={18} color="#fff" />
                <Text style={styles.buttonText}>Delete</Text>
              </TouchableOpacity>

              <View style={styles.rightButtons}>
                <TouchableOpacity
                  style={[styles.button, styles.printButton]}
                  onPress={handlePrint}
                >
                  <MaterialIcons name="print" size={18} color="#fff" />
                  <Text style={styles.buttonText}>Print</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Confirmation Dialog */}
      <ConfirmationDialog
        visible={isDialogOpen}
        title="Confirm Delete"
        message="Are you sure you want to delete this delivery challan?"
        onCancel={handleCancelDelete}
        onConfirm={handleConfirmDelete}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e3e6f0',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2e2e2e',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#395fcf',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  backButtonText: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 4,
  },
  breadcrumb: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  breadcrumbLink: {
    color: '#395fcf',
    fontSize: 14,
  },
  breadcrumbCurrent: {
    color: '#666',
    fontSize: 14,
    marginLeft: 4,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 16,
  },
  cardBody: {
    padding: 16,
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e2e2e',
  },
  // Table Styles
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f8f9fa',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e3e6f0',
  },
  tableHeaderCell: {
    fontWeight: 'bold',
    color: '#2e2e2e',
    fontSize: 14,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  tableCell: {
    fontSize: 14,
    color: '#333',
  },
  serialNo: {
    width: '10%',
    textAlign: 'center',
  },
  itemDesc: {
    width: '40%',
    paddingLeft: 8,
  },
  quantity: {
    width: '16%',
  },
  rightAlign: {
    textAlign: 'right',
  },
  centerAlign: {
    textAlign: 'center',
  },
  emptyState: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    color: '#666',
    fontSize: 16,
  },
  // Action Buttons
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e3e6f0',
  },
  rightButtons: {
    flexDirection: 'row',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 6,
    marginLeft: 8,
  },
  deleteButton: {
    backgroundColor: '#dc3545',
  },
  editButton: {
    backgroundColor: '#ffc107',
  },
  printButton: {
    backgroundColor: '#6c757d',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 6,
    fontSize: 14,
  },
});

export default DeliveryChallanView;

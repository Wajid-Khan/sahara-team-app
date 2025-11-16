import React, { useCallback, useContext, useState } from 'react';
import { View, Text, ScrollView, Button, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import moment from 'moment';
import theme from '../../../theme';
import styles from './QuotationListStyles';
import formatCurrency from '../../utils/formatCurrency';
import QuotationStatusModal from './QuotationStatusModal';
import { AuthContext } from '../../../AuthContext';

const ThreeColumnLayout = ({
  name,
  value,
  customStyle = null,
  customContainerStyle = null,
}) => (
  <View style={[styles.newRow, customContainerStyle]}>
    <View style={styles.column40}>
      <Text style={styles.key}>{name}</Text>
    </View>
    <View style={styles.column05}>
      <Text style={styles.divider}>:</Text>
    </View>
    <View style={styles.column55}>
      <Text style={[styles.value, customStyle]}>{value}</Text>
    </View>
  </View>
);

const QuotationList = ({
  item,
  isLoading,
  onDelete,
  index,
  onUpdateStatus,
}) => {
  const navigation = useNavigation();
  const [statusModalVisible, setStatusModalVisible] = useState(false);
  const { user } = useContext(AuthContext);
  const [quotationData, setQuotationData] = useState([]);

  const getStatusColor = status => {
    switch (status) {
      case 'New':
        return '#4e73df'; // Blue
      case 'Convert to PI':
        return '#ffc107';
      case 'Approved':
        return '#1cc88a';
      case 'Rejected':
        return '#dc3545';
      default:
        return '#6c757d';
    }
  };

  const handleViewDetail = () => {
    navigation.navigate('QuotationDetail', {
      quotation_id: item?.quotation_id,
    });
  };

  const handleEdit = () => {
    navigation.navigate('EditQuotation', { quotation_id: item?.quotation_id });
  };

  const handleStatusUpdated = () => {
    setStatusModalVisible(false);
    onUpdateStatus();
  };

  const handleStatusUpdate = () => {
    // rely on the summarized count that comes with the list row
    if ((item?.items_count ?? 0) > 0) {
      setStatusModalVisible(true);
    } else {
      Alert.alert(
        'Notification',
        'First add items to the quotation then change status!',
      );
    }
  };

  return (
    <View style={styles.card} key={item?.quotation_id}>
      {/* Added index display at the top right */}
      <View style={styles.indexContainer}>
        <Text style={styles.indexText}>#{index + 1}</Text>
      </View>
      <ThreeColumnLayout name="Quotation No" value={item?.quotation_no} />
      <Text style={styles.divider}></Text>
      <ThreeColumnLayout
        name="Quotation Date:"
        value={moment(item.quotation_date).format('DD-MM-YYYY')}
      />
      <Text style={styles.divider}></Text>
      <ThreeColumnLayout name="Name:" value={item?.quotation_name} />
      <Text style={styles.divider}></Text>
      <ThreeColumnLayout name="Company:" value={item?.company_name} />
      <Text style={styles.divider}></Text>
      <ThreeColumnLayout
        name="Status"
        value={item?.status}
        customStyle={{
          backgroundColor: getStatusColor(item?.status),
          alignSelf: 'flex-start',
          color: '#fff',
          borderRadius: 8,
          paddingHorizontal: 8,
          paddingVertical: 4,
        }}
      />

      <View
        style={{
          borderRadius: 10,
          overflow: 'hidden',
          backgroundColor: 'lightblue',
          marginTop: 10,
        }}
      >
        <ThreeColumnLayout
          name="Item count:"
          value={item?.items_count}
          customContainerStyle={{ padding: 20 }}
        />
        <Text style={styles.divider}></Text>
        <ThreeColumnLayout
          name="Grand Total:"
          value={formatCurrency(item?.grand_total)}
          customContainerStyle={{ padding: 20 }}
        />
      </View>
      <View style={[styles.buttonRow, { marginTop: 10 }]}>
        <View style={[styles.width50, { paddingRight: 1 }]}>
          <Button
            title="View Detail"
            color={theme?.colors?.schedule}
            onPress={handleViewDetail}
          />
        </View>
        <View style={[styles.width50, { paddingLeft: 1 }]}>
          <Button
            title="Edit"
            color={theme?.colors?.schedule}
            onPress={handleEdit}
          />
        </View>
      </View>
      <View style={[styles.buttonRow, { marginTop: 0 }]}>
        <View style={{ paddingRight: 1, width: '100%' }}>
          {item?.status === 'Convert to PI' ? (
            <Button
              title="Change Status"
              color={theme?.colors?.semiBlack}
              onPress={handleStatusUpdate}
              disabled={true}
            />
          ) : (
            <Button
              title="Change Status"
              color={theme?.colors?.schedule}
              onPress={handleStatusUpdate}
            />
          )}
        </View>
      </View>
      <QuotationStatusModal
        visible={statusModalVisible}
        onClose={() => setStatusModalVisible(false)}
        currentStatus={item?.status}
        quotation_id={item?.quotation_id}
        updated_by={user?.user?.employee_id}
        onUpdate={() => {
          handleStatusUpdated();
        }}
      />
    </View>
  );
};

export default QuotationList;

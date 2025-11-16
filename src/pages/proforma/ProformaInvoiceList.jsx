import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

export default function ProformaInvoiceList({
  item, // single item object
  isLoading = false,
  error = null,
  onRowPress = () => {},
  index = 0,
}) {
  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={{ color: 'red' }}>{error}</Text>
      </View>
    );
  }

  if (!item || Object.keys(item).length === 0) {
    return (
      <View style={styles.center}>
        <Text style={{ color: '#666' }}>No invoices found.</Text>
      </View>
    );
  }

  const piDate = new Date(
    item.pi_date ?? item.created_at ?? Date.now(),
  ).toLocaleDateString();
  const grandTotal = Number(item.grand_total ?? 0).toFixed(2);
  const totalTax = Number(item.total_tax ?? 0).toFixed(2);

  return (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.piNo}>{item.pi_no}</Text>
        <Text style={styles.client}>{item.company_name ?? '-'}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.metaText}>Date: {piDate}</Text>
          <Text style={styles.metaText}>Branch: {item.branch_name ?? '-'}</Text>
        </View>
      </View>

      <View style={styles.totals}>
        <Text style={styles.totalText}>₹ {grandTotal}</Text>
        <Text style={styles.smallMeta}>Tax: {totalTax}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#eee',
    alignItems: 'center',
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    marginHorizontal: 2,
    marginVertical: 6,
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Elevation for Android
    elevation: 3,
  },
  piNo: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  client: {
    fontSize: 15,
    color: '#666',
    marginTop: 4,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  metaText: {
    fontSize: 13,
    color: '#555',
  },
  totals: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginLeft: 10,
  },
  totalText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#395fcf',
  },
  smallMeta: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  piNo: { fontWeight: '700' },
  client: { color: '#444', marginTop: 4 },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  metaText: { color: '#666', fontSize: 12 },
  totals: { alignItems: 'flex-end', marginLeft: 12 },
  totalText: { fontWeight: '700' },
  smallMeta: { color: '#666', fontSize: 12 },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: '#f0f0f0',
    marginTop: 8,
  },
  pLeft: {},
  pRight: { flexDirection: 'row', alignItems: 'center' },
  pBtn: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginLeft: 8,
  },
  pBtnDisabled: { opacity: 0.5 },
  pBtnText: { fontWeight: '700' },
  center: { padding: 24, alignItems: 'center' },
  small: { color: '#666' },
});

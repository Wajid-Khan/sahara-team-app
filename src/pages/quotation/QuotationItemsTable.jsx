// components/QuotationItemsTable.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Table, Row, Rows } from 'react-native-table-component';

// helper to format the long item description cleanly
const renderItemDescription = (item) => {
  const fields = [
    item?.category_name,
    item?.subcategory_name,
    item?.item_name,
    item?.variance_name,
    item?.brand_name,
    item?.buildmaterial_name,
    item?.color,
    item?.uom_name ? `${item.unit_value} ${item.uom_name}` : '',
    item?.pack_size_name ? `${item.pack_value} ${item.pack_size_name}` : '',
    item?.hsn,
  ];
  return fields.filter(Boolean).join(', ');
};

// small Cell component to enforce consistent style
const Cell = ({ children, style, isLast = false, textProps = {} }) => (
  <View style={[styles.cell, !isLast && styles.cellBorder, style]}>
    {typeof children === 'string' || typeof children === 'number' ? (
      <Text numberOfLines={textProps.numberOfLines} style={textProps.style}>
        {children}
      </Text>
    ) : (
      children
    )}
  </View>
);

const QuotationItemsTable = ({
  items = [],
  totals = { igst: '0.00', netPrice: '0.00', totalPrice: '0.00' },
  amountInWords = '',
  onEditItem = () => {},
  onDeleteItem = () => {},
}) => {

  const tableHead = ['S.No', 'Description', 'Unit Price', 'Qty', 'Total'];
  const tableData = items.map((it, idx) => [
    String(idx + 1),
    renderItemDescription(it),
    it.unit_value,
    String(it.quantity),
    it.price_with_tax,
  ]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quotation Items</Text>

      <ScrollView horizontal>
      <Table borderStyle={{ borderWidth: 1, borderColor: '#e6e6e6' }}>
        <Row data={tableHead} style={{ height: 40, backgroundColor: '#f7f7f7' }} textStyle={{ fontWeight: '700', padding: 8 }} />
        <Rows data={tableData} textStyle={{ padding: 8 }} />
      </Table>
    </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 18,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    elevation: 2,
    marginBottom:40
  },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  table: {
    minWidth: 1100, // give more horizontal space for many columns
    borderWidth: 1,
    borderColor: '#e6e6e6',
    borderRadius: 6,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#eee',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  headerRow: { backgroundColor: '#f7f7f7' },

  // Generic cell container (View)
  cell: {
    paddingVertical: 10,
    paddingHorizontal: 8,
    justifyContent: 'center',
  },
  // right border applied only when not last
  cellBorder: {
    borderRightWidth: 1,
    borderRightColor: '#eee',
  },

  headerText: { fontSize: 13, fontWeight: '700', textAlign: 'center' },
  descText: { fontSize: 13, color: '#333' },

  snCol: { flex: 0.6, alignItems: 'center' },
  descCol: { flex: 3, paddingHorizontal: 12 },
  col: { flex: 1, alignItems: 'center' },
  qtyCol: { flex: 0.8, alignItems: 'center' },
  actionCol: {
    flex: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionBtn: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 4,
    marginHorizontal: 4,
    backgroundColor: '#e9f2ff',
  },
  actionText: { fontSize: 12, color: '#1a6ed8', fontWeight: '600' },
  deleteBtn: { backgroundColor: '#fff1f1' },
  deleteText: { color: '#d64444' },

  emptyRow: { padding: 20, alignItems: 'center' },
  emptyText: { color: '#999' },

  amountRow: { padding: 12, borderTopWidth: 0, borderColor: '#fff' },
  amountText: { fontSize: 14 },

  totalRow: { backgroundColor: '#fafafa', justifyContent: 'flex-end' },
});

export default QuotationItemsTable;

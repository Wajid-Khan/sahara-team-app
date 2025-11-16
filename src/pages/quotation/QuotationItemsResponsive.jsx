import { formatNumber } from '../../utils/numberFormat';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Platform,
  StyleSheet,
  Alert,
} from 'react-native';
import EditQuotationItemModal from './EditQuotationItemModal';
import { deleteQuotationItem } from '../../utils/api';
import { amountToWords } from '../../utils/amountToWords';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SCREEN_HEIGHT = Dimensions.get('window').height;
const CARD_BREAKPOINT = 720; // keeps your previous logic
const DEFAULT_LIST_HEIGHT = Math.round(SCREEN_HEIGHT * 0.45); // fallback list height
const FOOTER_HEIGHT = 96; // matches visual footprint of your footer (adjust if needed)
const FOOTER_EXTRA = 24; // extra padding inside list so last item isn't flush against footer

// Helper: joined description
const itemDescription = item => {
  const fields = [
    item?.category_name ? item?.category_name : '',
    item?.subcategory_name ? item?.subcategory_name : '',
    item?.item_name ? item?.item_name : '',
    item?.variance_name ? item?.variance_name : '',
    item?.brand_name ? item?.brand_name : '',
    item?.buildmaterial_name ? item?.buildmaterial_name : '',
    item?.color ? item?.color : '',
    item?.uom_name
      ? `${item.unit_value ?? item.unit_value} ${item.uom_name}`
      : '',
    item?.pack_size_name
      ? `${item.pack_value ?? ''} ${item.pack_size_name}`
      : '',
    item?.hsn ? item?.hsn : '',
  ];
  return fields.filter(Boolean).join(', ');
};

export default function QuotationItemsResponsive({
  items = [],
  totals = { igst: '0.00', netPrice: '0.00', totalPrice: '0.00' },
  amountInWords = '',
  isLocal,
  onItemUpdated,
}) {
  const [expandedIds, setExpandedIds] = useState(new Set());
  const [screenWidth, setScreenWidth] = useState(SCREEN_WIDTH);
  const listRef = useRef(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null); // <-- NEW

  // local copies so we can update UI instantly without forcing parent refresh
  const [localItems, setLocalItems] = useState(items);
  const [localTotals, setLocalTotals] = useState(totals);
  const [localAmountWords, setLocalAmountWords] = useState(amountInWords);

  // keep local copies in sync when parent props change
  useEffect(() => {
    setLocalItems(items);
  }, [items]);

  useEffect(() => {
    setLocalTotals(totals);
  }, [totals]);

  useEffect(() => {
    setLocalAmountWords(amountInWords);
  }, [amountInWords]);

  const openEditModal = item => {
    setSelectedItem(item);
    setModalVisible(true);
  };

  const parseNumber = v => {
    if (typeof v === 'number') return v;
    if (!v && v !== 0) return 0;
    return Number(String(v).replace(/[^0-9.-]+/g, '')) || 0;
  };

  const formatCurrency = n => `${Number(n || 0).toFixed(2)}`;

  const recalcTotalsLocal = itemsArr => {
    const igst = itemsArr.reduce(
      (s, it) => s + parseNumber(it.net_igst_value ?? it.net_tax_value ?? 0),
      0,
    );
    const netPrice = itemsArr.reduce(
      (s, it) =>
        s + parseNumber(it.net_actual_selling_price ?? it.netPrice ?? 0),
      0,
    );
    const totalPrice = itemsArr.reduce((s, it) => {
      const perItem = parseNumber(
        it.price_with_tax ?? it.unit_tax_value ?? it.unit_value ?? 0,
      );
      const qty = parseNumber(it.quantity ?? 1);
      return s + perItem * qty;
    }, 0);

    setLocalTotals({
      igst: formatCurrency(igst),
      netPrice: formatCurrency(netPrice),
      totalPrice: formatCurrency(totalPrice),
    });

    // you already have numberToWords in parent; if not, replace with any converter or leave blank
    try {
      setLocalAmountWords(numberToWords ? numberToWords(totalPrice) : '');
    } catch {
      setLocalAmountWords('');
    }
  };

  // handle orientation changes (optional)
  useEffect(() => {
    const handler = ({ window }) => setScreenWidth(window.width);
    const sub = Dimensions.addEventListener?.('change', handler);
    return () => {
      if (sub && sub.remove) sub.remove();
      else Dimensions.removeEventListener('change', handler);
    };
  }, []);

  const isCardMode = screenWidth < CARD_BREAKPOINT;

  const computedListHeight = DEFAULT_LIST_HEIGHT;

  // Expand/collapse logic
  const toggleExpand = id => {
    setExpandedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

    // optionally scroll to item when expanded so user sees the expanded details
    setTimeout(() => {
      if (
        listRef.current &&
        typeof listRef.current.scrollToIndex === 'function'
      ) {
        // find index
        const index = items.findIndex(
          it => (it.quotation_item_id ?? '') === id,
        );
        if (index >= 0) {
          // viewPosition 0.1 keeps item a bit from top
          try {
            listRef.current.scrollToIndex({
              index,
              animated: true,
              viewPosition: 0.08,
            });
          } catch (e) {
            // scrollToIndex can throw if index not measured — we ignore gracefully
          }
        }
      }
    }, 220); // small delay so toggle state updates
  };

  const handleDelete = item => {
    if (!item || !item.quotation_item_id) return;

    Alert.alert(
      'Delete item',
      'Are you sure you want to delete this item?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              // optimistic UI: remove locally first so UI feels snappy
              setLocalItems(prev => {
                const next = prev.filter(
                  it => it.quotation_item_id !== item.quotation_item_id,
                );
                // recalc totals immediately
                recalcTotalsLocal(next);
                return next;
              });

              // call API (pass quotation_id from item; adjust if different)
              await deleteQuotationItem(
                item.quotation_item_id,
                item.quotation_id,
              );

              // notify parent to reload authoritative data if provided
              if (typeof onItemUpdated === 'function') {
                try {
                  await onItemUpdated();
                } catch (e) {
                  console.warn('onItemUpdated failed', e);
                }
              }
            } catch (err) {
              console.warn('Failed to delete item:', err);
              // revert by reloading from parent if available
              if (typeof onItemUpdated === 'function') {
                try {
                  await onItemUpdated();
                } catch (e) {
                  console.warn('onItemUpdated failed', e);
                }
              } else {
                // show a simple alert
                Alert.alert(
                  'Error',
                  err?.response?.data?.message || 'Failed to delete item',
                );
              }
            }
          },
        },
      ],
      { cancelable: true },
    );
  };

  const handleUpdated = updatedData => {
    console.log('item updated payload:', updatedData);

    if (typeof onItemUpdated === 'function') {
      try {
        onItemUpdated(); // parent will call loadQuotation()
      } catch (e) {
        console.warn('onItemUpdated callback failed', e);
      }
    }
    // normalize shapes:
    const maybeQuotation =
      updatedData?.quotation ?? updatedData?.data?.quotation ?? null;
    const maybeQuotationItems =
      updatedData?.quotation_items ??
      updatedData?.data?.quotation_items ??
      null;

    // merge helper: updates can be array or single object
    const mergeItemsById = (existing = [], updates = []) => {
      if (!Array.isArray(updates)) updates = [updates].filter(Boolean);

      const lookup = updates.reduce((acc, it) => {
        if (!it) return acc;
        const id = it.quotation_item_id ?? it.id;
        if (id) acc[id] = it;
        return acc;
      }, {});

      // replace existing items with updates
      const next = existing.map(it => {
        const id = it.quotation_item_id ?? it.id;
        return lookup[id] ? { ...it, ...lookup[id] } : { ...it };
      });

      // append any updates that weren't in existing
      const existingIds = new Set(
        existing.map(it => it.quotation_item_id ?? it.id),
      );
      updates.forEach(it => {
        const id = it.quotation_item_id ?? it.id;
        if (id && !existingIds.has(id)) next.push(it);
      });

      return next;
    };

    // Case A: server sent full quotation + items
    if (maybeQuotation && Array.isArray(maybeQuotationItems)) {
      let nextItems;
      // if server returned same length as current assume full replacement
      if (maybeQuotationItems.length === localItems.length) {
        nextItems = maybeQuotationItems.slice(); // clone
      } else {
        // partial -> merge
        nextItems = mergeItemsById(localItems, maybeQuotationItems);
      }

      setLocalItems(nextItems);

      // use server totals if provided, otherwise recalc
      const serverNet =
        maybeQuotation.sub_total ?? maybeQuotation.netPrice ?? null;
      const serverTax = maybeQuotation.total_tax ?? maybeQuotation.igst ?? null;
      const serverGrand =
        maybeQuotation.grand_total ?? maybeQuotation.totalPrice ?? null;

      if (serverNet !== null || serverTax !== null || serverGrand !== null) {
        setLocalTotals({
          igst:
            serverTax !== null ? formatCurrency(serverTax) : localTotals.igst,
          netPrice:
            serverNet !== null
              ? formatCurrency(serverNet)
              : localTotals.netPrice,
          totalPrice:
            serverGrand !== null
              ? formatCurrency(serverGrand)
              : localTotals.totalPrice,
        });
        try {
          setLocalAmountWords(
            numberToWords ? numberToWords(Number(serverGrand)) : '',
          );
        } catch {
          setLocalAmountWords('');
        }
      } else {
        recalcTotalsLocal(nextItems);
      }

      setModalVisible(false);
      setSelectedItem(null);
      return;
    }

    // Case B: single updated item returned
    const updatedItem = updatedData?.data ?? updatedData;

    if (updatedItem && updatedItem.quotation_item_id) {
      setLocalItems(prev => {
        const next = prev.map(it =>
          it.quotation_item_id === updatedItem.quotation_item_id
            ? { ...it, ...updatedItem }
            : { ...it },
        );

        // if not present, push it
        if (
          !next.some(
            it => it.quotation_item_id === updatedItem.quotation_item_id,
          )
        ) {
          next.push(updatedItem);
        }

        // recalc totals from the merged list and return new array
        recalcTotalsLocal(next);
        return next;
      });

      setModalVisible(false);
      setSelectedItem(null);
      return;
    }

    // Default fallback: recalc from current local items
    recalcTotalsLocal(localItems);
    setModalVisible(false);
    setSelectedItem(null);
  };

  // Memoized render for FlatList header (sticky)
  const TableHeader = useMemo(
    () => (
      <View style={[styles.row, styles.headerRow]}>
        <View style={[styles.cell, styles.snCol]}>
          <Text style={styles.headerText}>S.No</Text>
        </View>
        <View style={[styles.cell, styles.descCol]}>
          <Text style={styles.headerText}>Item Description</Text>
        </View>
        <View style={[styles.cell, styles.col]}>
          <Text style={styles.headerText}>Unit Price</Text>
        </View>
        <View style={[styles.cell, styles.qtyCol]}>
          <Text style={styles.headerText}>Qty</Text>
        </View>
        <View style={[styles.cell, styles.col]}>
          <Text style={styles.headerText}>Tax</Text>
        </View>
        <View style={[styles.cell, styles.col]}>
          <Text style={styles.headerText}>Unit (With Tax)</Text>
        </View>
        <View style={[styles.cell, styles.col]}>
          <Text style={styles.headerText}>Total</Text>
        </View>
        <View style={[styles.cell, styles.actionCol]}>
          <Text style={styles.headerText}>Action</Text>
        </View>
      </View>
    ),
    [],
  );

  // CARD renderer
  const renderCardItem = ({ item, index }) => {
    const id = item.quotation_item_id ?? `${index}`;
    const expanded = expandedIds.has(id);

    const desc = itemDescription(item);
    const unitWithTax = item.price_with_tax ?? '-';
    const unit = item.actual_selling_price ?? '-';
    const total =
      item.totalPrice ??
      (item.quantity && unitWithTax
        ? (Number(unitWithTax) * Number(item.quantity)).toFixed(2)
        : '-');
    const totalPrice =
      parseFloat(item?.net_actual_selling_price || 0) +
      parseFloat(item?.net_tax_value || 0);

    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => toggleExpand(id)}
        style={styles.card}
      >
        <View style={styles.cardRow}>
          <View style={{ flex: 1 }}>
            <Text
              style={styles.cardTitle}
              numberOfLines={3}
              ellipsizeMode="tail"
            >
              {desc}
            </Text>
          </View>
        </View>

        {expanded && (
          <View style={styles.cardExpanded}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Unit Price</Text>
              <Text style={styles.detailValue}>
                ₹ {formatNumber(item.actual_selling_price)}
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Quantity</Text>
              <Text style={styles.detailValue}>{item.quantity}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Unit Price with Tax</Text>
              <Text style={styles.detailValue}>
                ₹ {formatNumber(unitWithTax)}
              </Text>
            </View>

            {isLocal ? (
              <>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>SGST</Text>
                  <Text style={styles.detailValue}>
                    ₹ {formatNumber(item.unit_sgst_value * item.quantity)} @
                    {item.tax_code / 2}%
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>CGST</Text>
                  <Text style={styles.detailValue}>
                    ₹ {formatNumber(item.unit_cgst_value * item.quantity)} @
                    {item.tax_code / 2}%
                  </Text>
                </View>
              </>
            ) : (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>IGST</Text>
                <Text style={styles.detailValue}>
                  ₹ {formatNumber(item.unit_tax_value * item.quantity)} @
                  {item.tax_code}%
                </Text>
              </View>
            )}

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Net Price</Text>
              <Text style={styles.detailValue}>
                ₹ {formatNumber(item.net_actual_selling_price)}
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Total Price</Text>
              <Text style={styles.detailValue}>
                ₹ {formatNumber(totalPrice)}
              </Text>
            </View>

            <View style={styles.cardActions}>
              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => openEditModal(item)}
              >
                <Text style={styles.actionText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionBtn, styles.deleteBtn]}
                // onPress={() => onDeleteItem(item)}
                onPress={() => handleDelete(item)}
              >
                <Text style={[styles.actionText, styles.deleteText]}>
                  Delete
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  // TABLE renderer (unchanged)
  const renderTableRow = ({ item, index }) => {
    const desc = itemDescription(item);
    const unitWithTax = item.price_with_tax ?? item.unit_value ?? '-';
    const unit = item.unit_value ?? '-';
    const total =
      item.totalPrice ??
      (item.quantity && unitWithTax
        ? (Number(unitWithTax) * Number(item.quantity)).toFixed(2)
        : '-');

    return (
      <View style={styles.row}>
        <View style={[styles.cell, styles.snCol]}>
          <Text style={styles.cellText}>{index + 1}</Text>
        </View>
        <View style={[styles.cell, styles.descCol]}>
          <Text style={styles.cellText} numberOfLines={2} ellipsizeMode="tail">
            {desc}
          </Text>
        </View>
        <View style={[styles.cell, styles.col]}>
          <Text style={styles.cellText}>₹ {formatNumber(unit)}</Text>
        </View>
        <View style={[styles.cell, styles.qtyCol]}>
          <Text style={styles.cellText}>{item.quantity ?? '-'}</Text>
        </View>
        <View style={[styles.cell, styles.col]}>
          <Text style={styles.cellText}>
            {item.tax ?? item.tax_code ?? '0'}%
          </Text>
        </View>
        <View style={[styles.cell, styles.col]}>
          <Text style={styles.cellText}>₹ {formatNumber(unitWithTax)}</Text>
        </View>
        <View style={[styles.cell, styles.col]}>
          <Text style={styles.cellText}>₹ {formatNumber(total)}</Text>
        </View>
        <View style={[styles.cell, styles.actionCol]}>
          <TouchableOpacity
            style={styles.smallBtn}
            onPress={() => {
              setModalVisible(true);
            }}
          >
            <Text style={styles.smallBtnText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.smallBtn, styles.smallDelete]}
            onPress={() => handleDelete(item)}
          >
            <Text style={[styles.smallBtnText, styles.smallDeleteText]}>
              Delete
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  // If no items
  if (!items || items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No items added.</Text>
      </View>
    );
  }

  // CARD mode: fixed height list + footer below
  if (isCardMode) {
    return (
      <View style={styles.wrapper}>
        {/* Fixed height list container */}
        <View style={[styles.listContainer, { height: computedListHeight }]}>
          <FlatList
            ref={listRef}
            // data={items}
            data={localItems}
            keyExtractor={(it, idx) => it.quotation_item_id ?? String(idx)}
            renderItem={renderCardItem}
            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
            contentContainerStyle={{ paddingBottom: FOOTER_EXTRA }}
            showsVerticalScrollIndicator={true}
          />
        </View>

        {/* Footer remains separate below the list */}
        <View style={styles.footer}>
          {/* <Text style={styles.amountWords}>
            <Text style={{ fontWeight: '700' }}>Amount in Words: </Text>
            {amountWords || '—'}
          </Text> */}

          <View style={styles.totalsRow}>
            <View style={{ flexDirection: 'column', alignItems: 'center' }}>
              <Text style={styles.totalsLabel}>
                {isLocal ? 'SGST/CGST' : 'IGST'}:
              </Text>
              <Text style={styles.totalsValue}>
                ₹ {formatNumber(localTotals.igst)}
              </Text>
            </View>
            <View style={{ flexDirection: 'column', alignItems: 'center' }}>
              <Text style={[styles.totalsLabel, { marginLeft: 12 }]}>Net:</Text>
              <Text style={styles.totalsValue}>
                ₹ {formatNumber(localTotals.netPrice)}
              </Text>
            </View>
            <View style={{ flexDirection: 'column', alignItems: 'center' }}>
              <Text style={[styles.totalsLabel, { marginLeft: 12 }]}>
                Total:
              </Text>
              <Text style={styles.totalsValue}>
                ₹ {formatNumber(localTotals.totalPrice)}
              </Text>
            </View>
          </View>
        </View>

        <EditQuotationItemModal
          visible={modalVisible}
          onClose={() => {
            setModalVisible(false);
            setSelectedItem(null); // clear selection on close
          }}
          quotationItemId={selectedItem?.quotation_item_id}
          initialValues={{
            price: selectedItem?.actual_selling_price ?? '',
            priceWithTax: selectedItem?.price_with_tax ?? '',
            quantity: selectedItem?.quantity ?? '',
          }}
          onUpdated={handleUpdated}
        />
      </View>
    );
  }

  // TABLE mode: fixed height table area + footer below
  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>Quotation Items</Text>

      <View style={[styles.listContainer, { height: computedListHeight }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator>
          <View style={styles.table}>
            {TableHeader}

            <FlatList
              ref={listRef}
              // data={items}
              data={localItems}
              keyExtractor={(it, idx) => it.quotation_item_id ?? String(idx)}
              renderItem={renderTableRow}
              ItemSeparatorComponent={() => <View style={{ height: 1 }} />}
              style={{ width: Math.max(900, screenWidth) }}
              contentContainerStyle={{ paddingBottom: FOOTER_EXTRA }}
            />
          </View>
        </ScrollView>
      </View>

      <View style={styles.footer}>
        {/* <Text style={styles.amountWords}>
          <Text style={{ fontWeight: '700' }}>Amount in Words: </Text>
          {amountWords || '—'}
        </Text> */}
        <View style={styles.totalsRow}>
          <View style={{ flexDirection: 'column', alignItems: 'center' }}>
            <Text style={styles.totalsLabel}>
              {isLocal ? 'SGST/CGST' : 'IGST'}:
            </Text>
            <Text style={styles.totalsValue}>
              ₹ {formatNumber(localTotals.igst)}
            </Text>
          </View>
          <View style={{ flexDirection: 'column', alignItems: 'center' }}>
            <Text style={[styles.totalsLabel, { marginLeft: 12 }]}>Net:</Text>
            <Text style={styles.totalsValue}>
              ₹ {formatNumber(localTotals.netPrice)}
            </Text>
          </View>
          <View style={{ flexDirection: 'column', alignItems: 'center' }}>
            <Text style={[styles.totalsLabel, { marginLeft: 12 }]}>Total:</Text>
            <Text style={styles.totalsValue}>
              ₹ {formatNumber(localTotals.totalPrice)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

/* ---------------------------
   Styles
   --------------------------- */

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#fff',
    width: '100%',
  },

  // list container gets fixed height (passed via style)
  listContainer: {
    flex: 1,
    width: '100%',
  },

  title: { fontSize: 18, fontWeight: '700', marginBottom: 8 },

  card: {
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#fff',
    marginBottom: 6,
  },
  cardRow: { flexDirection: 'row', alignItems: 'center' },
  cardTitle: { fontSize: 14, fontWeight: '700', color: '#222' },
  cardDesc: { fontSize: 12, color: '#555', marginTop: 6 },
  cardRight: {
    width: 110,
    alignItems: 'flex-end',
    marginLeft: 12,
  },
  cardPrice: { fontSize: 13, fontWeight: '700' },
  cardMeta: { fontSize: 12, color: '#666' },
  cardTotal: { fontSize: 13, fontWeight: '700', marginTop: 6 },

  cardExpanded: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 10,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  detailLabel: { color: '#666', fontSize: 12 },
  detailValue: { color: '#222', fontSize: 12, fontWeight: '600' },

  cardActions: { flexDirection: 'row', marginTop: 8 },
  actionBtn: {
    backgroundColor: '#e9f2ff',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    marginRight: 8,
  },
  actionText: { color: '#1a6ed8', fontWeight: '600' },
  deleteBtn: { backgroundColor: '#fff1f1' },
  deleteText: { color: '#d64444' },

  table: {
    minWidth: 900,
    borderRadius: 6,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e6e6e6',
    overflow: Platform.OS === 'web' ? 'visible' : 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  headerRow: { backgroundColor: '#f7f7f7' },

  cell: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  cellText: { fontSize: 13, color: '#222' },

  headerText: { fontWeight: '700', fontSize: 13, textAlign: 'center' },

  snCol: { width: 48, alignItems: 'center' },
  descCol: { minWidth: 360, flex: 3, paddingHorizontal: 10 },
  col: { width: 120, alignItems: 'center' },
  qtyCol: { width: 80, alignItems: 'center' },
  actionCol: { width: 150, alignItems: 'center', justifyContent: 'center' },

  smallBtn: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 6,
    backgroundColor: '#e9f2ff',
    marginRight: 6,
  },
  smallBtnText: { color: '#1a6ed8', fontWeight: '600' },
  smallDelete: { backgroundColor: '#fff1f1' },
  smallDeleteText: { color: '#d64444' },

  // Footer totals
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    padding: 12,
    backgroundColor: '#fff',
  },
  amountWords: { fontSize: 14, marginBottom: 8 },
  totalsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  totalsLabel: { fontSize: 14, color: '#666' },
  totalsValue: { fontSize: 14, fontWeight: '700', marginLeft: 0 },

  emptyContainer: { padding: 20, alignItems: 'center' },
  emptyText: { color: '#999' },
});

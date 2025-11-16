// components/SearchPIModal.jsx
import React, { useEffect, useState, useCallback } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { searchProformaInvoice } from '../../utils/api'; // adjust path as needed
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const MIN_QUERY_LENGTH = 3;
const DEBOUNCE_MS = 400;

const SearchPIModal = ({ visible, onClose }) => {
  const navigation = useNavigation();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [fetching, setFetching] = useState(false);
  const [noResults, setNoResults] = useState(false);

  // debounce input
  useEffect(() => {
    setNoResults(false);
    const q = query?.trim?.() ?? '';
    if (q.length < MIN_QUERY_LENGTH) {
      setResults([]);
      setFetching(false);
      return;
    }

    let mounted = true;
    setFetching(true);
    const t = setTimeout(async () => {
      try {
        const resp = await searchProformaInvoice(q);
        // your api helper returns response.data shape - be defensive
        const data =
          (resp && resp.data && Array.isArray(resp.data) && resp.data) ||
          (Array.isArray(resp) && resp) ||
          [];
        if (!mounted) return;
        setResults(data);
        setNoResults(Array.isArray(data) && data.length === 0);
      } catch (err) {
        console.warn('searchProformaInvoice error', err);
        if (!mounted) return;
        setResults([]);
        setNoResults(true);
      } finally {
        if (mounted) setFetching(false);
      }
    }, DEBOUNCE_MS);

    return () => {
      mounted = false;
      clearTimeout(t);
    };
  }, [query]);

  const handleSelect = item => {
    onClose?.();
    navigation.navigate('AddDeliveryChallan', {
      pi_id: item?.pi_id ?? item?.id,
      pi_no: item?.pi_no,
    });
    // Reset local state
    setQuery('');
    setResults([]);
    setNoResults(false);
  };

  const renderResult = ({ item }) => {
    return (
      <TouchableOpacity
        style={styles.resultRow}
        onPress={() => handleSelect(item)}
        activeOpacity={0.7}
      >
        <Text style={styles.resultText}>{item.pi_no ?? item.pi_id ?? '—'}</Text>
        <MaterialIcons name="chevron-right" size={20} color="#666" />
      </TouchableOpacity>
    );
  };

  const handleClose = () => {
    setQuery('');
    setResults([]);
    setNoResults(false);
    onClose?.();
  };

  return (
    <Modal
      visible={!!visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.container}
        >
          <View style={styles.backdrop} />

          <View style={styles.modal}>
            <View style={styles.header}>
              <Text style={styles.title}>Search Proforma Invoice</Text>
              <TouchableOpacity onPress={handleClose}>
                <MaterialIcons name="close" size={22} color="#333" />
              </TouchableOpacity>
            </View>

            <View style={styles.body}>
              <Text style={styles.label}>Enter Proforma Invoice Number</Text>
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search..."
                placeholderTextColor="#999"
                style={styles.input}
                autoFocus
                returnKeyType="search"
              />

              {fetching ? (
                <View style={styles.center}>
                  <ActivityIndicator size="small" />
                </View>
              ) : (
                <>
                  {results.length > 0 ? (
                    <FlatList
                      data={results}
                      keyExtractor={(it, idx) =>
                        String(it.pi_id ?? it.id ?? it.pi_no ?? idx)
                      }
                      renderItem={renderResult}
                      keyboardShouldPersistTaps="handled"
                      style={styles.resultsList}
                    />
                  ) : query.trim().length >= MIN_QUERY_LENGTH ? (
                    <View style={styles.noResults}>
                      <Text style={styles.noResultsText}>
                        No results found.
                      </Text>
                    </View>
                  ) : null}
                </>
              )}
            </View>

            <View style={styles.footer}>
              <TouchableOpacity style={styles.closeBtn} onPress={handleClose}>
                <Text style={styles.closeBtnText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
};

export default SearchPIModal;

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  modal: {
    width: '90%',
    maxWidth: 680,
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 10,
  },
  header: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 16, fontWeight: '700', color: '#222' },
  body: { padding: 14 },
  label: { marginBottom: 6, color: '#333', fontWeight: '600' },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  center: { alignItems: 'center', paddingVertical: 12 },
  resultsList: { maxHeight: 260 },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 6,
    borderBottomWidth: 1,
    borderColor: '#f0f0f0',
  },
  resultText: { fontSize: 15, color: '#222' },
  noResults: { paddingVertical: 12, alignItems: 'center' },
  noResultsText: { color: '#666' },
  footer: {
    padding: 12,
    borderTopWidth: 1,
    borderColor: '#eee',
    alignItems: 'flex-end',
  },
  closeBtn: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 6,
  },
  closeBtnText: { color: '#333', fontWeight: '700' },
});

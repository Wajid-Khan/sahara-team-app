// FilterModalPI.jsx
import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useState,
} from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  SafeAreaView,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const FilterModalPI = forwardRef(
  ({ initialValues = {}, onApply, onClear }, ref) => {
    const [visible, setVisible] = useState(false);
    const [filter, setFilter] = useState({
      pi_no: initialValues.pi_no ?? '',
      client_id: initialValues.client_id ?? '',
      employee_id: initialValues.employee_id ?? '',
      pageSize: initialValues.pageSize ?? 10,
    });

    useEffect(() => {
      setFilter({
        pi_no: initialValues.pi_no ?? '',
        client_id: initialValues.client_id ?? '',
        employee_id: initialValues.employee_id ?? '',
        pageSize: initialValues.pageSize ?? 10,
      });
    }, [initialValues]);

    useImperativeHandle(ref, () => ({
      open: () => setVisible(true),
      close: () => setVisible(false),
    }));

    const handleApply = () => {
      if (typeof onApply === 'function') {
        onApply({
          pi_no: filter.pi_no || undefined,
          client_id: filter.client_id || undefined,
          employee_id: filter.employee_id || undefined,
          pageSize: filter.pageSize,
        });
      }
      setVisible(false);
    };

    const handleReset = () => {
      setFilter({ pi_no: '', client_id: '', employee_id: '', pageSize: 10 });
      if (typeof onClear === 'function') onClear();
      setVisible(false);
    };

    const pageSizes = [5, 10, 25];

    return (
      <Modal
        visible={visible}
        animationType="slide"
        transparent
        onRequestClose={() => setVisible(false)}
      >
        <SafeAreaView style={styles.safe}>
          <TouchableWithoutFeedback onPress={() => setVisible(false)}>
            <View style={styles.backdrop} />
          </TouchableWithoutFeedback>

          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.wrapper}
          >
            <View style={styles.sheet}>
              <View style={styles.filterHeader}>
                <Text style={styles.heading}>Filters</Text>
                <TouchableOpacity onPress={() => setVisible(false)}>
                  <MaterialIcons name="cancel" size={24} />
                </TouchableOpacity>
              </View>

              <View style={{ marginTop: 10 }}>
                <Text style={styles.label}>PI No</Text>
                <TextInput
                  style={styles.input}
                  placeholder="PI No"
                  value={filter.pi_no}
                  onChangeText={text =>
                    setFilter(prev => ({ ...prev, pi_no: text }))
                  }
                  placeholderTextColor="#666"
                  returnKeyType="done"
                />
              </View>

              <View style={{ marginTop: 10 }}>
                <Text style={styles.label}>Clients</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Client UUID"
                  value={filter.client_id}
                  onChangeText={text =>
                    setFilter(prev => ({ ...prev, client_id: text }))
                  }
                  placeholderTextColor="#666"
                  returnKeyType="done"
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
                  <Text style={{ color: '#000', fontWeight: '700' }}>
                    Reset
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.applyBtn} onPress={handleApply}>
                  <Text style={{ color: '#fff', fontWeight: '700' }}>
                    Apply
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>
    );
  },
);

export default FilterModalPI;

const styles = StyleSheet.create({
  safe: { flex: 1 },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  wrapper: {
    // justifyContent: 'flex-end',
    flex: 1,
    backgroundColor: '#fff',
    // paddingVertical: 50,
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    padding: 18,
    // maxHeight: '80%',
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heading: { fontSize: 18, fontWeight: '700', color: '#333' },
  label: { fontSize: 14, marginBottom: 6, color: '#333', fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 6,
    fontSize: 15,
    color: '#333',
    backgroundColor: '#fff',
  },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 8,
    backgroundColor: '#fff',
  },
  chipActive: { backgroundColor: '#395fcf', borderColor: '#395fcf' },
  chipText: { color: '#333', fontWeight: '600' },
  chipTextActive: { color: '#fff', fontWeight: '700' },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  resetBtn: {
    backgroundColor: '#eee',
    padding: 12,
    borderRadius: 6,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
  },
  applyBtn: {
    backgroundColor: '#395fcf',
    padding: 12,
    borderRadius: 6,
    flex: 1,
    marginLeft: 10,
    alignItems: 'center',
  },
});

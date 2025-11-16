// AuthorizeModal.jsx
import React, { useContext, useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import moment from 'moment';
import { AuthContext } from '../../../AuthContext'; // adapt path
import { updateAuthorization } from '../../utils/api'; // adapt path
import Toast from 'react-native-toast-message'; // or your Toast
import { Alert } from 'react-native';

export default function AuthorizeModal({ visible, onClose, pi_id, onSuccess }) {
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    authorizer_name: `${user?.user?.first_name ?? ''} ${
      user?.user?.last_name ?? ''
    }`.trim(),
    authorized_by: user?.user?.employee_id ?? user?.employee_id ?? null,
    updated_by: user?.user?.employee_id ?? user?.employee_id ?? null,
    authorize_date: moment().format('YYYY-MM-DD'),
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // keep authorizer values current if user/context changes
    setFormData(f => ({
      ...f,
      authorizer_name: `${user?.user?.first_name ?? ''} ${
        user?.user?.last_name ?? ''
      }`.trim(),
      authorized_by: user?.user?.employee_id ?? user?.employee_id ?? null,
      updated_by: user?.user?.employee_id ?? user?.employee_id ?? null,
    }));
  }, [user, visible]);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      const payload = {
        authorizer_name: formData.authorizer_name,
        authorized_by: formData.authorized_by,
        updated_by: formData.updated_by,
        authorize_date: formData.authorize_date,
      };

      const resp = await updateAuthorization(pi_id, payload);
      const ok = resp?.success ?? false;
      const message = resp?.message ?? 'Authorization completed';

      if (ok) {
        Alert.alert('Success', message, [
          {
            text: 'OK',
            onPress: async () => {
              if (typeof onSuccess === 'function') await onSuccess();
              onClose?.();
            },
          },
        ]);
      } else {
        Alert.alert('Failed', message, [
          { text: 'OK', onPress: () => onClose?.() },
        ]);
      }
    } catch (err) {
      console.warn('updateAuthorization error', err);
      const msg =
        err?.response?.data?.message ??
        err?.message ??
        'Something went wrong. Please try again.';
      Alert.alert('Error', msg, [{ text: 'OK', onPress: () => onClose?.() }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <SafeAreaView style={styles.safe}>
        <View style={styles.backdrop}>
          <View style={styles.sheet}>
            <Text style={styles.title}>Authorization</Text>

            <View style={styles.row}>
              <Text style={styles.label}>Authorized By</Text>
              <Text style={styles.value}>
                {formData.authorizer_name || '—'}
              </Text>
            </View>

            <View style={styles.row}>
              <Text style={styles.label}>Authorize Date</Text>
              <Text style={styles.value}>{formData.authorize_date}</Text>
            </View>

            {loading && (
              <View style={{ marginVertical: 8 }}>
                <ActivityIndicator size="small" />
              </View>
            )}

            <View style={styles.buttons}>
              <TouchableOpacity
                style={[styles.btn, styles.cancelBtn]}
                onPress={() => onClose?.()}
                disabled={loading}
              >
                <Text style={styles.cancelText}>Close</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.btn, styles.confirmBtn]}
                onPress={handleConfirm}
                disabled={loading}
              >
                <Text style={styles.confirmText}>
                  {loading ? 'Please wait...' : 'Confirm'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 16,
  },
  sheet: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 18,
  },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  row: { marginBottom: 12 },
  label: { fontSize: 13, color: '#666', marginBottom: 6 },
  value: { fontSize: 15, color: '#111', fontWeight: '600' },
  buttons: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 8 },
  btn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 6,
    marginLeft: 8,
  },
  cancelBtn: { backgroundColor: '#eee' },
  cancelText: { color: '#111', fontWeight: '600' },
  confirmBtn: { backgroundColor: '#28a745' },
  confirmText: { color: '#fff', fontWeight: '700' },
});

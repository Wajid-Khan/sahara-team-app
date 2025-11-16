// EditQuotationItemModal.jsx
import React, { useContext, useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  updateQuotationItemByQuotationItemId,
  updateQuotationItemByUnitPrice,
} from '../../utils/api';
import { AuthContext } from '../../../AuthContext';

export default function EditQuotationItemModal({
  visible,
  onClose,
  quotationItemId,
  initialValues = {},
  onUpdated,
}) {
  const [price, setPrice] = useState(
    initialValues.price ? String(initialValues.price) : '',
  );
  const [priceWithTax, setPriceWithTax] = useState(
    initialValues.priceWithTax ? String(initialValues.priceWithTax) : '',
  );
  const [quantity, setQuantity] = useState(
    initialValues.quantity !== undefined ? String(initialValues.quantity) : '',
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [priceError, setPriceError] = useState('');
  const [priceWithTaxError, setPriceWithTaxError] = useState('');
  const [quantityError, setQuantityError] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (visible) {
      setPriceWithTax(
        initialValues.priceWithTax !== undefined &&
          initialValues.priceWithTax !== null
          ? String(initialValues.priceWithTax)
          : '',
      );
      setPrice(
        initialValues.price !== undefined && initialValues.price !== null
          ? String(initialValues.price)
          : '',
      );
      setQuantity(
        initialValues.quantity !== undefined && initialValues.quantity !== null
          ? String(initialValues.quantity)
          : '',
      );
      setPriceError('');
      setPriceWithTaxError('');
      setQuantityError('');
    }
  }, [visible, initialValues]);

  const validate = () => {
    let valid = true;

    // reset all errors
    setPriceError('');
    setPriceWithTaxError('');
    setQuantityError('');

    const p = Number(price);
    if (price === '' || Number.isNaN(p) || p < 0) {
      setPriceError('Enter a valid price.');
      valid = false;
    }

    const pwt = Number(priceWithTax);
    if (priceWithTax === '' || Number.isNaN(pwt) || pwt < 0) {
      setPriceWithTaxError('Enter a valid price with tax.');
      valid = false;
    }

    const q = Number(quantity);
    if (quantity === '' || Number.isNaN(q) || !Number.isInteger(q) || q < 0) {
      setQuantityError('Enter a valid integer quantity.');
      valid = false;
    }

    return valid;
  };

  // inside component:
  const handleUpdate = async () => {
    // clear previous errors
    setPriceError('');
    setPriceWithTaxError('');
    setQuantityError('');
    setError('');

    if (!validate()) return;

    // normalize values
    const newPrice = Number(price); // unit price
    const newPriceWithTax = Number(priceWithTax); // price with tax
    const newQuantity = Number(quantity);

    const oldPrice = Number(initialValues.price ?? 0);
    const oldPriceWithTax = Number(initialValues.priceWithTax ?? 0);
    const oldQuantity = Number(initialValues.quantity ?? 0);

    // determine what changed
    const unitPriceChanged =
      !Object.is(newPrice, oldPrice) && !Number.isNaN(newPrice);
    const priceWithTaxChanged =
      !Object.is(newPriceWithTax, oldPriceWithTax) &&
      !Number.isNaN(newPriceWithTax);
    const quantityChanged =
      !Object.is(newQuantity, oldQuantity) && !Number.isNaN(newQuantity);

    // Build payloads accordingly
    const basePayload = {
      quantity: newQuantity,
      created_by: user?.user?.employee_id ?? '',
    };

    setLoading(true);

    try {
      let result = null;

      // Prioritise unit price API if unit price changed.
      // Otherwise use the 'updateQuotationItemByQuotationItemId' (which accepts price_with_tax).
      if (unitPriceChanged) {
        const payload = {
          ...basePayload,
          price: Number(newPrice).toFixed(2), // unit price
        };
        result = await updateQuotationItemByUnitPrice(quotationItemId, payload);
      } else {
        // priceWithTaxChanged or quantityChanged or both OR no explicit unit price change
        const payload = {
          ...basePayload,
          price: Number(newPriceWithTax).toFixed(2), // price-with-tax expected by this endpoint
        };
        result = await updateQuotationItemByQuotationItemId(
          quotationItemId,
          payload,
        );
      }
      Alert.alert('Success', result?.message || 'Item added to quotation');
      // Notify parent & close
      if (onUpdated) {
        try {
          onUpdated(result);
        } catch (e) {
          console.warn('onUpdated callback error', e);
        }
      }
      onClose();
    } catch (err) {
      console.warn('updateQuotationItem error', err);
      const message =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        'Failed to update item';
      setError(String(message));
    } finally {
      setLoading(false);
    }
  };

  // const handleUpdate = async () => {
  //   setPriceError('');
  //   setPriceWithTaxError('');
  //   setQuantityError('');
  //   setError('');
  //   if (!validate()) return;

  //   // Format payload
  //   const payload = {
  //     price: Number(price).toFixed(2),
  //     quantity: Number(quantity),
  //     created_by: user.user.employee_id,
  //   };

  //   setLoading(true);
  //   try {
  //     const result = await updateQuotationItemByQuotationItemId(
  //       quotationItemId,
  //       payload,
  //     );

  //     // notify parent
  //     if (onUpdated) onUpdated(result);
  //     onClose();
  //   } catch (err) {
  //     console.warn('updateQuotationItem error', err);
  //     const message =
  //       err?.response?.data?.message ||
  //       err?.response?.data?.error ||
  //       err?.message ||
  //       'Failed to update item';
  //     setError(message.toString());
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleCloseModal = () => {
    setPriceError('');
    setPriceWithTaxError('');
    setQuantityError('');
    setError('');
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.overlay}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.container}
        >
          <View style={styles.sheet}>
            <Text style={styles.title}>Edit Quotation Item</Text>

            <Text style={styles.label}>Price with Tax</Text>
            <TextInput
              value={priceWithTax}
              onChangeText={text => setPriceWithTax(text)}
              style={styles.input}
              placeholder="Price with tax (e.g. 178.50)"
              keyboardType="numeric"
              editable={!loading}
            />
            {priceWithTaxError ? (
              <Text style={styles.error}>{priceWithTaxError}</Text>
            ) : null}

            <Text style={styles.label}>Price</Text>
            <TextInput
              value={price}
              onChangeText={text => setPrice(text)}
              style={styles.input}
              placeholder="150.00"
              keyboardType="numeric"
              editable={!loading}
            />
            {priceError ? <Text style={styles.error}>{priceError}</Text> : null}

            <Text style={styles.label}>Quantity</Text>
            <TextInput
              value={quantity}
              onChangeText={text => setQuantity(text)}
              style={styles.input}
              placeholder="15"
              keyboardType="numeric"
              editable={!loading}
            />
            {quantityError ? (
              <Text style={styles.error}>{quantityError}</Text>
            ) : null}
            {error ? <Text style={styles.error}>{error}</Text> : null}

            <View style={styles.buttonsRow}>
              <TouchableOpacity
                style={[styles.btn, styles.cancelBtn]}
                onPress={handleCloseModal}
                disabled={loading}
              >
                <Text style={styles.btnText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.btn, styles.saveBtn]}
                onPress={handleUpdate}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator />
                ) : (
                  <Text style={[styles.btnText, { color: '#fff' }]}>
                    Update
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  sheet: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    elevation: 6,
  },
  title: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  label: { marginTop: 10, marginBottom: 6, color: '#333' },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 6,
  },
  error: { color: 'red', marginTop: 8 },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 16,
    gap: 8,
  },
  btn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 6,
    minWidth: 90,
    alignItems: 'center',
  },
  cancelBtn: {
    backgroundColor: '#f3f3f3',
    marginRight: 8,
  },
  saveBtn: {
    backgroundColor: '#007bff',
  },
  btnText: {
    color: '#333',
    fontWeight: '600',
  },
});

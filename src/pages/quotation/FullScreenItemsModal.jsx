// FullScreenItemsModal.js
import React, { useEffect, useRef } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import QuotationItemsResponsive from './QuotationItemsResponsive'; // your list component
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function FullScreenItemsModal({
  visible,
  slideAnim, // Animated.Value controlled by parent (optional)
  onRequestClose,
  items,
  totals,
  amountInWords,
  isLocal,
  initialFocusItem = null, // optional item to scroll to
}) {
  const insets = useSafeAreaInsets
    ? useSafeAreaInsets()
    : { top: 0, bottom: 0 };
  const localAnim = useRef(slideAnim ?? new Animated.Value(0)).current;

  // If parent didn't pass slideAnim, we animate here
  useEffect(() => {
    if (!slideAnim) {
      if (visible) {
        localAnim.setValue(0);
        Animated.timing(localAnim, {
          toValue: 1,
          duration: 300,
          easing: Animated.Easing
            ? Animated.Easing.out(Animated.Easing.cubic)
            : Easing.out(Easing.cubic),
          useNativeDriver: true,
        }).start();
      } else {
        Animated.timing(localAnim, {
          toValue: 0,
          duration: 260,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }).start();
      }
    }
  }, [visible]);

  // translateY: 100% -> 0
  const translateY = localAnim.interpolate
    ? localAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [Platform.OS === 'ios' ? 100 + insets.bottom : 100, 0],
      })
    : localAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [100, 0],
      });

  return (
    <Modal
      visible={visible}
      animationType="none" // we use custom animated view
      transparent
      statusBarTranslucent
      onRequestClose={onRequestClose}
    >
      {/* Backdrop */}
      <TouchableOpacity
        style={styles.backdrop}
        activeOpacity={1}
        onPress={onRequestClose}
      />

      <Animated.View
        style={[
          styles.modalContainer,
          {
            transform: [
              {
                translateY: slideAnim
                  ? slideAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [300, 0],
                    })
                  : translateY,
              },
            ],
            paddingBottom: insets.bottom,
          },
        ]}
      >
        <View style={styles.modalHeader}>
          <TouchableOpacity onPress={onRequestClose} style={styles.closeBtn}>
            <Icon name="keyboard-arrow-down" size={28} color="#333" />
          </TouchableOpacity>
          <Text style={styles.modalTitle}>Quotation Items</Text>
          <View style={{ width: 36 }} /> {/* spacer for right side */}
        </View>

        <View style={styles.modalBody}>
          <QuotationItemsResponsive
            items={items}
            totals={totals}
            amountInWords={amountInWords}
            isLocal={isLocal}
            // when user expands inside the list, you can keep them inside modal
            // optionally pass a prop to QuotationItemsResponsive to auto-expand initialFocusItem
            initialFocusItem={initialFocusItem}
            // if QuotationItemsResponsive accepts a listRef, give it to parent for scroll
          />
        </View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  modalContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    maxHeight: '95%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    overflow: 'hidden',
  },
  modalHeader: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
    justifyContent: 'space-between',
  },
  closeBtn: { width: 36, alignItems: 'flex-start' },
  modalTitle: { fontSize: 16, fontWeight: '700' },
  modalBody: { flex: 1, minHeight: 300 },
});

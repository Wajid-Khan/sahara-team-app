import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { theme, whiteBackground } from '../../../theme';
import { useNavigation } from '@react-navigation/native';
import formatCurrency from '../../utils/formatCurrency';

const ThreeColumnLayout = ({ name, value, customStyle = null }) => (
  <View style={styles.newRow}>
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

const ProformaList = ({ item, index }) => {
  const navigation = useNavigation();

  const viewDetailHandler = item => {
    navigation.navigate('EditProformaInvoive', {
      pi_id: item?.pi_id,
      pi_no: item?.pi_no,
      item: item,
      redirect: '',
    });
  };

  if (!item) return null;

  return (
    <View style={styles.card} key={item?.pi_id}>
      <View style={styles.indexContainer}>
        <Text style={styles.indexText}>#{index + 1}</Text>
      </View>

      <ThreeColumnLayout name="PI No" value={item?.pi_no} />
      <View style={styles.hr} />
      <ThreeColumnLayout
        name="Company"
        value={item?.company_name?.toUpperCase()}
      />
      <View style={styles.hr} />
      <ThreeColumnLayout
        name="Branch"
        value={item?.branch_name?.toUpperCase()}
      />
      <View style={styles.hr} />
      <View
        style={{
          borderRadius: 10,
          overflow: 'hidden',
          backgroundColor: 'lightblue',
          padding: 8,
        }}
      >
        <ThreeColumnLayout
          name="Item count"
          value={item?.items_count}
          customContainerStyle={{ padding: 20 }}
        />
        <View style={styles.hr2} />
        <ThreeColumnLayout
          name="Grand Total"
          value={formatCurrency(item?.grand_total)}
          customContainerStyle={{ padding: 20 }}
        />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => viewDetailHandler(item)}
      >
        <Text style={styles.buttonText}>View Details</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: whiteBackground,
    borderRadius: 8,
    padding: 16,
    marginTop: 8,
    marginBottom: 8,
    marginHorizontal: 16,
    elevation: 4,
  },
  hr: { height: 1, backgroundColor: '#ddd', marginVertical: 4 },
  hr2: { height: 1, backgroundColor: '#aaa', marginVertical: 4 },
  key: {
    marginRight: 5,
    textTransform: 'capitalize',
    flex: 1,
    fontSize: 14,
    color: '#000',
    letterSpacing: theme.other.letterSpacing,
  },
  value: {
    flex: 2,
    color: '#000',
    fontSize: 14,
    letterSpacing: theme.other.letterSpacing,
  },
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: 8,
    padding: 5,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontFamily: theme.fontFamily.bold,
  },
  newRow: { flexDirection: 'row', width: '100%', paddingVertical: 0 },
  column40: { width: '29%', justifyContent: 'center' },
  column05: {
    width: '1%',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  column55: { width: '70%', justifyContent: 'center' },
  indexContainer: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  indexText: { fontSize: 12, fontWeight: 'bold', color: '#666' },
  divider: {
    backgroundColor: '#999',
    height: 1,
  },
});

export default ProformaList;

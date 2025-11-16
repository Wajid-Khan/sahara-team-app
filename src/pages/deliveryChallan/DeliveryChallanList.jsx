import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import ThreeColumnLayout from '../../components/ThreeColumnLayout';
import moment from 'moment';

const DeliveryChallanList = ({ item, index, navigation }) => {
  const viewDetailHandler = item => {
    navigation.navigate('DeliveryChallanView', {
      dc_id: item?.dc_id,
      item: item,
    });
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => viewDetailHandler(item)}
    >
      <View style={styles.indexContainer}>
        <Text style={styles.indexText}>#{index + 1}</Text>
      </View>
      <ThreeColumnLayout name="DC No" value={item?.dc_no} />
      <View style={styles.divider} />
      <ThreeColumnLayout
        name="DC Date"
        value={moment(item?.dc_date).format('DD-MM-YYYY')}
      />
      <View style={styles.divider} />
      <ThreeColumnLayout name="Item Count" value={item?.items_count} />
      <View style={styles.divider} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 8,
    padding: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  indexContainer: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  indexText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#666',
  },
  divider: {
    backgroundColor: '#e6e6e6',
    height: 1,
  },
});

export default DeliveryChallanList;

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import ThreeColumnLayout from '../../components/ThreeColumnLayout';

const TaskList = ({ item, index, navigation }) => {
  const viewDetailHandler = item => {
    navigation.navigate('EditTask', {
      task_id: item?.task_id,
    });
  };

  // Priority badge color mapping
  const getPriorityColor = priority => {
    switch (priority?.toLowerCase()) {
      case 'high':
        return '#dc3545'; // danger - red
      case 'medium':
        return '#ffc107'; // warning - orange
      case 'low':
        return '#395fcf'; // primary - blue
      default:
        return '#6c757d'; // default - gray
    }
  };

  // Status color mapping
  const getStatusColor = status => {
    switch (status?.toLowerCase()) {
      case 'new':
        return '#395fcf'; // primary - blue
      case 'completed':
        return '#28a745'; // success - green
      default:
        return '#6c757d'; // default - gray
    }
  };

  // Priority badge component
  const PriorityBadge = ({ priority }) => (
    <View
      style={[styles.badge, { backgroundColor: getPriorityColor(priority) }]}
    >
      <Text style={styles.badgeText}>{priority}</Text>
    </View>
  );

  // Status badge component
  const StatusBadge = ({ status }) => (
    <View style={[styles.badge, { backgroundColor: getStatusColor(status) }]}>
      <Text style={styles.badgeText}>{status}</Text>
    </View>
  );

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => viewDetailHandler(item)}
    >
      <View style={styles.indexContainer}>
        <Text style={styles.indexText}>#{index + 1}</Text>
      </View>
      <ThreeColumnLayout name="Task No" value={item?.task_no} />
      <View style={styles.divider} />
      <ThreeColumnLayout name="Task Title" value={item?.task_title} />
      <View style={styles.divider} />
      <ThreeColumnLayout name="Start Date" value={item?.task_start_date} />
      <View style={styles.divider} />
      <ThreeColumnLayout name="End Date" value={item?.task_end_date} />
      <View style={styles.divider} />

      <ThreeColumnLayout
        name="Priority"
        value={item?.task_priority}
        priority={item?.task_priority}
      />
      <View style={styles.divider} />
      <ThreeColumnLayout
        name="Status"
        value={item?.task_status}
        status={item?.task_status}
      />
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
  divider: {
    backgroundColor: '#e6e6e6',
    height: 1,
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
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    minWidth: 80,
    alignItems: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
});

export default TaskList;

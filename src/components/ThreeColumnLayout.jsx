// import React from 'react';
// import { StyleSheet, Text, View } from 'react-native';

// const ThreeColumnLayout = ({ name, value, customStyle = null }) => {
//   return (
//     <>
//       <View style={styles.newRow}>
//         <View style={styles.column40}>
//           <Text style={styles.key}>{name}</Text>
//         </View>
//         <View style={styles.column05}>
//           <Text style={styles.divider}>:</Text>
//         </View>
//         <View style={styles.column55}>
//           <Text style={[styles.value, customStyle]}>{value}</Text>
//         </View>
//       </View>
//     </>
//   );
// };

// const styles = StyleSheet.create({
//   newRow: { flexDirection: 'row', width: '100%', paddingVertical: 0 },
//   column40: { width: '29%', justifyContent: 'center' },
//   column05: {
//     width: '1%',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 10,
//   },
//   column55: { width: '70%', justifyContent: 'center' },
// });

// export default ThreeColumnLayout;

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../../theme';

const ThreeColumnLayout = ({
  name,
  value,
  customStyle = null,
  priority = null,
  status = null,
}) => {
  // Priority badge color mapping
  const getPriorityColor = priority => {
    switch (priority?.toLowerCase()) {
      case 'high':
        return theme.colors.danger; // danger - red
      case 'medium':
        return theme.colors.warning; // warning - orange
      case 'low':
        return theme.colors.primary; // primary - blue
      default:
        return null;
    }
  };

  // Status color mapping
  const getStatusColor = status => {
    switch (status?.toLowerCase()) {
      case 'new':
        return theme.colors.primary; // primary - blue
      case 'completed':
        return '#28a745'; // success - green
      default:
        return null;
    }
  };

  // Render badge if priority or status is provided
  const renderBadge = () => {
    if (priority) {
      const backgroundColor = getPriorityColor(priority);
      if (backgroundColor) {
        return (
          <View style={[styles.badge, { backgroundColor }]}>
            <Text style={styles.badgeText}>{priority}</Text>
          </View>
        );
      }
    }

    if (status) {
      const backgroundColor = getStatusColor(status);
      if (backgroundColor) {
        return (
          <View style={[styles.badge, { backgroundColor }]}>
            <Text style={styles.badgeText}>{status}</Text>
          </View>
        );
      }
    }

    // Default text display if no badge
    return <Text style={[styles.value, customStyle]}>{value}</Text>;
  };

  return (
    <>
      <View style={styles.newRow}>
        <View style={styles.column40}>
          <Text style={styles.key}>{name}</Text>
        </View>
        <View style={styles.column05}>
          <Text style={styles.divider}>:</Text>
        </View>
        <View style={styles.column55}>{renderBadge()}</View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  newRow: {
    flexDirection: 'row',
    width: '100%',
    paddingVertical: 2,
    alignItems: 'center',
  },
  column40: {
    width: '29%',
    justifyContent: 'flex-start',
  },
  column05: {
    width: '1%',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  column55: {
    width: '70%',
    justifyContent: 'flex-start ',
    flexDirection: 'row',
  },
  key: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  value: {
    fontSize: 14,
    color: '#333',
  },
  divider: {
    fontSize: 14,
    color: '#333',
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 2,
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

export default ThreeColumnLayout;

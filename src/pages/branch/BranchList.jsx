import React, { useState, useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { whiteBackground, theme } from '../../../theme';
import ConfirmationDialog from '../../components/ConfirmationDialog';
import { deleteBranch } from '../../utils/api';
import { AuthContext } from '../../../AuthContext';

const BranchList = ({ item, index, onBranchDeleted }) => {
  // Add onBranchDeleted prop
  const navigation = useNavigation();
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [isLoading, setLoading] = useState(false); // Add loading state
  const { user } = useContext(AuthContext);
  const handleEditBranch = () => {
    navigation.navigate('EditBranch', {
      branch_id: item.branch_id,
      client_id: item.client_id,
    });
  };

  const handleCancelDelete = () => {
    setDialogOpen(false);
  };

  const handleDeleteClick = () => {
    setDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    setDialogOpen(false);
    setLoading(true);

    try {
      const response = await deleteBranch(item.branch_id, {
        updated_by: user?.user?.employee_id,
      });
      if (response?.data.success) {
        Alert.alert(
          'Success',
          response?.data?.message || 'Branch deleted successfully',
        );

        // Call the callback to refresh parent list
        if (onBranchDeleted) {
          onBranchDeleted();
        }
      } else {
        Alert.alert(
          'Error',
          response?.data?.message || 'Failed to delete branch.',
        );
      }
    } catch (error) {
      console.error('Delete error:', error);
      Alert.alert(
        'Error',
        error?.response?.data?.message || 'Failed to delete branch.',
      );
    } finally {
      setLoading(false);
    }
  };

  // Remove the unused handleDeleteBranch function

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

  return (
    <View style={styles.card}>
      {/* Index display at top right - matches Visits pattern */}
      <View style={styles.indexContainer}>
        <Text style={styles.indexText}>#{index + 1}</Text>
      </View>

      <ThreeColumnLayout name="Branch No" value={item?.branch_no} />
      <View style={styles.dividerLine} />
      <ThreeColumnLayout name="Branch Name" value={item?.branch_name} />
      <View style={styles.dividerLine} />
      <ThreeColumnLayout name="Pincode" value={item?.pin_code} />
      <View style={styles.dividerLine} />
      <ThreeColumnLayout name="GST" value={item?.gstin} />
      <View style={styles.dividerLine} />
      <ThreeColumnLayout name="City" value={item?.city_district} />
      <View style={styles.dividerLine} />
      <ThreeColumnLayout name="State" value={item?.state} />
      <View style={styles.dividerLine} />

      {/* Action buttons - using TouchableOpacity for consistent styling */}
      <View style={styles.actionsContainer}>
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.actionButton, styles.editButton]}
            onPress={handleEditBranch}
            disabled={isLoading} // Disable while loading
          >
            <Text style={styles.actionButtonText}>
              {isLoading ? 'Submitting...' : 'Edit'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.actionButton,
              styles.deleteButton,
              isLoading && styles.disabledButton, // Add disabled style
            ]}
            onPress={handleDeleteClick}
            disabled={isLoading} // Disable while loading
          >
            <Text style={styles.actionButtonText}>
              {isLoading ? 'Deleting...' : 'Delete'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Confirmation Dialog */}
      <ConfirmationDialog
        visible={isDialogOpen}
        title="Confirm Delete"
        message="Are you sure you want to delete this branch? This action cannot be undone."
        onCancel={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        isLoading={isLoading} // Pass loading state to dialog if needed
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: whiteBackground,
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 8,
    elevation: 4,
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
  dividerLine: {
    backgroundColor: '#999',
    height: 1,
    marginVertical: 4,
  },
  newRow: {
    flexDirection: 'row',
    width: '100%',
    paddingVertical: 5,
  },
  column40: {
    width: '40%',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  column05: {
    width: '2%',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  column55: {
    width: '58%',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  actionsContainer: {
    marginTop: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  deleteButton: {
    backgroundColor: theme.colors.danger,
  },
  editButton: {
    backgroundColor: theme.colors.primary,
  },
  disabledButton: {
    backgroundColor: '#ccc', // Gray out when disabled
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default BranchList;

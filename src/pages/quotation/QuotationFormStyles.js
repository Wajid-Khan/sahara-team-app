import { StyleSheet } from 'react-native';
import { theme, whiteBackground } from '../../../theme';

export default StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: whiteBackground,
  },
  fieldContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 5,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 4,
    backgroundColor: '#999',
    letterSpacing: theme?.other?.letterSpacing,
  },
  errorText: {
    color: 'red',
    marginTop: 4,
    letterSpacing: theme?.other?.letterSpacing,
  },
  buttonContainer: {
    marginTop: 0,
    marginBottom: 40,
  },
  cancelText: {
    color: 'blue',
    marginTop: 16,
    textAlign: 'center',
  },
  dropdown: {
    height: 50,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  placeholderStyle: {
    fontSize: 16,
    color: '#333',
    letterSpacing: theme?.other?.letterSpacing,
  },
  selectedTextStyle: {
    fontSize: 16,
    color: '#333',
    letterSpacing: theme?.other?.letterSpacing,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  column: {
    flex: 1,
    marginHorizontal: 5,
  },
  columnWide: {
    flex: 2,
    marginHorizontal: 5,
  },
  mb3: {
    marginBottom: 15,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 5,
    letterSpacing: theme?.other?.letterSpacing,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    letterSpacing: theme?.other?.letterSpacing,
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 10,
    borderRadius: 5,
    height: 50,
    justifyContent: 'center',
    letterSpacing: theme?.other?.letterSpacing,
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  me2: {
    marginRight: 0,
    paddingVertical: 14,
  },
  errorText: {
    color: 'red',
    marginTop: 5,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
    letterSpacing: theme?.other?.letterSpacing,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
    borderRadius: 8,
    color: '#333',
  },
  itemTextStyle: {
    color: 'black',
    lineHeight: 15,
    fontSize: 16,
  },
  disabledDropdown: {
    backgroundColor: '#f5f5f5',
    opacity: 0.7,
  },

  // Add these styles to your existing QuotationFormStyles
  // dropdownContainer: {
  //   marginBottom: 20,
  // },
  // dropdown: {
  //   borderWidth: 1,
  //   borderColor: '#ddd',
  //   borderRadius: 4,
  //   padding: 12,
  //   backgroundColor: '#fff',
  //   flexDirection: 'row',
  //   justifyContent: 'space-between',
  //   alignItems: 'center',
  // },
  // dropdownText: {
  //   fontSize: 16,
  //   color: '#000',
  //   flex: 1,
  // },
  // dropdownPlaceholder: {
  //   fontSize: 16,
  //   color: '#999',
  //   flex: 1,
  // },
  // modalOverlay: {
  //   flex: 1,
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   backgroundColor: 'rgba(0,0,0,0.5)',
  // },
  // dropdownModal: {
  //   backgroundColor: 'white',
  //   borderRadius: 10,
  //   marginHorizontal: 20,
  //   maxHeight: '70%',
  //   marginTop: 'auto',
  //   marginBottom: 'auto',
  // },
  // dropdownHeader: {
  //   flexDirection: 'row',
  //   justifyContent: 'space-between',
  //   alignItems: 'center',
  //   padding: 15,
  //   borderBottomWidth: 1,
  //   borderBottomColor: '#eee',
  // },
  // dropdownModalTitle: {
  //   fontSize: 16,
  //   fontWeight: 'bold',
  // },
  // closeButton: {
  //   padding: 5,
  // },
  // searchContainer: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   padding: 10,
  //   borderBottomWidth: 1,
  //   borderBottomColor: '#eee',
  // },
  // searchIcon: {
  //   marginRight: 10,
  // },
  // searchInput: {
  //   flex: 1,
  //   fontSize: 16,
  //   padding: 0,
  // },
  // dropdownItem: {
  //   flexDirection: 'row',
  //   justifyContent: 'space-between',
  //   alignItems: 'center',
  //   padding: 15,
  //   borderBottomWidth: 1,
  //   borderBottomColor: '#f0f0f0',
  // },
  // dropdownItemSelected: {
  //   backgroundColor: '#f5f5f5',
  // },
  // dropdownItemText: {
  //   fontSize: 16,
  //   color: '#333',
  //   flex: 1,
  // },
  // dropdownItemTextSelected: {
  //   color: '#395fcf',
  //   fontWeight: '500',
  // },
  // emptyContainer: {
  //   padding: 20,
  //   alignItems: 'center',
  // },
  // emptyText: {
  //   fontSize: 16,
  //   color: '#999',
  // },
  dropdownContainer: {
    marginBottom: 16,
  },
  dropdown: {
    height: 42,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 6,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  dropdownPlaceholder: {
    fontSize: 16,
    color: '#999',
    flex: 1,
  },
  // Dropdown Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  dropdownModal: {
    backgroundColor: '#fff',
    borderRadius: 12,
    width: '100%',
    maxHeight: '70%',
    overflow: 'hidden',
  },
  dropdownHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  dropdownModalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 4,
  },
  // Search styles
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    padding: 0,
    margin: 0,
  },
  // Dropdown item styles
  dropdownItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f8f9fa',
  },
  dropdownItemSelected: {
    backgroundColor: '#f8f9fa',
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  dropdownItemTextSelected: {
    color: '#395fcf',
    fontWeight: '600',
  },
  // Empty state
  emptyContainer: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    fontStyle: 'italic',
  },
});

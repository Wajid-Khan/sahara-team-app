import { StyleSheet } from 'react-native';
import { theme, whiteBackground } from '../../../theme';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eee',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  searchInput: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    color: '#333',
  },
  listContent: {
    paddingBottom: 80,
  },
  itemContainer: {
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    elevation: 2,
  },
  itemText: {
    fontSize: 16,
    marginVertical: 4,
    color: '#333',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  pricingContainer: {
    marginTop: 8,
  },
  pricingText: {
    fontSize: 16,
    color: '#333',
    marginVertical: 2,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
  },
  actionText: {
    color: '#1e90ff',
  },
  deleteText: {
    color: '#d9534f',
  },
  loadMoreButton: {
    marginVertical: 16,
    marginHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#395fcf',
    borderRadius: 8,
    alignItems: 'center',
  },
  loadMoreText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 16,
    paddingBottom: 16,
    backgroundColor: whiteBackground,
  },
  filterButton: {
    backgroundColor: '#395fcf',
    padding: 10,
    borderRadius: 5,
    marginLeft: 8,
    marginTop: 0,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 36,
    right: 16,
    backgroundColor: '#395fcf',
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  clearButton: {
    position: 'absolute',
    right: 10,
    padding: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 16,
  },
});

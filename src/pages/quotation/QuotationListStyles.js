import { StyleSheet } from 'react-native';
import { theme, whiteBackground } from '../../../theme';

export default StyleSheet.create({
  card: {
    backgroundColor: whiteBackground,
    borderRadius: 8,
    padding: 16,
    marginTop: 8,
    marginBottom: 8,
    marginHorizontal: 16,
    elevation: 4,
  },

  key: {
    marginRight: 5,
    textTransform: 'capitalize', // Capitalize the keys for better readability
    flex: 1,
    fontSize: 14,
    color: '#000',
    letterSpacing: theme?.other?.letterSpacing,
  },
  value: {
    flex: 2, // Ensures the value text wraps if too long
    color: '#000',
    fontSize: 14,
    letterSpacing: theme?.other?.letterSpacing,
  },
  button: {
    backgroundColor: theme?.colors?.primary,
    borderRadius: 8,
    padding: 8,
    marginTop: 5,
  },
  divider: {
    backgroundColor: '#999',
    height: 1,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontFamily: theme?.fontFamily.bold,
    letterSpacing: theme?.other?.letterSpacing,
  },
  newRow: {
    flexDirection: 'row', // Align items in a row
    width: '100%', // Full width of the container
    padding: 0,
    paddingVertical: 5,
  },
  column40: {
    width: '38%',
    justifyContent: 'center',
    alignItems: 'left',
  },
  column05: {
    width: '2%',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  column55: {
    width: '60%',
    justifyContent: 'center',
    alignItems: 'left',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 0,
    marginBottom: 0,
    marginTop: 10,
  },
  width50: { width: '50%', paddingHorizontal: 0, paddingBottom: 2 },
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
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 0,
    marginBottom: 0,
  },
  width50: { width: '50%', paddingHorizontal: 0, paddingBottom: 2 },
});

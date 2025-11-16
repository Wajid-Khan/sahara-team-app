import { StyleSheet, Platform, StatusBar } from 'react-native';
import { theme } from '../../theme'; // adapt path

// Theme colors — change here to re-skin quickly
const COLORS = {
  gradientStart: '#2A7DE1',
  gradientEnd: '#4CB1F7',
  bg: '#FFFFFF',
  text: '#213547',
  muted: '#6B7280',
  card: '#F8FAFB',
  shadow: 'rgba(33,53,71,0.06)',
  danger: '#E94235',
};

const ICON_COLOR = '#2C3E50';

const SAFE_PADDING_TOP =
  Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 0;

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingTop: 0,
  },
  scrollContent: {
    paddingBottom: 20,
    backgroundColor: COLORS.bg,
    paddingTop: 0,
  },

  // Header
  header: {
    paddingVertical: 18, // vertical padding for content inside header (will be combined with inline paddingTop)
    paddingHorizontal: 16,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  headerInner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: '#fff',
    backgroundColor: '#fff',
  },
  avatarFallback: {
    width: 64,
    height: 64,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  avatarInitials: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 20,
  },
  headerText: {
    marginLeft: 12,
  },
  nameText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  metaText: {
    color: 'rgba(255,255,255,0.9)',
    marginTop: 4,
    fontSize: 13,
  },

  // Section container
  section: {
    marginTop: 12,
    paddingHorizontal: 12,
  },

  // Group header (Clients, Visits, etc)
  groupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  groupLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  groupTitle: {
    marginLeft: 12,
    fontSize: 15,
    color: COLORS.text,
    fontWeight: '600',
  },

  // Group body (submenu)
  groupBody: {
    marginTop: 8,
    paddingLeft: 8,
    paddingRight: 12,
    paddingBottom: 6,
    borderLeftWidth: 2,
    borderLeftColor: '#F0F4F8',
    backgroundColor: '#fff',
    borderRadius: 8,
  },

  // Re-usable menu row (card-like)
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // backgroundColor: COLORS.card,
    paddingVertical: 12,
    paddingHorizontal: 6,
    borderRadius: 12,
    marginBottom: 0,
    // subtle shadow
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 2,
  },
  menuRowCompact: {
    paddingVertical: 10,
    backgroundColor: '#fff',
    marginBottom: 6,
  },
  menuRowPressed: {
    opacity: 0.85,
  },
  menuRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    width: 28,
  },
  menuLabel: {
    marginLeft: 6,
    fontSize: 15,
    color: COLORS.text,
    fontWeight: '600',
  },
  menuLabelCompact: {
    fontSize: 14,
    color: COLORS.muted,
    fontWeight: '500',
  },

  // Footer / logout
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F6F9',
    backgroundColor: COLORS.bg,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: 'rgba(233,66,53,0.12)',
    backgroundColor: '#fff',
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 28,
  },
  logoutText: {
    marginLeft: 8,
    color: COLORS.danger,
    fontWeight: '700',
  },
  menuRowActive: {
    backgroundColor: '#F3F6FF', // light blueish-gray active background
    borderColor: '#D6E4FF',
    borderWidth: 1,
  },
  menuLabelActive: {
    color: '#2A7DE1', // same blue as your theme gradient
    fontWeight: '700',
  },
  // section header active background + title color
  groupHeaderActive: {
    backgroundColor: '#F3F6FF', // same light background used earlier
    borderRadius: 12,
  },
  groupTitleActive: {
    color: '#2A7DE1', // same blue as active menu label
    fontWeight: '700',
  },

  // small exported constants (you can read in component)
  gradientStart: COLORS.gradientStart,
  gradientEnd: COLORS.gradientEnd,
  iconColor: ICON_COLOR,
  logoutIconColor: COLORS.danger,
});

// src/components/CustomDrawerContent.js
import React, { useContext, useEffect, useState } from 'react';
import { useNavigationState } from '@react-navigation/native';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Pressable,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import styles from './drawerStyles';
import { AuthContext } from './AuthContext'; // adjust path as needed
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Single reusable MenuRow component — uses the same styles for all items
function MenuRow({
  leftIcon,
  label,
  onPress,
  rightIcon = 'chevron-forward-outline',
  compact,
  active,
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.menuRow,
        compact && styles.menuRowCompact,
        pressed && styles.menuRowPressed,
        active && styles.menuRowActive,
      ]}
    >
      <View style={styles.menuRowLeft}>
        <Icon
          name={leftIcon}
          size={20}
          color={styles.iconColor}
          style={styles.menuIcon}
          // label === 'Proforma Invoice' && { backgroundColor: 'transparent', elevation: 0, shadowOpacity: 0 },
        />
        <Text
          style={[
            styles.menuLabel,
            compact && styles.menuLabelCompact,
            active && styles.menuLabelActive,
          ]}
        >
          {label}
        </Text>
      </View>
      {rightIcon ? (
        <Icon name={rightIcon} size={18} color={styles.iconColor} />
      ) : null}
    </Pressable>
  );
}

export default function CustomDrawerContent(props) {
  const { logout, user } = useContext(AuthContext);
  const [openClients, setOpenClients] = useState(false);
  const [openVisits, setOpenVisits] = useState(false);
  const [openQuotes, setOpenQuotes] = useState(false);
  const insets = useSafeAreaInsets();

  const currentRoute = useNavigationState(state => {
    const route = state.routes[state.index];
    return route.name;
  });

  const isClientsActive = ['Clients', 'AddClient'].includes(currentRoute);
  const isVisitsActive = ['Visits', 'AddVisit'].includes(currentRoute);
  const isQuotesActive = ['Quotations', 'AddQuotation'].includes(currentRoute);

  const navigationState = useNavigationState(state => state);
  useEffect(() => {
    setOpenClients(false);
    setOpenVisits(false);
    setOpenQuotes(false);
  }, [navigationState]);

  useEffect(() => {
    const currentRoute = navigationState.routes[navigationState.index]?.name;

    if (!['Clients', 'AddClient'].includes(currentRoute)) setOpenClients(false);
    if (!['Visits', 'AddVisit'].includes(currentRoute)) setOpenVisits(false);
    if (!['Quotations', 'AddQuotation'].includes(currentRoute))
      setOpenQuotes(false);
  }, [navigationState]);

  // avatar: try to use user image, otherwise render initials
  const avatarSource = (() => {
    try {
      if (user?.user?.avatar) return { uri: user.user.avatar };
      // if you have a default local image: return require('../../assets/images/profile.jpg');
      return null;
    } catch (e) {
      return null;
    }
  })();

  const initials = (() => {
    const fn = user?.user?.first_name ?? '';
    const ln = user?.user?.last_name ?? '';
    const name = `${fn} ${ln}`.trim();
    if (!name) return 'GU';
    return (
      name
        .split(' ')
        .map(n => n[0])
        .slice(0, 2)
        .join('') || 'GU'
    ).toUpperCase();
  })();

  return (
    <SafeAreaView style={styles.safeArea}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={[styles.scrollContent, { paddingTop: 0 }]}
      >
        {/* Gradient header (doesn't overlap status bar because of SafeAreaView) */}
        <LinearGradient
          colors={[styles.gradientStart, styles.gradientEnd]}
          style={styles.header}
        >
          <View style={styles.headerInner}>
            {avatarSource ? (
              <Image source={avatarSource} style={styles.avatar} />
            ) : (
              <View style={styles.avatarFallback}>
                <Text style={styles.avatarInitials}>{initials}</Text>
              </View>
            )}

            <View style={styles.headerText}>
              <Text style={styles.nameText}>
                {user?.user?.first_name ?? 'Guest'}{' '}
                {user?.user?.last_name ?? ''}
              </Text>
              <Text style={styles.metaText}>
                EMP# {user?.user?.employee_no ?? '---'}
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* Section: main items */}
        <View style={styles.section}>
          <MenuRow
            leftIcon="speedometer-outline"
            label="Dashboard"
            onPress={() => props.navigation.navigate('Home')}
            active={currentRoute === 'Home'}
          />
        </View>

        {/* Section: Clients */}
        <View style={styles.section}>
          <Pressable
            onPress={() => {
              setOpenClients(v => {
                const next = !v;
                // close others
                setOpenVisits(false);
                setOpenQuotes(false);
                return next;
              });
            }}
            style={[
              styles.groupHeader,
              (openClients || isClientsActive) && styles.groupHeaderActive,
            ]}
          >
            <View style={styles.groupLeft}>
              <Icon name="people-outline" size={20} color={styles.iconColor} />
              <Text
                style={[
                  styles.groupTitle,
                  (openClients || isClientsActive) && styles.groupTitleActive,
                ]}
              >
                Clients
              </Text>
            </View>
            <Icon
              name={
                openClients ? 'chevron-up-outline' : 'chevron-forward-outline'
              }
              size={18}
              color={styles.iconColor}
            />
          </Pressable>

          {openClients && (
            <View style={styles.groupBody}>
              <MenuRow
                leftIcon="add-circle-outline"
                label="Create Client"
                onPress={() => props.navigation.navigate('AddClient')}
                compact
                active={currentRoute === 'AddClient'}
              />
              <MenuRow
                leftIcon="people-outline"
                label="Clients"
                onPress={() => props.navigation.navigate('Clients')}
                compact
                active={currentRoute === 'Clients'}
              />
            </View>
          )}
        </View>

        {/* Section: Visits */}
        <View style={styles.section}>
          <Pressable
            onPress={() => {
              setOpenVisits(v => {
                const next = !v;
                setOpenClients(false);
                setOpenQuotes(false);
                return next;
              });
            }}
            style={[
              styles.groupHeader,
              (openVisits || isVisitsActive) && styles.groupHeaderActive,
            ]}
          >
            <View style={styles.groupLeft}>
              <Icon name="map-outline" size={20} color={styles.iconColor} />
              <Text
                style={[
                  styles.groupTitle,
                  (openVisits || isVisitsActive) && styles.groupTitleActive,
                ]}
              >
                Visits
              </Text>
            </View>
            <Icon
              name={
                openVisits ? 'chevron-up-outline' : 'chevron-forward-outline'
              }
              size={18}
              color={styles.iconColor}
            />
          </Pressable>

          {openVisits && (
            <View style={styles.groupBody}>
              <MenuRow
                leftIcon="add-circle-outline"
                label="Create Visit"
                onPress={() => props.navigation.navigate('AddVisit')}
                compact
                active={currentRoute === 'AddVisit'}
              />
              <MenuRow
                leftIcon="list-outline"
                label="Visits"
                onPress={() => props.navigation.navigate('Visits')}
                compact
                active={currentRoute === 'Visits'}
              />
            </View>
          )}
        </View>

        {/* Section: Quotations */}
        <View style={styles.section}>
          <Pressable
            onPress={() => {
              setOpenQuotes(v => {
                const next = !v;
                setOpenClients(false);
                setOpenVisits(false);
                return next;
              });
            }}
            style={[
              styles.groupHeader,
              (openQuotes || isQuotesActive) && styles.groupHeaderActive,
            ]}
          >
            <View style={styles.groupLeft}>
              <Icon
                name="document-text-outline"
                size={20}
                color={styles.iconColor}
              />
              <Text
                style={[
                  styles.groupTitle,
                  (openQuotes || isQuotesActive) && styles.groupTitleActive,
                ]}
              >
                Quotations
              </Text>
            </View>
            <Icon
              name={
                openQuotes ? 'chevron-up-outline' : 'chevron-forward-outline'
              }
              size={18}
              color={styles.iconColor}
            />
          </Pressable>

          {openQuotes && (
            <View style={styles.groupBody}>
              <MenuRow
                leftIcon="add-circle-outline"
                label="Create Quotation"
                onPress={() => props.navigation.navigate('AddQuotation')}
                compact
                active={currentRoute === 'AddQuotation'}
              />
              <MenuRow
                leftIcon="document-outline"
                label="Quotations"
                onPress={() => props.navigation.navigate('Quotations')}
                compact
                active={currentRoute === 'Quotations'}
              />
            </View>
          )}
        </View>

        {/* Section: Proforma Invoice */}
        <View style={styles.section}>
          <MenuRow
            leftIcon="receipt-outline"
            label="Proforma Invoice"
            onPress={() => props.navigation.navigate('Proforma')}
            active={currentRoute === 'Proforma'}
          />
        </View>

        {/* Section: Delivery Challan */}
        <View style={styles.section}>
          <MenuRow
            leftIcon="reader-outline"
            label="Delivery Challan"
            onPress={() => props.navigation.navigate('DeliveryChallan')}
            active={currentRoute === 'DeliveryChallan'}
          />
        </View>

        {/* Section: Task */}
        {/* <View style={styles.section}>
          <MenuRow
            leftIcon="create-outline"
            label="Task"
            onPress={() => props.navigation.navigate('Task')}
            active={currentRoute === 'Task'}
          />
        </View> */}
      </DrawerContentScrollView>

      {/* Footer / Logout */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={logout}
          activeOpacity={0.8}
        >
          <Icon
            name="log-out-outline"
            size={18}
            color={styles.logoutIconColor}
          />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

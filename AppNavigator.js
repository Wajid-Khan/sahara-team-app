// AppNavigator.js
import React, { useContext, useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/Ionicons';

// Import Screens
import HomeScreen from './src/pages/HomeScreen';
import MoreScreen from './src/pages/MoreScreen';
import SigninScreen from './src/pages/SigninScreen';
import ForgetPassword from './src/pages/ForgetPassword';
import CameraScreen from './src/pages/CameraScreen';
import CameraScreen2 from './src/pages/CameraScreen2';
import Location from './src/pages/Location';
import Loc from './src/pages/Loc';
import ImageStorage from './src/pages/ImageStorage';
import NewCamera from './src/pages/NewCamera';
import LoginScreen from './src/pages/LoginScreen';
import { AuthContext } from './AuthContext'; // Use context to check authentication
import AddVisit from './src/pages/visit/AddVisit';
import SplashScreen from './src/components/SplashScreen';
import {
  Alert,
  Button,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Visits from './src/pages/visit/Visits';
import VisitDetails from './src/pages/visit/VisitDetails';
import UploadImages from './src/pages/UploadImages';
import VisionCamera from './src/pages/VisionCamera';
import SimpleCamera from './src/pages/SimpleCamera';
import EditVisit from './src/pages/visit/EditVisit';
// import CaptureImage from './src/pages/CaptureImage';
import { theme } from './theme';
import RedirectScreen from './src/pages/RedirectScreen';
import Quotations from './src/pages/quotation/Quotations';
import QuotationDetail from './src/pages/quotation/QuotationDetail';
import AddQuotation from './src/pages/quotation/AddQuotation';
import VisitComplete from './src/pages/visit/VisitComplete';
import Clients from './src/pages/Client/Clients';
import AddClient from './src/pages/Client/AddClient';
import ClientDetails from './src/pages/Client/ClientDetails';
import EditClient from './src/pages/Client/EditClient';
import Contacts from './src/pages/contact/Contacts';
import Branches from './src/pages/branch/Branches';
import BranchList from './src/pages/branch/BranchList';
import EditQuotation from './src/pages/quotation/EditQuotation';
import style from './drawerStyles';
import CustomDrawerContent from './CustomDrawerContent';
import ProformaInvoice from './src/pages/proforma/ProformaInvoice';
import Proforma from './src/pages/proforma/Proforma';
import EditProformaInvoive from './src/pages/proforma/EditProformaInvoive';
import DeliveryChallan from './src/pages/deliveryChallan/DeliveryChallan';
import Task from './src/pages/task/Task';
import DeliveryChallanView from './src/pages/deliveryChallan/DeliveryChallanView';
import AddDeliveryChallan from './src/pages/deliveryChallan/AddDeliveryChallan';
import EditBranch from './src/pages/branch/EditBranch';
import AddBranch from './src/pages/branch/AddBranch';
import AddContact from './src/pages/contact/AddContact';
import EditContact from './src/pages/contact/EditContact';

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

// function CustomDrawerContent1(props) {
//   const { logout, user } = useContext(AuthContext);
//   const [isVisitSubMenuOpen, setVisitSubMenuOpen] = useState(false);
//   const [isQuotationSubMenuOpen, setIsQuotationSubMenuOpen] = useState(false);
//   const [isClientSubMenuOpen, setClientSubMenuOpen] = useState(false);
//   const [openClients, setOpenClients] = useState(false);
//   const [openVisits, setOpenVisits] = useState(false);
//   const [openQuotes, setOpenQuotes] = useState(false);

//   const toggleClientSubMenu = () => {
//     setClientSubMenuOpen(!isClientSubMenuOpen);
//   };
//   const toggleVisitSubMenu = () => {
//     setVisitSubMenuOpen(!isVisitSubMenuOpen);
//   };

//   const toggleQuotationSubMenu = () => {
//     setIsQuotationSubMenuOpen(!isQuotationSubMenuOpen);
//   };

//   const NavItem = ({ icon, label, onPress, compact }) => (
//     <Pressable
//       onPress={onPress}
//       style={({ pressed }) => [
//         styles.navItem,
//         pressed && styles.navItemPressed,
//       ]}
//     >
//       <View style={styles.navLeft}>
//         <Icon name={icon} size={20} color="#2C3E50" style={styles.navIcon} />
//         <Text style={[styles.navLabel, compact && styles.navLabelCompact]}>
//           {label}
//         </Text>
//       </View>
//       <Icon name="chevron-forward-outline" size={18} color="#b0b7bf" />
//     </Pressable>
//   );

//   let profileImage;
//   try {
//     profileImage = require('./assets/images/images.jpg');
//   } catch (e) {
//     profileImage = require('./assets/images/sahara-logo.png'); // fallback image
//   }
//   return (
//     <>
//       <DrawerContentScrollView
//         {...props}
//         contentContainerStyle={style.container}
//       >
//         <View style={style.header}>
//           <Image source={profileImage} style={style.avatar} />
//           <View style={style.headerText}>
//             <Text style={style.name}>
//               {user?.user?.first_name ?? 'Guest'} {user?.user?.last_name ?? ''}
//             </Text>
//             <Text style={style.userMeta}>
//               EMP# {user?.user?.employee_no ?? '---'}
//             </Text>
//           </View>
//         </View>

//         <View style={style.section}>
//           <DrawerItem
//             label="Dashboard"
//             onPress={() => props.navigation.navigate('Home')}
//             icon={({ color, size }) => (
//               <Icon name="speedometer-outline" size={20} color="#2C3E50" />
//             )}
//             labelStyle={style.drawerLabel}
//             style={style.drawerItem}
//           />
//         </View>

//         {/* Clients */}
//         <View style={style.section}>
//           <TouchableOpacity
//             onPress={() => setOpenClients(v => !v)}
//             style={style.groupHeader}
//           >
//             <View style={style.groupLeft}>
//               <Icon name="people-outline" size={20} color="#2C3E50" />
//               <Text style={style.groupTitle}>Clients</Text>
//             </View>
//             <Icon
//               name={openClients ? 'chevron-up-outline' : 'chevron-down-outline'}
//               size={20}
//               color="#2C3E50"
//             />
//           </TouchableOpacity>

//           {openClients && (
//             <View style={style.groupBody}>
//               <NavItem
//                 icon="add-circle-outline"
//                 label="Create Client"
//                 onPress={() => props.navigation.navigate('AddClient')}
//                 compact
//               />
//               <NavItem
//                 icon="people-outline"
//                 label="Clients"
//                 onPress={() => props.navigation.navigate('Clients')}
//                 compact
//               />
//             </View>
//           )}
//         </View>

//         {/* Visits */}
//         <View style={style.section}>
//           <TouchableOpacity
//             onPress={() => setOpenVisits(v => !v)}
//             style={style.groupHeader}
//           >
//             <View style={style.groupLeft}>
//               <Icon name="folder-outline" size={20} color="#2C3E50" />
//               <Text style={style.groupTitle}>Visits</Text>
//             </View>
//             <Icon
//               name={openVisits ? 'chevron-up-outline' : 'chevron-down-outline'}
//               size={20}
//               color="#2C3E50"
//             />
//           </TouchableOpacity>

//           {openVisits && (
//             <View style={style.groupBody}>
//               <NavItem
//                 icon="add-circle-outline"
//                 label="Create Visit"
//                 onPress={() => props.navigation.navigate('AddVisit')}
//                 compact
//               />
//               <NavItem
//                 icon="list-outline"
//                 label="Visits"
//                 onPress={() => props.navigation.navigate('Visits')}
//                 compact
//               />
//             </View>
//           )}
//         </View>

//         {/* Quotation */}
//         <View style={style.section}>
//           <TouchableOpacity
//             onPress={() => setOpenQuotes(v => !v)}
//             style={style.groupHeader}
//           >
//             <View style={style.groupLeft}>
//               <Icon name="document-text-outline" size={20} color="#2C3E50" />
//               <Text style={style.groupTitle}>Quotations</Text>
//             </View>
//             <Icon
//               name={openQuotes ? 'chevron-up-outline' : 'chevron-down-outline'}
//               size={20}
//               color="#2C3E50"
//             />
//           </TouchableOpacity>

//           {openQuotes && (
//             <View style={style.groupBody}>
//               <NavItem
//                 icon="add-circle-outline"
//                 label="Create Quotation"
//                 onPress={() => props.navigation.navigate('AddQuotation')}
//                 compact
//               />
//               <NavItem
//                 icon="document-outline"
//                 label="Quotations"
//                 onPress={() => props.navigation.navigate('Quotations')}
//                 compact
//               />
//             </View>
//           )}
//         </View>

//         {/* <View style={style.section}>
//           <DrawerItem
//             label="Proforma Invoice"
//             onPress={() => props.navigation.navigate('proformainvoice')}
//             icon={({ color, size }) => (
//               <Icon name="speedometer-outline" size={20} color="#2C3E50" />
//             )}
//             labelStyle={style.drawerLabel}
//             style={style.drawerItem}
//           />
//         </View> */}
//       </DrawerContentScrollView>

//       <View style={style.footer}>
//         <TouchableOpacity style={style.logoutButton} onPress={logout}>
//           <Icon name="log-out-outline" size={18} color="#E94235" />
//           <Text style={style.logoutText}>Logout</Text>
//         </TouchableOpacity>
//       </View>
//     </>
//   );
// }

// Authenticated screens (inside Drawer)
function AuthDrawer() {
  const { logout } = useContext(AuthContext);
  const [isVisitSubMenuOpen, setVisitSubMenuOpen] = useState(false);

  const toggleVisitSubMenu = () => {
    setVisitSubMenuOpen(!isVisitSubMenuOpen);
  };

  return (
    <Drawer.Navigator
      initialRouteName="Home"
      drawerContent={props => <CustomDrawerContent {...props} />}
      screenOptions={{
        statusBarColor: '#999',
        headerStyle: { backgroundColor: theme.colors.blue },
        headerTintColor: '#FFFFFF',
        headerTitleAlign: 'center',
      }}
    >
      <Drawer.Screen
        name="Home"
        component={HomeScreen}
        options={({ navigation, route }) => ({
          title: 'Dashboard',
          // headerRight: () => (
          //   <View style={{ paddingRight: 10 }}>
          //     <Icon
          //       name="notifications-outline"
          //       size={24}
          //       color="#fff"
          //       onPress={() => Alert.alert('Notifications')}
          //     />
          //   </View>
          // ),
        })}
      />
      {/* 
      <Drawer.Screen name="More" component={MoreScreen} />
      <Drawer.Screen name="Camera" component={CameraScreen} />
      <Drawer.Screen name="Camera2" component={CameraScreen2} />
      <Drawer.Screen name="Location" component={Location} />
      <Drawer.Screen name="GeoLocation" component={Loc} />
      <Drawer.Screen name="ImageStorage" component={ImageStorage} />
      <Drawer.Screen name="NewCamera" component={NewCamera} /> */}
      {/* <Drawer.Screen name="CaptureImage" component={CaptureImage} /> */}
      {/* <Drawer.Screen name="RedirectScreen" component={RedirectScreen} /> */}
      <Drawer.Screen name="Quotations" component={Quotations} />
      {/* <Drawer.Screen name="ProformaInvoice" component={ProformaInvoice} /> */}
      <Drawer.Screen
        name="AddVisit"
        component={AddVisit}
        options={({ navigation, route }) => ({
          title: 'Add Visit',
          headerLeft: () => (
            <View style={{ paddingLeft: 10 }}>
              <Icon
                name="arrow-back-outline"
                size={24}
                color="#fff"
                onPress={() => navigation.navigate('Visits')}
              />
            </View>
          ),
        })}
      />
      <Drawer.Screen
        name="VisitComplete"
        component={VisitComplete}
        options={({ navigation, route }) => ({
          title: 'Complete Visit',
          headerLeft: () => (
            <View style={{ paddingLeft: 10 }}>
              <Icon
                name="arrow-back-outline"
                size={24}
                color="#fff"
                onPress={() =>
                  navigation.navigate('VisitDetails', {
                    visit_id: route.params.visit_id,
                    visit_no: route.params.visit_no,
                  })
                }
              />
            </View>
          ),
        })}
      />
      <Drawer.Screen
        name="EditVisit"
        component={EditVisit}
        options={({ navigation, route }) => ({
          title: 'Edit Visit',
          headerLeft: () => (
            <View style={{ paddingLeft: 10 }}>
              <Icon
                name="arrow-back-outline"
                size={24}
                color="#fff"
                onPress={() =>
                  navigation.navigate('VisitDetails', {
                    visit_id: route.params.visit_id,
                    visit_no: route.params.visit_no,
                  })
                }
              />
            </View>
          ),
        })}
      />
      <Drawer.Screen name="Visits" component={Visits} />
      <Drawer.Screen
        name="SimpleCamera"
        component={SimpleCamera}
        options={({ navigation, route }) => ({
          title: 'Upload Images New',
          headerLeft: () => (
            <View style={{ paddingLeft: 10 }}>
              <Icon
                name="arrow-back-outline"
                size={24}
                color="#fff"
                onPress={() =>
                  navigation.navigate('VisitDetails', {
                    visit_id: route.params.visit_id,
                    visit_no: route.params.visit_no,
                    lat: route.params.lat,
                    lng: route.params.lng,
                  })
                }
              />
            </View>
          ),
        })}
      />
      <Drawer.Screen
        name="AddQuotation"
        component={AddQuotation}
        options={({ navigation, route }) => ({
          title: 'Create Quotation',
          headerLeft: () => (
            <View style={{ paddingLeft: 10 }}>
              <Icon
                name="arrow-back-outline"
                size={24}
                color="#fff"
                onPress={() => navigation.navigate('Quotations')}
              />
            </View>
          ),
        })}
      />
      <Drawer.Screen
        name="EditQuotation"
        component={EditQuotation}
        options={({ navigation, route }) => ({
          title: 'Edit Quotation',
          headerLeft: () => (
            <View style={{ paddingLeft: 10 }}>
              <Icon
                name="arrow-back-outline"
                size={24}
                color="#fff"
                onPress={() => navigation.navigate('Quotations')}
              />
            </View>
          ),
        })}
      />
      <Drawer.Screen
        name="QuotationDetail"
        component={QuotationDetail}
        options={({ navigation, route }) => ({
          title: 'Quotation Details',
          headerLeft: () => (
            <View style={{ paddingLeft: 10 }}>
              <Icon
                name="arrow-back-outline"
                size={24}
                color="#fff"
                onPress={() => navigation.navigate('Quotations')}
              />
            </View>
          ),
        })}
      />
      <Drawer.Screen
        name="VisitDetails"
        component={VisitDetails}
        options={({ navigation, route }) => ({
          title: 'Visit Details',
          headerLeft: () => (
            <View style={{ paddingLeft: 10 }}>
              <Icon
                name="arrow-back-outline"
                size={24}
                color="#fff"
                onPress={() => navigation.navigate('Visits')}
              />
            </View>
          ),
          headerRight: () => (
            <View style={{ paddingRight: 10 }}>
              <Icon
                name="camera-outline"
                size={24}
                color="#fff"
                onPress={() =>
                  navigation.navigate('SimpleCamera', {
                    visit_id: route.params.visit_id,
                    visit_no: route.params.visit_no,
                    lat: route.params.lat,
                    lng: route.params.lng,
                    visit_status: route.params.visit_status,
                  })
                }
              />
            </View>
          ),
        })}
      />
      <Drawer.Screen
        name="UploadImages"
        component={UploadImages}
        options={({ navigation, route }) => ({
          title: 'Upload Images',
          headerLeft: () => (
            <View style={{ paddingLeft: 10 }}>
              <Icon
                name="arrow-back-outline"
                size={24}
                color="#fff"
                onPress={() =>
                  navigation.navigate('VisitDetails', {
                    visit_id: route.params.visit_id,
                    visit_no: route.params.visit_no,
                  })
                }
              />
            </View>
          ),
        })}
      />
      <Drawer.Screen
        name="Clients"
        component={Clients}
        options={({ navigation, route }) => ({
          title: 'Clients',
          headerLeft: () => (
            <Icon
              name="menu-outline"
              size={24}
              color="#fff"
              onPress={() => navigation.toggleDrawer()}
              style={{ marginLeft: 15 }}
            />
          ),
        })}
      />

      <Drawer.Screen
        name="AddClient"
        component={AddClient}
        options={({ navigation, route }) => ({
          title: 'Add New Client',
          headerLeft: () => (
            <Icon
              name="arrow-back-outline"
              size={24}
              color="#fff"
              onPress={() => navigation.navigate('Clients')}
              style={{ marginLeft: 15 }}
            />
          ),
        })}
      />

      <Drawer.Screen
        name="ClientDetails"
        component={ClientDetails}
        options={({ navigation, route }) => ({
          title: 'Client Data',
          headerLeft: () => (
            <Icon
              name="arrow-back-outline"
              size={24}
              color="#fff"
              onPress={() => navigation.navigate('Clients')}
              style={{ marginLeft: 15 }}
            />
          ),
        })}
      />

      <Drawer.Screen
        name="EditClient"
        component={EditClient}
        options={({ navigation, route }) => ({
          title: 'Edit Client',
          headerLeft: () => (
            <Icon
              name="arrow-back-outline"
              size={24}
              color="#fff"
              onPress={() => navigation.navigate('Clients')}
              style={{ marginLeft: 15 }}
            />
          ),
        })}
      />

      <Drawer.Screen
        name="Contacts"
        component={Contacts}
        options={({ navigation, route }) => ({
          title: 'Contacts',
          headerLeft: () => (
            <Icon
              name="arrow-back-outline"
              size={24}
              color="#fff"
              onPress={() => navigation.navigate('Clients')}
              style={{ marginLeft: 15 }}
            />
          ),
        })}
      />
      <Drawer.Screen
        name="AddContact"
        component={AddContact}
        options={({ navigation, route }) => ({
          title: 'Add Contact',
          headerLeft: () => (
            <Icon
              name="arrow-back-outline"
              size={24}
              color="#fff"
              onPress={() => navigation.navigate('Clients')}
              style={{ marginLeft: 15 }}
            />
          ),
        })}
      />
      <Drawer.Screen
        name="EditContact"
        component={EditContact}
        options={({ navigation, route }) => ({
          title: 'Edit Contact',
          headerLeft: () => (
            <Icon
              name="arrow-back-outline"
              size={24}
              color="#fff"
              onPress={() => navigation.navigate('Clients')}
              style={{ marginLeft: 15 }}
            />
          ),
        })}
      />
      <Drawer.Screen
        name="Branches"
        component={Branches}
        options={({ navigation, route }) => ({
          title: 'Branches',
          headerLeft: () => (
            <Icon
              name="arrow-back-outline"
              size={24}
              color="#fff"
              onPress={() => navigation.navigate('Clients')}
              style={{ marginLeft: 15 }}
            />
          ),
        })}
      />
      <Drawer.Screen
        name="AddBranch"
        component={AddBranch}
        options={({ navigation, route }) => ({
          title: 'Add Branch',
          headerLeft: () => (
            <Icon
              name="arrow-back-outline"
              size={24}
              color="#fff"
              onPress={() => navigation.navigate('Clients')}
              style={{ marginLeft: 15 }}
            />
          ),
        })}
      />
      <Drawer.Screen
        name="EditBranch"
        component={EditBranch}
        options={({ navigation, route }) => ({
          title: 'Edit Branch',
          headerLeft: () => (
            <Icon
              name="arrow-back-outline"
              size={24}
              color="#fff"
              onPress={() => navigation.navigate('Clients')}
              style={{ marginLeft: 15 }}
            />
          ),
        })}
      />
      <Drawer.Screen
        name="BranchList"
        component={BranchList}
        options={({ navigation, route }) => ({
          title: 'Branches',
          headerLeft: () => (
            <Icon
              name="arrow-back-outline"
              size={24}
              color="#fff"
              onPress={() => navigation.navigate('Clients')}
              style={{ marginLeft: 15 }}
            />
          ),
        })}
      />

      <Drawer.Screen
        name="Proforma"
        component={Proforma}
        options={({ navigation, route }) => ({
          title: 'Proforma Invoice',
          headerLeft: () => (
            <Icon
              name="menu-outline"
              size={24}
              color="#fff"
              onPress={() => navigation.toggleDrawer()}
              style={{ marginLeft: 15 }}
            />
          ),
        })}
      />

      <Drawer.Screen
        name="EditProformaInvoive"
        component={EditProformaInvoive}
        options={({ navigation, route }) => ({
          title: 'Edit Proforma Invoice',
          headerLeft: () => (
            <Icon
              name="arrow-back-outline"
              size={24}
              color="#fff"
              onPress={() => navigation.navigate('Proforma')}
              style={{ marginLeft: 15 }}
            />
          ),
        })}
      />

      <Drawer.Screen
        name="DeliveryChallan"
        component={DeliveryChallan}
        options={({ navigation, route }) => ({
          title: 'Delivery Challan',
          headerLeft: () => (
            <Icon
              name="menu-outline"
              size={24}
              color="#fff"
              onPress={() => navigation.toggleDrawer()}
              style={{ marginLeft: 15 }}
            />
          ),
        })}
      />
      <Drawer.Screen
        name="AddDeliveryChallan"
        component={AddDeliveryChallan}
        options={({ navigation, route }) => ({
          title: 'Add Delivery Challan',
          headerLeft: () => (
            <Icon
              name="arrow-back-outline"
              size={24}
              color="#fff"
              onPress={() => navigation.navigate('DeliveryChallan')}
              style={{ marginLeft: 15 }}
            />
          ),
        })}
      />
      <Drawer.Screen
        name="DeliveryChallanView"
        component={DeliveryChallanView}
        options={({ navigation, route }) => ({
          title: 'Delivery Challan',
          headerLeft: () => (
            <Icon
              name="arrow-back-outline"
              size={24}
              color="#fff"
              onPress={() => navigation.navigate('DeliveryChallan')}
              style={{ marginLeft: 15 }}
            />
          ),
        })}
      />

      <Drawer.Screen
        name="Task"
        component={Task}
        options={({ navigation, route }) => ({
          title: 'Task',
          headerLeft: () => (
            <Icon
              name="menu-outline"
              size={24}
              color="#fff"
              onPress={() => navigation.toggleDrawer()}
              style={{ marginLeft: 15 }}
            />
          ),
        })}
      />

      {/* Logout Button */}
      <Drawer.Screen
        name="Logout"
        options={{ title: 'Logout', drawerLabel: 'Logout' }}
      >
        {() => {
          logout(); // Trigger the logout function when the screen is focused
          return null; // This doesn't render any UI, just performs the action
        }}
      </Drawer.Screen>
    </Drawer.Navigator>
  );
}

// Non-authenticated screens (inside Stack)
function NonAuthStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="LoginScreen"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Signin"
        component={SigninScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ForgetPassword"
        component={ForgetPassword}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}

// Main App Navigation, depending on authentication state
function AppNavigator() {
  const { user } = useContext(AuthContext);
  const [isSplashVisible, setSplashVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSplashVisible(false);
    }, 2500);

    return () => clearTimeout(timer); // Clean up timer on unmount
  }, []);
  return (
    <NavigationContainer>
      {isSplashVisible ? (
        <Stack.Navigator>
          <Stack.Screen
            name="SplashScreen"
            component={SplashScreen}
            options={{ headerShown: false }} // Hide the header on the splash screen
          />
        </Stack.Navigator>
      ) : user ? (
        <AuthDrawer /> // Authenticated users will see the Drawer Navigator
      ) : (
        <NonAuthStack /> // Non-authenticated users will see the Non-Auth Stack
      )}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  drawerItem: {
    marginTop: 10,
    paddingVertical: 0,
    paddingHorizontal: 0,
    marginBottom: 0,
    marginLeft: 15,
  },
  drawerLabel: {
    fontSize: 16,
    color: '#333',
    marginLeft: 0, // Align label with icons
    letterSpacing: theme.other.letterSpacing,
  },
  activeDrawerItem: {
    // backgroundColor: '#4CAF50',
    backgroundColor: '#aaa',
  },
  drawerContainer: {
    marginTop: -4.5,
    backgroundColor: '#fff',
    marginLeft: 0,
    width: '100%',
    padding: 0,
  },
  userInfoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    backgroundColor: theme.colors.primary,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  userDetails: {
    flex: 1,
    paddingLeft: 16,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: theme.other.letterSpacing,
  },
  userEmail: {
    fontSize: 14,
    color: '#fff',
    letterSpacing: theme.other.letterSpacing,
  },
  separator: {
    height: 1,
    backgroundColor: '#ccc',
    marginHorizontal: 16,
    marginVertical: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 34,
  },
  menuText: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
    marginLeft: -5,
    flex: 1,
    letterSpacing: theme.other.letterSpacing,
  },
  subMenu: {
    paddingLeft: 14, // Indent sub-menu items
  },
  subSeparator: {
    height: 1,
    backgroundColor: '#eee',
    marginHorizontal: 16,
  },
  icon: {
    marginRight: 12, // Space between icon and label
  },
  logoutButtonContainer: {
    position: 'absolute',
    bottom: 20, // Adjust for padding from bottom
    width: '100%',
    alignItems: 'center', // Center the button horizontally
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: theme.colors.danger,
    borderRadius: 20, // Rounded button
    backgroundColor: 'transparent', // Outline style
  },
  logoutIcon: {
    marginRight: 8,
    color: theme.colors.danger, // Match the outline color
  },
  logoutText: {
    color: theme.colors.danger, // Match the outline color
    fontSize: 16,
    fontWeight: '500',
  },
});

export default AppNavigator;

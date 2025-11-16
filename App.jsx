// import React, { useEffect } from 'react';
// import { AuthProvider } from './AuthContext'; // Ensure correct import
// import AppNavigator from './AppNavigator';
// import { Platform, StatusBar } from 'react-native';
// import { GestureHandlerRootView } from 'react-native-gesture-handler';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { KeyboardProvider } from 'react-native-keyboard-controller';

// const ANDROID_STATUSBAR_COLOR = '#395fcf';

// function App() {
//   useEffect(() => {
//     // ensure native status bar color is set on Android (defensive)
//     if (Platform.OS === 'android' && StatusBar.setBackgroundColor) {
//       StatusBar.setBackgroundColor(ANDROID_STATUSBAR_COLOR, true);
//     }
//     // also ensure status bar text/icons are light
//     StatusBar.setBarStyle('light-content', true);
//   }, []);

//   return (
//     <GestureHandlerRootView style={{ flex: 1 }}>
//       <SafeAreaProvider>
//         <KeyboardProvider>
//           <AuthProvider>
//             <StatusBar
//               backgroundColor={ANDROID_STATUSBAR_COLOR}
//               barStyle="light-content"
//               translucent={false}
//               animated={true}
//             />
//             <AppNavigator />
//           </AuthProvider>
//         </KeyboardProvider>
//       </SafeAreaProvider>
//     </GestureHandlerRootView>
//   );
// }

// export default App;

// import React, { useEffect } from 'react';
// import { AuthProvider } from './AuthContext';
// import AppNavigator from './AppNavigator';
// import { Platform, StatusBar, Appearance, ColorSchemeName } from 'react-native';
// import { GestureHandlerRootView } from 'react-native-gesture-handler';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { KeyboardProvider } from 'react-native-keyboard-controller';

// const ANDROID_STATUSBAR_COLOR = '#395fcf';

// function App() {
//   // Function to get status bar style based on color scheme
//   const getStatusBarStyle = (colorScheme: ColorSchemeName) => {
//     return colorScheme === 'dark' ? 'light-content' : 'dark-content';
//   };

//   useEffect(() => {
//     // Get current color scheme
//     const colorScheme = Appearance.getColorScheme();

//     // Set status bar background color on Android
//     if (Platform.OS === 'android' && StatusBar.setBackgroundColor) {
//       StatusBar.setBackgroundColor(ANDROID_STATUSBAR_COLOR, true);
//     }

//     // Set status bar style based on color scheme
//     StatusBar.setBarStyle(getStatusBarStyle(colorScheme), true);
//   }, []);

//   // Listen for color scheme changes
//   useEffect(() => {
//     const subscription = Appearance.addChangeListener(({ colorScheme }) => {
//       // Update status bar style when color scheme changes
//       StatusBar.setBarStyle(getStatusBarStyle(colorScheme), true);
//     });

//     return () => subscription.remove();
//   }, []);

//   // Get initial color scheme for the StatusBar component
//   const initialColorScheme = Appearance.getColorScheme();

//   return (
//     <GestureHandlerRootView style={{ flex: 1 }}>
//       <SafeAreaProvider>
//         <KeyboardProvider>
//           <AuthProvider>
//             <StatusBar
//               backgroundColor={ANDROID_STATUSBAR_COLOR}
//               barStyle={getStatusBarStyle(initialColorScheme)}
//               translucent={false}
//               animated={true}
//             />
//             <AppNavigator />
//           </AuthProvider>
//         </KeyboardProvider>
//       </SafeAreaProvider>
//     </GestureHandlerRootView>
//   );
// }

// export default App;

// App.jsx
import React, { useEffect, useState } from 'react';
import { Platform, StatusBar, Appearance, useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import AppNavigator from './AppNavigator';
import { AuthProvider } from './AuthContext';

// You can tweak these colors for light/dark themes
const ANDROID_STATUSBAR_COLOR_LIGHT = '#ffffff';
const ANDROID_STATUSBAR_COLOR_DARK = '#1F3A93'; // or your dark primary

export default function App() {
  // useColorScheme hooks into system preference and updates automatically
  const systemScheme = useColorScheme(); // 'light' | 'dark' | null
  // fallback to Appearance for older RN versions if you prefer
  const [scheme, setScheme] = useState(
    systemScheme || Appearance.getColorScheme(),
  );

  useEffect(() => {
    // sync initial
    setScheme(systemScheme || Appearance.getColorScheme());

    // subscribe to changes (safe even if useColorScheme already updates)
    const sub = Appearance.addChangeListener(({ colorScheme }) => {
      setScheme(colorScheme);
    });

    return () => {
      if (sub && typeof sub.remove === 'function') sub.remove();
      else if (sub) Appearance.removeChangeListener(sub); // backwards compat
    };
  }, [systemScheme]);

  useEffect(() => {
    const isDark = scheme === 'dark';

    // status bar style for text/icons
    StatusBar.setBarStyle(isDark ? 'light-content' : 'dark-content', true);

    // on Android set background color explicitly (iOS ignores)
    if (Platform.OS === 'android') {
      const bgColor = isDark
        ? ANDROID_STATUSBAR_COLOR_DARK
        : ANDROID_STATUSBAR_COLOR_LIGHT;
      // Keep translucent false so layout doesn't jump under the status bar (change if you want overlay)
      StatusBar.setBackgroundColor(bgColor, true);
      StatusBar.setTranslucent(false);
    }
  }, [scheme]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <KeyboardProvider>
          <AuthProvider>
            {/* Render a StatusBar too so initial mount gets the expected settings */}
            <StatusBar
              // For Android the background color set programmatically above will be applied,
              // but declaring here gives an initial visual. Use translucent={false} to avoid overlap.
              barStyle={scheme === 'dark' ? 'light-content' : 'dark-content'}
              backgroundColor={
                scheme === 'dark'
                  ? ANDROID_STATUSBAR_COLOR_DARK
                  : ANDROID_STATUSBAR_COLOR_LIGHT
              }
              translucent={false}
              animated
            />
            <AppNavigator />
          </AuthProvider>
        </KeyboardProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

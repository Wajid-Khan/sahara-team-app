// // components/KeyboardSafeViewRNKC.jsx
// import React from 'react';
// import {
//   StyleSheet,
//   TouchableWithoutFeedback,
//   Keyboard,
//   View,
// } from 'react-native';
// import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
// import { SafeAreaView } from 'react-native-safe-area-context';

// const KeyboardSafeViewRNKC = ({
//   children,
//   style,
//   contentContainerStyle,
//   disableDismiss = false,
//   extraScrollHeight = 20,
// }) => {
//   const Wrapper = disableDismiss ? View : TouchableWithoutFeedback;

//   return (
//     <SafeAreaView style={[styles.safe, style]}>
//       <KeyboardAwareScrollView
//         style={styles.scroll}
//         contentContainerStyle={[styles.content, contentContainerStyle]}
//         bottomOffset={extraScrollHeight}
//         keyboardDismissMode="interactive"
//         keyboardShouldPersistTaps="handled"
//       >
//         <Wrapper onPress={disableDismiss ? undefined : Keyboard.dismiss}>
//           <View style={styles.inner}>{children}</View>
//         </Wrapper>
//       </KeyboardAwareScrollView>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   safe: { flex: 1, backgroundColor: '#fff' },
//   scroll: { flex: 1 },
//   content: { flexGrow: 1, paddingBottom: 20 },
//   inner: { flex: 1 },
// });

// export default KeyboardSafeViewRNKC;

// components/KeyboardSafeViewRNKC.jsx
import React from 'react';
import {
  StyleSheet,
  TouchableWithoutFeedback,
  Keyboard,
  View,
  SafeAreaView as RNSafeAreaView,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { SafeAreaView } from 'react-native-safe-area-context';

/**
 * KeyboardSafeViewRNKC
 * props:
 *  - useScrollView (default true) : when false, renders a non-scrollable container (prevents nested ScrollView)
 *  - children, style, contentContainerStyle, disableDismiss, extraScrollHeight
 */
const KeyboardSafeViewRNKC = ({
  children,
  style,
  contentContainerStyle,
  disableDismiss = false,
  extraScrollHeight = 20,
  useScrollView = true,
}) => {
  const Wrapper = disableDismiss ? View : TouchableWithoutFeedback;

  // If consumer requests no ScrollView (because inner component uses FlatList),
  // render SafeAreaView + plain View — prevents nested VirtualizedLists warning.
  if (!useScrollView) {
    return (
      <SafeAreaView style={[styles.safe, style]}>
        <Wrapper onPress={disableDismiss ? undefined : Keyboard.dismiss}>
          <View style={[styles.contentNoScroll, contentContainerStyle]}>
            {children}
          </View>
        </Wrapper>
      </SafeAreaView>
    );
  }

  // Default behaviour: a keyboard-aware scroll view
  return (
    <SafeAreaView style={[styles.safe, style]}>
      <KeyboardAwareScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, contentContainerStyle]}
        bottomOffset={extraScrollHeight}
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled"
      >
        <Wrapper onPress={disableDismiss ? undefined : Keyboard.dismiss}>
          <View style={styles.inner}>{children}</View>
        </Wrapper>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  scroll: { flex: 1 },
  content: { flexGrow: 1, paddingBottom: 20 },
  contentNoScroll: { flex: 1, paddingBottom: 20 },
  inner: { flex: 1 },
});

export default KeyboardSafeViewRNKC;

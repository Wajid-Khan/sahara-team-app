import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

const SplashScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Image
        // source={require('../../assets/images/splashscreen.jpg')}
        source={require('../../assets/images/splashscreen_tmp.jpg')}
        resizeMode="contain"
        style={{ height: '100%' }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SplashScreen;

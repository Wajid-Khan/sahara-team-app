import React, { useEffect, useState } from 'react';
import {
  View,
  PermissionsAndroid,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { launchCamera } from 'react-native-image-picker';
import Geolocation from 'react-native-geolocation-service';
import Icon from 'react-native-vector-icons/Ionicons';

// Function to get permission for location
const requestLocationPermission = async () => {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: 'Geolocation Permission',
        message: 'Can we access your location?',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  } catch (err) {
    return false;
  }
};

// Function to request camera permission
const requestCameraPermission = async () => {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA,
      {
        title: 'Camera Permission',
        message: 'This app needs access to your camera to take pictures.',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  } catch (err) {
    console.warn(err);
    return false;
  }
};

const UploadImages = ({ navigation, route }) => {
  const { visit_id, visit_no } = route.params;
  const [imageUriList, setImageUriList] = useState([]);
  const [location, setLocation] = useState(null);

  const getLocation = async () => {
    const hasPermission = await requestLocationPermission();
    if (hasPermission) {
      Geolocation.getCurrentPosition(
        position => {
          setLocation(position);
          console.log('Location:', position);
        },
        error => {
          console.error('Location error:', error);
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
      );
    } else {
      Alert.alert('Permission Denied', 'Location permission is required.');
    }
  };

  const captureImage = async () => {
    const hasCameraPermission = await requestCameraPermission();
    if (!hasCameraPermission) {
      Alert.alert(
        'Camera Permission Denied',
        'Please allow camera access to take pictures.',
      );
      return;
    }

    const options = {
      mediaType: 'photo',
      cameraType: 'back',
      saveToPhotos: true,
    };

    launchCamera(options, response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.error('ImagePicker Error:', response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        const uri = response.assets[0].uri;
        setImageUriList([...imageUriList, uri]);
        console.log('Captured Image:', uri);
      }
    });
  };

  useEffect(() => {
    navigation.setOptions({
      title: visit_no ? `Visit No. ${visit_no}` : 'Upload Images',
    });
  }, [navigation, visit_no]);

  const renderItem = ({ item }) => {
    if (item === 'add_image') {
      return (
        <TouchableOpacity
          style={styles.addImageContainer}
          onPress={() => {
            getLocation().then(res => {
              if (res) {
                captureImage();
              }
            });
          }}
        >
          <Icon name="add" size={50} color="#999" />
        </TouchableOpacity>
      );
    } else {
      return (
        <View style={styles.imageContainer}>
          <Image source={{ uri: item }} style={styles.imageStyle} />
        </View>
      );
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        <FlatList
          data={[...imageUriList, 'add_image']}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          numColumns={2}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  imageContainer: {
    width: '45%',
    height: 150,
    margin: 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    overflow: 'hidden',
  },
  imageStyle: {
    width: '100%',
    height: '100%',
  },
  addImageContainer: {
    width: '45%',
    height: 150,
    margin: 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    backgroundColor: '#f2f2f2',
  },
});

export default UploadImages;

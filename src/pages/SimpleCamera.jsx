import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Button,
  Image,
  StyleSheet,
  Alert,
  PermissionsAndroid,
  Linking,
  Platform,
  ScrollView,
  Modal,
  TouchableOpacity,
  Text,
  Animated,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { launchCamera } from 'react-native-image-picker';
import axios from 'axios';
import Geolocation from 'react-native-geolocation-service';
import Loading from '../components/Loading';
import { useFocusEffect } from '@react-navigation/native';
import { getVisitorById } from '../utils/api';
import Icon from 'react-native-vector-icons/Ionicons';
import { theme, whiteBackground } from '../../theme';
import haversine from 'haversine-distance';
import { stat } from 'react-native-fs';

// Function to request camera permission
const requestCameraPermission = async () => {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA,
      {
        title: 'Camera Permission',
        message: 'App needs camera access to take pictures',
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

// Function to request location permission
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
    console.warn(err);
    return false;
  }
};

// Redirect to app settings
const openAppSettings = () => {
  Linking.openSettings();
};

const SimpleCamera = ({ navigation, route }) => {
  const { visit_no, lat, lng, visit_id, visit_status } = route.params;
  const [imageUri, setImageUri] = useState(null);
  const [isImageCaptured, setIsImageCaptured] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [location, setLocation] = useState(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const [hasLocationPermission, setHasLocationPermission] = useState(false);
  const [visitImages, setVisitImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageOpacity] = useState(new Animated.Value(0));
  const [noImagesFound, setNoImagesFound] = useState(false);
  const [visitData, setVisitData] = useState([]);
  const [isLocationFetch, setIsLocationFetch] = useState(false);

  // Function to open device settings
  const openAppSettings = () => {
    Linking.openSettings();
  };

  // Fetch visit data by ID
  const fetchVisits = async () => {
    setIsLoading(true);
    try {
      const response = await getVisitorById(visit_id);
      setVisitData(response?.data || []); // Directly set the data into state
    } catch (error) {
      console.error('Error fetching visits data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to get the location
  const getLocation = async () => {
    return new Promise(async resolve => {
      try {
        // Ensure we have permission to access location
        const hasLocationPermission = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );

        if (hasLocationPermission !== PermissionsAndroid.RESULTS.GRANTED) {
          Alert.alert(
            'Location Permission Denied',
            'Please allow location access.',
          );
          resolve(false);
          return;
        }

        // Log permission status and proceed to fetch location
        console.log('Location Permission Granted:', hasLocationPermission);

        Geolocation.getCurrentPosition(
          position => {
            setLocation(position);
            resolve(true);
          },
          error => {
            console.error('Location error:', error);
            Alert.alert(
              'Location Error',
              `Error fetching location: ${error.message}`,
            );
            resolve(false);
          },
          {
            enableHighAccuracy: true, // Ensure high accuracy for GPS data
            timeout: 10000, // Timeout after 25 seconds
            maximumAge: 10000, // Use cached location data if available
          },
        );
      } catch (error) {
        console.error('Error requesting location permission:', error);
        resolve(false);
      }
    });
  };

  const captureImage = async () => {
    setIsLocationFetch(true);
    const locationAvailable = await getLocation();
    setIsLocationFetch(false);
    // console.log('locationAvailable: ' + JSON.stringify(locationAvailable))
    if (!locationAvailable) {
      Alert.alert(
        'Location Error',
        'Unable to fetch location. Please ensure GPS or network-based location is enabled.',
        [
          {
            text: 'Go to Settings',
            onPress: openAppSettings,
          },
          { text: 'Cancel', style: 'cancel' },
        ],
      );
      return;
    }

    const fetchedLocation = {
      latitude: visitData?.lat,
      longitude: visitData?.lng,
    };
    const currentLocation = {
      latitude: location?.coords?.latitude,
      longitude: location?.coords?.longitude,
    };
    console.log('fetchedLocation' + JSON.stringify(fetchedLocation));
    console.log('currentLocation' + JSON.stringify(currentLocation));
    const distance = haversine(fetchedLocation, currentLocation);
    const tolerance = 20000; // 2000 meters tolerance

    if (distance > tolerance) {
      Alert.alert(
        'Location Mismatch',
        'The current location does not match the required latitude/longitude.',
      );
      return;
    }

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
      // Add these parameters to control image dimensions
      quality: 0.8, // Quality (0-1)
      maxWidth: 1024, // Maximum width in pixels
      maxHeight: 1024, // Maximum height in pixels
      // Optional: maintain aspect ratio
      aspectRatio: [1, 1], // Square aspect ratio [width, height]
    };
    launchCamera(options, response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.error('ImagePicker Error:', response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        const uri = response.assets[0].uri;
        const width = response.assets[0].width; // Actual width after resizing
        const height = response.assets[0].height; // Actual height after resizing

        console.log(`Captured Image: ${uri}\nDimensions: ${width}x${height}`);
        setImageUri(uri);
        setIsImageCaptured(true);
      }
    });
  };

  // Function to upload the image
  const uploadImage = async () => {
    if (!imageUri) {
      Alert.alert('No Image', 'Please capture an image first.');
      return;
    }

    const fileStats = await stat(imageUri);
    if (fileStats.size > 2 * 1024 * 1024) {
      Alert.alert('Image too large', 'Please capture a smaller image.');
      return;
    }

    const formData = new FormData();
    const fileName = imageUri.split('/').pop();
    const fileType = imageUri.match(/\.(\w+)$/)?.[1]; // Get file extension (e.g., jpg, png)
    formData.append('file', {
      uri: imageUri,
      type: `image/${fileType}`, // Adjust the type dynamically
      name: fileName,
    });

    formData.append('folderFieldName', 'visit_no');
    formData.append('visit_no', visit_no);

    setUploading(true); // Show that the upload is in progress

    try {
      const live_url = 'https://api.saharaindustryindia.com';
      const local_url = 'http://localhost:3006';
      const response = await axios.post(
        `${live_url}/api/visit/upload`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      );
      console.log('Upload Success:', response.data);
      Alert.alert(
        'Upload Success',
        'Your image has been uploaded successfully.',
      );

      // Refresh images after a successful upload
      fetchVisitImages();
    } catch (error) {
      console.error('Upload Error:', error);
      Alert.alert('Upload Failed', 'There was an error uploading your image.');
      // Handle specific errors
      if (error.message.includes('permission')) {
        throw new Error('Please enable storage permissions');
      } else if (error.message.includes('cancel')) {
        throw new Error('Image selection cancelled');
      } else if (error.response?.status === 413) {
        throw new Error(
          'Image is too large after compression. Try a smaller image.',
        );
      } else {
        throw new Error('Upload failed. Please try again.');
      }
    } finally {
      // Clear the captured image after successful upload
      setImageUri(null);
      setIsImageCaptured(false);
      setUploading(false); // Reset the uploading state
    }
  };

  handleRemoveImage = () => {
    setImageUri(null);
    setIsImageCaptured(false);
    fetchVisitImages();
    fetchVisits();
  };

  // Function to fetch visit images by visit_no
  const fetchVisitImages = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(
        `https://api.saharaindustryindia.com/api/visit/images/${visit_no}`,
      );

      if (response.status === 200) {
        // Update state with images if the request is successful
        setVisitImages(response?.data?.images || []);
        setNoImagesFound(response?.data?.images?.length === 0);
      }
    } catch (error) {
      if (error.response) {
        // Check if the error status is 404
        if (error.response.status === 404) {
          setNoImagesFound(true);
          setVisitImages([]);
        } else {
          Alert.alert(
            'Error',
            `An error occurred: ${
              error.response.data.message || 'Unknown error'
            }`,
          );
        }
      } else {
        // If error.response is undefined, it might be a network error or timeout
        console.error('Network or server error:', error.message);
        Alert.alert('Network Error', 'Please check your internet connection.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Function to delete an image
  const deleteImage = async image => {
    try {
      const fileName = image.split('/').pop();
      console.log('fileName: ' + fileName);
      const response = await axios.delete(
        `https://api.saharaindustryindia.com/api/visit/image/delete/${visit_no}/${fileName}`,
      );
      Alert.alert('Delete Success', 'Image has been deleted successfully.');
      fetchVisitImages();
    } catch (error) {
      console.error('Delete Error:', error);
      Alert.alert('Delete Failed', 'There was an error deleting the image.');
    }
  };

  // Open the image in full screen
  const openFullScreen = image => {
    setSelectedImage(image);
    setModalVisible(true);
    Animated.timing(imageOpacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  // Close the full-screen modal
  const closeFullScreen = () => {
    Animated.timing(imageOpacity, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setModalVisible(false);
      setSelectedImage(null);
    });
  };

  const renderItem = ({ item }) => {
    return (
      <View style={styles.imageContainer}>
        <TouchableOpacity onPress={() => openFullScreen(item)}>
          <Image source={{ uri: item }} style={styles.imageStyle} />
        </TouchableOpacity>
        {!['Completed', 'Rescheduled', 'Cancel'].includes(visit_status) && (
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() =>
              Alert.alert(
                'Delete Image',
                'Are you sure you want to delete this image?',
                [
                  { text: 'Cancel', style: 'cancel' },
                  {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => deleteImage(item),
                  },
                ],
              )
            }
          >
            <Icon name="trash" size={16} color="#fff" />
          </TouchableOpacity>
        )}
      </View>
    );
  };

  const LocationLoader = () => {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.loaderText}>
          Please wait, fetching location information
        </Text>
      </View>
    );
  };

  // Use useFocusEffect to fetch images when screen is focused
  useFocusEffect(
    useCallback(() => {
      fetchVisitImages();
      fetchVisits();
    }, [visit_no, visit_id]),
  );

  // Call API and fetch permissions on component mount
  useEffect(() => {
    (async () => {
      const cameraGranted = await requestCameraPermission();
      setHasCameraPermission(cameraGranted);

      const locationGranted = await requestLocationPermission();
      setHasLocationPermission(locationGranted);
    })();
    fetchVisitImages();
  }, []);

  useEffect(() => {
    navigation.setOptions({
      title: visit_no ? `Visit# ${visit_no}` : 'Upload Images',
    });
  }, [navigation, visit_no]);

  return (
    <SafeAreaView style={{ flex: 1, marginBottom: 20 }}>
      <Loading isLoading={isLoading} />
      {isLocationFetch && <LocationLoader />}

      <View style={styles.container}>
        {!hasCameraPermission && !hasLocationPermission && (
          <Button title="Go to Settings" onPress={openAppSettings} />
        )}

        <View style={[styles.container, { marginBottom: 50 }]}>
          {noImagesFound ? (
            <Text style={styles.noImagesText}>
              No images found for this visit number.
            </Text>
          ) : (
            <FlatList
              data={visitImages}
              renderItem={renderItem}
              keyExtractor={(item, index) => index.toString()}
              numColumns={2}
              contentContainerStyle={styles.gridContainer}
            />
          )}

          {imageUri && (
            <View>
              <Image source={{ uri: imageUri }} style={styles.image} />
              <Button
                color={theme.colors.secondary}
                title={uploading ? 'Uploading...' : 'Upload Image'}
                onPress={uploadImage}
                disabled={uploading} // Disable the button while uploading
              />
              <Button
                title="Remove Image"
                color="red"
                onPress={handleRemoveImage}
              />
            </View>
          )}
        </View>
      </View>
      {/* Floating capture button */}
      {!['Completed', 'Rescheduled', 'Cancel'].includes(visit_status) && (
        <TouchableOpacity style={styles.captureButton} onPress={captureImage}>
          <Icon name="camera-outline" size={24} color="white" />
        </TouchableOpacity>
      )}

      {/* Full-screen modal for image */}
      {modalVisible && (
        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
          onRequestClose={closeFullScreen}
        >
          <View style={styles.modalContainer}>
            <TouchableOpacity
              onPress={closeFullScreen}
              style={styles.closeButton}
            >
              <Text style={styles.closeButtonText}>X</Text>
            </TouchableOpacity>
            <Animated.Image
              source={{ uri: selectedImage }}
              style={[styles.fullScreenImage, { opacity: imageOpacity }]}
            />
          </View>
        </Modal>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  gridContainer: {
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
  loaderContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: whiteBackground,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  loaderText: {
    fontSize: 20,
    color: theme.colors.black,
  },
  imageContainer: {
    margin: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageStyle: {
    width: 150,
    height: 150,
    borderRadius: 8,
    borderColor: '#ddd',
    borderWidth: 1,
  },
  deleteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#dc3545',
    borderRadius: 15,
    padding: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullScreenImage: {
    width: '80%',
    height: '80%',
    resizeMode: 'contain',
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 1,
  },
  closeButtonText: {
    fontSize: 24,
    color: '#fff',
  },
  image: {
    width: 200,
    height: 200,
    marginTop: 20,
  },
  noImagesText: {
    textAlign: 'center',
    color: 'grey',
    marginTop: 20,
    fontSize: 16,
  },
  captureButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: theme.colors.primary,
    borderRadius: 30,
    padding: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SimpleCamera;

import React, { useEffect, useState } from 'react';
import { View, Text, Button, Alert, Image } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { launchCamera } from 'react-native-image-picker';

const CaptureImage = () => {
    const [currentLocation, setCurrentLocation] = useState(null);
    const [images, setImages] = useState([]);
    const [permissionsGranted, setPermissionsGranted] = useState(false);

    // Step 1: Check Permissions on Load
    useEffect(() => {
        const checkPermissions = async () => {
            const locationStatus = await check(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);
            const cameraStatus = await check(PERMISSIONS.ANDROID.CAMERA);

            if (
                locationStatus === RESULTS.GRANTED &&
                cameraStatus === RESULTS.GRANTED
            ) {
                setPermissionsGranted(true);
            } else {
                Alert.alert(
                    'Permissions Required',
                    'Location and Camera permissions are required for capturing images.',
                    [
                        { text: 'Grant Permissions', onPress: requestPermissions }
                    ]
                );
            }
        };

        checkPermissions();
    }, []);

    // Request Permissions
    const requestPermissions = async () => {
        await request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);
        await request(PERMISSIONS.ANDROID.CAMERA);
        setPermissionsGranted(true);
    };


    // Step 2: Capture Image
    const captureImage = () => {
        const lat = 17.3849057;
        const long = 78.4137125;
        Alert.alert('Capture image');
        if (!permissionsGranted) {
            Alert.alert('Permissions Required', 'Please grant required permissions.');
            return;
        }

        // Check if location is enabled
        Geolocation.getCurrentPosition(
            position => {
                const { latitude, longitude } = position.coords;
                setCurrentLocation({ latitude, longitude });

                // Step 3: Compare Lat-Long with Fetched Lat-Long
                const distance = calculateDistance(lat, long, latitude, longitude);

                if (distance <= 200) {
                    // Open Camera
                    launchCamera(
                        { mediaType: 'photo', saveToPhotos: true },
                        response => {
                            if (response.didCancel) {
                                console.log('User cancelled camera');
                            } else if (response.errorMessage) {
                                console.error(response.errorMessage);
                            } else {
                                const source = { uri: response.assets[0].uri };
                                uploadImage(source);
                            }
                        }
                    );
                } else {
                    Alert.alert(
                        'Location Mismatch',
                        'Your current location does not match the visit location.'
                    );
                }
            },
            error => {
                Alert.alert('Location Error', 'Please enable location services.');
            },
            { enableHighAccuracy: true }
        );
    };

    // Upload Image Function
    const uploadImage = async (image) => {
        // Upload logic here
        // Assuming upload successful, update images
        // setImages(prevImages => [...prevImages, image]);
    };

    // Utility to Calculate Distance (Haversine formula or similar)
    const calculateDistance = (lat1, lon1, lat2, lon2) => {
        const R = 6371e3; // Earth's radius in meters
        const φ1 = (lat1 * Math.PI) / 180;
        const φ2 = (lat2 * Math.PI) / 180;
        const Δφ = ((lat2 - lat1) * Math.PI) / 180;
        const Δλ = ((lon2 - lon1) * Math.PI) / 180;

        const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ / 2) * Math.sin(Δλ / 2);

        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

        return R * c;
    };

    return (
        <View style={{ flex: 1 }}>
            <Text>Visit ID: VS09876</Text>
            <Button title="Capture Image" onPress={captureImage} />

            {/* <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                {images.map((image, index) => (
                    <Image
                        key={index}
                        source={image}
                        style={{ width: 100, height: 100, margin: 5 }}
                    />
                ))}
            </View> */}
        </View>
    );
};

export default CaptureImage;

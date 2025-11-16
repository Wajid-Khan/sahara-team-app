import React, { useEffect, useState } from 'react';
import { View, Text, Button, Alert, Image, StyleSheet, Linking } from 'react-native';
import { Camera, useCameraDevices } from 'react-native-vision-camera';
import { PermissionsAndroid } from 'react-native';
import RNFS from 'react-native-fs'; // Ensure you have react-native-fs installed

export default function CameraScreen2() {
    const [hasPermission, setHasPermission] = useState(false);
    const [cameraReady, setCameraReady] = useState(false);
    const [imagePath, setImagePath] = useState(null);
    const [permissionsDenied, setPermissionsDenied] = useState(false);

    const devices = useCameraDevices();
    const device = devices.back;

    // Request permission for the camera
    const requestPermissions = async () => {
        try {
            const cameraPermission = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.CAMERA
            );

            if (cameraPermission === PermissionsAndroid.RESULTS.GRANTED) {
                Alert.alert('Permissions granted', 'You can now use the camera.');
                setHasPermission(true);
            } else if (cameraPermission === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
                Alert.alert(
                    'Camera Permission Needed',
                    'You have permanently denied camera permission. Please go to settings to enable it.',
                    [
                        { text: 'Cancel', style: 'cancel' },
                        { text: 'Go to Settings', onPress: () => Linking.openSettings() },
                    ]
                );
                setPermissionsDenied(true);
            } else {
                Alert.alert('Permission denied', 'Camera permission is not granted.');
                setPermissionsDenied(true);
            }
        } catch (err) {
            console.warn(err);
        }
    };

    useEffect(() => {
        requestPermissions();
    }, []);

    // Capture the image and save to custom directory
    const captureImage = async () => {
        if (cameraReady && device && hasPermission) {
            try {
                const photo = await Camera.capture();
                const path = `${RNFS.ExternalDirectoryPath}/photo_${Date.now()}.jpg`;

                // Ensure directory exists
                await RNFS.mkdir(`${RNFS.ExternalDirectoryPath}`);

                // Move the captured photo to custom directory
                await RNFS.moveFile(photo.uri, path);

                setImagePath(path);
                Alert.alert('Image Saved!', `Image saved at ${path}`);
            } catch (err) {
                console.error(err);
                Alert.alert('Error', 'Failed to take picture.');
            }
        } else {
            Alert.alert('Error', 'Camera not ready or permissions not granted.');
        }
    };

    // Retry button to re-request permissions
    const retryPermissions = () => {
        requestPermissions();
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Camera Example</Text>

            {device ? (
                <Camera
                    style={styles.camera}
                    device={device}
                    isActive={hasPermission}
                    onInitialized={() => setCameraReady(true)}
                    onError={(err) => console.error(err)}
                />
            ) : (
                <Text style={styles.text}>Loading camera...</Text>
            )}

            <Button title="Take Picture" onPress={captureImage} disabled={!hasPermission || !cameraReady} />

            {permissionsDenied && (
                <Button title="Retry Permissions" onPress={retryPermissions} />
            )}

            {imagePath && (
                <View style={styles.imageContainer}>
                    <Text>Image Path: {imagePath}</Text>
                    <Image source={{ uri: 'file://' + imagePath }} style={styles.image} />
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 20,
        marginBottom: 20,
    },
    camera: {
        width: '100%',
        height: '60%',
    },
    text: {
        marginTop: 20,
        fontSize: 16,
    },
    imageContainer: {
        marginTop: 20,
        alignItems: 'center',
    },
    image: {
        width: 100,
        height: 100,
        marginTop: 10,
    },
});

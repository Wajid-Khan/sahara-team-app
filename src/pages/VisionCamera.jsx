import React, { useEffect, useState, useRef } from 'react';
import { Text, View, Button, Image, ActivityIndicator } from 'react-native';
import { Camera, useCameraDevices } from 'react-native-vision-camera';

const VisionCamera = () => {
    const [cameraPermission, setCameraPermission] = useState(null);
    const [capturedPhoto, setCapturedPhoto] = useState(null);
    const [showPreview, setShowPreview] = useState(false);
    const [cameraReady, setCameraReady] = useState(false);

    // Using useCameraDevices hook to access all available camera devices
    const devices = useCameraDevices();
    const device = devices.back; // Choose the back camera device

    const camera = useRef(null); // Reference to the Camera component

    // Function to check and request camera permission
    const checkCameraPermission = async () => {
        const status = await Camera.getCameraPermissionStatus();
        console.log('status', status);

        if (status === 'granted') {
            setCameraPermission(true);
        } else if (status === 'notDetermined') {
            const permission = await Camera.requestCameraPermission();
            setCameraPermission(permission === 'authorized');
        } else {
            setCameraPermission(false);
        }
    };

    useEffect(() => {
        checkCameraPermission();
    }, []);

    if (cameraPermission === null) {
        return <Text>Checking camera permission...</Text>;
    } else if (!cameraPermission) {
        return <Text>Camera permission not granted</Text>;
    }

    if (!device) {
        return <Text>No camera device available</Text>;
    }

    // Function to capture a photo
    const takePhoto = async () => {
        try {
            if (!camera.current || !cameraReady) {
                console.error('Camera is not ready or camera reference is not available.', camera.current);
                return;
            }

            const photo = await camera.current.takePhoto();
            console.log(photo);

            if (photo) {
                setCapturedPhoto(`file://${photo.path}`);
                setShowPreview(true);
            } else {
                console.error('Photo captured is undefined or empty.');
            }
        } catch (error) {
            console.error('Error capturing photo:', error);
        }
    };

    const confirmPhoto = () => {
        // User confirmed, further actions with the captured photo
        console.log('Photo confirmed:', capturedPhoto);
        setShowPreview(false); // Hide the preview after confirmation
    };

    const retakePhoto = () => {
        // User wants to retake the photo
        setCapturedPhoto(null); // Clear the captured photo
        setShowPreview(false); // Hide the preview
    };

    // Camera is ready callback
    const onCameraReady = () => {
        console.log('Camera is ready');
        setCameraReady(true);
    };

    return (
        <View style={{ flex: 1 }}>
            {cameraReady ? (
                <Camera
                    style={{ flex: 1 }}
                    device={device}
                    isActive={true}
                    ref={camera}
                    onInitialized={onCameraReady} // Ensure this callback is used to know when camera is ready
                    photo={true}
                    video={true}
                />
            ) : (
                <ActivityIndicator size="large" color="#0000ff" />
            )}

            {showPreview && capturedPhoto ? (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <Image
                        source={{ uri: capturedPhoto }}
                        style={{ width: 300, height: 300, marginBottom: 20 }}
                    />
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Button title="Retake" onPress={retakePhoto} />
                        <Button title="Confirm" onPress={confirmPhoto} />
                    </View>
                </View>
            ) : (
                <View style={{ flexDirection: 'row', justifyContent: 'space-evenly' }}>
                    <Button title="Take Photo" onPress={takePhoto} />
                </View>
            )}
        </View>
    );
};

export default VisionCamera;

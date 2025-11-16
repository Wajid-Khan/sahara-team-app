import React, { useState, useEffect } from 'react';
import { View, Text, Button, Image, FlatList, Modal, TouchableOpacity, Alert } from 'react-native';
import { launchCamera } from 'react-native-image-picker';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import RNFS from 'react-native-fs';

const CameraScreen = () => {
    const [images, setImages] = useState([]);
    const [showModal, setShowModal] = useState(false);

    // Function to check camera permission
    const checkCameraPermission = async () => {
        const result = await request(PERMISSIONS.ANDROID.CAMERA);
        if (result === RESULTS.GRANTED) {
            openCamera();
        } else {
            setShowModal(true);
        }
    };

    // Function to open camera and take a picture
    const openCamera = () => {
        launchCamera({ mediaType: 'photo' }, async (response) => {
            if (response.didCancel) {
                console.log('User cancelled camera');
            } else if (response.errorCode) {
                console.log('Camera Error: ', response.errorMessage);
            } else {
                const uri = response.assets[0].uri;
                saveImageToCustomDir(uri);
            }
        });
    };

    // Function to create a custom directory and save image
    const saveImageToCustomDir = async (uri) => {
        try {
            const saharaDir = `${RNFS.ExternalDirectoryPath}/SaharaTeam`;
            await RNFS.mkdir(saharaDir); // Create custom directory if it doesn't exist

            const fileName = `photo_${Date.now()}.jpg`;
            const newFilePath = `${saharaDir}/${fileName}`;

            // Move image to the custom directory
            await RNFS.moveFile(uri, newFilePath);

            Alert.alert('Image Saved', `Image saved to: ${newFilePath}`);
            fetchImages(); // Fetch images again after saving
        } catch (error) {
            console.log('Error saving image: ', error);
        }
    };

    // Function to fetch images from the custom directory
    const fetchImages = async () => {
        const saharaDir = `${RNFS.ExternalDirectoryPath}/SaharaTeam`;

        try {
            const files = await RNFS.readDir(saharaDir); // Read the directory
            const imageFiles = files.filter(file => file.isFile()); // Filter for files only
            const imagePaths = imageFiles.map(file => file.path); // Get the image paths
            setImages(imagePaths); // Update state with image paths
        } catch (error) {
            console.log('Error reading directory: ', error);
        }
    };

    // Fetch images when the component mounts
    useEffect(() => {
        fetchImages();
    }, []);

    // Render each image in the FlatList
    const renderImageItem = ({ item }) => (
        <Image source={{ uri: item }} style={{ width: 100, height: 100, margin: 5 }} />
    );

    return (
        <View style={{ flex: 1, padding: 20 }}>
            <Text style={{ fontSize: 18, textAlign: 'center' }}>SaharaTeam Camera</Text>
            <Button title="Take Picture" onPress={checkCameraPermission} />

            {/* Display saved images in a FlatList */}
            {renderImageItem &&
                <FlatList
                    data={images}
                    keyExtractor={(item) => item}
                    renderItem={renderImageItem}
                    numColumns={3}
                    contentContainerStyle={{ marginTop: 20 }}
                />
            }
            {/* Modal for Permission Request */}
            <Modal visible={showModal} transparent animationType="slide">
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <View style={{ width: 300, padding: 20, backgroundColor: 'white', borderRadius: 10 }}>
                        <Text style={{ fontSize: 18, marginBottom: 20 }}>Camera Permission Required</Text>
                        <Button title="Grant Permission" onPress={() => { setShowModal(false); checkCameraPermission(); }} />
                        <TouchableOpacity onPress={() => setShowModal(false)} style={{ marginTop: 20 }}>
                            <Text style={{ color: 'red' }}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

export default CameraScreen;

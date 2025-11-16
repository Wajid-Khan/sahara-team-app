import React, { useState } from 'react';
import { View, Button, Image, Alert, StyleSheet } from 'react-native';
import { launchCamera } from 'react-native-image-picker';

export default function NewCamera() {
    const [imageUri, setImageUri] = useState(null);
    // Function to capture an image using the camera
    const captureImage = () => {
        const options = {
            mediaType: 'photo',
            cameraType: 'back',
            saveToPhotos: true,
        };
        launchCamera(options, response => {
            if (response.didCancel) {
                console.log('User cancelled image picker');
            } else if (response.errorCode) {
                console.log('ImagePicker Error: ', response.errorMessage);
            } else {
                const uri = response.assets[0].uri;
                setImageUri(uri);
            }
        });
    };

    // Function to upload the image to the server
    const uploadImage = () => {
        if (!imageUri) {
            Alert.alert('No image selected', 'Please capture an image first.');
            return;
        }
    }
    const formData = new FormData();
    formData.append('file', {
        uri: imageUri,
        name: 'photo.jpg',
        type: 'image/jpeg',
    });


    return (
        <View style={styles.container}>
            <Button title="Capture Image" onPress={captureImage} />
            {imageUri && (
                <>
                    <Image source={{ uri: imageUri }} style={styles.imagePreview} />
                    <Button title="Upload Image" onPress={uploadImage} />
                </>
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    imagePreview: {
        width: 300,
        height: 300,
        marginVertical: 20,
    },
});
import { View, Text, PermissionsAndroid } from 'react-native'
import React from 'react'

const ImageStorage = () => {
    const requestImagePermission = async () => {
        try {
            const granted = await PermissionsAndroid.requestMultiple([
                PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
                PermissionsAndroid.PERMISSIONS.READ_MEDIA_VIDEO,
            ],
                {
                    title: 'Storage Permission',
                    message: 'App needs access to your storage to read files.',
                    buttonPositive: 'OK',
                },
            );
            if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                console.log('Storage permission granted', granted);
            } else {
                console.log('Storage permission denied', granted);
            }
        } catch (err) {
            console.warn(err);
        }
    };
    requestImagePermission();
    return (
        <View>
            <Text>Storage</Text>
        </View>
    )
}

export default ImageStorage
// import { useFocusEffect } from '@react-navigation/native';
// import React, { useCallback, useState } from 'react';
// import { View, Text, Button, StyleSheet, PermissionsAndroid, Platform } from 'react-native';
// import Geolocation from 'react-native-geolocation-service';

// const Location = () => {
//     const [latitude, setLatitude] = useState(null);
//     const [longitude, setLongitude] = useState(null);
//     const [location, setLocation] = useState(null);
//     const [errorMessage, setErrorMessage] = useState(null);

//     Geolocation.getCurrentPosition(
//         position => {
//             console.log(position);
//             setLocation(position);
//         },
//         error => {
//             console.log(error.code, error.message);
//             setLocation(false);
//         },
//         { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 }
//     );

//     const requestLocationPermission = async () => {
//         if (Platform.OS === 'android') {
//             const granted = await PermissionsAndroid.request(
//                 PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
//             );
//             if (granted === PermissionsAndroid.RESULTS.GRANTED) {
//                 getCurrentLocation();
//             } else {
//                 setErrorMessage('Location permission denied');
//             }
//         } else {
//             getCurrentLocation();
//         }
//     };

//     const getCurrentLocation = () => {
//         Geolocation.getCurrentPosition(
//             (position) => {
//                 setLatitude(position.coords.latitude);
//                 setLongitude(position.coords.longitude);
//                 setErrorMessage(null);
//             },
//             (error) => {
//                 setErrorMessage('Unable to get location: ' + error.message);
//             },
//             { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
//         );
//     };

//     useFocusEffect(
//         useCallback(() => {
//             getCurrentLocation();
//         }, [])
//     );

//     return (
//         <View style={styles.container}>
//             <Text style={styles.title}>Capture Location</Text>
//             <Button title="Capture Location" onPress={requestLocationPermission} />
//             {latitude && longitude ? (
//                 <View style={styles.coordinatesContainer}>
//                     <Text style={styles.coordinateText}>Latitude: {latitude}</Text>
//                     <Text style={styles.coordinateText}>Longitude: {longitude}</Text>
//                 </View>
//             ) : (
//                 errorMessage ? (
//                     <Text style={styles.errorMessage}>{errorMessage}</Text>
//                 ) : (
//                     <Text style={styles.infoText}>Location not captured yet.</Text>
//                 )
//             )}
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//         padding: 20,
//     },
//     title: {
//         fontSize: 24,
//         marginBottom: 20,
//     },
//     coordinatesContainer: {
//         marginTop: 20,
//     },
//     coordinateText: {
//         fontSize: 18,
//         marginBottom: 5,
//     },
//     errorMessage: {
//         color: 'red',
//         marginTop: 20,
//     },
//     infoText: {
//         marginTop: 20,
//         fontSize: 16,
//     },
// });

// export default Location;

import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { View, Text, Button, StyleSheet, PermissionsAndroid, Platform } from 'react-native';
import Geolocation from 'react-native-geolocation-service';

const Location = ({ onLocationCaptured }) => {
    const [latitude, setLatitude] = useState(null);
    const [longitude, setLongitude] = useState(null);
    const [errorMessage, setErrorMessage] = useState(null);

    const requestLocationPermission = async () => {
        if (Platform.OS === 'android') {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
            );
            if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                getCurrentLocation();
            } else {
                setErrorMessage('Location permission denied');
            }
        } else {
            getCurrentLocation();
        }
    };

    const getCurrentLocation = () => {
        Geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                setLatitude(latitude);
                setLongitude(longitude);
                setErrorMessage(null);
                // Call the parent component's callback with the location
                if (onLocationCaptured) {
                    onLocationCaptured({ latitude, longitude });
                }
            },
            (error) => {
                setErrorMessage('Unable to get location: ' + error.message);
            },
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
        );
    };

    useFocusEffect(
        useCallback(() => {
            requestLocationPermission();
        }, [])
    );

    return (
        <View style={styles.container}>
            <Button title="Capture Location" onPress={requestLocationPermission} />
            {/* {latitude && longitude ? (
                <View style={styles.coordinatesContainer}>
                    <Text style={styles.coordinateText}>Latitude: {latitude}</Text>
                    <Text style={styles.coordinateText}>Longitude: {longitude}</Text>
                </View>
            ) : (
                errorMessage ? (
                    <Text style={styles.errorMessage}>{errorMessage}</Text>
                ) : (
                    <Text style={styles.infoText}>Location not captured yet.</Text>
                )
            )} */}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 24,
        marginBottom: 20,
    },
    coordinatesContainer: {
        marginTop: 20,
    },
    coordinateText: {
        fontSize: 18,
        marginBottom: 5,
    },
    errorMessage: {
        color: 'red',
        marginTop: 20,
    },
    infoText: {
        marginTop: 20,
        fontSize: 16,
    },
});

export default Location;

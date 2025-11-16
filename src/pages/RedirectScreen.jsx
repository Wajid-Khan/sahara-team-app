import { View, Text } from 'react-native';
import React, { useCallback, useEffect } from 'react';
import { useFocusEffect } from '@react-navigation/native';

const RedirectScreen = ({ navigation, route }) => {
    const { visit_id, visit_no, redirect } = route.params;

    useFocusEffect(
        useCallback(() => {
            navigation.navigate(redirect, { visit_id, visit_no });
        }, [visit_id])
    );

    return (
        <View>
            <Text>Loading...</Text>
        </View>
    );
};

export default RedirectScreen;

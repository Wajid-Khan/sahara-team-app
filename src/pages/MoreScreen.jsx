import React from 'react';
import { View, Text, Button } from 'react-native';

const MoreScreen = ({ navigation }) => {
    return (
        <View>
            <Text>Home Screen</Text>
            <Button title="Open Drawer" onPress={() => navigation.openDrawer()} />
        </View>
    );
};

export default MoreScreen;

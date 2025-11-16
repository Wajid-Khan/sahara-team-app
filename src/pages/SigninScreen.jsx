import React from 'react';
import { View, Text, Button } from 'react-native';

const SigninScreen = ({ navigation }) => {
    return (
        <View>
            <Text>Signin Screen</Text>
            <Button
                title="Sign In"
                onPress={() => {
                    // Set your authentication logic here
                }}
            />
            <Button title="Forgot Password?" onPress={() => navigation.navigate('ForgetPassword')} />
        </View>
    );
};

export default SigninScreen;

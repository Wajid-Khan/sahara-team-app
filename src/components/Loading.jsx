import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Spin from 'react-native-loading-spinner-overlay';

const Loading = ({ isLoading }) => {
    return (
        <View>
            <Spin
                visible={isLoading}
                textContent={'Loading...'}
                textStyle={{ color: '#FFF' }}
                overlayColor={'rgba(0, 0, 0, 0.7)'}
            />
        </View>
    )
}

const styles = StyleSheet.create({});

export default Loading



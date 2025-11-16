import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { theme } from '../../theme';

const Search = ({ searchText = 'Search...', onSearch }) => {
    const handleInputChange = (text) => {
        onSearch(text);
    };
    return (
        <View style={styles.container}>
            <TextInput
                placeholder={searchText}
                style={styles.input}
                placeholderTextColor="#000"
                onChangeText={handleInputChange}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 8,
        paddingVertical: 0,
        paddingHorizontal: 12,
        elevation: 4,
        position: 'relative',
        top: 0,
        marginHorizontal: 8,
        height: 40

    },
    icon: {
        marginRight: 8,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: '#000',
        letterSpacing: theme.other.letterSpacing
    },
});

export default Search;

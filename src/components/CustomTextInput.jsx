import React from 'react';
import { View, Text, TextInput } from 'react-native';

const CustomTextInput = ({
    label,
    value,
    onChangeText,
    placeholder,
    placeholderTextColor = '#aaa',
    keyboardType = 'default',
    maxLength,
    multiline = false,
    numberOfLines = 1,
    required = false,
    error,
    style,
    inputStyle,
    labelStyle,
    errorStyle
}) => {
    return (
        <View style={style}>
            {label && (
                <View style={{ flexDirection: 'row' }}>
                    <Text style={labelStyle}>{label}</Text>
                    {required && <Text style={{ color: 'red' }}> *</Text>}
                </View>
            )}
            <TextInput
                style={[
                    {
                        borderWidth: 1,
                        borderColor: error ? 'red' : (inputStyle?.borderColor || '#ccc'),
                        borderRadius: 6,
                        padding: 10,
                        marginTop: 6,
                        color: '#333',
                        backgroundColor: '#fff',
                        fontSize: 16
                    },
                    inputStyle,
                ]}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={placeholderTextColor}
                keyboardType={keyboardType}
                maxLength={maxLength}
                multiline={multiline}
                numberOfLines={numberOfLines}
            />
            {error && <Text style={errorStyle}>{error}</Text>}
        </View>
    );
};

export default CustomTextInput;

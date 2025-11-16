import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { theme } from '../../theme';

const CustomDropdown = ({
    label,
    required = false,
    data,
    value,
    onChange,
    placeholder = "Select an option",
    searchPlaceholder = "Search...",
    error = null,
    search = false,
    style = {},
    dropdownStyle = {},
    placeholderStyle = {},
    selectedTextStyle = {},
    inputSearchStyle = {},
    itemTextStyle = {},
    containerStyle = {},
    ...props
}) => {
    return (
        <View style={[styles.container, containerStyle]}>
            {label && (
                <View style={styles.labelContainer}>
                    <Text style={styles.label}>{label}</Text>
                    {required && <Text style={styles.required}> *</Text>}
                </View>
            )}

            <Dropdown
                style={[
                    styles.dropdown,
                    dropdownStyle,
                    error && styles.errorBorder
                ]}
                placeholderStyle={[styles.placeholderStyle, placeholderStyle]}
                selectedTextStyle={[styles.selectedTextStyle, selectedTextStyle]}
                inputSearchStyle={[styles.inputSearchStyle, inputSearchStyle]}
                itemTextStyle={[styles.itemTextStyle, itemTextStyle]}
                data={data}
                search={search}
                searchPlaceholder={searchPlaceholder}
                labelField="label"
                valueField="value"
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                {...props}
            />

            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    labelContainer: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    label: {
        fontWeight: 'bold',
        letterSpacing: theme?.other?.letterSpacing,
        color: '#333',
    },
    required: {
        color: 'red',
        fontSize: 14,
        fontWeight: '500',
    },
    dropdown: {
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 6,
        paddingHorizontal: 8,
        marginBottom: 5,
        backgroundColor: 'white',
    },
    placeholderStyle: {
        fontSize: 14,
        color: '#999',
    },
    selectedTextStyle: {
        fontSize: 14,
        color: '#000',
    },
    inputSearchStyle: {
        height: 40,
        fontSize: 14,
    },
    itemTextStyle: {
        fontSize: 14,
    },
    errorBorder: {
        borderColor: 'red',
    },
    errorText: {
        color: 'red',
        fontSize: 12,
        marginTop: 4,
    },
});

export default CustomDropdown;
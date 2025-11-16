import React, { useRef, useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import {
    View, Text, TextInput, TouchableOpacity, StyleSheet,
    Alert
} from 'react-native';
import { Modalize } from 'react-native-modalize';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Icon from 'react-native-vector-icons/Ionicons';
import moment from 'moment';
import { fetchClientTypes, getClients, getEmployees, getVisitStatus } from '../utils/api';
import { Dropdown } from 'react-native-element-dropdown';
import { theme } from '../../theme';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';


const ContactFilterModal = forwardRef(({ initialFilters, onApply, onReset }, ref) => {
    const modalRef = useRef(null);
    const [filter, setFilter] = useState(initialFilters);
    const [companies, setCompanies] = useState([]);
    const [status, setStatus] = useState([]);
    const minDate = moment();
    const maxDate = moment().add(30, 'days');
    const [clientType, setClientType] = useState([]);
    useEffect(() => {
        setFilter(initialFilters);
    }, [initialFilters]);

    const openModal = () => modalRef.current?.open();
    const closeModal = () => modalRef.current?.close();

    // Expose open/close methods to parent
    useImperativeHandle(ref, () => ({
        open: openModal,
        close: closeModal
    }));

    const handleApply = () => {
        onApply(filter);
        closeModal();
    };

    const handleReset = () => {
        onReset();
        closeModal();
    };

    const fetchData = async () => {
        try {
            const response = await fetchClientTypes();
            setClientType(response?.data);
        } catch (error) {
            console.error('Error fetching clients data:', error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <Modalize ref={modalRef} adjustToContentHeight>
            <View style={styles.modalContent}>
                {/* <Text style={styles.heading}>Filter</Text> */}
                <View style={styles.filterHeader}>
                    <Text style={styles.heading}>Filter</Text>
                    <TouchableOpacity onPress={() => closeModal()}>
                        <Text style={{ fontSize: 16 }}><MaterialIcons name="cancel" size={26} /></Text>
                    </TouchableOpacity>
                </View>

                {/* Client Dropdown */}
                <Dropdown
                    style={styles.dropdown}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    renderItem={(item, selected) => (
                        <View
                            style={{
                                height: 40, // ✅ use fixed height instead of maxHeight
                                justifyContent: 'center',
                                paddingHorizontal: 10,
                                backgroundColor: selected ? '#999' : '#fff',
                            }}
                        >
                            <Text style={{ fontSize: 16, color: selected ? '#fff' : '#333' }}>
                                {item.label}
                            </Text>
                        </View>
                    )}
                    data={[

                        ...clientType.map(client => ({
                            label: client.client_type,
                            value: client.client_type,
                        })),
                    ]}
                    labelField="label"
                    valueField="value"
                    placeholder="Client Type"
                    value={filter.client_type}
                    onChange={item => setFilter({ ...filter, client_type: item.value })}
                />


                {/* Visit No */}
                <TextInput
                    style={styles.input}
                    placeholder="Client No"
                    value={filter.visit_no}
                    onChangeText={(text) => setFilter({ ...filter, visit_no: text })}
                />


                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }}>
                    <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
                        <Text style={{ color: '#000', fontWeight: 'bold' }}>Reset</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.applyBtn} onPress={handleApply}>
                        <Text style={{ color: '#fff', fontWeight: 'bold' }}>Apply</Text>
                    </TouchableOpacity>
                </View>
            </View >
        </Modalize >
    );
});


const styles = StyleSheet.create({
    filterHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    filterIcon: {
        position: 'absolute',
        right: 16,
        top: 8,
        zIndex: 10,
        padding: 8
    },
    modalContent: {
        flex: 1,
        padding: 20,
    },
    heading: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        borderRadius: 5,
        marginBottom: 15,
        fontSize: 16,
        color: '#333'
    },

    resetBtn: {
        backgroundColor: '#eee',
        padding: 12,
        borderRadius: 6,
        flex: 1,
        marginRight: 10,
        alignItems: 'center'
    },
    applyBtn: {
        backgroundColor: '#395fcf',
        padding: 12,
        borderRadius: 6,
        flex: 1,
        marginLeft: 10,
        alignItems: 'center'
    },
    dropdown: {
        padding: 10,
        marginBottom: 15,
        // height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 5,
        // paddingHorizontal: 8,
    },
    placeholderStyle: {
        fontSize: 16,
        color: '#ccc',

    },
    selectedTextStyle: {
        fontSize: 16,
        color: '#333',

    },
});

export default ContactFilterModal;

import React, { useCallback, useMemo, useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert, SafeAreaView, Switch, Modal } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { moveAppointment, setOffline, clearError } from '../../store/appointmentSlice';
import { setCurrentUser } from '../../store/userSlice';
import AppointmentCard from '../../components/AppointmentCard';
import { styles } from './styles';
import moment from 'moment';
import { colors } from '../../theme/colors';
import { PERMISSIONS, ROLES } from '../../config/constants';

const Scheduler = () => {
    const dispatch = useDispatch();
    const stylists = useSelector((state: RootState) => state.user.stylists);
    const appointments = useSelector((state: RootState) => state.appointments.data);
    const isOffline = useSelector((state: RootState) => state.appointments.isOffline);
    const currentUser = useSelector((state: RootState) => state.user.currentUser);
    const errorFlag = useSelector((state: RootState) => state.appointments.error);

    const [selectedAppt, setSelectedAppt] = useState<any>(null);
    const [isPickerVisible, setPickerVisible] = useState(false);

    useEffect(() => {
        if (errorFlag) {
            Alert.alert("Conflict Alert", errorFlag, [
                { text: "OK", onPress: () => dispatch(clearError()) }
            ]);
        }
    }, [errorFlag, dispatch]);

    const flatData = useMemo(() => {
        const slots: any[] = [];
        const times = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00"];

        stylists.forEach(stylist => {
            times.forEach(time => {
                const appt = appointments.find(a => 
                    a.stylistId === stylist.id && moment(a.start).format('HH:mm') === time
                );
                
                slots.push({
                    id: `${stylist.id}-${time}`,
                    stylistName: stylist.name,
                    stylistColor: stylist.color,
                    stylistId: stylist.id,
                    time: time,
                    appointment: appt
                });
            });
        });
        return slots;
    }, [stylists, appointments]);

    const handleLongPress = useCallback((appt: any) => {
        if (!currentUser.permissions.includes(PERMISSIONS.APPT_MOVE)) {
            Alert.alert("Permission Denied", "Your role cannot move appointments.");
            return;
        }
        setSelectedAppt(appt);
        setPickerVisible(true);
    }, [currentUser]);

    const confirmNewTime = (hour: number, minute: number = 0) => {
        const newStart = moment(selectedAppt.start).set({ hour, minute, second: 0, millisecond: 0 }).toISOString();
        dispatch(moveAppointment({ id: selectedAppt.id, newStylistId: selectedAppt.stylistId, newStart }));
        setPickerVisible(false);
    };

    const toggleRole = () => {
        const isManager = currentUser.role === ROLES.MANAGER;
        dispatch(setCurrentUser({
            ...currentUser,
            role: isManager ? ROLES.STYLIST : ROLES.MANAGER,
            permissions: isManager ? [PERMISSIONS.APPT_READ] : [PERMISSIONS.APPT_READ, PERMISSIONS.APPT_MOVE, PERMISSIONS.APPT_CREATE]
        }));
    };

    const renderItem = ({ item }: any) => (
        <View style={styles.slotContainer}>
            <View style={styles.timeColumn}>
                <Text style={styles.timeText}>{moment(item.time, 'HH:mm').format('h:mm A')}</Text>
                <Text style={{ fontSize: 9, color: item.stylistColor, fontWeight: '800' }}>{item.stylistName.toUpperCase()}</Text>
            </View>

            <View style={styles.appointmentColumn}>
                {item.appointment ? (
                    <TouchableOpacity onLongPress={() => handleLongPress(item.appointment)}>
                        <AppointmentCard color={item.stylistColor}>
                            <AppointmentCard.Header clientName={item.appointment.clientName} />
                            <AppointmentCard.Details timeString={item.time} />
                        </AppointmentCard>
                    </TouchableOpacity>
                ) : (
                    <View style={styles.emptyColumn}>
                        <Text style={styles.emptyText}>Available Slot</Text>
                    </View>
                )}
            </View>
        </View>
    );

    const timeOptions = [
        { h: 10, m: 0 }, { h: 10, m: 30 },
        { h: 11, m: 0 }, { h: 11, m: 30 },
        { h: 13, m: 0 }, { h: 14, m: 0 },
        { h: 15, m: 0 }
    ];

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View style={{ flex: 1 }}>
                    <Text style={styles.headerTitle}>SALON CRM</Text>
                    <Text style={{ fontSize: 10, color: colors.text.muted, fontWeight: '700' }}>
                        LOGGED AS: <Text style={{ color: colors.primary }}>{currentUser.role.toUpperCase()}</Text>
                    </Text>
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <View style={{ alignItems: 'flex-end' }}>
                        <Text style={{ fontSize: 9, fontWeight: '700', color: colors.text.muted }}>OFFLINE</Text>
                        <Switch
                            value={isOffline}
                            onValueChange={(val) => dispatch(setOffline(val))}
                            thumbColor={isOffline ? colors.danger : '#f1f5f9'}
                        />
                    </View>
                    <TouchableOpacity onPress={toggleRole} style={styles.moveBtn}>
                        <Text style={styles.moveBtnText}>SWAP ROLE</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {isOffline && (
                <View style={{ backgroundColor: colors.danger + '10', padding: 8, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: colors.danger + '20' }}>
                    <Text style={styles.offlineStatus}>OFFLINE ENABLED • CHANGES QUEUED</Text>
                </View>
            )}
            
            <FlatList
                data={flatData}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
            />

            <Modal visible={isPickerVisible} transparent animationType="slide">
                <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <View style={{ backgroundColor: 'white', padding: 20, borderTopLeftRadius: 20, borderTopRightRadius: 20 }}>
                        <Text style={{ fontSize: 18, fontWeight: '800', marginBottom: 15 }}>Pick New Time</Text>
                        {timeOptions.map(opt => (
                            <TouchableOpacity 
                                key={`${opt.h}-${opt.m}`} 
                                onPress={() => confirmNewTime(opt.h, opt.m)} 
                                style={{ padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee', alignItems: 'center' }}
                            >
                                <Text style={{ fontWeight: '700' }}>
                                    {moment().set({hour: opt.h, minute: opt.m}).format('h:mm A')}
                                </Text>
                            </TouchableOpacity>
                        ))}
                        <TouchableOpacity onPress={() => setPickerVisible(false)} style={{ marginTop: 15, padding: 15, backgroundColor: '#f1f5f9', borderRadius: 10, alignItems: 'center' }}>
                            <Text style={{ color: 'red', fontWeight: '800' }}>CANCEL</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

export default Scheduler;

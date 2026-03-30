import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/colors';


const AppointmentCard = ({ children, color }: { children: React.ReactNode; color: string }) => {
    return (
        <View style={[styles.card, { borderLeftColor: color, backgroundColor: color + '15' }]}>
            {children}
        </View>
    );
};

const Header = ({ clientName }: { clientName: string }) => (
    <View style={styles.header}>
        <Text style={styles.clientName}>{clientName}</Text>
    </View>
);

const Details = ({ timeString }: { timeString: string }) => (
    <View style={styles.details}>
        <Text style={styles.timeText}>{timeString}</Text>
    </View>
);

const Actions = ({ children }: { children: React.ReactNode }) => (
    <View style={styles.actions}>
        {children}
    </View>
);

const MemoizedAppointmentCard: any = React.memo(AppointmentCard);
MemoizedAppointmentCard.Header = Header;
MemoizedAppointmentCard.Details = Details;
MemoizedAppointmentCard.Actions = Actions;

export default MemoizedAppointmentCard;

const styles = StyleSheet.create({
    card: {
        flex: 1,
        borderLeftWidth: 4,
        borderRadius: 8,
        padding: 8,
        margin: 2,
        height: '100%',
        justifyContent: 'center',
    },
    header: {
        marginBottom: 2,
    },
    clientName: {
        fontSize: 14,
        fontWeight: '700',
        color: colors.text.primary,
    },
    details: {
        marginTop: 2,
    },
    timeText: {
        fontSize: 11,
        color: colors.text.secondary,
        fontWeight: '600',
    },
    actions: {
        flexDirection: 'row',
        marginTop: 4,
        gap: 8,
    },
});

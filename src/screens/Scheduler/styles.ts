import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { normalize } from '../../helpers/Utilities';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        paddingTop: Platform.OS === 'ios' ? normalize(10) : normalize(20),
        paddingHorizontal: normalize(20),
        paddingBottom: normalize(15),
        backgroundColor: colors.white,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    headerTitle: {
        fontSize: normalize(22),
        fontWeight: '900',
        color: colors.text.primary,
        letterSpacing: -0.5,
    },
    offlineStatus: {
        fontSize: normalize(10),
        fontWeight: '800',
        color: colors.danger,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginTop: 4,
    },
    slotContainer: {
        flexDirection: 'row',
        paddingHorizontal: normalize(16),
        paddingVertical: normalize(12),
        backgroundColor: colors.white,
        borderBottomWidth: 1,
        borderBottomColor: colors.border + '50',
    },
    timeColumn: {
        width: normalize(70),
        justifyContent: 'center',
        gap: 2,
    },
    timeText: {
        fontSize: normalize(12),
        fontWeight: '700',
        color: colors.text.primary,
    },
    appointmentColumn: {
        flex: 1,
        minHeight: normalize(65),
    },
    emptyColumn: {
        flex: 1,
        justifyContent: 'center',
        paddingLeft: normalize(12),
        height: normalize(65),
        backgroundColor: colors.background,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.border,
        borderStyle: 'dashed',
    },
    emptyText: {
        color: colors.text.muted,
        fontWeight: '600',
        fontSize: normalize(13),
    },
    moveBtn: {
        backgroundColor: colors.primary,
        paddingVertical: normalize(8),
        paddingHorizontal: normalize(12),
        borderRadius: 8,
    },
    moveBtnText: {
        color: colors.white,
        fontSize: normalize(10),
        fontWeight: '800',
    },
    footer: {
        padding: normalize(20),
        alignItems: 'center',
    },
    footerText: {
        fontSize: normalize(10),
        color: colors.text.muted,
        fontWeight: '700',
        letterSpacing: 1,
    }
});

import { Platform } from 'react-native';

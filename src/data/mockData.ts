import { PERMISSIONS, ROLES, APPOINTMENT_STATUS } from "../config/constants";

export const MOCK_USER = {
    id: "u1",
    name: "Sarah (Manager)",
    role: ROLES.MANAGER,
    permissions: [
        PERMISSIONS.APPT_READ,
        PERMISSIONS.APPT_MOVE,
        PERMISSIONS.APPT_CREATE,
        PERMISSIONS.STAFF_READ
    ]
};

export const MOCK_STYLISTS = [
    { id: "s1", name: "John Doe", color: "#FF5733" },
    { id: "s2", name: "Jane Smith", color: "#33FF57" }
];

export const MOCK_APPOINTMENTS = [
    {
        id: "a1",
        stylistId: "s1",
        clientName: "Alice Roberts",
        start: "2023-10-27T09:00:00",
        end: "2023-10-27T10:00:00",
        status: APPOINTMENT_STATUS.CONFIRMED
    },
    {
        id: "a2",
        stylistId: "s2",
        clientName: "Bob Miller",
        start: "2023-10-27T10:30:00",
        end: "2023-10-27T11:00:00",
        status: APPOINTMENT_STATUS.PENDING
    },
    {
        id: "a3",
        stylistId: "s1",
        clientName: "Charlie (Test)",
        start: "2023-10-27T11:00:00",
        end: "2023-10-27T12:00:00",
        status: APPOINTMENT_STATUS.CONFIRMED
    }
];

export const MOCK_CONFIG = {
    shopOpenTime: "09:00",
    shopCloseTime: "17:00",
    slotInterval: 30
};

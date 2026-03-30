import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MOCK_APPOINTMENTS } from "../data/mockData";
import moment from 'moment';

export interface Appointment {
    id: string;
    stylistId: string;
    clientName: string;
    start: string;
    end: string;
    status: string;
}

export interface AppointmentState {
    data: Appointment[];
    isOffline: boolean;
    pendingActions: any[];
    error: string | null;
}

const initialState: AppointmentState = {
    data: MOCK_APPOINTMENTS as Appointment[],
    isOffline: false,
    pendingActions: [],
    error: null
};

const appointmentSlice = createSlice({
    name: "appointments",
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        setOffline: (state, action: PayloadAction<boolean>) => {
            state.isOffline = action.payload;
            if (!state.isOffline) {
               state.pendingActions = [];
            }
        },
        moveAppointment: (state, action: PayloadAction<{ id: string; newStylistId: string; newStart: string }>) => {
            const { id, newStylistId, newStart } = action.payload;
            
            const appt = state.data.find(a => a.id === id);
            if (!appt) return;

            const newEndTime = moment(newStart).add(1, 'hour').toISOString();

            const conflict = state.data.some(other => 
                other.stylistId === newStylistId && 
                other.id !== id && 
                moment(newStart).isBefore(moment(other.end)) && 
                moment(newEndTime).isAfter(moment(other.start))
            );

            if (conflict) {
                state.error = "Slot is already booked!";
                return;
            }

            state.error = null;

            if (state.isOffline) {
                state.pendingActions.push({ type: 'MOVE', payload: action.payload });
            }

            appt.stylistId = newStylistId;
            appt.start = newStart;
            appt.end = newEndTime;
        }
    }
});

export const { setOffline, moveAppointment, clearError } = appointmentSlice.actions;
export default appointmentSlice.reducer;

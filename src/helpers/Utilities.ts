import { Dimensions, Platform, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const scale = SCREEN_WIDTH / 375;

export function normalize(size: number) {
    const newSize = size * scale;
    if (Platform.OS === 'ios') {
        return Math.round(PixelRatio.roundToNearestPixel(newSize));
    } else {
        return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
    }
}

export const Utils = {
    formatTime: (timeString: string) => {
        return timeString; 
    },
    
    hasOverlap: (start1: number, end1: number, start2: number, end2: number) => {
        return (start1 < end2 && end1 > start2);
    }
};

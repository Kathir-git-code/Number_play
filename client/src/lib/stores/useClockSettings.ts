import { create } from "zustand";
import { getLocalStorage, setLocalStorage } from "@/lib/utils";

type DateFormat = 'long' | 'short';
type TextSize = 'small' | 'medium' | 'large';
type ColorScheme = 'dark' | 'light' | 'blue' | 'green' | 'purple';

interface ClockSettingsState {
  // Display settings
  showSeconds: boolean;
  use24Hour: boolean;
  showDate: boolean;
  dateFormat: DateFormat;
  textSize: TextSize;
  colorScheme: ColorScheme;
  showHoraValue: boolean;  // Added for Sun Moon Pyramid Numerology
  
  // Actions
  setShowSeconds: (show: boolean) => void;
  setUse24Hour: (use24: boolean) => void;
  setShowDate: (show: boolean) => void;
  setDateFormat: (format: DateFormat) => void;
  setTextSize: (size: TextSize) => void;
  setColorScheme: (scheme: ColorScheme) => void;
  setShowHoraValue: (show: boolean) => void;  // Added for Sun Moon Pyramid Numerology
}

// Get the initial state from localStorage or use defaults
const getInitialState = () => {
  const savedSettings = getLocalStorage('clockSettings');
  
  return {
    showSeconds: savedSettings?.showSeconds ?? true,
    use24Hour: savedSettings?.use24Hour ?? false,
    showDate: savedSettings?.showDate ?? true,
    dateFormat: savedSettings?.dateFormat ?? 'long',
    textSize: savedSettings?.textSize ?? 'medium',
    colorScheme: savedSettings?.colorScheme ?? 'dark',
    showHoraValue: savedSettings?.showHoraValue ?? true,  // Default to showing the Hora value
  };
};

export const useClockSettings = create<ClockSettingsState>((set) => {
  const initialState = getInitialState();
  
  // Helper function to update localStorage when state changes
  const updateState = (newState: Partial<ClockSettingsState>) => {
    set((state) => {
      const updatedState = { ...state, ...newState };
      
      // Save to localStorage, but only include the settings, not the actions
      setLocalStorage('clockSettings', {
        showSeconds: updatedState.showSeconds,
        use24Hour: updatedState.use24Hour,
        showDate: updatedState.showDate,
        dateFormat: updatedState.dateFormat,
        textSize: updatedState.textSize,
        colorScheme: updatedState.colorScheme,
        showHoraValue: updatedState.showHoraValue,
      });
      
      return updatedState;
    });
  };
  
  return {
    // Initial state
    ...initialState,
    
    // Actions
    setShowSeconds: (show) => updateState({ showSeconds: show }),
    setUse24Hour: (use24) => updateState({ use24Hour: use24 }),
    setShowDate: (show) => updateState({ showDate: show }),
    setDateFormat: (format) => updateState({ dateFormat: format }),
    setTextSize: (size) => updateState({ textSize: size }),
    setColorScheme: (scheme) => updateState({ colorScheme: scheme }),
    setShowHoraValue: (show) => updateState({ showHoraValue: show }),
  };
});

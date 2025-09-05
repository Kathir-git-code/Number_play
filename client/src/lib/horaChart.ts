// SUN MOON PYRAMID NUMEROLOGY (Hora chart) data
// This represents the chart data from the image

interface TimeSlot {
  start: string; // In 24-hour format (HH:MM)
  end: string;   // In 24-hour format (HH:MM) 
  values: number[]; // Values for dates 1-9
}

// The Hora chart data (directly from the image)
export const horaChartData: TimeSlot[] = [
  { start: "00:00", end: "00:36", values: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
  { start: "00:37", end: "01:12", values: [8, 9, 1, 2, 3, 4, 5, 6, 7] }, // Fixed from 12:37
  { start: "01:13", end: "01:48", values: [6, 7, 8, 9, 1, 2, 3, 4, 5] },
  { start: "01:49", end: "02:24", values: [4, 5, 6, 7, 8, 9, 1, 2, 3] },
  { start: "02:25", end: "03:00", values: [2, 3, 4, 5, 6, 7, 8, 9, 1] },
  { start: "03:01", end: "03:36", values: [9, 1, 2, 3, 4, 5, 6, 7, 8] },
  { start: "03:37", end: "04:12", values: [7, 8, 9, 1, 2, 3, 4, 5, 6] },
  { start: "04:13", end: "04:48", values: [5, 6, 7, 8, 9, 1, 2, 3, 4] },
  { start: "04:49", end: "05:24", values: [3, 4, 5, 6, 7, 8, 9, 1, 2] },
  { start: "05:25", end: "06:00", values: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
  { start: "06:01", end: "06:36", values: [8, 9, 1, 2, 3, 4, 5, 6, 7] },
  { start: "06:37", end: "07:12", values: [6, 7, 8, 9, 1, 2, 3, 4, 5] },
  { start: "07:13", end: "07:48", values: [4, 5, 6, 7, 8, 9, 1, 2, 3] },
  { start: "07:49", end: "08:24", values: [2, 3, 4, 5, 6, 7, 8, 9, 1] },
  { start: "08:25", end: "09:00", values: [9, 1, 2, 3, 4, 5, 6, 7, 8] },
  { start: "09:01", end: "09:36", values: [7, 8, 9, 1, 2, 3, 4, 5, 6] },
  { start: "09:37", end: "10:12", values: [5, 6, 7, 8, 9, 1, 2, 3, 4] },
  { start: "10:13", end: "10:48", values: [3, 4, 5, 6, 7, 8, 9, 1, 2] },
  { start: "10:49", end: "11:24", values: [1, 2, 3, 4, 5, 6, 7, 8, 9] }, // Fixed from 11:25
  { start: "11:25", end: "12:00", values: [8, 9, 1, 2, 3, 4, 5, 6, 7] },
  { start: "12:01", end: "12:36", values: [6, 7, 8, 9, 1, 2, 3, 4, 5] },
  { start: "12:37", end: "13:12", values: [4, 5, 6, 7, 8, 9, 1, 2, 3] },
  { start: "13:13", end: "13:48", values: [2, 3, 4, 5, 6, 7, 8, 9, 1] },
  { start: "13:49", end: "14:24", values: [9, 1, 2, 3, 4, 5, 6, 7, 8] },
  { start: "14:25", end: "15:00", values: [7, 8, 9, 1, 2, 3, 4, 5, 6] },
  { start: "15:01", end: "15:36", values: [5, 6, 7, 8, 9, 1, 2, 3, 4] },
  { start: "15:37", end: "16:12", values: [3, 4, 5, 6, 7, 8, 9, 1, 2] },
  { start: "16:13", end: "16:48", values: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
  { start: "16:49", end: "17:24", values: [8, 9, 1, 2, 3, 4, 5, 6, 7] },
  { start: "17:25", end: "18:00", values: [6, 7, 8, 9, 1, 2, 3, 4, 5] },
  { start: "18:01", end: "18:36", values: [4, 5, 6, 7, 8, 9, 1, 2, 3] },
  { start: "18:37", end: "19:12", values: [2, 3, 4, 5, 6, 7, 8, 9, 1] },
  { start: "19:13", end: "19:48", values: [9, 1, 2, 3, 4, 5, 6, 7, 8] },
  { start: "19:49", end: "20:24", values: [7, 8, 9, 1, 2, 3, 4, 5, 6] },
  { start: "20:25", end: "21:00", values: [5, 6, 7, 8, 9, 1, 2, 3, 4] },
  { start: "21:01", end: "21:36", values: [3, 4, 5, 6, 7, 8, 9, 1, 2] },
  { start: "21:37", end: "22:12", values: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
  { start: "22:13", end: "22:48", values: [8, 9, 1, 2, 3, 4, 5, 6, 7] },
  { start: "22:49", end: "23:24", values: [6, 7, 8, 9, 1, 2, 3, 4, 5] },
  { start: "23:25", end: "23:59", values: [4, 5, 6, 7, 8, 9, 1, 2, 3] }, // Fixed from 24:00
];

// Helper function to convert time string to minutes for easier comparison
const timeToMinutes = (timeStr: string): number => {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
};

// Function to get the Hora chart value based on current time and date
export const getHoraChartValue = (date: Date): number => {
  // Convert the current time to minutes for comparison
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const currentTimeMinutes = hours * 60 + minutes;
  
  // Get the day of the month and calculate the chart column
  const dayOfMonth = date.getDate();
  
  // Get the sum of digits if day > 9 (e.g., 21 -> 2+1 = 3)
  let daySum = dayOfMonth;
  if (dayOfMonth > 9) {
    daySum = String(dayOfMonth).split('').reduce((sum, digit) => sum + parseInt(digit), 0);
  }
  
  // Map the day sum to 1-9 range for the chart
  // We need to convert to 0-based index for the array
  const chartColumn = ((daySum % 9) || 9) - 1;
  
  // Find the matching time slot
  for (const slot of horaChartData) {
    const startMinutes = timeToMinutes(slot.start);
    const endMinutes = timeToMinutes(slot.end);
    
    // Check if current time is within this slot
    if (currentTimeMinutes >= startMinutes && currentTimeMinutes < endMinutes) {
      return slot.values[chartColumn];
    }
  }
  
  // Default fallback if no time slot is found (should not happen with complete data)
  return 0;
};

// Get the current time slot description based on the current time
export const getCurrentTimeSlotDescription = (date: Date): string => {
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const currentTimeMinutes = hours * 60 + minutes;
  
  for (const slot of horaChartData) {
    const startMinutes = timeToMinutes(slot.start);
    const endMinutes = timeToMinutes(slot.end);
    
    if (currentTimeMinutes >= startMinutes && currentTimeMinutes < endMinutes) {
      return `${slot.start} - ${slot.end}`;
    }
  }
  
  return "Unknown time slot";
};
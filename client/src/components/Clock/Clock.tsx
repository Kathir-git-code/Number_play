import { useEffect, useState, useRef } from "react";
import { useClockSettings } from "@/lib/stores/useClockSettings";
import { cn } from "@/lib/utils";
import { getHoraChartValue, getCurrentTimeSlotDescription } from "@/lib/horaChart";

export default function Clock() {
  const [time, setTime] = useState<Date>(new Date());
  const wakeLockRef = useRef<any>(null);
  const { 
    showSeconds, 
    use24Hour, 
    showDate, 
    dateFormat,
    textSize,
    colorScheme,
    showHoraValue
  } = useClockSettings();

  // Request wake lock to prevent device from sleeping
  useEffect(() => {
    const requestWakeLock = async () => {
      if ('wakeLock' in navigator) {
        try {
          wakeLockRef.current = await (navigator as any).wakeLock.request('screen');
          console.log('Wake Lock is active');
          
          // Re-request wake lock if it's released (e.g. when user switches tabs)
          wakeLockRef.current.addEventListener('release', async () => {
            console.log('Wake Lock was released');
            // Give time for the event to settle
            setTimeout(async () => {
              try {
                wakeLockRef.current = await (navigator as any).wakeLock.request('screen');
                console.log('Wake Lock reacquired');
              } catch (err) {
                console.error(`Failed to reacquire Wake Lock: ${err}`);
              }
            }, 1000);
          });
        } catch (err) {
          console.error(`Failed to request Wake Lock: ${err}`);
        }
      } else {
        console.log('Wake Lock API not supported');
      }
    };
    
    requestWakeLock();
    
    // Handle page visibility changes to reacquire wake lock
    const handleVisibilityChange = async () => {
      if (document.visibilityState === 'visible' && 
          wakeLockRef.current === null && 
          'wakeLock' in navigator) {
        try {
          wakeLockRef.current = await (navigator as any).wakeLock.request('screen');
          console.log('Wake Lock reacquired after visibility change');
        } catch (err) {
          console.error(`Failed to reacquire Wake Lock: ${err}`);
        }
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      
      // Release wake lock on component unmount
      if (wakeLockRef.current) {
        wakeLockRef.current.release()
          .then(() => {
            wakeLockRef.current = null;
            console.log('Wake Lock released');
          });
      }
    };
  }, []);

  // Listen for service worker messages
  useEffect(() => {
    const handleServiceWorkerMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'UPDATE_TIME') {
        setTime(new Date());
      }
    };
    
    navigator.serviceWorker.addEventListener('message', handleServiceWorkerMessage);
    
    return () => {
      navigator.serviceWorker.removeEventListener('message', handleServiceWorkerMessage);
    };
  }, []);

  // Update time every second, using requestAnimationFrame for efficiency
  useEffect(() => {
    let frameId: number;
    let lastUpdateTime = 0;
    
    const updateClock = (timestamp: number) => {
      // Only update once per second (1000ms)
      if (timestamp - lastUpdateTime >= 1000) {
        setTime(new Date());
        lastUpdateTime = timestamp;
      }
      
      frameId = requestAnimationFrame(updateClock);
    };
    
    frameId = requestAnimationFrame(updateClock);
    
    // Use worker for background updates when page is not visible
    const timeWorker = new Worker(
      URL.createObjectURL(
        new Blob(
          [
            `
            setInterval(() => {
              self.postMessage('tick');
            }, 1000);
            `
          ],
          { type: 'application/javascript' }
        )
      )
    );
    
    timeWorker.onmessage = () => {
      if (document.visibilityState !== 'visible') {
        setTime(new Date());
      }
    };
    
    // Clean up on unmount
    return () => {
      cancelAnimationFrame(frameId);
      timeWorker.terminate();
    };
  }, []);

  // Format the time based on user preferences
  const formatTime = () => {
    const hours = use24Hour 
      ? time.getHours() 
      : (time.getHours() % 12 || 12);
    
    const minutes = time.getMinutes().toString().padStart(2, '0');
    const seconds = time.getSeconds().toString().padStart(2, '0');
    const ampm = time.getHours() >= 12 ? 'PM' : 'AM';
    
    return (
      <div className="flex items-end">
        <span className="text-7xl sm:text-8xl tabular-nums font-light">
          {hours}
        </span>
        <span className="text-7xl sm:text-8xl tabular-nums font-light">
          :{minutes}
        </span>
        {showSeconds && (
          <span className="text-4xl sm:text-5xl tabular-nums font-light opacity-80">
            :{seconds}
          </span>
        )}
        {!use24Hour && (
          <span className="ml-2 text-xl sm:text-2xl font-medium self-end mb-3">
            {ampm}
          </span>
        )}
      </div>
    );
  };

  // Format the date based on user preferences
  const formatDate = () => {
    if (!showDate) return null;
    
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    
    if (dateFormat === 'short') {
      options.weekday = 'short';
      options.month = 'short';
    }
    
    return (
      <div className="text-xl sm:text-2xl mt-2 font-light opacity-80">
        {time.toLocaleDateString(undefined, options)}
      </div>
    );
  };

  // Display the Hora chart value
  const formatHoraValue = () => {
    if (!showHoraValue) return null;
    
    const horaValue = getHoraChartValue(time);
    const timeSlot = getCurrentTimeSlotDescription(time);
    const day = time.getDate();
    const daySum = day < 10 ? day : Array.from(String(day), Number).reduce((a, b) => a + b, 0);
    
    return (
      <div className="mt-4 p-4 bg-opacity-20 bg-black rounded-lg text-center">
        <div className="text-sm font-medium mb-1">SUN MOON PYRAMID NUMEROLOGY</div>
        <div className="text-xs mb-2 opacity-80">Time Range: {timeSlot}</div>
        <div className="flex justify-between text-xs mb-2 opacity-80">
          <span>Day: {day}</span>
          <span>Day Sum: {daySum}</span>
        </div>
        <div className="text-4xl font-bold">{horaValue}</div>
      </div>
    );
  };

  // Color schemes
  const colorSchemeClasses = {
    dark: "bg-gray-900 text-white",
    light: "bg-white text-gray-900",
    blue: "bg-blue-900 text-blue-50",
    green: "bg-green-800 text-green-50",
    purple: "bg-purple-900 text-purple-50"
  };

  // Text size classes
  const textSizeClasses = {
    small: "scale-75",
    medium: "scale-100",
    large: "scale-125"
  };

  return (
    <div className={cn(
      "p-8 rounded-2xl transition-all duration-300 shadow-lg flex flex-col items-center justify-center w-full",
      colorSchemeClasses[colorScheme]
    )}>
      <div className={cn(
        "transition-transform origin-center",
        textSizeClasses[textSize]
      )}>
        {formatTime()}
        {formatDate()}
        {formatHoraValue()}
      </div>
    </div>
  );
}

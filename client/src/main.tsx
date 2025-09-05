import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Register service worker for PWA support
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js')
      .then(registration => {
        console.log('ServiceWorker registration successful with scope: ', registration.scope);
        
        // Request periodic background sync if available
        // Note: This is an experimental API and may not be available in all browsers
        if (registration && 'periodicSync' in registration) {
          // Type assertion since this is an experimental API
          const periodicSyncReg = registration as any;
          
          // Check for permission - this may vary by browser implementation
          try {
            navigator.permissions.query({
              name: 'periodic-background-sync' as any
            }).then((result) => {
              if (result.state === 'granted') {
                periodicSyncReg.periodicSync.register('update-time', {
                  minInterval: 60 * 1000, // Once per minute
                });
              }
            });
          } catch (err) {
            console.log('Periodic Sync permission API not available:', err);
          }
        }
      })
      .catch(error => {
        console.log('ServiceWorker registration failed: ', error);
      });
  });
}

createRoot(document.getElementById("root")!).render(<App />);

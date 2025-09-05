import { useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import Clock from "./components/Clock/Clock";
import ClockSettings from "./components/Clock/ClockSettings";
import { Button } from "./components/ui/button";
import { Settings } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "./components/ui/dialog";

function App() {
  const [open, setOpen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground">
        <div className="relative w-full max-w-md px-4">
          <Dialog open={open} onOpenChange={setOpen}>
            <Clock />
            
            <div className="absolute right-6 top-6">
              <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Settings className="w-5 h-5" />
                </Button>
              </DialogTrigger>
            </div>
            
            <DialogContent className="w-full max-w-md">
              <ClockSettings onClose={() => setOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </QueryClientProvider>
  );
}

export default App;

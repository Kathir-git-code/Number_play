import { useClockSettings } from "@/lib/stores/useClockSettings";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

interface ClockSettingsProps {
  onClose: () => void;
}

export default function ClockSettings({ onClose }: ClockSettingsProps) {
  const { 
    showSeconds, 
    setShowSeconds,
    use24Hour, 
    setUse24Hour,
    showDate, 
    setShowDate,
    dateFormat, 
    setDateFormat,
    textSize,
    setTextSize,
    colorScheme,
    setColorScheme,
    showHoraValue,
    setShowHoraValue
  } = useClockSettings();

  return (
    <div className="space-y-6 py-2">
      <DialogHeader>
        <DialogTitle>Clock Settings</DialogTitle>
      </DialogHeader>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label htmlFor="show-seconds" className="flex flex-col">
            <span>Show Seconds</span>
            <span className="text-xs text-muted-foreground">Display seconds in the time</span>
          </Label>
          <Switch 
            id="show-seconds" 
            checked={showSeconds} 
            onCheckedChange={setShowSeconds}
          />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="use-24-hour" className="flex flex-col">
            <span>24-Hour Format</span>
            <span className="text-xs text-muted-foreground">Use 24-hour time format instead of AM/PM</span>
          </Label>
          <Switch 
            id="use-24-hour" 
            checked={use24Hour} 
            onCheckedChange={setUse24Hour}
          />
        </div>

        <div className="flex items-center justify-between">
          <Label htmlFor="show-date" className="flex flex-col">
            <span>Show Date</span>
            <span className="text-xs text-muted-foreground">Display the current date</span>
          </Label>
          <Switch 
            id="show-date" 
            checked={showDate} 
            onCheckedChange={setShowDate}
          />
        </div>

        {showDate && (
          <div className="space-y-2">
            <Label className="text-sm">Date Format</Label>
            <RadioGroup value={dateFormat} onValueChange={setDateFormat}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="long" id="date-long" />
                <Label htmlFor="date-long">Long (Sunday, January 1, 2023)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="short" id="date-short" />
                <Label htmlFor="date-short">Short (Sun, Jan 1, 2023)</Label>
              </div>
            </RadioGroup>
          </div>
        )}

        <Separator className="my-2" />

        <div className="flex items-center justify-between">
          <Label htmlFor="show-hora-value" className="flex flex-col">
            <span>Show Numerology Value</span>
            <span className="text-xs text-muted-foreground">Display Sun Moon Pyramid Numerology value</span>
          </Label>
          <Switch 
            id="show-hora-value" 
            checked={showHoraValue} 
            onCheckedChange={setShowHoraValue}
          />
        </div>

        <Separator className="my-2" />

        <div className="space-y-2">
          <Label className="text-sm">Text Size</Label>
          <RadioGroup value={textSize} onValueChange={setTextSize}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="small" id="size-small" />
              <Label htmlFor="size-small">Small</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="medium" id="size-medium" />
              <Label htmlFor="size-medium">Medium</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="large" id="size-large" />
              <Label htmlFor="size-large">Large</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="space-y-2">
          <Label className="text-sm">Color Theme</Label>
          <RadioGroup value={colorScheme} onValueChange={setColorScheme}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="dark" id="theme-dark" />
              <Label htmlFor="theme-dark">Dark</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="light" id="theme-light" />
              <Label htmlFor="theme-light">Light</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="blue" id="theme-blue" />
              <Label htmlFor="theme-blue">Blue</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="green" id="theme-green" />
              <Label htmlFor="theme-green">Green</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="purple" id="theme-purple" />
              <Label htmlFor="theme-purple">Purple</Label>
            </div>
          </RadioGroup>
        </div>
      </div>

      <DialogFooter>
        <Button onClick={onClose}>Done</Button>
      </DialogFooter>
    </div>
  );
}

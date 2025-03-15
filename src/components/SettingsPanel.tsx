
import React from 'react';
import { 
  Slider 
} from "@/components/ui/slider";
import { 
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Settings, Sliders, MessageCircle, Zap, ImageIcon } from 'lucide-react';

export type ContentSettings = {
  tone: string;
  length: number;
  creativity: number;
  includeImages: boolean;
};

interface SettingsPanelProps {
  settings: ContentSettings;
  onSettingsChange: (settings: Partial<ContentSettings>) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ 
  settings, 
  onSettingsChange 
}) => {
  const tones = [
    { id: 'professional', name: 'Professional' },
    { id: 'casual', name: 'Casual' },
    { id: 'friendly', name: 'Friendly' },
    { id: 'humorous', name: 'Humorous' },
    { id: 'formal', name: 'Formal' },
    { id: 'persuasive', name: 'Persuasive' },
  ];

  return (
    <div className="w-full space-y-6 p-6 glass-light rounded-xl border border-border/30 animate-slide-up shadow-soft" style={{ animationDelay: '100ms' }}>
      <div className="flex items-center space-x-3 mb-4">
        <div className="p-1.5 rounded-md bg-primary/10">
          <Settings className="h-5 w-5 text-primary" />
        </div>
        <h3 className="text-lg font-medium text-foreground/90">Generation Settings</h3>
      </div>
      
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-1.5">
            <MessageCircle className="h-4 w-4 text-accent/80" />
            <label className="text-sm font-medium text-foreground/80">
              Tone
            </label>
          </div>
          <Select
            value={settings.tone}
            onValueChange={(value) => onSettingsChange({ tone: value })}
          >
            <SelectTrigger className="w-full glass border-input/50 focus:ring-primary/20 shadow-inner-glow">
              <SelectValue placeholder="Select a tone" />
            </SelectTrigger>
            <SelectContent className="glass-light border border-border/50 shadow-soft animate-scale-in">
              <SelectGroup>
                {tones.map((tone) => (
                  <SelectItem key={tone.id} value={tone.id} className="cursor-pointer hover:bg-primary/5 transition-colors rounded-md my-0.5">
                    {tone.name}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center mb-1.5">
            <div className="flex items-center gap-2">
              <Sliders className="h-4 w-4 text-accent/80" />
              <label className="text-sm font-medium text-foreground/80">
                Content Length
              </label>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-border/30 font-medium text-foreground/70">
              {settings.length < 33 ? 'Short' : settings.length < 66 ? 'Medium' : 'Long'}
            </span>
          </div>
          <div className="px-1">
            <Slider
              value={[settings.length]}
              min={0}
              max={100}
              step={1}
              onValueChange={(value) => onSettingsChange({ length: value[0] })}
              className="w-full"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center mb-1.5">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-accent/80" />
              <label className="text-sm font-medium text-foreground/80">
                Creativity
              </label>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-border/30 font-medium text-foreground/70">
              {settings.creativity < 33 ? 'Conservative' : settings.creativity < 66 ? 'Balanced' : 'Creative'}
            </span>
          </div>
          <div className="px-1">
            <Slider
              value={[settings.creativity]}
              min={0}
              max={100}
              step={1}
              onValueChange={(value) => onSettingsChange({ creativity: value[0] })}
              className="w-full"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 space-x-2 border-t border-border/30 mt-2">
          <div className="flex items-center gap-2">
            <ImageIcon className="h-4 w-4 text-accent/80" />
            <Label htmlFor="images-mode" className="text-sm font-medium cursor-pointer text-foreground/80">
              Include image suggestions
            </Label>
          </div>
          <Switch
            id="images-mode"
            checked={settings.includeImages}
            onCheckedChange={(checked) => onSettingsChange({ includeImages: checked })}
            className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-primary data-[state=checked]:to-accent"
          />
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;

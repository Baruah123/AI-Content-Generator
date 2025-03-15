
import React, { useState } from 'react';
import { PenLine, Sparkles, Wand2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import ContentTypeSelector from './ContentTypeSelector';
import SettingsPanel from './SettingsPanel';
import { useToast } from "@/components/ui/use-toast";

export type ContentFormData = {
  contentType: string;
  prompt: string;
  settings: {
    tone: string;
    length: number;
    creativity: number;
    includeImages: boolean;
  };
};

interface ContentFormProps {
  onSubmit: (data: ContentFormData) => void;
  isGenerating: boolean;
}

const ContentForm: React.FC<ContentFormProps> = ({ onSubmit, isGenerating }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<ContentFormData>({
    contentType: 'blog-post',
    prompt: '',
    settings: {
      tone: 'professional',
      length: 50,
      creativity: 50,
      includeImages: false,
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.prompt.trim()) {
      toast({
        title: "Please enter a prompt",
        description: "Your prompt cannot be empty",
        variant: "destructive",
      });
      return;
    }
    
    onSubmit(formData);
  };

  const handlePromptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      prompt: e.target.value,
    }));
  };

  const handleTypeChange = (type: string) => {
    setFormData((prev) => ({
      ...prev,
      contentType: type,
    }));
  };

  const handleSettingsChange = (settings: Partial<ContentFormData['settings']>) => {
    setFormData((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...settings,
      },
    }));
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-8 w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <ContentTypeSelector 
            selectedType={formData.contentType} 
            onTypeChange={handleTypeChange} 
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <div className="flex flex-col space-y-2 animate-slide-up" style={{ animationDelay: '100ms' }}>
            <label className="text-sm font-medium flex items-center gap-1.5 text-foreground/80">
              <span className="w-1 h-4 rounded-full bg-gradient-to-b from-primary to-accent"></span>
              Tell me what you want to create
            </label>
            <div className="relative group">
              <Textarea
                placeholder="Describe the content you want to generate... For example: 'Write a blog post about sustainable living practices for urban environments'"
                value={formData.prompt}
                onChange={handlePromptChange}
                className="min-h-[160px] resize-none pr-10 glass-light border-input/50 focus:border-primary/30 focus:ring-primary/20 transition-all duration-200 shadow-inner-glow rounded-xl placeholder:text-foreground/30"
              />
              <PenLine className="absolute right-3 top-3 h-5 w-5 text-muted-foreground/50 group-hover:text-primary transition-colors duration-200" />
            </div>
          </div>
          
          <div className="w-full flex justify-end animate-slide-up" style={{ animationDelay: '200ms' }}>
            <Button 
              type="submit" 
              disabled={isGenerating || !formData.prompt.trim()}
              className="relative overflow-hidden transition-all duration-300 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 rounded-xl shadow-soft shadow-primary/10 px-6"
            >
              {isGenerating ? (
                <>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full border-2 border-t-transparent border-white animate-spin"></div>
                    <span>Generating...</span>
                  </div>
                  <span className="absolute inset-0 bg-white/10 animate-pulse"></span>
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Generate Content
                </>
              )}
            </Button>
          </div>
        </div>
        
        <div className="md:col-span-1">
          <SettingsPanel 
            settings={formData.settings}
            onSettingsChange={handleSettingsChange}
          />
        </div>
      </div>
    </form>
  );
};

export default ContentForm;

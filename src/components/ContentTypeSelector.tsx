
import React from 'react';
import { FileText, Instagram, Mail, ShoppingBag, BellRing } from 'lucide-react';
import { 
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type ContentType = {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
};

const contentTypes: ContentType[] = [
  { 
    id: 'blog-post', 
    name: 'Blog Post', 
    description: 'Long-form content with a comprehensive structure',
    icon: <FileText className="h-4 w-4 text-accent" />
  },
  { 
    id: 'social-media', 
    name: 'Social Media Post', 
    description: 'Short, engaging content for social platforms',
    icon: <Instagram className="h-4 w-4 text-accent" />
  },
  { 
    id: 'email', 
    name: 'Email', 
    description: 'Professional emails with appropriate tone and structure',
    icon: <Mail className="h-4 w-4 text-accent" />
  },
  { 
    id: 'product-description', 
    name: 'Product Description', 
    description: 'Compelling copy that highlights product features and benefits',
    icon: <ShoppingBag className="h-4 w-4 text-accent" />
  },
  { 
    id: 'ad-copy', 
    name: 'Ad Copy', 
    description: 'Persuasive, concise text for advertisements',
    icon: <BellRing className="h-4 w-4 text-accent" />
  },
];

interface ContentTypeSelectorProps {
  selectedType: string;
  onTypeChange: (type: string) => void;
}

const ContentTypeSelector: React.FC<ContentTypeSelectorProps> = ({ 
  selectedType, 
  onTypeChange 
}) => {
  // Find the currently selected content type
  const selectedContentType = contentTypes.find(type => type.id === selectedType);

  return (
    <div className="w-full animate-slide-up">
      <div className="mb-2">
        <label className="text-sm font-medium text-foreground/80 flex items-center gap-1.5">
          <span className="w-1 h-4 rounded-full bg-gradient-to-b from-primary to-accent"></span>
          Content Type
        </label>
      </div>
      <Select
        value={selectedType}
        onValueChange={onTypeChange}
      >
        <SelectTrigger className="w-full glass-light border-input/50 focus:ring-primary/20 transition-all duration-300 hover:border-primary/30 shadow-inner-glow">
          <SelectValue>
            {selectedContentType && (
              <div className="flex items-center gap-2">
                <div className="p-1 rounded-md bg-primary/10">
                  {selectedContentType.icon}
                </div>
                <span className="font-medium">{selectedContentType.name}</span>
              </div>
            )}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className="glass-light border border-border/50 shadow-soft animate-scale-in">
          <SelectGroup>
            <SelectLabel className="text-xs font-semibold text-foreground/70 uppercase tracking-wider">Content Types</SelectLabel>
            {contentTypes.map((type) => (
              <SelectItem key={type.id} value={type.id} className="cursor-pointer hover:bg-primary/5 transition-colors duration-200 rounded-md my-1">
                <div className="flex items-start gap-3 py-1">
                  <div className="p-1.5 rounded-md bg-primary/10 mt-0.5">
                    {type.icon}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium">{type.name}</span>
                    <span className="text-xs text-muted-foreground">{type.description}</span>
                  </div>
                </div>
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};

export default ContentTypeSelector;

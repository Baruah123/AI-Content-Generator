
import React from 'react';
import { Clock, Trash } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

export type HistoryItem = {
  id: string;
  date: Date;
  contentType: string;
  prompt: string;
  preview: string;
};

interface HistoryPanelProps {
  items: HistoryItem[];
  onItemSelect: (item: HistoryItem) => void;
  onItemDelete: (id: string) => void;
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ 
  items, 
  onItemSelect, 
  onItemDelete 
}) => {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  if (items.length === 0) {
    return (
      <div className="w-full p-6 flex flex-col items-center justify-center text-center h-full animate-fade-in">
        <Clock className="h-10 w-10 text-muted-foreground mb-2 opacity-50" />
        <h3 className="text-lg font-medium">No history yet</h3>
        <p className="text-sm text-muted-foreground mt-1 max-w-md">
          Content you generate will appear here for easy access
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <div className="mb-2 px-1">
        <h3 className="text-lg font-medium flex items-center">
          <Clock className="h-4 w-4 mr-2" />
          Recent Content
        </h3>
      </div>
      
      <ScrollArea className="h-[calc(100%-3rem)] pr-4">
        <div className="space-y-3">
          {items.map((item) => (
            <div 
              key={item.id}
              className="group relative bg-card/50 hover:bg-card/80 border border-border/50 rounded-lg p-3 cursor-pointer transition-all duration-150 animate-scale-in"
              onClick={() => onItemSelect(item)}
            >
              <div className="flex justify-between items-start">
                <span className="text-xs font-medium text-muted-foreground">
                  {formatDate(item.date)}
                </span>
                <span className="px-2 py-0.5 text-xs bg-secondary text-secondary-foreground rounded-full">
                  {item.contentType.replace('-', ' ')}
                </span>
              </div>
              <p className="text-sm font-medium mt-1 line-clamp-1">{item.prompt}</p>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.preview}</p>
              
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6"
                onClick={(e) => {
                  e.stopPropagation();
                  onItemDelete(item.id);
                }}
              >
                <Trash className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};

export default HistoryPanel;

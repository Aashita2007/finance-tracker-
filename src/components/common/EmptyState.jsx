import React from 'react';
import { FolderOpen } from 'lucide-react';
import Button from './Button';

const EmptyState = ({ title = "No items found", description = "There is no data to display right now.", actionLabel, onAction, icon: Icon = FolderOpen }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-[#18212A] border border-dashed border-[#6C7A89]/35 rounded-2xl">
      <div className="p-4 bg-[#6C7A89]/15 text-[#94A3B8] rounded-2xl mb-4">
        <Icon className="w-8 h-8" />
      </div>
      <h4 className="text-base font-bold text-[#FFFFFF] mb-1">{title}</h4>
      <p className="text-xs text-[#94A3B8] max-w-sm mb-4">{description}</p>
      {actionLabel && onAction && (
        <Button variant="primary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;

import React from 'react';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

interface DirectorySearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const DirectorySearchBar: React.FC<DirectorySearchBarProps> = ({ value, onChange }) => {
  return (
    <div className="relative mb-4">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
      <Input
        type="text"
        placeholder="Search contacts..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/40"
      />
    </div>
  );
};

export default DirectorySearchBar;

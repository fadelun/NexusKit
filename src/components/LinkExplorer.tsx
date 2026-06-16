import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { ExternalLink, Search, ChevronDown, Filter } from 'lucide-react';

interface LinkItem {
  name: string;
  url: string;
  description: string;
}

interface Category {
  category: string;
  links: LinkItem[];
}

interface LinkExplorerProps {
  categories: Category[];
}

export default function LinkExplorer({ categories }: LinkExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const allCategories = useMemo(() => {
    return ['All', ...categories.map((c) => c.category)];
  }, [categories]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredLinks = useMemo(() => {
    let result: { link: LinkItem; category: string }[] = [];

    categories.forEach((cat) => {
      if (selectedCategory === 'All' || selectedCategory === cat.category) {
        cat.links.forEach((link) => {
          if (
            link.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            link.description.toLowerCase().includes(searchQuery.toLowerCase())
          ) {
            result.push({ link, category: cat.category });
          }
        });
      }
    });

    return result;
  }, [categories, searchQuery, selectedCategory]);

  return (
    <div className="space-y-6 w-full">
      {/* Search & Filter Section */}
      <div className="space-y-3 relative" ref={dropdownRef}>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/50" />
          <Input
            placeholder="Search resources..."
            className="pl-12 h-14 text-lg border-2 border-muted focus:border-primary transition-all rounded-2xl bg-muted/5 shadow-inner"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center justify-between w-full sm:w-64 px-4 py-2.5 bg-muted/20 border border-muted rounded-xl hover:bg-muted/30 transition-all text-sm font-medium group"
          >
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-primary" />
              <span className="text-muted-foreground">Category:</span>
              <span className="text-foreground">{selectedCategory}</span>
            </div>
            <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {isDropdownOpen && (
            <div className="absolute top-full left-0 mt-2 w-full sm:w-64 bg-white border border-muted rounded-xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="max-h-60 overflow-y-auto py-1">
                {allCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setIsDropdownOpen(false);
                    }}
                    className={`flex items-center w-full px-4 py-2.5 text-sm text-left transition-colors ${
                      selectedCategory === cat 
                        ? 'bg-primary text-primary-foreground font-medium' 
                        : 'hover:bg-muted/30 text-foreground'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Link List Section */}
      <div className="flex flex-col gap-4">
        {filteredLinks.length > 0 ? (
          filteredLinks.map(({ link, category }, index) => (
            <a
              key={`${link.name}-${index}`}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <Card className="hover:border-primary/60 transition-all group-hover:bg-muted/10 border-muted/50">
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                  <div className="space-y-1.5 pr-4">
                    <div className="flex items-center gap-3">
                      <CardTitle className="text-xl font-semibold group-hover:text-primary transition-colors">
                        {link.name}
                      </CardTitle>
                      <Badge variant="muted" className="text-[9px] uppercase font-medium px-1.5 py-0 bg-muted/30 text-muted-foreground border-none">
                        {category}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground text-sm font-medium leading-tight">
                      {link.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-center h-10 w-10 shrink-0 rounded-full bg-muted/20 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                    <ExternalLink className="h-4 w-4" />
                  </div>
                </CardHeader>
              </Card>
            </a>
          ))
        ) : (
          <div className="py-24 text-center space-y-3">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-muted/10">
              <Search className="h-8 w-8 text-muted-foreground/30" />
            </div>
            <div className="space-y-1">
              <p className="text-xl font-bold text-muted-foreground">No matches found</p>
              <p className="text-sm text-muted-foreground/60 max-w-xs mx-auto">We couldn't find any resources matching your search or filter.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

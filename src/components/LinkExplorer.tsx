import React, { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent, CardAction } from '@/components/ui/card';
import { ExternalLink, Search } from 'lucide-react';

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

  const allCategories = useMemo(() => {
    return ['All', ...categories.map((c) => c.category)];
  }, [categories]);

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
    <div className="space-y-8 w-full">
      {/* Search & Filter Section */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search resources..."
            className="pl-10 h-12 text-lg border-2 focus:border-primary transition-all rounded-xl"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className="focus:outline-none"
            >
              <Badge
                variant={selectedCategory === cat ? 'default' : 'muted'}
                className="px-4 py-1.5 text-sm cursor-pointer transition-all hover:scale-105 active:scale-95"
              >
                {cat}
              </Badge>
            </button>
          ))}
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
              <Card className="hover:border-primary/60 transition-all group-hover:bg-muted/10">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div className="space-y-1 pr-4">
                    <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                      {link.name}
                    </CardTitle>
                    <p className="text-muted-foreground text-sm line-clamp-2">
                      {link.description}
                    </p>
                    <Badge variant="outline" className="text-[10px] uppercase tracking-wider mt-2 border-primary/30">
                      #{category}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-center p-2 rounded-full bg-muted/20 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                    <ExternalLink className="h-5 w-5" />
                  </div>
                </CardHeader>
              </Card>
            </a>
          ))
        ) : (
          <div className="py-20 text-center space-y-2">
            <p className="text-xl font-medium text-muted-foreground">No resources found</p>
            <p className="text-sm text-muted-foreground/60">Try adjusting your search or category filter</p>
          </div>
        )}
      </div>
    </div>
  );
}

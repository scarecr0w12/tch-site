'use client';

import { useState } from 'react';
import { Search, Check, X, Loader2, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui';
import { WHMCS_CONFIG } from '@/lib/constants';
import { formatPrice } from '@/lib/utils';

interface DomainResult {
  domain: string;
  available: boolean;
  price?: number;
  premium?: boolean;
}

export function DomainSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<DomainResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setSearched(true);

    try {
      const response = await fetch('/api/domain/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain: query.trim().toLowerCase() }),
      });

      const data = await response.json();
      setResults(data.results || []);
    } catch (error) {
      console.error('Domain search error:', error);
      setResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const getOrderUrl = (domain: string) => {
    return `${WHMCS_CONFIG.clientAreaUrl}/cart.php?a=add&domain=register&query=${encodeURIComponent(domain)}`;
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSearch} className="relative">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter your domain name..."
              className="w-full pl-12 pr-4 py-4 text-lg rounded-xl border-2 border-white/20 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:border-white/40 transition-colors"
            />
          </div>
          <Button
            type="submit"
            variant="accent"
            size="lg"
            isLoading={isSearching}
            className="px-8"
          >
            Search
          </Button>
        </div>
      </form>

      {/* Results */}
      {searched && (
        <div className="mt-6 bg-white rounded-xl shadow-lg overflow-hidden">
          {isSearching ? (
            <div className="p-8 text-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-2" />
              <p className="text-gray-600">Checking availability...</p>
            </div>
          ) : results.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-gray-600">No results found. Try a different domain name.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {results.map((result) => (
                <div
                  key={result.domain}
                  className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {result.available ? (
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <Check className="h-5 w-5 text-green-600" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                        <X className="h-5 w-5 text-red-600" />
                      </div>
                    )}
                    <div>
                      <span className="font-semibold text-gray-900">{result.domain}</span>
                      {result.premium && (
                        <span className="ml-2 px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full">
                          Premium
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {result.available && result.price && (
                      <span className="font-bold text-gray-900">
                        {formatPrice(result.price)}/yr
                      </span>
                    )}
                    {result.available ? (
                      <a href={getOrderUrl(result.domain)}>
                        <Button size="sm">
                          <ShoppingCart className="h-4 w-4 mr-1" />
                          Add to Cart
                        </Button>
                      </a>
                    ) : (
                      <span className="text-red-600 font-medium">Taken</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}


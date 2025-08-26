'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Globe2, Navigation } from 'lucide-react';

interface Location {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  country_code: string;
  admin1?: string;
  admin2?: string;
  admin3?: string;
  admin4?: string;
  timezone: string;
  population?: number;
  elevation?: number;
  feature_code: string;
  distance?: number;
}

interface LocationSearchProps {
  initialQuery?: string;
}

export function LocationSearch({ initialQuery = '' }: LocationSearchProps) {
  const [query, setQuery] = useState(initialQuery);
  const [locations, setLocations] = useState<Location[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // Search on initial load if there's a query
  useEffect(() => {
    if (initialQuery) {
      searchLocations();
    }
  }, []);

  const searchLocations = async () => {
    if (!query.trim()) return;

    setIsLoading(true);
    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          query
        )}&count=10&language=en&format=json`
      );
      const data = await response.json();
      setLocations(data.results || []);
    } catch (error) {
      console.error('Failed to fetch locations:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLocationSelect = (location: Location) => {
    router.push(
      `/marine?name=${encodeURIComponent(location.name)}&lat=${location.latitude}&lon=${location.longitude}&q=${encodeURIComponent(query)}`
    );
  };

  const getLocationFeature = (code: string) => {
    const features: Record<string, string> = {
      'PPL': 'Town',
      'PPLA': 'Admin City',
      'PPLC': 'Capital',
      'BAY': 'Bay',
      'OCN': 'Ocean',
      'SEA': 'Sea',
      'ISLF': 'Island',
      'HRB': 'Harbor',
      'BCH': 'Beach',
      'MRNE': 'Marine',
    };
    return features[code] || code;
  };

  const formatPopulation = (population?: number) => {
    if (!population) return null;
    if (population >= 1000000) {
      return `${(population / 1000000).toFixed(1)}M people`;
    }
    if (population >= 1000) {
      return `${(population / 1000).toFixed(1)}K people`;
    }
    return `${population} people`;
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      <div className="space-y-4">
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="Search for a location..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                searchLocations();
              }
            }}
          />
          <Button onClick={searchLocations} disabled={isLoading}>
            <Search className="h-4 w-4" />
          </Button>
        </div>

        {isLoading && (
          <div className="border rounded-lg divide-y max-h-[600px] overflow-y-auto">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="p-4">
                <Skeleton className="h-5 w-32 mb-2" />
                <Skeleton className="h-4 w-48 mb-2" />
                <div className="flex gap-2">
                  <Skeleton className="h-5 w-16" />
                  <Skeleton className="h-5 w-16" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && locations.length === 0 && query.trim() && (
          <div className="border rounded-lg p-8 text-center">
            <div className="flex flex-col items-center justify-center text-zinc-500">
              <Search className="h-12 w-12 mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-2">No locations found</h3>
              <p className="text-sm max-w-md">
                We couldn't find any locations matching "{query}". Try adjusting your search
                or searching for a nearby city.
              </p>
            </div>
          </div>
        )}

        {!isLoading && locations.length > 0 && (
          <div className="border rounded-lg divide-y max-h-[600px] overflow-y-auto">
            {locations.map((location) => (
              <div
                key={location.id}
                className="p-4 hover:bg-zinc-50 cursor-pointer transition-colors"
                onClick={() => handleLocationSelect(location)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-medium flex items-center gap-2">
                      {location.name}
                      <Badge variant="outline">
                        {getLocationFeature(location.feature_code)}
                      </Badge>
                    </h3>
                    <p className="text-sm text-zinc-500 mb-2">
                      {[location.admin3, location.admin2, location.admin1, location.country]
                        .filter(Boolean)
                        .join(', ')}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <div className="flex items-center text-sm text-zinc-500">
                        <MapPin className="h-3.5 w-3.5 mr-1" />
                        {location.latitude.toFixed(4)}°N, {location.longitude.toFixed(4)}°E
                      </div>
                      {location.elevation && (
                        <Badge variant="secondary" className="text-xs">
                          {location.elevation}m elevation
                        </Badge>
                      )}
                      {location.population && (
                        <Badge variant="secondary" className="text-xs">
                          {formatPopulation(location.population)}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center text-sm text-zinc-500">
                    <Globe2 className="h-3.5 w-3.5 mr-1" />
                    {location.timezone}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

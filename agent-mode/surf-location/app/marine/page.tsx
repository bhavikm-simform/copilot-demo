'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Waves, Thermometer, Wind, Compass, Clock, Calendar } from 'lucide-react';

interface MarineData {
  latitude: number;
  longitude: number;
  timezone: string;
  timezone_abbreviation: string;
  current: {
    time: string;
    interval: number;
    sea_surface_temperature: number | null;
    wave_height: number | null;
    wave_direction: number | null;
    wave_period: number | null;
    wind_wave_height: number | null;
    wind_wave_direction: number | null;
    wind_wave_period: number | null;
    swell_wave_height: number | null;
    swell_wave_direction: number | null;
    swell_wave_period: number | null;
  };
  current_units: {
    time: string;
    sea_surface_temperature: string;
    wave_height: string;
    wave_direction: string;
    wave_period: string;
    wind_wave_height: string;
    wind_wave_direction: string;
    wind_wave_period: string;
    swell_wave_height: string;
    swell_wave_direction: string;
    swell_wave_period: string;
  };
}

export default function MarineDataPage({
  searchParams,
}: {
  searchParams: { name: string; lat: string; lon: string; q?: string };
}) {
  const router = useRouter();
  const [marineData, setMarineData] = useState<MarineData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMarineData = async () => {
      try {
        setError(null);
        const response = await fetch(
          `https://marine-api.open-meteo.com/v1/marine?latitude=${searchParams.lat}&longitude=${searchParams.lon}&current=sea_surface_temperature,wave_height,wave_direction,wave_period,wind_wave_height,wind_wave_direction,wind_wave_period,swell_wave_height,swell_wave_direction,swell_wave_period`
        );

        if (!response.ok) {
          throw new Error('Failed to fetch marine data');
        }

        const data = await response.json();

        if (!data || !data.current) {
          throw new Error('No marine data available for this location');
        }

        // Check if all marine measurements are null
        const hasAnyMeasurement = Object.entries(data.current)
          .filter(([key]) => key !== 'time' && key !== 'interval')
          .some(([_, value]) => value !== null);

        if (!hasAnyMeasurement) {
          throw new Error('This location appears to be too far from the ocean');
        }

        setMarineData(data);
      } catch (error) {
        console.error('Failed to fetch marine data:', error);
        setError(error instanceof Error ? error.message : 'Failed to fetch marine data');
      } finally {
        setIsLoading(false);
      }
    };

    if (searchParams.lat && searchParams.lon) {
      fetchMarineData();
    }
  }, [searchParams.lat, searchParams.lon]);

  const formatDirection = (degrees: number | null) => {
    if (degrees === null) return 'N/A';
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(((degrees % 360) + 360) % 360 / 45) % 8;
    return directions[index];
  };

  const formatValue = (value: number | null, unit: string) => {
    if (value === null) return 'N/A';
    return `${value}${unit}`;
  };

  const formatDateTime = (isoString: string) => {
    return new Date(isoString).toLocaleString(undefined, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => {
            const returnUrl = searchParams.q
              ? `/?q=${encodeURIComponent(searchParams.q)}`
              : '/';
            router.push(returnUrl);
          }}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Search
        </Button>
        <h1 className="text-3xl font-bold">{searchParams.name}</h1>
        <p className="text-zinc-500">
          {searchParams.lat}°N, {searchParams.lon}°E
        </p>
      </div>

      {isLoading && (
        <div className="space-y-4">
          <Skeleton className="h-48" />
          <Skeleton className="h-48" />
        </div>
      )}

      {error && !isLoading && (
        <div className="grid min-h-[400px] place-content-center bg-white">
          <div className="mx-auto max-w-[500px] text-center">
            <div className="relative mx-auto h-40 w-40 mb-8">
              {/* Ocean wave animation background */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-b from-blue-100 to-blue-50"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative h-20 w-20">
                  <Waves className="h-full w-full text-blue-500 opacity-80" strokeWidth={1.5} />
                  {/* Small boat icon */}
                  <div className="absolute -right-2 top-0 animate-bounce">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-zinc-600"
                    >
                      <path d="M3 17h4l3 3h4l3-3h4" />
                      <path d="M21 15v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2" />
                      <path d="M12 8.5V3" />
                      <path d="M12 8.5c-2.5 0-5 2-5 3.5s2.5 3.5 5 3.5 5-2 5-3.5-2.5-3.5-5-3.5" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <h1 className="mt-6 text-2xl font-bold tracking-tight text-zinc-900">
              No Marine Data Available
            </h1>

            <p className="mt-4 text-zinc-500">
              We couldn't find marine weather data for {searchParams.name}. This usually happens when
              the location is inland or too far from the ocean.
            </p>

            <div className="mt-8 flex flex-col items-center gap-2">
              <Button
                onClick={() => {
                  const returnUrl = searchParams.q
                    ? `/?q=${encodeURIComponent(searchParams.q)}`
                    : '/';
                  router.push(returnUrl);
                }}
                className="w-full max-w-xs"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Search Coastal Locations
              </Button>

              <p className="text-sm text-zinc-500 mt-4">
                Try searching for a coastal city, harbor, or beach instead
              </p>
            </div>
          </div>
        </div>
      )}

      {marineData && !isLoading && !error && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Current Conditions
              </CardTitle>
              <p className="text-sm text-zinc-500">
                {formatDateTime(marineData.current.time)}
              </p>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Thermometer className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-2xl font-bold">
                      {formatValue(
                        marineData.current.sea_surface_temperature,
                        marineData.current_units.sea_surface_temperature
                      )}
                    </p>
                    <p className="text-sm text-zinc-500">Sea Temperature</p>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Waves className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-2xl font-bold">
                      {formatValue(
                        marineData.current.wave_height,
                        marineData.current_units.wave_height
                      )}
                    </p>
                    <p className="text-sm text-zinc-500">Wave Height</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Wave Details</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-4">Combined Waves</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Waves className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="text-xl font-semibold">
                          {formatValue(
                            marineData.current.wave_height,
                            marineData.current_units.wave_height
                          )}
                        </p>
                        <p className="text-sm text-zinc-500">Height</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Compass className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="text-xl font-semibold">
                          {marineData.current.wave_direction !== null
                            ? `${formatDirection(marineData.current.wave_direction)} (${marineData.current.wave_direction}°)`
                            : 'N/A'}
                        </p>
                        <p className="text-sm text-zinc-500">Direction</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="text-xl font-semibold">
                          {formatValue(
                            marineData.current.wave_period,
                            marineData.current_units.wave_period
                          )}
                        </p>
                        <p className="text-sm text-zinc-500">Period</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-4">Wind Waves</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Wind className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="text-xl font-semibold">
                          {formatValue(
                            marineData.current.wind_wave_height,
                            marineData.current_units.wind_wave_height
                          )}
                        </p>
                        <p className="text-sm text-zinc-500">Height</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Compass className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="text-xl font-semibold">
                          {marineData.current.wind_wave_direction !== null
                            ? `${formatDirection(marineData.current.wind_wave_direction)} (${marineData.current.wind_wave_direction}°)`
                            : 'N/A'}
                        </p>
                        <p className="text-sm text-zinc-500">Direction</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="text-xl font-semibold">
                          {formatValue(
                            marineData.current.wind_wave_period,
                            marineData.current_units.wind_wave_period
                          )}
                        </p>
                        <p className="text-sm text-zinc-500">Period</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-4">Swell</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Waves className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="text-xl font-semibold">
                          {formatValue(
                            marineData.current.swell_wave_height,
                            marineData.current_units.swell_wave_height
                          )}
                        </p>
                        <p className="text-sm text-zinc-500">Height</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Compass className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="text-xl font-semibold">
                          {marineData.current.swell_wave_direction !== null
                            ? `${formatDirection(marineData.current.swell_wave_direction)} (${marineData.current.swell_wave_direction}°)`
                            : 'N/A'}
                        </p>
                        <p className="text-sm text-zinc-500">Direction</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="text-xl font-semibold">
                          {formatValue(
                            marineData.current.swell_wave_period,
                            marineData.current_units.swell_wave_period
                          )}
                        </p>
                        <p className="text-sm text-zinc-500">Period</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

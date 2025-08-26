import { LocationSearch } from "@/components/location-search";

export default function Home({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  return (
    <div className="font-sans min-h-screen p-7 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-center mb-8">
        Find Surf Locations
      </h1>

      <LocationSearch initialQuery={searchParams.q || ''} />
    </div>
  );
}

import type { Property } from "@/lib/types";
import PropertyCard from "./property-card";

type PropertyListProps = {
  properties: Property[];
  onPropertySelect: (property: Property) => void;
};

export default function PropertyList({ properties, onPropertySelect }: PropertyListProps) {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 font-headline">
        {properties.length} Matching Homes
      </h2>
      {properties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onClick={() => onPropertySelect(property)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <h3 className="text-xl font-semibold">No Homes Found</h3>
          <p className="text-muted-foreground mt-2">
            Try adjusting your filters to find your perfect home.
          </p>
        </div>
      )}
    </div>
  );
}

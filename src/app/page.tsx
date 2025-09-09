"use client";

import * as React from "react";
import type { Property } from "@/lib/types";
import { properties as allProperties } from "@/lib/data";

import Header from "@/components/header";
import Filters, { type FilterState } from "@/components/filters";
import MapView from "@/components/map-view";
import PropertyList from "@/components/property-list";
import PropertyDetails from "@/components/property-details";

const prices = allProperties.map((p) => p.price);
const minPrice = Math.floor(Math.min(...prices) / 10000) * 10000;
const maxPrice = Math.ceil(Math.max(...prices) / 10000) * 10000;

export default function Home() {
  const [filteredProperties, setFilteredProperties] = React.useState<Property[]>(allProperties);
  const [selectedProperty, setSelectedProperty] = React.useState<Property | null>(null);

  const [filters, setFilters] = React.useState<FilterState>({
    priceRange: [minPrice, maxPrice],
    bedrooms: "any",
    bathrooms: "any",
    propertyType: "any",
  });

  React.useEffect(() => {
    const applyFilters = () => {
      let tempProperties = allProperties;

      tempProperties = tempProperties.filter(
        (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
      );

      if (filters.bedrooms !== "any") {
        tempProperties = tempProperties.filter(
          (p) => p.bedrooms >= parseInt(filters.bedrooms, 10)
        );
      }

      if (filters.bathrooms !== "any") {
        tempProperties = tempProperties.filter(
          (p) => p.bathrooms >= parseInt(filters.bathrooms, 10)
        );
      }

      if (filters.propertyType !== "any") {
        tempProperties = tempProperties.filter(
          (p) => p.type === filters.propertyType
        );
      }

      setFilteredProperties(tempProperties);
    };

    applyFilters();
  }, [filters]);

  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      <Header />
      <main className="flex-1 w-full max-w-screen-2xl mx-auto p-4 lg:p-8">
        <div className="lg:grid lg:grid-cols-[minmax(300px,400px)_1fr] lg:gap-8">
          <aside className="mb-8 lg:mb-0 lg:sticky lg:top-8 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto">
            <Filters
              onFilterChange={handleFilterChange}
              priceRange={[minPrice, maxPrice]}
              currentPriceRange={filters.priceRange}
            />
          </aside>
          <div className="space-y-8">
            <MapView properties={filteredProperties} />
            <PropertyList
              properties={filteredProperties}
              onPropertySelect={setSelectedProperty}
            />
          </div>
        </div>
      </main>
      <PropertyDetails
        property={selectedProperty}
        onOpenChange={(isOpen) => !isOpen && setSelectedProperty(null)}
      />
    </div>
  );
}

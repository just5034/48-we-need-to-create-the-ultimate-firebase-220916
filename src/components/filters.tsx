"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export type FilterState = {
  priceRange: [number, number];
  bedrooms: string;
  bathrooms: string;
  propertyType: string;
};

type FiltersProps = {
  onFilterChange: (newFilters: Partial<FilterState>) => void;
  priceRange: [number, number];
  currentPriceRange: [number, number];
};

export default function Filters({
  onFilterChange,
  priceRange,
  currentPriceRange,
}: FiltersProps) {
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Filter Properties</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <Label htmlFor="price-range" className="font-semibold">
            Price Range
          </Label>
          <Slider
            id="price-range"
            min={priceRange[0]}
            max={priceRange[1]}
            step={10000}
            value={currentPriceRange}
            onValueChange={(value) => onFilterChange({ priceRange: value as [number, number] })}
            className="my-4"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{formatCurrency(currentPriceRange[0])}</span>
            <span>{formatCurrency(currentPriceRange[1])}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="bedrooms" className="font-semibold">Bedrooms</Label>
            <Select onValueChange={(value) => onFilterChange({ bedrooms: value })}>
              <SelectTrigger id="bedrooms">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any</SelectItem>
                <SelectItem value="1">1+</SelectItem>
                <SelectItem value="2">2+</SelectItem>
                <SelectItem value="3">3+</SelectItem>
                <SelectItem value="4">4+</SelectItem>
                <SelectItem value="5">5+</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="bathrooms" className="font-semibold">Bathrooms</Label>
            <Select onValueChange={(value) => onFilterChange({ bathrooms: value })}>
              <SelectTrigger id="bathrooms">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any</SelectItem>
                <SelectItem value="1">1+</SelectItem>
                <SelectItem value="2">2+</SelectItem>
                <SelectItem value="3">3+</SelectItem>
                <SelectItem value="4">4+</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-3">
          <Label className="font-semibold">Property Type</Label>
          <RadioGroup
            defaultValue="any"
            className="flex space-x-4"
            onValueChange={(value) => onFilterChange({ propertyType: value })}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="any" id="type-any" />
              <Label htmlFor="type-any">Any</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="House" id="type-house" />
              <Label htmlFor="type-house">House</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Apartment" id="type-apartment" />
              <Label htmlFor="type-apartment">Apartment</Label>
            </div>
             <div className="flex items-center space-x-2">
              <RadioGroupItem value="Condo" id="type-condo" />
              <Label htmlFor="type-condo">Condo</Label>
            </div>
          </RadioGroup>
        </div>
      </CardContent>
    </Card>
  );
}

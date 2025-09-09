import Image from "next/image";
import type { Property } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BedDouble, Bath, SquareGanttChart } from "lucide-react";

type PropertyCardProps = {
  property: Property;
  onClick: () => void;
};

export default function PropertyCard({ property, onClick }: PropertyCardProps) {
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <Card
      className="overflow-hidden cursor-pointer group transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl shadow-lg"
      onClick={onClick}
    >
      <div className="relative">
        <Image
          src={property.image}
          alt={`View of ${property.address}`}
          width={800}
          height={600}
          className="object-cover w-full h-52 transition-transform duration-300 group-hover:scale-110"
          data-ai-hint={property.dataAiHint}
        />
        <Badge
          className="absolute top-3 right-3 bg-primary text-primary-foreground"
          variant="default"
        >
          {property.type}
        </Badge>
      </div>
      <CardContent className="p-4 space-y-3">
        <div>
          <p className="text-2xl font-bold text-primary font-headline">
            {formatCurrency(property.price)}
          </p>
          <p className="text-sm font-semibold text-foreground truncate">
            {property.address}
          </p>
          <p className="text-xs text-muted-foreground">{property.city}</p>
        </div>
        <div className="flex justify-between items-center pt-2 border-t text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <BedDouble className="w-4 h-4 text-accent" />
            <span>{property.bedrooms} beds</span>
          </div>
          <div className="flex items-center gap-2">
            <Bath className="w-4 h-4 text-accent" />
            <span>{property.bathrooms} baths</span>
          </div>
          <div className="flex items-center gap-2">
            <SquareGanttChart className="w-4 h-4 text-accent" />
            <span>{property.sqft.toLocaleString()} sqft</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

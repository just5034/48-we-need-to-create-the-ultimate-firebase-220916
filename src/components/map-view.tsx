import type { Property } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type MapViewProps = {
  properties: Property[];
};

// Simple hashing function to get a consistent position for a property
const hashString = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }
  return Math.abs(hash);
};

export default function MapView({ properties }: MapViewProps) {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Map View</CardTitle>
      </CardHeader>
      <CardContent>
        <TooltipProvider>
          <div className="relative w-full h-80 lg:h-96 rounded-lg bg-muted overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-30"
              style={{ backgroundImage: "url('https://picsum.photos/seed/mapbg/1200/800')", filter: "grayscale(50%)" }}
              data-ai-hint="map background"
            ></div>
            <div className="absolute inset-0 p-2 grid grid-cols-10 grid-rows-10">
              {properties.slice(0, 50).map((prop) => {
                const hash = hashString(prop.address);
                const top = (hash % 90) + 5;
                const left = (hash % 90) + 5;
                
                return (
                  <Tooltip key={prop.id}>
                    <TooltipTrigger asChild>
                      <div
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                        style={{ top: `${top}%`, left: `${left}%` }}
                      >
                        <MapPin className="h-6 w-6 text-primary fill-primary/50 stroke-width-1 transition-transform hover:scale-125" />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="font-semibold">{prop.address}</p>
                      <p>{new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(prop.price)}</p>
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
             <div className="absolute inset-x-0 bottom-4">
              <p className="text-center text-sm text-muted-foreground bg-background/50 backdrop-blur-sm py-1 px-4 rounded-full inline-block mx-auto">
                Drawing on map coming soon!
              </p>
            </div>
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}

"use client";

import * as React from "react";
import Image from "next/image";
import type { Property } from "@/lib/types";
import { summarizePropertyListings } from "@/ai/flows/summarize-property-listings";
import { recommendSimilarProperties } from "@/ai/flows/recommend-similar-properties";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { Sparkles, LoaderCircle, BedDouble, Bath, SquareGanttChart } from "lucide-react";

type PropertyDetailsProps = {
  property: Property | null;
  onOpenChange: (isOpen: boolean) => void;
};

export default function PropertyDetails({
  property,
  onOpenChange,
}: PropertyDetailsProps) {
  const [summary, setSummary] = React.useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = React.useState(false);

  const [recommendations, setRecommendations] = React.useState<string[] | null>(null);
  const [isRecommending, setIsRecommending] = React.useState(false);

  React.useEffect(() => {
    // Reset AI content when property changes
    setSummary(null);
    setRecommendations(null);
  }, [property]);

  const handleGenerateSummary = async () => {
    if (!property) return;
    setIsSummarizing(true);
    setSummary(null);
    try {
      const result = await summarizePropertyListings({ listingText: property.description });
      setSummary(result.summary);
    } catch (error) {
      console.error("Failed to generate summary:", error);
      setSummary("Sorry, we couldn't generate a summary at this time.");
    } finally {
      setIsSummarizing(false);
    }
  };
  
  const handleFindSimilar = async () => {
    if (!property) return;
    setIsRecommending(true);
    setRecommendations(null);
    try {
      const result = await recommendSimilarProperties({ 
        listingDescription: property.description,
        userPreferences: 'A modern kitchen and a large backyard.' // Example preference
      });
      setRecommendations(result.propertyRecommendations);
    } catch (error) {
      console.error("Failed to find similar properties:", error);
      setRecommendations(["Sorry, we couldn't find similar properties at this time."]);
    } finally {
      setIsRecommending(false);
    }
  };

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <Sheet open={!!property} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-xl lg:max-w-2xl p-0 overflow-y-auto">
        {property && (
          <div>
            <div className="relative h-64 w-full">
              <Image
                src={property.image}
                alt={`View of ${property.address}`}
                fill
                className="object-cover"
                data-ai-hint={property.dataAiHint}
              />
            </div>
            <div className="p-6 space-y-6">
              <SheetHeader className="text-left">
                <SheetTitle className="text-3xl font-headline">{property.address}</SheetTitle>
                <SheetDescription className="text-base !mt-1">{property.city}</SheetDescription>
                <p className="text-4xl font-bold text-primary pt-2 font-headline">
                  {formatCurrency(property.price)}
                </p>
              </SheetHeader>
              
              <div className="flex flex-wrap gap-4 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <BedDouble className="w-5 h-5 text-accent" />
                    <span className="font-medium">{property.bedrooms} beds</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bath className="w-5 h-5 text-accent" />
                    <span className="font-medium">{property.bathrooms} baths</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <SquareGanttChart className="w-5 h-5 text-accent" />
                    <span className="font-medium">{property.sqft.toLocaleString()} sqft</span>
                  </div>
                   <Badge
                    className="bg-primary/10 text-primary border-primary/20"
                    variant="outline"
                  >
                    {property.type}
                  </Badge>
              </div>

              <p className="text-foreground/80 leading-relaxed">{property.description}</p>
              
              <Separator />

              {/* AI Summary Section */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold font-headline flex items-center gap-2">
                  <Sparkles className="text-accent" />
                  AI-Powered Insights
                </h3>
                <div className="p-4 border rounded-lg bg-card/50">
                  <h4 className="font-semibold mb-2">Listing Summary</h4>
                  {isSummarizing ? (
                     <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                      </div>
                  ) : summary ? (
                    <p className="text-sm text-muted-foreground">{summary}</p>
                  ) : (
                    <Button onClick={handleGenerateSummary} size="sm">
                      {isSummarizing ? <LoaderCircle className="animate-spin mr-2" /> : <Sparkles className="mr-2 h-4 w-4" />}
                      Generate Summary
                    </Button>
                  )}
                </div>

                <div className="p-4 border rounded-lg bg-card/50">
                  <h4 className="font-semibold mb-2">Similar Properties</h4>
                   {isRecommending ? (
                     <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                      </div>
                  ) : recommendations ? (
                    <ul className="space-y-2 list-disc list-inside text-sm text-muted-foreground">
                      {recommendations.map((rec, index) => <li key={index}>{rec}</li>)}
                    </ul>
                  ) : (
                     <Button onClick={handleFindSimilar} size="sm">
                       {isRecommending ? <LoaderCircle className="animate-spin mr-2" /> : <Sparkles className="mr-2 h-4 w-4" />}
                        Find Similar Homes
                     </Button>
                  )}
                </div>
              </div>
            </div>
            <SheetFooter className="p-6 bg-card/80 border-t sticky bottom-0">
              <Button type="submit" size="lg" className="w-full">
                I'm Interested!
              </Button>
            </SheetFooter>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

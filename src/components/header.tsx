"use client";

import { Home, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function Header() {
  const { toast } = useToast();

  return (
    <header className="bg-card/80 backdrop-blur-sm border-b sticky top-0 z-10">
      <div className="container mx-auto px-4 lg:px-8 flex items-center h-16">
        <div className="flex items-center gap-3">
          <Home className="w-8 h-8 text-primary" />
          <h1 className="text-2xl font-bold font-headline tracking-tight text-foreground">
            HomeHero
          </h1>
        </div>
        <div className="ml-auto">
          <Button
            onClick={() => {
              toast({
                title: "Search Saved!",
                description: "You'll receive alerts for new matching properties.",
              });
            }}
          >
            <Bell className="mr-2" />
            Save Search & Get Alerts
          </Button>
        </div>
      </div>
    </header>
  );
}

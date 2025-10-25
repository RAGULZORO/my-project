import React from "react";
import { Toaster } from "../ui-kit/advanced/toaster";
import { Toaster as Sonner } from "../ui-kit/advanced/sonner";
import { TooltipProvider } from "../ui-kit/basic/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

interface ProvidersProps {
  children: React.ReactNode;
}

export const Providers: React.FC<ProvidersProps> = ({ children }) => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      {children}
    </TooltipProvider>
  </QueryClientProvider>
);


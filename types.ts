
// Import React to provide access to the React namespace for types like ReactNode
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  path: string;
  icon: React.ReactNode;
}

export interface Package {
  name: string;
  price?: string;
  features: string[];
  ctaText: string;
  onCta: () => void;
}
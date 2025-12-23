
import React from 'react';

// Added React import to satisfy the React namespace for ReactNode usage in types
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface TeamMember {
  name: string;
  role: string;
  description: string;
  image: string;
}

export interface Region {
  name: string;
  status: string;
}

export interface NavLink {
  label: string;
  href: string;
}
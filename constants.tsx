
import React from 'react';
import { 
  BarChart3, 
  Building2, 
  ShieldCheck, 
  RefreshCcw, 
  Trash2, 
  Settings, 
  PieChart, 
  Cpu, 
  UserCog 
} from 'lucide-react';
import { Service, TeamMember, Region, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Approach', href: '#approach' },
  { label: 'Services', href: '#services' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Careers', href: '#careers' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'management-consulting',
    title: 'Management Consulting',
    description: 'Growth strategy, operating models, market expansion, and execution roadmaps.',
    icon: <BarChart3 className="w-6 h-6" />,
  },
  {
    id: 'accounting-financial',
    title: 'Accounting & Financial Advisory',
    description: 'Investor-ready reporting, audit preparation, internal controls, and compliance.',
    icon: <PieChart className="w-6 h-6" />,
  },
  {
    id: 'technology-advisory',
    title: 'Technology Advisory',
    description: 'Digital transformation, workflow automation, and scalable technology systems.',
    icon: <Cpu className="w-6 h-6" />,
  },
  {
    id: 'fractional-cxo',
    title: 'Fractional CXO Services',
    description: 'Part-time CFO, CTO, and CMO leadership for growing organizations.',
    icon: <UserCog className="w-6 h-6" />,
  },
];

export const LIFECYCLE_SERVICES: Service[] = [
  {
    id: 'market-entry',
    title: 'Company Formation & Market Entry',
    description: 'Strategic market entry and company formation across the UAE and GCC markets.',
    icon: <Building2 className="w-6 h-6" />,
  },
  {
    id: 'compliance',
    title: 'Compliance & Governance',
    description: 'Ongoing regulatory compliance, corporate governance, and risk management.',
    icon: <ShieldCheck className="w-6 h-6" />,
  },
  {
    id: 'restructuring',
    title: 'Restructuring & Turnaround',
    description: 'Business restructuring, operational turnaround, and performance improvement.',
    icon: <RefreshCcw className="w-6 h-6" />,
  },
  {
    id: 'insolvency',
    title: 'Insolvency & Liquidation',
    description: 'Managed insolvency proceedings, bankruptcy coordination, and orderly liquidation.',
    icon: <Trash2 className="w-6 h-6" />,
  },
];

export const REGIONS: Region[] = [
  { name: 'United Arab Emirates', status: 'Headquarters' },
  { name: 'Sultanate of Oman', status: 'Active Operations' },
  { name: 'Kingdom of Saudi Arabia', status: 'Client Engagements' },
  { name: 'Qatar', status: 'Client Engagements' },
  { name: 'Bahrain', status: 'Client Engagements' },
  { name: 'Kuwait', status: 'Client Engagements' },
];

export const TEAM: TeamMember[] = [
  {
    name: 'Praveen Kumar',
    role: 'Co-Founder & Head of Strategy, Technology, and Business Consulting',
    description: 'Expertise in driving digital transformation and complex business transformations across the GCC.',
    image: 'https://i.ibb.co/3mN9R0P/praveen-kumar.png',
  },
  {
    name: 'Dinesh',
    role: 'Co-Founder & Head of Financial Strategy and Advisory',
    description: 'Specializes in financial structuring, risk management, and investor relations for growth-stage enterprises.',
    image: 'https://i.ibb.co/TqxS3wJ/dinesh.png',
  },
];

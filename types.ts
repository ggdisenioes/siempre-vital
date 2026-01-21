export type Role = 'ADMIN' | 'MANAGER' | 'CLIENT';
export type ContentType = 'BOOK' | 'MAGAZINE' | 'EDITION';
export type SubscriptionStatus = 'ACTIVE' | 'PAST_DUE' | 'CANCELED' | 'SUSPENDED' | 'NONE';

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  subscriptionStatus: SubscriptionStatus;
  nextChargeDate?: string;
}

export interface ContentItem {
  id: string;
  title: string;
  slug: string;
  type: ContentType;
  description: string;
  fullDescription: string;
  coverUrl: string;
  pageCount: number;
  categoryIds: string[];
  isFeatured: boolean;
  publishedAt: string;
  // In a real app, these would be secure keys/paths
  pdfStorageKey: string; 
  previewStorageKey: string; 
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string;
}

export interface AuditLog {
  id: string;
  actorEmail: string;
  action: string;
  details: string;
  timestamp: string;
}

export interface DashboardMetrics {
  activeUsers: number;
  totalRevenue: number;
  churnRate: number;
  contentViews: number;
}
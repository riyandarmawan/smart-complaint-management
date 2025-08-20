import { LucideIcon } from 'lucide-react';
import type { Config } from 'ziggy-js';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: string;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    ziggy: Config & { location: string };
    sidebarOpen: boolean;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}

export type ComplaintStatus = "open" | "closed";

export interface Complaint {
    id: number;
    user_id: number;
    category: string;
    description: string;
    unit_location: string;
    photo_url?: string | null; // optional / can be null
    status: ComplaintStatus;
    created_at: string; // ISO date string from API (e.g. "2025-08-20T10:15:30Z")
    updated_at: string;
}

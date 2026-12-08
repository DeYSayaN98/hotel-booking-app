// Single place for app-wide settings.
export const STORAGE_KEY = 'shivam-lodge-demo-v1'; // bump to reset everyone's demo data
export const DATA_SOURCE = import.meta.env.VITE_DATA_SOURCE || 'local'; // 'local' | 'api'
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

// DEMO ONLY. Replace with real server-side login before going live.
export const DEMO_ADMIN = { email: 'admin@shivamlodge.in', password: 'shivam2026' };

export * from './statuses.js';

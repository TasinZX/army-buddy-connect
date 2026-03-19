

# Army Directory BD — Implementation Plan

## Overview
A secure, mobile-optimized web app for managing an internal army directory with role-based access control, built with React + Supabase.

## Design System
- **Deep Forest Green** (#1B3022) primary, **Brass Gold** (#C5A059) accents, cool gray background
- **Inter** for headings, **Roboto Mono** for soldier/mobile numbers
- 8px border radius, snappy 200ms transitions, bottom navigation on mobile

## Backend (Supabase)

### Authentication
- Email/password signup & login via Supabase Auth
- Protected routes — redirect to login if unauthenticated

### Database Tables
- **soldiers** — name, soldier_number (unique), rank, mobile_number, district, created_at
- **user_roles** — user_id, role (admin/officer/user enum) with RLS security definer function

### Row-Level Security
- All authenticated users can read soldiers (mobile_number restricted in app logic by role)
- Only admins can insert/update/delete soldiers
- Role checks via `has_role()` security definer function

## Pages & Features

### 1. Login / Signup Page
- Clean military-themed auth form with email + password
- New users default to "user" role

### 2. Home — Soldier Directory
- Fixed search bar at top with real-time filtering
- Rank and District dropdown filters
- Scrollable list of soldier cards (name, rank, district badge)
- Tap card → profile page

### 3. Soldier Profile Page
- Data sheet layout with grouped sections (Service Info, Contact Info)
- Mobile number **only visible** to admin/officer roles
- Monospaced styling for soldier number and mobile number

### 4. Admin Panel (admin only)
- Add / Edit / Delete soldiers with form validation
- Soldier list with inline edit and delete (muted red for destructive actions)
- Hidden from non-admin users in navigation

### 5. User Profile Page
- Show logged-in user's email and role
- Logout button

## Navigation
- Bottom navigation bar: Home, Search, Profile, Admin (admin only)
- Mobile-first layout, responsive for larger screens


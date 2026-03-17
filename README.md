# Yaso Jewellery Boutique - Master Specification

This document serves as the architectural blueprint for the Yaso Studio Management Suite. Use this specification to recreate or extend the boutique's digital presence with absolute precision.

## Design DNA & Visual Tokens

### 1. Color Palette
- **Background**: Absolute Black (#000000)
- **Primary Accent**: Gold (HSL: 45, 65, 52%)
- **Secondary**: Deep Charcoal (HSL: 0, 0, 3%)
- **Typography**: Muted Grey (HSL: 0, 0, 60%)

### 2. Typography Pairings
- **Headlines / UI Labels**: `Space Grotesk` (Uppercase, 0.4em-0.5em tracking).
- **Narratives / Body**: `IBM Plex Serif` (Elegant, high readability).
- **Code / System IDs**: `Monospace`.

### 3. Motion & Interaction
- **Entrance**: `reveal-on-scroll` (20px vertical slide, 0.6s duration, cubic-bezier).
- **Nav/Footer**: Translucent `backdrop-blur-sm` containers.
- **Radius**: Sharp `0.125rem` for an architectural feel.

## Technical Architecture

### 1. AI Inspiration Engine (GenAI)
- **Model**: Gemini 2.5 Flash + Imagen 4.0.
- **Flow**: Interprets a text "brief" into an architectural description (80 words max) and a macro editorial image.
- **Short-Linking**: Generates a permanent `/api/media/[id]` reference for WhatsApp sharing.

### 2. Studio Insights (Analytics)
- **Geolocation**: Resolves client network identity into `City, Country` via `ipapi.co`.
- **Visualization**: Recharts-driven heatmaps for Geographic Origins and Piece Demand.
- **Data Binding**: Binds carts to the user's specific network IP to prevent device redundancy.

### 3. Media Management (Centralized Gallery)
- **Optimization**: Client-side canvas compression (max 1200px width/height) for mobile uploads.
- **MIME Handling**: Supports images and videos with category-based filtering.

### 4. Boutique Modules
- **Catalogue Manager**: Full CRUD for merchandise with architectural previews.
- **Studio Journal**: Editorial suite for workshop updates and gold ethics narratives.
- **Global Config**: Command center for WhatsApp integration, custom logos, and material textures mapping.

## Re-Creation Prompt (for AI/LLM)
"Build a minimalist architectural luxury jewellery boutique using Next.js 15, Tailwind, and Firebase. Use an Absolute Black theme with Gold accents (#D4AF37). Headlines must use Space Grotesk (uppercase, wide tracking), and body text must use IBM Plex Serif. Implement an AI Vision engine that generates jewellery concepts, a media manager that auto-compresses phone uploads to 1200px, and an analytics dashboard that resolves IP addresses to City/Country names to show a global demand heatmap. Ensure every element has a reveal-on-scroll animation."

---
Designed by **PROGRESS FINIYASI** for the Yaso Architectural Studio.

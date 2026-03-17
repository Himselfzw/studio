
# Yaso Jewellery Boutique - Master Specification

This document serves as the architectural blueprint for the Yaso Studio Management Suite. Use this specification to recreate or extend the boutique's digital presence with absolute precision.

## Production Readiness: Pre-Deployment Checklist

Before taking the studio live, ensure these final steps are completed:

1.  **Authentication Setup**: Go to the Firebase Console -> Build -> Authentication and create your lead administrator account using Email/Password.
2.  **Global Config**: Log in to `/admin/settings` and populate your WhatsApp number, studio contact details, and initial logo asset.
3.  **Media Seeding**: Upload your high-resolution hero video and material textures to the Media Manager.
4.  **Privacy & Policies**: Verify the details on the `/shipping` and `/returns` pages align with your specific studio logistics.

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

## Functional Overview: How the Studio Operates

### 1. The Boutique Experience
Clients browse curated retail collections (Rings, Necklaces, etc.). Every piece is presented with architectural descriptions and high-resolution visuals. The interface is optimized for high-end luxury, using subtle gradients and motion.

### 2. Architectural Selection (The Cart)
Unlike standard e-commerce, Yaso uses a **Selection Snapshot** system:
- **Network Identity**: Carts are bound to the user's IP address to prevent redundancy across devices.
- **Consultation Flow**: Instead of a "Checkout," clients curate a list and click "Send Inquiry." 
- **Snapshotting**: The app creates a permanent Firestore record of the selection and redirects the client to WhatsApp with a unique reference link.

### 3. AI Inspiration Engine (Bespoke)
For custom commissions, the **Inspiration Engine** (powered by Genkit, Gemini 1.5 Flash, and Imagen 3):
- **Brief Interpretation**: Converts a simple user idea into a poetic architectural vision (80 words max).
- **Visual Generation**: Generates a macro editorial image of the imagined piece.
- **Sharing**: Provides a short-link for the vision to be shared directly with the studio team.

### 4. Administrative Studio (Management)
The secure `/admin` suite provides full control:
- **Catalogue Manager**: Manage merchandise with live previews.
- **Media Manager**: A centralized gallery. Mobile uploads are **automatically compressed to 1200px** on the client side to ensure performance and reliability.
- **Studio Insights**: A visual analytics dashboard using **Recharts**. It resolves raw IP data into **City and Country** names to show a global demand heatmap and identifies the "Most Enquired" pieces.
- **Global Config**: Dynamically update branding (Logo), WhatsApp contact, and material textures (Gold, Silver, etc.).

## Technical Architecture & Database Interaction

### 1. Real-Time Synchronization
The UI uses custom React hooks (`useCollection` and `useDoc`) to maintain a live connection to Firestore. When you change a price or image in the Admin Dashboard, the change propagates to all connected clients instantly without a page refresh.

### 2. Memoized References
To prevent infinite render loops and minimize database costs, every Firestore query or document reference is stabilized using the `useMemoFirebase` hook. This ensures that the UI only re-fetches data when its actual dependencies (like a specific Product ID) change.

### 3. Non-Blocking Mutations
Writes to the database (`setDoc`, `addDoc`, `updateDoc`) are "Non-Blocking." The UI updates its local cache immediately for an "instant" feel, while the actual synchronization happens in the background. If a write fails (e.g., due to security rules), a specialized `FirestorePermissionError` is emitted globally to alert the system.

### 4. Strategic Geolocation
Customer location data (City/Country) is resolved on the client-side at the start of a session and attached to inquiries. This allows the administrative heatmap to function without storing intrusive tracking cookies.

## Re-Creation Prompt (for AI/LLM)
"Build a minimalist architectural luxury jewellery boutique using Next.js 15, Tailwind, and Firebase. Use an Absolute Black theme with Gold accents (#D4AF37). Headlines must use Space Grotesk (uppercase, wide tracking), and body text must use IBM Plex Serif. Implement an AI Vision engine that generates jewellery concepts, a media manager that auto-compresses phone uploads to 1200px, and an analytics dashboard that resolves IP addresses to City/Country names to show a global demand heatmap. Ensure every element has a reveal-on-scroll animation."

---
Designed by **PROGRESS FINIYASI** for the Yaso Architectural Studio.

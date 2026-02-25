# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Docker (Recommended)
```bash
# Development with hot reload
docker compose --profile dev up web-dev

# Production build (NGINX)
docker compose --profile prod up --build web

# Database only (when not using backend compose)
docker compose --profile backend up db
```

### Local Development
```bash
npm ci                      # Install dependencies
npm run dev                 # Start dev server on port 8080 (vite.config.ts:10)
npm run build               # Production build
npm run build:dev           # Development build
npm run lint                # Run ESLint
npm run preview             # Preview production build
```

### Working with Backend
To run the full stack (frontend + backend), follow this order:
1. Start backend + DB: `docker compose -f StorgeCare-backend/docker/docker-compose.yml up --build`
2. Start frontend dev: `docker compose -f StorgeCare/docker-compose.yml --profile dev up web-dev`
3. Access frontend at `http://localhost:5173`, backend at `http://localhost:8080`

## Architecture Overview

### Tech Stack
- **Framework**: React 18 + TypeScript with Vite 5
- **Router**: React Router DOM with protected/public route pattern
- **State Management**: TanStack React Query for server state, custom hooks for business logic
- **Forms**: React Hook Form + Zod validation
- **UI**: Shadcn UI components built on Radix UI primitives with Tailwind CSS
- **API Client**: Axios with JWT interceptors (auto refresh on 401)

### Backend Integration Pattern
The application is in **transition from Supabase to Spring Boot backend**:
- **Authentication** (`/auth/*`): Fully migrated to Spring Boot backend
- **Business modules**: Many still use Supabase directly (being migrated)
- When working on business logic, check if it uses `supabase/client.ts` or `lib/api.ts`

### Directory Structure
```
src/
├── components/
│   ├── layout/          # AppLayout, AppSidebar, AppHeader
│   ├── ui/              # Shadcn UI components (50+)
│   └── [feature]/       # Feature-specific components
├── hooks/               # Custom hooks (useAuth, usePatients, etc.)
├── services/            # API services (authService.ts only - others will be added)
├── integrations/        # Third-party clients (Supabase)
├── lib/                 # Utilities (api.ts client)
├── pages/               # Route components (Dashboard, Patients, etc.)
└── App.tsx              # Route definitions with ProtectedRoute wrapper
```

### Key Architectural Patterns

**Route Protection** (App.tsx:26-66):
- `ProtectedRoute`: Wraps authenticated pages, redirects to `/auth` if not logged in
- `PublicRoute`: Wraps auth pages, redirects to `/` if already authenticated
- All feature routes are nested under `AppLayout` at `/`

**Custom Hooks Pattern**:
- Each domain has a corresponding hook (e.g., `usePatients`, `useAdmissions`)
- Hooks encapsulate business logic and API calls
- Most hooks use Supabase directly (will migrate to `services/` + `lib/api.ts` pattern)

**API Client** (lib/api.ts):
- Centralized Axios instance with base URL from `VITE_API_URL` (default: `http://localhost:8080/api/v1`)
- Request interceptor adds JWT from localStorage
- Response interceptor handles 401 errors with automatic token refresh
- Reference implementation: `authService.ts` in `services/`

**Path Aliases**:
- `@/` maps to `./src/` (configured in vite.config.ts:18-20 and tsconfig.json:9-11)

### Design System
- Custom "Storge Care" color palette defined in `src/index.css`
- HSL-based color variables for theming (Primary text color: #de2f50 = 347 66% 52%)
- No gradients - solid colors only
- Dark mode support (CSS class-based)
- Consistent form validation with Zod schemas
- Toast notifications via Sonner

## Environment Variables
```bash
VITE_API_URL=http://localhost:8080/api/v1  # Spring Boot backend URL
```

## Important Notes

**Port Conflicts**:
- Dev server defaults to port 8080 (vite.config.ts:10), but Docker dev uses 5173
- If port 8080 is occupied (backend), frontend can run on 5173: `npm run dev -- --port 5173`
- Backend runs on 8080, production frontend (NGINX) on 8081

**CORS**: Backend allows `http://localhost:5173`, `http://localhost:3000`, and `http://localhost:8081`

**Adding New Routes**:
1. Create page component in `src/pages/`
2. Add route in `App.tsx` inside the `AppLayout` route block (BEFORE the catch-all `*` route)
3. Add navigation item in `AppSidebar.tsx`

**Migration from Supabase**:
When migrating features from Supabase to backend:
1. Create service in `src/services/` following `authService.ts` pattern
2. Update hook to use new service instead of Supabase client
3. Remove Supabase integration when complete

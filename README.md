# Movie Ticket Booking Frontend (JWT Authentication)

React + TypeScript + Vite + MUI frontend with JWT ES256 authentication.

## Changes from Azure Entra ID to JWT

### Removed
- `@azure/msal-browser`
- `@azure/msal-react`
- Azure AD configuration (`authConfig.ts`)

### Added
- `zustand` for state management
- JWT token storage in localStorage
- Login/Register modal UI
- Token refresh logic

## Authentication Flow

1. User clicks "Sign In" → Opens login modal
2. User enters email/password (or registers)
3. Backend validates and returns JWT tokens (ES256 signed)
4. Tokens stored in localStorage via Zustand
5. Axios interceptor adds Bearer token to all API requests
6. On 401 error, automatically refresh token
7. If refresh fails, user is logged out

## Setup

```bash
npm install
npm run dev
```

## Environment Variables

Create `.env`:
```
VITE_API_BASE_URL=https://localhost:5000/api
```

## Project Structure

```
src/
├── auth/
│   ├── AuthProvider.tsx    # Initializes auth state
│   ├── authService.ts      # API calls for login/register/refresh
│   ├── authStore.ts        # Zustand store for tokens & user
│   ├── LoginModal.tsx      # Login/Register modal UI
│   ├── ProtectedRoute.tsx  # Route protection
│   ├── useAuth.ts          # Auth hook (same interface as before)
│   └── index.ts            # Exports
├── api/
│   └── client.ts           # Axios with JWT interceptors
└── ...
```

## Token Details

- **Access Token**: JWT signed with ES256 (ECDSA-SHA256), 60 min expiry
- **Refresh Token**: Random 64-byte Base64 string, 7 days expiry
- Tokens automatically refresh when expired
- Logout clears all tokens from localStorage

## UI Changes

**None!** The UI remains exactly the same. Only the authentication backend changed:
- Same Header with Sign In button
- Same protected routes
- Same user display
- Added Login/Register modal (instead of Azure popup)

## Build

```bash
npm run build
```

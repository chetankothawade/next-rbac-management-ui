# Next RBAC Management UI

Next.js 15 App Router and React 19 admin and client portal UI for authentication, role-based access control (RBAC), module & permission management, user management, and activity logs.

## Tech Stack

- **Framework**: Next.js 15 (App Router under `app/`)
- **UI Library**: React 19, React Bootstrap + Bootstrap 5, `react-feather`
- **State Management**: Redux Toolkit (`auth`, `modules`, `access` slices)
- **Forms & Validation**: React Hook Form (`useWatch`, `Controller`)
- **HTTP Client**: Axios (`http` client with request/response interceptors)
- **Internationalization**: `i18next` + `react-i18next`

## Requirements

- Node.js 18+
- npm 9+
- Backend API running locally or in your target environment

## Environment

Configure environment variables in `.env.development` (or `.env.local` for local overrides):

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8020/api/
NEXT_PUBLIC_ENV_NAME=development
NEXT_PUBLIC_SITE_NAME=NACK
```

## Scripts

```bash
npm install
npm run dev      # Start development server
npm run lint     # Run ESLint (Next.js + React Hooks flat config)
npm run build    # Create optimized production build
npm run start    # Start production server
```

## Routing

The application uses Next.js file-based routing under `app/` with Server Component page wrappers exporting per-route `metadata` and localized `<Suspense>` boundaries.

### Admin Routes

- `/` — Server redirect to `/dashboard`
- `/dashboard` — Admin dashboard
- `/login`, `/register`, `/forgot-password`, `/reset-password`, `/register-success`
- `/user` — User list
- `/user/create` — Create user
- `/user/edit/[uuid]` — Edit user
- `/user/view/[uuid]` — View user details
- `/user/profile/[uuid]` — User profile (self or authorized `Users:view`)
- `/module` — Module list
- `/module/[uuid]` — Sub-module list
- `/module/create`, `/module/edit/[uuid]`, `/module/view/[uuid]`
- `/module/permission`, `/module/permission/[uuid]` — User module permissions (`super_admin` / `system_admin`)
- `/module/permission/role` — Role module access matrix (`super_admin` / `system_admin`)
- `/activity-logs` — Activity log list

### Client Portal Routes

- `/client/login`, `/client/register`, `/client/forgot-password`, `/client/reset-password`, `/client/register-success`
- `/client/dashboard` — Client invoice KPI dashboard

### Shared & Boundary Pages

- `/terms` — Terms & Conditions
- `/forbidden` — 403 Access Denied
- `/server_error` — 500 Server Error
- `app/loading.jsx`, `app/not-found.jsx`, `app/error.jsx`, `app/global-error.jsx`

## Project Structure

```text
app/                          # Next.js App Router entrypoints, metadata, and error/loading boundaries
public/assets/                # Served CSS, fonts, and images
src/
  components/
    form/                     # Unified React Hook Form field renderer (FormField)
    layout/                   # Shared AppLayoutShell, Footer, LightDark toggle, RightSidebar, LayoutRootState
    providers/                # Redux, Toaster, auth bootstrap, and Axios interceptor provider
    routing/                  # AuthRouteGate, AdminPrivatePage, AdminProtectedPage, AdminPublicPage, Client*, Redirect
    skeleton/                 # Reusable loading skeleton components
    CustomEditor.jsx          # Lazy-loaded CKEditor wrapper with upload validation
    Loader.jsx                # Shared spinner component
    MultiSelect.jsx           # React Select multi-select with Select All
    Pagination.jsx            # ReactPaginate wrapper
    PrivateRoute.jsx          # Client auth redirect guard
    ProtectedRoute.jsx        # Role & RBAC permission guard
    PublicRoute.jsx           # Guest-only redirect guard
  hooks/                      # Custom hooks (useAccess, useAuthContext, useAuthHandlers, useHeaderShadow,
                              # useLayoutTheme, usePagination, usePermissionBootstrap, useQueryParams,
                              # useSearchTable, useSidebarDismiss, useSortableTable)
  i18n/                       # i18next setup and English locale dictionary
  lib/                        # Motion shim (framer-motion.js), layoutAttributes
  redux/                      # Redux store and slices (authSlice, modulesSlice, accessSlice)
  services/                   # API services (authService, userService, moduleService, permissionService,
                              # activityLogService, dashboardService)
  utils/                      # Axios client (http), interceptors, formatters, validation, RBAC helpers
  views/
    admin/                    # Admin views (activityLogs, auth, components, dashboard, modules, users)
    client/                   # Client portal views (auth, components, dashboard)
    common/errors/            # Page403, Page404, Page500
```

## Architecture & Security Notes

- **API Layer**: All domain HTTP calls go through `src/services/` using the shared Axios client in `src/utils/http.js` (configured with XSRF cookie/header names and context-aware Bearer token injection + `401` logout/redirect in `src/utils/setupAxiosInterceptors.js`).
- **Security Headers**: `next.config.mjs` sets `poweredByHeader: false` along with `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `Cross-Origin-Opener-Policy`.
- **Auth & RBAC**: Auth hydration starts in a loading state until `initAuth()` completes on the client (avoiding SSR hydration mismatches), validates JWT `exp` claims if present, and resets `modules` and `access` Redux slices on `logout`. Remember-me stores email only (no password persistence), and reset-password query parameters are scrubbed from the URL after loading.
- **Navigation & Routing**: Views use native `next/link` and `next/navigation` (`useRouter`, `usePathname`, `useParams`, `useSearchParams`), plus `src/hooks/useQueryParams.js` for synchronized table query state and `src/components/routing/Redirect.jsx` for guard redirects.
- **Legacy Assets**: Legacy theme CSS and fonts are served from `public/assets/`; unused Vite `src/assets/` files and unused npm packages were removed.

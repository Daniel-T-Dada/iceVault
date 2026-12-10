# IceVault

IceVault is a mobile-first cold-storage booking prototype for farmers and produce traders, with a companion workflow for facility attendants. Farmers can explore sample cold-room facilities, reserve capacity, and view storage records. Attendants can review sample bookings and step through a produce check-in flow.

This repository contains the Expo client application. It does not currently include a production API or payment service; see [Implementation status](#implementation-status) before describing any workflow as live.

## Product at a glance

| Audience | Available experience |
| --- | --- |
| Farmer / trader | Dashboard, sample cold-room search and filters, facility details, a reservation and simulated payment flow, and storage records |
| Facility attendant | Dashboard, searchable and filterable sample bookings, booking lookup, and a multi-step produce check-in flow |
| Hub operator | Account role is available at sign-up, but the dashboard is currently a placeholder |

Both developed role experiences share the same four-tab shell: **Dashboard**, **Bookings**, **Storage** (labelled **Operations** for attendants), and **More**. The tab content varies by role.

## User journeys

### Farmer or trader

1. Complete onboarding, create an account, and verify the account with a six-digit development OTP.
2. Browse the dashboard or open **Bookings** to search the sample cold-room facilities. Search filters include location, produce, crate quantity, price, and verified status; results can be sorted and shown in list or map-preview mode.
3. Open a facility, review its storage details and availability, then use the reservation drawer to enter booking details, review the reservation, select a payment method, and confirm.
4. Open **Storage** to see storage records. Newly confirmed reservations are added to in-memory app state; sample records are also displayed.

### Facility attendant

1. Sign in with an attendant account to open the attendant dashboard.
2. Browse or filter sample bookings, or use booking lookup with a booking code, customer name, or phone-number fragment.
3. Verify the selected reservation, enter arrival and quantity details, assess produce condition, add notes, and review the check-in summary.
4. Confirm the flow to see a success screen and a storage summary.

These are client-side prototype flows. The check-in confirmation is not sent to or saved by a backend.

## Navigation and screen map

Expo Router uses file-based routes under [`app/`](./app/). Parenthesized folders such as `(auth)` and `(root)` are route groups: they organize layouts and screens but are not literal URL segments.

| Area | Route files | Purpose |
| --- | --- | --- |
| App entry | [`app/index.tsx`](./app/index.tsx) | Onboarding for signed-out users; sends authenticated users to the dashboard |
| Authentication | [`app/(auth)/sign-in.tsx`](./app/(auth)/sign-in.tsx), [`app/(auth)/sign-up.tsx`](./app/(auth)/sign-up.tsx), [`app/(auth)/otp.tsx`](./app/(auth)/otp.tsx), [`app/(auth)/verification.tsx`](./app/(auth)/verification.tsx) | Local sign-in, account creation, OTP verification, and verification success |
| Main tabs | [`app/(root)/(tabs)/dashboard.tsx`](./app/(root)/(tabs)/dashboard.tsx), [`app/(root)/(tabs)/bookings.tsx`](./app/(root)/(tabs)/bookings.tsx), [`app/(root)/(tabs)/storage.tsx`](./app/(root)/(tabs)/storage.tsx), [`app/(root)/(tabs)/more.tsx`](./app/(root)/(tabs)/more.tsx) | Role-aware dashboard, bookings, storage/operations, and account/support menu |
| Booking details | [`app/(root)/bookings/[id].tsx`](./app/(root)/bookings/[id].tsx) | Shows a farmer cold-room detail screen or an attendant booking detail screen, depending on the signed-in role |
| Attendant booking lookup | [`app/(root)/booking-lookup/index.tsx`](./app/(root)/booking-lookup/index.tsx), [`app/(root)/booking-lookup/verify.tsx`](./app/(root)/booking-lookup/verify.tsx) | Searches and verifies an attendant booking |
| Attendant check-in | [`app/(root)/check-in/index.tsx`](./app/(root)/check-in/index.tsx), [`app/(root)/check-in/condition.tsx`](./app/(root)/check-in/condition.tsx), [`app/(root)/check-in/review.tsx`](./app/(root)/check-in/review.tsx), [`app/(root)/check-in/confirmed.tsx`](./app/(root)/check-in/confirmed.tsx) | Arrival details, condition assessment, review, and confirmation |
| Profile | [`app/(root)/profile.tsx`](./app/(root)/profile.tsx) | Profile screen with sample profile content |

The root layout installs the authentication provider. Authenticated screens are guarded in the root layout, and the dashboard selects the farmer, attendant, or operator view based on the account role.

## Codebase guide

| Location | Responsibility |
| --- | --- |
| [`app/`](./app/) | Expo Router screens and nested stack/tab layouts |
| [`components/UI/`](./components/UI/) | Reusable form inputs, buttons, logo, and social sign-in button presentation |
| [`components/dashboards/farmer/`](./components/dashboards/farmer/) | Farmer dashboard, cold-room search and reservation screens, and storage UI |
| [`components/dashboards/attendant/`](./components/dashboards/attendant/) | Attendant dashboard, booking cards/details, lookup, and check-in UI |
| [`contexts/AuthContext.tsx`](./contexts/AuthContext.tsx) | Auth session state and the interface used by the app to call its auth service |
| [`contexts/FarmerContext.tsx`](./contexts/FarmerContext.tsx) | In-memory farmer search, reservation, and storage state |
| [`services/auth/localAuthService.ts`](./services/auth/localAuthService.ts) | Local account, OTP, and session operations |
| [`services/database.ts`](./services/database.ts) | SQLite database connection and local auth schema initialization |
| [`constants/farmer.ts`](./constants/farmer.ts), [`constants/attendant.ts`](./constants/attendant.ts) | Seeded facilities, bookings, dashboard figures, filters, and other sample content |
| [`constants/theme.ts`](./constants/theme.ts), [`assets/`](./assets/) | Shared visual tokens, icons, and image assets |
| [`types/`](./types/) and component-level `types.ts` files | Auth and feature data shapes |

## Technology

- Expo SDK 58, React Native 0.88, React 19, and TypeScript
- Expo Router for file-based navigation, with typed routes enabled
- Expo SQLite for on-device authentication data
- Expo Image and Expo Linear Gradient for imagery and visual treatments
- React Native Maps, Gifted Charts, and SVG support are dependencies used by app UI
- npm is the checked-in package manager (`package-lock.json`)

The app configuration names Android and iOS targets and configures web output. Native projects are not checked into the repository; Expo configuration is in [`app.json`](./app.json).

## Get started

### Prerequisites

- Node.js and npm
- Expo Go or a development build for device testing, or an Android/iOS simulator
- For web preview, a browser

### Install and run

```bash
npm install
npm run start
```

Use the Expo CLI menu to open the app on a device or simulator. Convenience scripts are also available:

```bash
npm run android
npm run ios
npm run web
```

### Quality checks

```bash
npm run lint
npx tsc --noEmit
```

The package scripts do not currently define an automated test command.

## Implementation status

Use this section as an editorial guardrail when writing product documentation:

- **Authentication is local/demo authentication.** `AuthContext` currently selects `localAuthService`; the service stores users and sessions in an on-device SQLite database. OTPs are generated locally and exposed in the development UI/logs. There is no backend authentication integration.
- **Farmer facilities and attendant bookings are sample data.** They are defined in `constants/farmer.ts` and `constants/attendant.ts`; they are not loaded from a live inventory or booking API.
- **Farmer reservations are not server bookings.** Facility search and reservation behavior use local data and context state. Newly confirmed farmer bookings live in memory and are not persisted to SQLite.
- **Attendant check-in is a guided UI flow.** The flow passes form data between screens and displays a confirmation; it does not persist the check-in or update the seeded booking record.
- **Payments are simulated choices.** Bank transfer and cash display instructions, while the card option is explicitly a test-mode simulation. No payment processor is integrated.
- **Some account and role screens are placeholders.** The operator dashboard is a placeholder, the standalone profile screen displays sample content, and several menu items are presentational rather than connected to full settings or support services.
- **Social sign-in buttons are presentation only.** Google and Apple provider authentication is not wired up.

Do not present sample names, statistics, availability, booking statuses, payment instructions, or storage records as live user or facility data. Confirm the behavior in the source files above before documenting a new or changed workflow.

## Documentation source guide

For detailed user-facing instructions, use the screen components as the source for visible labels and interaction order, then check the corresponding route and context for navigation and state behavior. Use `constants/` to identify seeded demo content, and `services/` to verify whether a workflow communicates with a backend or persists data. If UI copy and implementation behavior differ, describe the current behavior and flag the discrepancy for the product team rather than inferring intended functionality.

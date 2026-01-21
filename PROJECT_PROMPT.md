# PropertyX Crypto - Project Requirements Prompt

## Project Overview

Create a modern real estate marketplace web application called **PropertyX Crypto** that allows users to purchase properties using cryptocurrency (Bitcoin and Ethereum). The application should be a frontend-only React application with role-based access control for both users and administrators.

## Core Requirements

### Technology Stack

- **Frontend Framework**: React 19+ with TypeScript
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS 4+ with dark mode support
- **Form Management**: React Hook Form with Yup validation
- **State Management**: React Context API
- **Real-time Data**: Binance WebSocket API for live crypto prices

### Authentication System

- Implement a simple authentication system with two user roles:
  - **Admin**: `admin@propertyx.com` / `admin@123`
  - **User**: `user@propertyx.com` / `user@123`
- Use React Context for authentication state management
- Store session in localStorage
- Implement protected routes based on user roles
- Show appropriate navigation based on authentication status

### Real-time Cryptocurrency Prices

- Integrate Binance WebSocket API to fetch live BTC and ETH prices
- WebSocket URL: `wss://stream.binance.com:9443/stream?streams=btcusdt@ticker/ethusdt@ticker`
- Implement automatic reconnection logic with exponential backoff
- Provide fallback prices if WebSocket connection fails (BTC: $45,000, ETH: $2,800)
- Display live prices in the navbar
- Calculate real-time USD values for properties based on current crypto prices

## User Features

### Landing Page (`/`)

- Hero section with call-to-action button
- Feature highlights section
- Modern, responsive design
- Dark mode support

### Property Listing Page (`/properties`)

- Display all properties in a responsive grid layout
- Property cards showing:
  - Property image
  - Title
  - Location
  - Crypto price (BTC or ETH)
  - Estimated USD value
  - "Buy with Crypto" button
- Search functionality (by title or location)
- Pagination (6 properties per page)
- Responsive design for mobile, tablet, and desktop

### Property Detail Page (`/properties/:id`)

- Large property image
- Property title and location
- Crypto price with live USD conversion
- Estimated value based on current crypto prices
- Full property description
- "Buy with Crypto" button
- Back navigation button
- Responsive layout

### Purchase Flow

- Modal for property purchase confirmation
- Display property details in modal
- Show crypto amount and live USD equivalent
- Simulate purchase and save to localStorage
- Store purchase history with:
  - Property details
  - Purchase date
  - Total paid amount
  - Cryptocurrency type

### My Purchases Page (`/my-purchases`)

- Display user's purchase history
- Show purchased properties with details
- Purchase date and amount
- Protected route (user role only)

### Navigation

- Responsive navbar with:
  - Logo/Brand name
  - Navigation links (Home, Properties, My Purchases)
  - Live crypto prices (BTC and ETH)
  - Dark mode toggle
  - User menu with logout
  - Mobile hamburger menu
- Hide navbar on admin routes (admin uses sidebar navigation)

## Admin Features

### Admin Dashboard (`/admin/dashboard`)

- Summary cards displaying:
  - Total properties count
  - Total purchases count
  - Total transaction value
- Quick action buttons:
  - Create Property
  - Manage Properties
- Load data from localStorage
- Protected route (admin role only)

### Admin Properties Management (`/admin/properties`)

- Table view of all properties with columns:
  - Property Title
  - Location
  - Crypto Type
  - Crypto Price
  - Estimated USD Value
  - Actions (Edit, Delete)
- Search functionality
- Add Property button
- Delete confirmation modal
- Edit functionality (link to edit page)
- All properties (including mock) can be edited/deleted
- Clean, minimal admin styling

### Create Property Page (`/admin/create-property`)

- Form with validation using Yup schema:
  - Property Title (required, 3-200 chars)
  - Location (required, 3-200 chars)
  - Image URL (required, valid URL)
  - Cryptocurrency Type (BTC or ETH, required)
  - Crypto Price (required, positive number, min 0.01)
  - Description (required, 10-2000 chars)
- Inline validation error messages
- Calculate estimated USD value automatically based on crypto price
- Success message after creation
- Redirect to admin properties page after successful creation

### Admin Layout

- Fixed sidebar navigation on the left
- Sidebar includes:
  - Dashboard link
  - Properties link
  - Create Property link
  - Logout button at bottom
  - Active link highlighting
- Sidebar hidden on mobile, visible on desktop
- Main content area on the right
- Full-height layout

## Data Management

### Property Storage

- Use unified storage system in localStorage
- Storage key: `propertyx_all_properties`
- Initialize with mock properties on first load
- Support CRUD operations:
  - Create new properties
  - Read all properties
  - Update existing properties
  - Delete properties
- All properties (including original mock) should be editable/deletable
- Automatic migration from old storage format if exists

### Mock Properties

- Start with 10 sample properties
- Include properties in various locations (NYC, Miami, Brooklyn, Aspen, San Francisco, Austin, Boston, Scottsdale, Seattle, Portland)
- Mix of BTC and ETH pricing
- Realistic property descriptions
- High-quality property images (use Unsplash URLs)

### Purchase Storage

- Store purchases in localStorage
- Storage key: `propertyx_purchases`
- Include property details, purchase date, total paid, crypto type

## UI/UX Requirements

### Design System

- Primary color: Indigo (#4F46E5)
- Responsive breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Mobile-first approach
- Smooth transitions and hover effects
- Card-based layouts
- Clean, modern aesthetic

### Dark Mode

- Full dark mode support
- Toggle in navbar
- Persist theme preference in localStorage
- Smooth theme transitions
- Apply theme immediately on page load to prevent flash

### Responsive Design

- Mobile menu for navigation
- Responsive property cards
- Adaptive layouts for all screen sizes
- Touch-friendly buttons and interactions

### Page Titles

- Dynamic page titles using custom hook
- Format: "PropertyX Crypto | [Page Name]"
- Update on route changes

## Technical Implementation Details

### Custom Hooks

1. **useCryptoPrices**: Main hook for fetching live crypto prices via WebSocket

   - Returns: `{ prices: { BTC, ETH }, isLoading, error }`
   - Handles reconnection and fallback logic

2. **usePageTitle**: Hook for dynamic page titles
   - Accepts page title string
   - Prefixes with "PropertyX Crypto | "
   - Updates on mount, restores on unmount

### Form Validation

- Use Yup for schema validation
- Integrate with react-hook-form using yupResolver
- Show inline error messages
- Validate all required fields
- Handle number inputs properly (prevent NaN errors)

### Error Handling

- Graceful WebSocket error handling
- Fallback to default prices on connection failure
- User-friendly error messages
- Silent error handling for non-critical failures

### Code Organization

- Separate folders for admin and user pages
- Reusable components in components folder
- Custom hooks in hooks folder
- Utility functions in utils folder
- Type definitions and interfaces
- Clean, maintainable code structure

## Additional Requirements

### Favicon

- Create custom favicon for PropertyX Crypto
- Use SVG format
- Property/house themed icon

### README Documentation

- Comprehensive README with:
  - Project description
  - Features list
  - Installation instructions
  - Usage guide
  - Authentication credentials
  - Project structure
  - Tech stack details
  - Assignment-specific notes

### Code Quality

- TypeScript for type safety
- ESLint for code linting
- Proper error handling
- Clean code practices
- Responsive and accessible UI

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── AdminLayout.tsx
│   ├── AdminSidebar.tsx
│   ├── BuyPropertyModal.tsx
│   ├── Footer.tsx
│   ├── Layout.tsx
│   ├── Navbar.tsx
│   ├── PropertyCard.tsx
│   └── ProtectedRoute.tsx
├── context/            # React Context providers
│   └── AuthContext.tsx
├── data/               # Mock data
│   └── mockProperties.ts
├── hooks/              # Custom React hooks
│   ├── useCryptoPrices.ts
│   ├── useCryptoPricesWebSocket.ts
│   └── usePageTitle.ts
├── pages/
│   ├── admin/         # Admin pages
│   │   ├── AdminDashboard.tsx
│   │   ├── AdminProperties.tsx
│   │   └── CreateProperty.tsx
│   └── user/          # User pages
│       ├── Landing.tsx
│       ├── Login.tsx
│       ├── MyPurchases.tsx
│       ├── PropertyDetail.tsx
│       └── PropertyList.tsx
├── schemas/           # Validation schemas
│   └── propertySchema.ts
├── utils/             # Utility functions
│   └── propertyStorage.ts
├── App.tsx
├── main.tsx
└── index.css
```

## Deliverables

1. Fully functional React application
2. All user and admin features implemented
3. Real-time crypto price integration
4. Responsive design for all screen sizes
5. Dark mode support
6. Form validation
7. Protected routes
8. Local storage persistence
9. Comprehensive README documentation
10. Clean, maintainable code

## Notes

- This is a frontend-only application (no backend required)
- All data persistence uses browser localStorage
- Authentication is simulated (hardcoded credentials)
- Crypto purchases are simulated (no real transactions)
- WebSocket connection may fail in some network conditions (fallback prices provided)
- Assignment project for internal use only

---

**Build a complete, production-ready frontend application that demonstrates modern React development practices, real-time data integration, form validation, and responsive design.**

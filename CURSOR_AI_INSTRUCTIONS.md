# PropertyX Crypto - AI Development Instructions

## Project Development Overview

This document outlines how **Cursor AI** was used to build the PropertyX Crypto project - a complete real estate marketplace application that allows users to purchase properties using cryptocurrency. The project was completed in **8-10 hours (1 working day)** using AI-assisted development while maintaining professional code quality and comprehensive features.

## Development Approach

The project was built using an iterative approach with Cursor AI:

1. **Initial Setup**: Project structure and configuration
2. **Feature Development**: Step-by-step feature implementation
3. **Refinement**: Code improvements and bug fixes
4. **Documentation**: README and project documentation

**Development Speed**: Cursor AI enabled rapid development, completing the full project in 8-10 hours while maintaining high code quality, proper validation, clean architecture, and professional UI standards.

---

## Primary Prompt Given to Cursor AI

The following comprehensive prompt was provided to initiate the project:

```
Create a modern real estate marketplace web application called PropertyX Crypto that allows users to purchase properties using cryptocurrency (Bitcoin and Ethereum). The application should be a frontend-only React application with role-based access control for both users and administrators.

## Core Requirements

### Technology Stack
- Frontend Framework: React 19+ with TypeScript
- Build Tool: Vite
- Routing: React Router DOM
- Styling: Tailwind CSS 4+ with dark mode support
- Form Management: React Hook Form with Yup validation
- State Management: React Context API
- Real-time Data: Binance WebSocket API for live crypto prices

### Authentication System
- Implement authentication with two user roles:
  - Admin: admin@propertyx.com / admin@123
  - User: user@propertyx.com / user@123
- Use React Context for state management
- Store session in localStorage
- Implement protected routes based on user roles

### Real-time Cryptocurrency Prices
- Integrate Binance WebSocket API: wss://stream.binance.com:9443/stream?streams=btcusdt@ticker/ethusdt@ticker
- Implement automatic reconnection with exponential backoff
- Provide fallback prices if WebSocket fails (BTC: $45,000, ETH: $2,800)
- Display live prices in navbar
- Calculate real-time USD values for properties

## User Features

### Landing Page (/)
- Hero section with call-to-action
- Feature highlights section
- Modern, responsive design with dark mode

### Property Listing Page (/properties)
- Responsive grid layout with property cards
- Search functionality (by title or location)
- Pagination (6 properties per page)
- Property cards show: image, title, location, crypto price, estimated USD, "Buy with Crypto" button

### Property Detail Page (/properties/:id)
- Large property image
- Property details with live USD conversion
- Full description
- "Buy with Crypto" button
- Back navigation

### Purchase Flow
- Modal for purchase confirmation
- Display property details and live USD equivalent
- Simulate purchase and save to localStorage
- Store purchase history

### My Purchases Page (/my-purchases)
- Display user's purchase history
- Show purchased properties with details
- Protected route (user role only)

### Navigation
- Responsive navbar with logo, links, live crypto prices, dark mode toggle, user menu
- Mobile hamburger menu
- Hide navbar on admin routes

## Admin Features

### Admin Dashboard (/admin/dashboard)
- Summary cards: Total properties, Total purchases, Total transaction value
- Quick action buttons: Create Property, Manage Properties
- Protected route (admin role only)

### Admin Properties Management (/admin/properties)
- Table view with columns: Title, Location, Crypto Type, Crypto Price, Estimated USD, Actions (Edit, Delete)
- Search functionality
- Delete confirmation modal
- All properties (including mock) can be edited/deleted

### Create Property Page (/admin/create-property)
- Form with Yup validation:
  - Property Title (required, 3-200 chars)
  - Location (required, 3-200 chars)
  - Image URL (required, valid URL)
  - Cryptocurrency Type (BTC or ETH, required)
  - Crypto Price (required, positive number, min 0.01)
  - Description (required, 10-2000 chars)
- Inline validation error messages
- Calculate estimated USD value automatically
- Redirect to admin properties after creation

### Admin Layout
- Fixed sidebar with Dashboard, Properties, Create Property links
- Logout button at bottom
- Active link highlighting
- Sidebar hidden on mobile, visible on desktop

## Data Management

### Property Storage
- Unified storage system in localStorage (key: propertyx_all_properties)
- Initialize with mock properties on first load
- Support CRUD operations
- All properties editable/deletable
- Automatic migration from old storage format

### Mock Properties
- 10 sample properties in various US locations
- Mix of BTC and ETH pricing
- Realistic descriptions
- High-quality images (Unsplash URLs)

### Purchase Storage
- Store in localStorage (key: propertyx_purchases)
- Include property details, purchase date, total paid, crypto type

## UI/UX Requirements

- Primary color: Indigo (#4F46E5)
- Responsive breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Mobile-first approach
- Full dark mode support with persistence
- Dynamic page titles: "PropertyX Crypto | [Page Name]"
- Smooth transitions and hover effects

## Technical Implementation

### Custom Hooks
1. **useCryptoPrices**: Fetch live crypto prices via WebSocket
   - Returns: { prices: { BTC, ETH }, isLoading, error }
   - Handles reconnection and fallback logic

2. **usePageTitle**: Dynamic page titles
   - Prefixes with "PropertyX Crypto | "
   - Updates on mount, restores on unmount

### Form Validation
- Yup schema validation with react-hook-form
- Inline error messages
- Handle number inputs properly (prevent NaN errors)

### Error Handling
- Graceful WebSocket error handling
- Fallback to default prices
- Silent error handling for non-critical failures

### Code Organization
- Separate folders for admin and user pages
- Reusable components, custom hooks, utility functions
- TypeScript for type safety
- Clean, maintainable structure

## Additional Requirements

- Custom favicon (SVG, property/house themed)
- Comprehensive README documentation
- ESLint for code quality
- Responsive and accessible UI

## Deliverables

1. Fully functional React application
2. All user and admin features
3. Real-time crypto price integration
4. Responsive design
5. Dark mode support
6. Form validation
7. Protected routes
8. Local storage persistence
9. Comprehensive README
10. Clean, maintainable code

Build a complete, production-ready frontend application demonstrating modern React practices, real-time data integration, form validation, and responsive design.
```

---

## Development Timeline

**Total Development Time: 8-10 Hours (1 Working Day)**

### Session 1: Project Setup & Core Features (3-3.5 hours)

- Project initialization (Vite + React + TypeScript)
- Technology stack setup
- Authentication system
- User pages (Landing, Properties, Detail, Login)
- Navigation components
- WebSocket integration for live crypto prices

### Session 2: Admin Features & Advanced Functionality (3-3.5 hours)

- Admin layout and sidebar
- Admin dashboard with statistics
- Property management table
- Create property form with validation
- Property storage system
- CRUD operations

### Session 3: Refinement & Documentation (2-3 hours)

- Form validation with Yup
- Error handling and fallbacks
- Mobile menu implementation
- Dark mode implementation
- Page title hook
- Favicon creation
- README documentation
- Testing and bug fixes

**Key Achievement**: Completed a full-featured, production-ready application in 8-10 hours, showcasing the efficiency of AI-assisted development.

---

## Features Implemented

### User Features ✅

- Landing page, Property listing with search/pagination
- Property detail pages with live price calculations
- Purchase flow with confirmation modal
- Purchase history page
- Responsive navigation with mobile menu
- Dark mode support

### Admin Features ✅

- Admin dashboard with statistics
- Property management table
- Create property form with validation
- Edit and delete properties
- Admin sidebar navigation
- Protected admin routes

### Technical Features ✅

- Real-time crypto prices via WebSocket
- Form validation with Yup
- Local storage persistence
- Dynamic page titles
- Error handling and fallbacks
- Responsive design
- TypeScript type safety

---

## Conclusion

This project demonstrates how Cursor AI can effectively accelerate development when combined with clear requirements and structured prompts. A **complete, production-quality frontend application was built in 8-10 hours (one working day)**.

**Time Breakdown:**

- Project Setup & Core Features: ~3-3.5 hours
- Admin Features & Advanced Functionality: ~3-3.5 hours
- Refinement & Documentation: ~2-3 hours
- **Total: ~8-10 hours**

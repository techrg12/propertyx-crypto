# PropertyX (Crypto Marketplace)

> **Demo Project**  
> A professional demo / frontend showcase application.

A modern real estate marketplace platform that enables users to purchase properties using cryptocurrency (BTC and ETH). Built with React, TypeScript, and Tailwind CSS.

## 🔗 Links

- **Live Demo**: [propertyx-crypto.vercel.app](https://propertyx-crypto.vercel.app)
- **Repository**: [github.com/techrg12/propertyx-crypto](https://github.com/techrg12/propertyx-crypto)

## 🚀 Features

### User Features

- **Enhanced Landing Page**: Content-rich landing page with hero section, "How It Works", key features, and value propositions
- **Browse Properties**: View a comprehensive list of available properties with search and pagination
- **Property Details**: Detailed property pages with live cryptocurrency price calculations
- **Real-time Crypto Prices**: Live BTC and ETH prices via Binance WebSocket API
- **Purchase History**: Track all your property purchases in one place
- **Loading States**: Skeleton loaders for improved UX during data loading
- **Empty States**: Clear messaging and CTAs when no data is available
- **Responsive Design**: Fully responsive UI that works on all devices
- **Dark Mode**: Built-in dark mode support with theme persistence

### Admin Features

- **Dashboard**: Overview of total properties, purchases, and transaction values with skeleton loaders
- **Property Management**: Create, view, edit, and delete properties with table view
- **Property Creation**: Form-based property creation with Yup validation
- **Property Editing**: Edit existing properties with pre-filled forms
- **Admin Sidebar**: Dedicated admin navigation sidebar with mobile responsive drawer
- **Table Skeletons**: Skeleton loaders for admin property tables
- **Empty States**: Clear messaging when no properties are available
- **Protected Routes**: Role-based access control for admin pages

### Technical Features

- **Real-time WebSocket**: Live cryptocurrency price updates from Binance
- **Form Validation**: Yup schema validation with react-hook-form
- **Local Storage**: Persistent data storage for properties and purchases
- **TypeScript**: Full type safety throughout the application
- **Dynamic Page Titles**: Automatic page title updates with "PropertyX | " prefix
- **Protected Routes**: Authentication and role-based route protection with loading states
- **Skeleton Loaders**: Reusable skeleton components for cards, tables, and forms
- **Empty States**: Reusable empty state component with optional CTAs
- **Session Persistence**: User authentication persists across page reloads
- **Password Visibility Toggle**: Show/hide password functionality on login

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.2.0
- **Language**: TypeScript 5.9.3
- **Routing**: React Router DOM 7.12.0
- **Styling**: Tailwind CSS 4.1.18
- **Form Management**: React Hook Form 7.71.1
- **Validation**: Yup 1.7.1
- **Build Tool**: Vite 7.2.4
- **WebSocket**: Binance WebSocket API for live crypto prices

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/techrg12/propertyx-crypto.git
   cd propertyx-crypto
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## 🎯 Usage

### Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Authentication

The application supports two user roles with demo credentials:

**Admin Credentials:**

- Email: `admin@propertyx.com`
- Password: `admin@123`

**User Credentials:**

- Email: `user@propertyx.com`
- Password: `user@123`

### Routes

#### User Routes

- `/` - Landing page
- `/properties` - Browse all properties
- `/properties/:id` - Property details page
- `/my-purchases` - User's purchase history (protected)
- `/login` - Login page

#### Admin Routes

- `/admin/dashboard` - Admin dashboard (protected)
- `/admin/properties` - Property management table (protected)
- `/admin/create-property` - Create new property (protected)
- `/admin/edit-property/:id` - Edit existing property (protected)

## 📁 Project Structure

```
propertyx-crypto/
├── public/
│   └── favicon.svg          # Application favicon
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/          # Reusable components
│   │   ├── AdminLayout.tsx
│   │   ├── AdminSidebar.tsx
│   │   ├── BuyPropertyModal.tsx
│   │   ├── EmptyState.tsx
│   │   ├── Footer.tsx
│   │   ├── Layout.tsx
│   │   ├── MarketTicker.tsx
│   │   ├── Navbar.tsx
│   │   ├── PropertyCard.tsx
│   │   ├── PropertyCardSkeleton.tsx
│   │   ├── ProtectedRoute.tsx
│   │   └── TableRowSkeleton.tsx
│   ├── config/
│   │   └── cryptoMarkets.ts  # Supported crypto config
│   ├── context/
│   │   └── AuthContext.tsx   # Authentication context
│   ├── data/
│   │   └── mockProperties.ts # Initial property data
│   ├── hooks/
│   │   ├── useCryptoPrices.ts
│   │   ├── useCryptoPricesWebSocket.ts
│   │   └── usePageTitle.ts
│   ├── pages/
│   │   ├── admin/           # Admin pages
│   │   │   ├── AdminDashboard.tsx
│   │   │   ├── AdminProperties.tsx
│   │   │   ├── CreateProperty.tsx
│   │   │   └── EditProperty.tsx
│   │   └── user/            # User pages
│   │       ├── Landing.tsx
│   │       ├── Login.tsx
│   │       ├── MyPurchases.tsx
│   │       ├── PropertyDetail.tsx
│   │       └── PropertyList.tsx
│   ├── schemas/
│   │   └── propertySchema.ts # Yup validation schemas
│   ├── utils/
│   │   ├── imageFallback.ts   # Image fallback utilities
│   │   └── propertyStorage.ts # Property storage utilities
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles
├── index.html
├── eslint.config.js
├── package.json
├── package-lock.json
├── postcss.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── tailwind.config.js
```

## 🔑 Key Features Explained

### Enhanced Landing Page

The landing page includes:
- **Hero Section**: Compelling headline with supporting text and dual CTAs
- **How It Works**: 4-step process explanation
- **Key Features**: 6 feature cards highlighting platform benefits
- **Why PropertyX**: Value proposition and architecture explanation
- **Call-to-Action**: Strong CTA section linking to properties

### Real-time Crypto Prices

The application uses Binance WebSocket API to fetch live BTC and ETH prices. The `useCryptoPrices` hook automatically:

- Connects to Binance WebSocket stream
- Updates prices in real-time
- Uses a single guarded connection (stable in React StrictMode)
- Falls back to default prices if WebSocket is blocked/unavailable (common on some networks/browsers)

### Property Storage

Properties are stored in browser localStorage using a unified storage system:

- Initializes with mock properties on first load
- All properties (including new ones) stored in `propertyx_all_properties`
- Supports create, read, update, and delete operations
- Automatic migration from old storage format

### Form Validation

Property creation uses Yup schema validation with react-hook-form:

- Title: 3-200 characters
- Location: 3-200 characters
- Image URL: Valid URL format
- Crypto Type: BTC or ETH only
- Crypto Price: Positive number, minimum 0.01
- Description: 10-2000 characters

### Protected Routes

Role-based access control:

- Admin routes require admin role
- User routes (like My Purchases) require user role
- Unauthenticated users redirected to login
- Role-based UI rendering
- Loading states prevent premature redirects
- Session persistence across page reloads

### Loading States & Empty States

The application includes comprehensive loading and empty state handling:

- **Skeleton Loaders**: 
  - Property card skeletons for property lists
  - Table row skeletons for admin tables
  - Form skeletons for edit/create pages
  - Dashboard card skeletons
- **Empty States**:
  - Reusable `EmptyState` component with icons and CTAs
  - Context-aware messaging (search results vs. no data)
  - Action buttons to guide users (e.g., "Browse Properties", "Clear Search")
- **Simulated Loading**: 300-600ms delays for realistic UX

## 🎨 Styling

The application uses Tailwind CSS for styling:

- Responsive design with mobile-first approach
- Dark mode support with theme persistence
- Custom color scheme (indigo primary)
- Smooth transitions and hover effects

## 🔐 Authentication

Authentication is handled via React Context:

- Session stored in localStorage
- Role-based access control
- Session persistence across page reloads
- Loading states prevent premature redirects
- Password visibility toggle on login form
- Protected route components with loading indicators

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Mobile menu for navigation (hamburger menu)
- **Admin Sidebar**: 
  - Fixed sidebar on desktop (≥1024px)
  - Overlay drawer on mobile/tablet (<1024px)
  - Hamburger button in admin header for mobile
  - Backdrop overlay for mobile drawer
- Responsive property cards and tables
- Adaptive layouts for all screen sizes
- Responsive dashboard cards and forms

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## ✨ Recent Enhancements

- ✅ Enhanced landing page with comprehensive content sections
- ✅ Skeleton loaders for all property-related content
- ✅ Empty states with clear messaging and CTAs
- ✅ Mobile-responsive admin sidebar with drawer
- ✅ Edit property functionality
- ✅ Password visibility toggle
- ✅ Session persistence across reloads
- ✅ Improved loading states throughout the application
- ✅ Footer navigation links fixed
- ✅ Consistent spacing and responsive design

## 🚧 Future Enhancements

- Backend API integration
- Real cryptocurrency payment processing
- User profile management
- Property image upload
- Advanced search and filters
- Email notifications
- Property favorites/wishlist
- Multi-language support

## 📋 Demo Details

This project is a demo / sample application built for portfolio and frontend showcase purposes. It demonstrates:

- React and TypeScript development skills
- Real-time data integration (WebSocket)
- Form validation and state management
- Role-based access control
- Responsive UI/UX design
- Local storage management

## ⚠️ Important Notes

- **Not for Production**: This is a demo application intended for showcasing UI/UX and frontend architecture
- **No Real Payments**: All transactions are simulated (frontend-only)
- **Local Storage**: Data is stored in browser localStorage (not persistent across devices)

## 📄 License & Usage

This repository is provided as a demo / portfolio project. You can use it for learning and showcasing frontend work.  
No real transactions are performed.

## 👥 Project Information

**Project Type**: Demo / Portfolio Project  
**Development Status**: Completed  
**Environment**: Development/Demo

---

**Demo Application - Built with React, TypeScript, and Tailwind CSS**

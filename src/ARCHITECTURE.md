# HomeFind - Rental Marketplace Architecture

## Overview

HomeFind is a complete rental marketplace application for Tanzania, combining features from Airbnb with long-term rental capabilities. The app supports property browsing, booking viewings with agents, chat functionality, and full agent/admin management.

## Design System

### Color Palette
- **Primary**: #1C74E9 (Bold modern blue) - Main brand color
- **Secondary**: #0A2440 (Dark navy) - Headers and emphasis
- **Accent**: #FFB800 (Gold) - Highlights and CTAs
- **Success**: #27C28A - Available status, confirmations
- **Error**: #E94B4B - Taken status, warnings
- **Background**: #F5F7FA (Light) / #0F172A (Dark)
- **Surface**: #FFFFFF (Light) / #1E293B (Dark)

### Typography
- **Font Family**: Inter (Primary), SF Pro Rounded (Numbers - optional)
- **Headings**: Inter Bold
- **Body**: Inter Regular
- **Labels**: Inter Medium

### Design Principles
- Modern, clean, minimal aesthetic
- Rounded corners (12px-20px)
- Soft shadows with blur
- Spacious layout with breathing room
- Large, high-quality images
- Smooth animations and transitions
- Mobile-first, responsive design

## Application Structure

### Core Screens

#### 1. **Splash Screen**
- Animated logo entrance
- Auto-transitions to onboarding (2.5s)
- Gradient background with brand colors

#### 2. **Onboarding Carousel**
- 3 slides introducing key features
- Swipe gestures supported
- Skip option available
- Progress dots indicator

#### 3. **Authentication**
- Phone number + OTP verification
- Two-step flow:
  - Phone input with +255 prefix
  - 6-digit OTP verification
- Auto-focus on OTP inputs
- Resend code functionality

#### 4. **Home Screen**
- Personalized greeting
- Search bar with filters
- Location indicator
- Suggested properties carousel
- Nearby properties grid
- Trending insights card
- Pull-to-refresh capability

#### 5. **Search Results**
- List/Map toggle view
- Live results count
- Property cards with inline carousel
- Filter integration
- Infinite scroll support

#### 6. **Property Details**
- Full-screen image carousel
- Status badge (Available/Reserved/Taken)
- Price display with period
- Quick stats (bed, bath, sqft)
- Full description
- Amenities grid with icons
- Agent information card
- Request viewing CTA

#### 7. **Booking/Appointment**
- Date picker
- Time slot selection (8 slots)
- Agent selection with availability
- Booking summary preview
- Confirmation flow

#### 8. **Chat/Messaging**
- Real-time message UI
- Agent profile in header
- Call/Video call quick actions
- Message input with send button
- Read receipts ready

#### 9. **Profile**
- User avatar and stats
- Activity metrics (views, bookings)
- Saved properties quick access
- Viewing history
- Settings and preferences
- Dark mode toggle
- Privacy & help sections
- Logout functionality

#### 10. **Agent Dashboard**
- Overview statistics
- Property management grid
- Quick actions (Add property, View appointments)
- Status filtering
- Property status toggle

#### 11. **Add Property (Agent)**
- Multi-image upload
- Property details form
- Amenity selection
- Rental type toggles
- Status management

#### 12. **Appointments Management**
- List of scheduled viewings
- Status indicators (Pending/Confirmed/Completed)
- Agent/client information
- Call to action buttons
- Reschedule/Cancel options

### Additional Screens
- **Saved Properties**: Favorited listings
- **Viewing History**: Past appointments and viewed properties

## Component Architecture

### Core Components

**Button** (`/components/Button.tsx`)
- Variants: primary, secondary, outline, ghost
- Sizes: sm, md, lg
- Loading state with spinner
- Disabled state handling
- FAB (Floating Action Button) variant

**SearchBar** (`/components/SearchBar.tsx`)
- Search icon
- Filter button integration
- Customizable placeholder

**PropertyCard** (`/components/PropertyCard.tsx`)
- Image carousel with dots
- Status badge
- Price overlay
- Favorite button
- Quick stats (bedrooms, rating)
- Verified badge
- Hover effects

**ImageCarousel** (`/components/ImageCarousel.tsx`)
- Navigation arrows
- Swipe support
- Dot indicators
- Image counter
- Smooth transitions

**FilterDrawer** (`/components/FilterDrawer.tsx`)
- Slide-in from right
- Price range slider
- Multi-select property types
- Bedroom count selector
- Toggle switches for amenities
- Apply/Reset actions

**Header** (`/components/Header.tsx`)
- Back navigation
- Title display
- Theme toggle
- Transparent variant

**BottomNav** (`/components/BottomNav.tsx`)
- 5 navigation items
- Active state indicator
- Icon + label layout
- Animated active background

## User Flows

### Guest Flow
1. Splash → Onboarding → Auth
2. Home → Browse Properties
3. Property Details → Request Viewing
4. Schedule Appointment
5. Chat with Agent
6. Attend Viewing
7. (Move to booking/contract - future)

### Agent Flow
1. Login (Agent Mode)
2. Dashboard → View Stats
3. Add New Property
4. Manage Property Status
5. View Appointments
6. Chat with Clients
7. Confirm/Reschedule Appointments

## State Management

### App-Level State
- `currentScreen`: Navigation state
- `isAuthenticated`: User auth status
- `isAgent`: User role toggle
- `isDark`: Theme preference
- `selectedPropertyId`: Current property in view
- `showFilterDrawer`: Filter panel visibility
- `activeNav`: Bottom navigation state

### Component-Level State
- Property favorites (Set)
- Filter selections
- Form inputs
- Message history
- Image carousel indices

## Features & Functionality

### Implemented
✅ Complete authentication flow  
✅ Property browsing and search  
✅ Advanced filtering system  
✅ Property details with carousel  
✅ Appointment booking  
✅ Chat interface  
✅ Profile management  
✅ Agent dashboard  
✅ Property management  
✅ Dark mode support  
✅ Responsive design  
✅ Smooth animations  
✅ Favorite/Save properties  
✅ Status management (Available/Reserved/Taken)  

### Ready for Integration
🔄 Backend API connection (Supabase/Firebase recommended)  
🔄 Real-time chat (WebSocket/Firebase)  
🔄 Image upload service  
🔄 Payment integration  
🔄 Map integration (Google Maps/Mapbox)  
🔄 Push notifications  
🔄 Email/SMS notifications  

## Technical Stack

- **Framework**: React 18+ with TypeScript
- **Styling**: Tailwind CSS v4.0
- **Animations**: Motion (Framer Motion)
- **Icons**: Lucide React
- **State**: React Hooks (useState, useEffect)
- **Routing**: Component-based navigation (SPA)
- **Images**: Unsplash API for demo content

## Design Tokens (CSS Variables)

Located in `/styles/globals.css`:

```css
--color-primary: #1C74E9
--color-secondary: #0A2440
--color-accent: #FFB800
--color-background: #F5F7FA
--color-surface: #FFFFFF
--color-success: #27C28A
--color-error: #E94B4B
```

Dark mode variants available via `[data-theme="dark"]`.

## Responsive Breakpoints

- **Mobile**: Default (320px+)
- **Tablet**: md (768px+)
- **Desktop**: lg (1024px+)
- **Wide**: xl (1280px+)

All layouts are mobile-first with progressive enhancement.

## Animation System

- Button taps: scale(0.97)
- Card hovers: translateY(-4px)
- Page transitions: opacity + slide
- Toggle switches: spring animation
- Loading states: spin animation

## Accessibility

- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus states on all interactive elements
- Color contrast WCAG AA compliant
- Screen reader compatible labels

## Future Enhancements

- Contract/lease management
- Payment processing
- Reviews and ratings system
- Property comparison tool
- Saved searches
- Price alerts
- Virtual tours (360° images)
- Document management
- Multi-language support (Swahili/English)
- Progressive Web App (PWA)

## Development Notes

- Component library is fully modular
- Easy to extend with new property types
- Filter system is flexible and extensible
- Theme system supports unlimited color schemes
- All mock data can be replaced with API calls
- Agent/Guest modes switchable for demo purposes

## File Structure

```
/
├── App.tsx                 # Main app with routing
├── styles/
│   └── globals.css        # Design system & tokens
├── components/
│   ├── SplashScreen.tsx
│   ├── OnboardingScreen.tsx
│   ├── AuthScreen.tsx
│   ├── HomeScreen.tsx
│   ├── SearchResultsScreen.tsx
│   ├── PropertyDetailsScreen.tsx
│   ├── BookingScreen.tsx
│   ├── ChatScreen.tsx
│   ├── ProfileScreen.tsx
│   ├── SavedPropertiesScreen.tsx
│   ├── AppointmentsScreen.tsx
│   ├── AgentDashboard.tsx
│   ├── AddPropertyScreen.tsx
│   ├── Button.tsx
│   ├── SearchBar.tsx
│   ├── PropertyCard.tsx
│   ├── ImageCarousel.tsx
│   ├── FilterDrawer.tsx
│   ├── Header.tsx
│   └── BottomNav.tsx
```

---

**Built with ❤️ for the Tanzanian rental market**

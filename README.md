# Chess Online - Next.js Web Platform

Complete Next.js 14 web platform with admin console, documentation, and SEO optimization.

## 🚀 Features

### Public Site
- ✅ Landing page with SEO optimization
- ✅ OpenGraph tags & Twitter Cards
- ✅ Installation guide (Android/iOS/Web/Desktop)
- ✅ Responsive design with Tailwind CSS
- ✅ Dark mode support

### Admin Console (Hidden Route: `/console`)
- ✅ Secure authentication with JWT
- ✅ Role-based access control (admin/moderator)
- ✅ Dashboard with real-time statistics
- ✅ User management (ban/unban, role changes)
- ✅ Campaign levels CRUD operations
- ✅ Protected routes with auto-redirect

### SEO & Performance
- ✅ Next.js 14 App Router with SSR/SSG
- ✅ Metadata API for SEO
- ✅ JSON-LD structured data
- ✅ Optimized images and fonts

## 📦 Installation

```bash
# Install dependencies
npm install

# Setup environment
cp .env.local.example .env.local
# Edit .env.local with your configuration

# Run development server
npm run dev
```

Server runs at: `http://localhost:3000`

## 🔧 Configuration

### Environment Variables (.env.local)

```env
# Backend API
NEXT_PUBLIC_API_URL=http://localhost:8080

# Admin Setup (keep secret!)
ADMIN_SETUP_SECRET=your-secret-key-here

# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_ADMIN_ROUTE=console
```

## 👤 Creating Admin User

**Important:** Create admin via setup script (NOT SQL shell):

```bash
# Run setup script
npx tsx scripts/setup-admin.ts

# Script prompts for:
# 1. ADMIN_SETUP_SECRET (from .env.local)
# 2. Admin email
# 3. Admin password
# 4. Display name

# Then follow instructions to update database
```

## 🎨 Project Structure

```
chess-web/
├── app/
│   ├── layout.tsx              # Root layout with SEO
│   ├── page.tsx                # Landing page
│   ├── install/                # Installation guide
│   └── console/                # Admin console (hidden)
│       ├── page.tsx            # Dashboard
│       ├── users/              # User management
│       └── levels/             # Level management
├── components/
│   ├── navigation.tsx          # Public navigation
│   ├── admin-sidebar.tsx       # Admin navigation
│   └── protected-route.tsx     # Auth guard
├── lib/
│   ├── config.ts               # Site configuration
│   ├── metadata.ts             # SEO helpers
│   ├── api.ts                  # API client
│   └── auth-store.ts           # Auth state (Zustand)
└── scripts/
    └── setup-admin.ts          # Admin creation script
```

## 🔐 Security Features

1. **Hidden Admin Route:** `/console` not shown in public navigation
2. **Setup Script Security:** Requires `ADMIN_SETUP_SECRET` to create admin
3. **Protected Routes:** Auto-redirect to login if not authenticated
4. **Role Checking:** Server-side role verification
5. **JWT Authentication:** Secure token-based auth

## 📝 Usage

### Access Admin Console

1. Navigate to `http://localhost:3000/console` (hidden route)
2. Login with admin credentials
3. Access dashboard, users, levels management

### Manage Users

- Search and filter users
- Change user roles (user → moderator → admin)
- Ban/unban users with reasons
- View user statistics

### Manage Campaign Levels

- Create new levels with FEN positions
- Edit existing levels
- Publish/unpublish levels
- Set difficulty and AI strength
- Delete levels (with confirmation)

## 🚀 Deployment

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📚 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State:** Zustand (auth), React Query (server state)
- **UI:** Lucide Icons, Sonner (toasts)
- **API:** Axios with interceptors

## 🎯 Next Steps

- [ ] Add documentation pages
- [ ] Implement matches monitoring
- [ ] Add analytics dashboard
- [ ] Email notifications

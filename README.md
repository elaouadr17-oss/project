# La Boulange - Artisan Bakery E-Commerce Platform

A complete, professional bakery e-commerce platform built with Next.js 15, featuring a beautiful warm brown/beige color scheme inspired by traditional French bakeries.

## 🎨 Design Theme

The platform uses a warm, inviting color palette:
- Primary: `#a66535` (Warm Brown)
- Secondary: `#dfc4a4` (Beige)
- Accent: `#5e4e45` (Dark Brown)
- Background: `#fef7f0` (Cream)

## ✨ Features

### 🏠 Homepage
- Beautiful hero section with bakery-themed background images
- Search functionality with geolocation
- Role-based access cards (Customer, Bakery Owner, Admin)
- Features showcase section
- Popular product categories gallery
- Responsive navigation and footer

### 👥 Customer Area (`/client`)
- Browse approved bakeries with ratings
- Search and filter bakeries by location
- View bakery details with opening hours and contact info
- Product catalog with category filters (viennoiserie, bread, pastry, cake, cookie, special)
- Add to cart functionality with quantity management
- Shopping cart with order customization
- Order history and tracking
- Delivery/pickup selection

### 🏪 Bakery Dashboard (`/bakery`)
- Comprehensive analytics dashboard with stats cards
- Product management (CRUD operations)
  - Add, edit, delete products
  - Manage stock and availability
  - Category organization
- Order management
  - Real-time order status updates
  - Order workflow (pending → confirmed → preparing → ready → completed)
  - Customer notes and delivery information
- Sales statistics and revenue tracking

### 🛡️ Admin Panel (`/admin`)
- Platform-wide analytics
- Bakery account validation workflow
  - Approve/reject new bakery registrations
  - Suspend bakeries if needed
- User management overview
- Transaction monitoring
- Order oversight across all bakeries
- Revenue tracking

### 🔐 Authentication (`/auth/login`)
- Login/Register forms with tabs
- Role-based authentication (Customer, Bakery, Admin)
- Demo accounts for testing

## 🗄️ Database Schema

The platform uses Turso (SQLite) with Drizzle ORM:

### Tables:
1. **users** - User accounts with roles (customer, bakery, admin)
2. **bakeries** - Bakery information, location, and approval status
3. **products** - Product catalog with categories and pricing
4. **orders** - Customer orders with status tracking
5. **order_items** - Individual order line items
6. **transactions** - Payment records

### Sample Data:
- 5 users (admin, 2 bakery owners, 2 customers)
- 3 approved bakeries in Paris
- 32 authentic French bakery products
- 10 sample orders with various statuses
- Transaction history

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   # or
   bun install
   ```

2. **Environment variables:**
   The database is already configured in `.env`

3. **Run the development server:**
   ```bash
   npm run dev
   # or
   bun dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Pages & Routes

### Public Routes:
- `/` - Homepage with role selection
- `/auth/login` - Login/Register

### Customer Routes:
- `/client` - Browse bakeries
- `/client/bakery/[id]` - Bakery detail and products
- `/client/cart` - Shopping cart
- `/client/orders` - Order history

### Bakery Routes:
- `/bakery` - Bakery dashboard with analytics

### Admin Routes:
- `/admin` - Admin dashboard with bakery validation

## 🎯 Key Technologies

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS v4
- **UI Components:** Shadcn/UI
- **Database:** Turso (SQLite)
- **ORM:** Drizzle ORM
- **Icons:** Lucide React
- **Fonts:** Playfair Display (headings), Inter (body)
- **Animations:** Framer Motion

## 📊 Demo Accounts

For testing purposes:
- **Customer:** customer@email.com (any password)
- **Bakery Owner:** bakery@email.com (any password)
- **Admin:** admin@email.com (any password)

## 🚀 API Endpoints

### Bakeries:
- `GET /api/bakeries` - List all bakeries
- `GET /api/bakeries/[id]` - Get bakery details
- `PATCH /api/bakeries/[id]` - Update bakery

### Products:
- `GET /api/products?bakeryId=[id]` - List products
- `GET /api/products/[id]` - Get product details
- `POST /api/products` - Create product
- `PATCH /api/products/[id]` - Update product
- `DELETE /api/products/[id]` - Delete product

### Orders:
- `GET /api/orders?userId=[id]&bakeryId=[id]` - List orders
- `GET /api/orders/[id]` - Get order details with items
- `POST /api/orders` - Create order
- `PATCH /api/orders/[id]` - Update order status

## 🎉 Highlights

- ✅ Complete authentication flow
- ✅ Role-based access control
- ✅ Real-time order management
- ✅ Responsive mobile design
- ✅ Beautiful bakery-themed UI
- ✅ Comprehensive admin panel
- ✅ Product catalog management
- ✅ Shopping cart functionality
- ✅ Order tracking system
- ✅ Database with sample data
- ✅ 32 French bakery products
- ✅ Category-based filtering
- ✅ Toast notifications

---

Built with ❤️ for artisan bakeries everywhere.
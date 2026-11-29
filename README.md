
<div align="center">

# 🍰 Crumbelle — The Cake Boutique

### Every slice, a little luxury.

A full-stack luxury cake boutique e-commerce and business management system.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma)

![Status](https://img.shields.io/badge/Status-In_Development-800020?style=flat-square)
![Customer Pages](https://img.shields.io/badge/Planned_Customer_Pages-26-D4B483)
![Admin Pages](https://img.shields.io/badge/Planned_Admin_Pages-22-800020)

</div>

---

## Project Overview

Crumbelle is a full-stack e-commerce and business management platform designed for a luxury cake boutique.

The platform aims to combine an elegant customer shopping experience with a comprehensive administration system for managing products, orders, customers, inventory, production, payments and business operations.

This project is being developed as a professional software engineering portfolio project, focusing on scalable architecture, reusable components, responsive design, database management and secure development practices.

## Project Scope

| Area | Planned Scope |
|---|---:|
| Customer-facing pages | 26 |
| Administration pages | 22 |
| Total page designs | 48 |
| Business modules | 18 |
| Application architecture | Modular monolith |
| Database | PostgreSQL |
| Platform | Responsive web application |

## Planned Customer Features

- Responsive storefront
- Cake catalogue and product filtering
- Cake details and customization
- Custom cake builder
- Shopping cart and wishlist
- Secure checkout and payment
- Order confirmation and tracking
- Customer registration and authentication
- Customer profile management
- Order history
- Notifications
- Customer support
- Frequently asked questions
- Delivery and refund policies

## Planned Administration Features

- Administrative dashboard
- Sales analytics and reporting
- Cake and category management
- Order management
- Custom cake request management
- Customer management
- Ingredient and inventory management
- Delivery management
- Payment and refund management
- Discounts and coupons
- Reviews and ratings
- Customer communication
- Website content management
- Notification centre
- Staff and role management
- Production calendar
- Recipe and cost management
- System settings

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React | User interface |
| TypeScript | Type-safe development |
| Tailwind CSS | Responsive styling |
| Lucide React | Icons |
| Recharts | Data visualization |
| React Hook Form | Form management |
| Zod | Data validation |
| Sonner | Toast notifications |

### Backend and Database

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Next.js Route Handlers | Backend API |
| PostgreSQL | Relational database |
| Prisma ORM | Database access and migrations |
| PostgreSQL Adapter | Database connectivity |

### Planned Integrations

| Technology | Purpose |
|---|---|
| Auth.js | Authentication |
| Cloudinary | Image storage |
| PayHere | Payment processing |
| Resend | Transactional emails |
| Vercel | Application deployment |

External integrations are subject to compatibility, availability and production requirements.

## Brand Identity

Crumbelle follows a luxury boutique visual identity.

| Colour | Hex Code |
|---|---|
| Royal Burgundy | `#800020` |
| Champagne Gold | `#D4B483` |
| Ivory | `#FFF8F0` |
| Blush Pink | `#F5DDE0` |

The design emphasizes elegance, consistency, accessibility and responsive layouts.

## System Architecture

```mermaid
flowchart TD
    A[Customer Website] --> C[Next.js Application]
    B[Admin Dashboard] --> C
    C --> D[API and Business Services]
    D --> E[Prisma ORM]
    E --> F[(PostgreSQL Database)]
    D -.-> G[Payment Gateway]
    D -.-> H[Email Service]
    D -.-> I[Image Storage]
```

The planned architecture uses a modular monolith with separate customer and administration interfaces, shared backend services and a centralized relational database.

## Project Structure

The following structure represents the planned application organization. Empty directories will appear in the repository as their implementation progresses.

```text
crumbelle/
├── public/
│   ├── images/
│   ├── logos/
│   ├── icons/
│   └── fonts/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── app/
│   │   ├── (customer)/
│   │   ├── (auth)/
│   │   ├── admin/
│   │   └── api/
│   ├── components/
│   │   ├── customer/
│   │   ├── admin/
│   │   ├── shared/
│   │   └── ui/
│   ├── features/
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   ├── types/
│   ├── constants/
│   ├── config/
│   ├── validations/
│   └── utils/
├── tests/
├── prisma7.config.ts
├── package.json
└── README.md
```

## Database Architecture

The database is organized around 18 planned business modules.

| Module | Responsibility |
|---|---|
| Authentication | User accounts and authentication |
| Staff and Security | Roles, permissions and auditing |
| Customers | Customer profiles and addresses |
| Cake Management | Products, categories and variations |
| Shopping | Shopping carts and wishlists |
| Orders | Order processing and history |
| Custom Cakes | Custom cake requests and quotations |
| Payments | Transactions, invoices and refunds |
| Delivery | Delivery scheduling and tracking |
| Inventory | Ingredients and stock management |
| Production | Production scheduling |
| Recipes | Recipes and cost calculations |
| Promotions | Discounts and coupons |
| Reviews | Product ratings and feedback |
| Communication | Customer support and messaging |
| Notifications | System and customer notifications |
| Website Content | Content and media management |
| Settings | Business and application configuration |

Database models, relationships and migrations will be implemented incrementally.

## Getting Started

### Prerequisites

- Node.js 22.18.0 or a compatible version
- npm
- PostgreSQL 17
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Chethana-Alagiyawanna/crumbelle.git
cd crumbelle
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure the database

Create a local PostgreSQL database and a dedicated database user.

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/crumbelle_db?schema=public"
```

Replace the placeholders with your local database credentials.

Never commit real environment variables or database credentials.

### 4. Validate Prisma configuration

```bash
npx prisma validate
```

Database migrations and Prisma Client generation will be documented when database models are implemented.

### 5. Start the development server

```bash
npm run dev
```

Open:

http://localhost:3000

## Development Roadmap

- [x] Brand identity and visual direction
- [x] UI design concepts
- [x] System architecture planning
- [x] Initial database planning
- [x] Development environment setup
- [x] Next.js project initialization
- [x] PostgreSQL installation and configuration
- [x] Prisma installation and database connection
- [x] GitHub repository setup
- [ ] Global design system
- [ ] Shared customer layout
- [ ] Shared administration layout
- [ ] Reusable UI components
- [ ] Customer frontend implementation
- [ ] Administration frontend implementation
- [ ] Database schema implementation
- [ ] Backend API development
- [ ] Authentication and authorization
- [ ] Payment gateway integration
- [ ] Email and image storage integration
- [ ] Functional and responsive testing
- [ ] Security testing
- [ ] Production deployment
- [ ] Final documentation

## Security Practices

The project aims to follow secure development practices, including:

- Environment-based secret management
- Dedicated database credentials
- Dependency vulnerability auditing
- Server-side input validation
- Secure password hashing
- Role-based access control
- Protected administrative routes
- Secure payment processing
- Audit logging

Security features will be implemented and tested throughout development.

## Screenshots

Customer storefront and administration dashboard screenshots will be added as the corresponding interfaces are implemented.

## Live Demo

Coming soon.

## Development Status

Crumbelle is currently under active development.

The project foundation, initial architecture, database connection and version control have been established. Customer interfaces, administration interfaces and business functionality are being implemented progressively.

---

<div align="center">

### Crumbelle — The Cake Boutique

*Every slice, a little luxury.*

Designed and developed as a full-stack software engineering portfolio project.

</div>

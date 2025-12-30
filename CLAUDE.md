# LMS Demo Platform - Project Context

## Overview
Demo LMS (Learning Management System) for client presentation. Uses fake/mock data with no external services.

## Tech Stack
- **Runtime**: Bun
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Icons**: lucide-react

## Project Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Auth routes (login)
│   ├── (student)/         # Student dashboard routes
│   ├── (admin)/           # Admin panel routes
│   └── page.tsx           # Landing page
├── components/
│   ├── ui/                # shadcn/ui components (DO NOT MODIFY)
│   └── ...                # Custom components
├── lib/
│   ├── utils.ts           # shadcn utilities
│   ├── mock-data.ts       # Fake data store
│   └── types.ts           # TypeScript interfaces
└── hooks/                 # Custom React hooks
```

## Conventions
- Use `@/` import alias for src directory
- All data is mocked in `lib/mock-data.ts`
- No external API calls or database connections
- Use shadcn/ui components from `@/components/ui`
- Keep components small and focused

## Demo Credentials
- **Student**: student@demo.com / demo123
- **Admin**: admin@demo.com / admin123

## Commands
- `bun dev` - Start development server
- `bun build` - Build for production
- `bun lint` - Run ESLint

# GroqChat

Modern chat application built with Next.js, Tailwind CSS, and Supabase Auth.

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to Settings > API
3. Copy the `URL` and `anon public` key
4. Update `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Features

- User registration with email confirmation
- Secure login/logout
- Protected routes with middleware
- Modern monochrome design
- Responsive layout

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Supabase Auth

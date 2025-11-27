# 🎙️ AI Podcast Clipper

**Chopp** - The #1 AI-powered podcast clipping tool that transforms long-form podcasts into viral-ready short clips. Create 10x faster and publish to all social platforms in one click.

## ✨ Features

- 🤖 **AI-Powered Clipping** - Automatically extract the most engaging moments from your podcasts
- 📤 **Easy Upload** - Drag and drop your podcast files for instant processing
- 🎬 **Multiple Clips** - Generate up to 10 viral-ready clips from a single podcast episode
- 💳 **Credit System** - Fair usage-based pricing with Paystack integration
- 📊 **Analytics Dashboard** - Track your clips' performance and usage
- 🔐 **Secure Authentication** - Email/password and OAuth (Discord) login options
- ☁️ **Cloud Storage** - Reliable file storage with AWS S3 integration
- ⚡ **Background Processing** - Powered by Inngest for efficient clip generation
- 🎨 **Modern UI** - Beautiful, responsive interface built with Radix UI and Tailwind CSS

## 🛠️ Tech Stack

### Core Framework
- **[Next.js 15](https://nextjs.org)** - React framework with App Router
- **[React 19](https://react.dev)** - UI library
- **[TypeScript](https://www.typescriptlang.org)** - Type safety

### Styling & UI
- **[Tailwind CSS 4](https://tailwindcss.com)** - Utility-first CSS framework
- **[Radix UI](https://www.radix-ui.com)** - Headless UI components
- **[Framer Motion](https://www.framer.com/motion)** - Animation library
- **[Lucide React](https://lucide.dev)** - Icon library
- **[Recharts](https://recharts.org)** - Chart library for analytics

### Backend & Database
- **[Prisma](https://prisma.io)** - Next-generation ORM
- **[PostgreSQL](https://www.postgresql.org)** - Relational database
- **[NextAuth.js 5](https://next-auth.js.org)** - Authentication

### Infrastructure
- **[AWS S3](https://aws.amazon.com/s3)** - File storage
- **[Inngest](https://www.inngest.com)** - Background job processing
- **[Paystack](https://paystack.com)** - Payment processing

### Developer Tools
- **[ESLint](https://eslint.org)** - Code linting
- **[Prettier](https://prettier.io)** - Code formatting
- **[TypeScript ESLint](https://typescript-eslint.io)** - TypeScript linting

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** 20.x or higher
- **npm** 11.6.0 or higher
- **PostgreSQL** database (local or remote)

## � Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ai-podcast-clipper/frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Copy the example environment file and configure your variables:

```bash
cp .env.example .env
```

Update the `.env` file with your credentials:

```env
# Authentication
AUTH_SECRET="your-secret-key"  # Generate with: npx auth secret

# OAuth Providers (optional)
AUTH_DISCORD_ID="your-discord-client-id"
AUTH_DISCORD_SECRET="your-discord-client-secret"

# Database
DATABASE_URL="postgresql://user:password@localhost:5432/podcast_clipper"

# AWS S3 (for file storage)
AWS_ACCESS_KEY_ID="your-aws-access-key"
AWS_SECRET_ACCESS_KEY="your-aws-secret-key"
AWS_REGION="your-aws-region"
AWS_S3_BUCKET="your-s3-bucket-name"

# Paystack (for payments)
PAYSTACK_SECRET_KEY="your-paystack-secret-key"

# Inngest (for background jobs)
INNGEST_EVENT_KEY="your-inngest-event-key"
INNGEST_SIGNING_KEY="your-inngest-signing-key"
```

### 4. Database Setup

Run Prisma migrations to set up your database schema:

```bash
npm run db:generate  # Generate Prisma client and run migrations
```

Or for production:

```bash
npm run db:migrate   # Deploy migrations only
```

To view and manage your database:

```bash
npm run db:studio    # Open Prisma Studio
```

### 5. Start Development Server

```bash
npm run dev          # Start Next.js dev server with Turbopack
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### 6. Start Inngest Dev Server (Optional)

For background job processing during development:

```bash
npm run inngest-dev
```

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server |
| `npm run preview` | Build and start production server |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint errors automatically |
| `npm run typecheck` | Run TypeScript type checking |
| `npm run format:check` | Check code formatting with Prettier |
| `npm run format:write` | Format code with Prettier |
| `npm run check` | Run linting and type checking |
| `npm run db:generate` | Generate Prisma client and run migrations |
| `npm run db:migrate` | Deploy Prisma migrations |
| `npm run db:push` | Push schema changes to database |
| `npm run db:studio` | Open Prisma Studio |
| `npm run inngest-dev` | Start Inngest dev server |

## 📁 Project Structure

```
frontend/
├── prisma/              # Database schema and migrations
├── public/              # Static assets
├── src/
│   ├── actions/         # Server actions
│   ├── app/            # Next.js App Router pages
│   │   ├── api/        # API routes
│   │   ├── dashboard/  # Dashboard pages (upload, clips, analytics, etc.)
│   │   ├── login/      # Authentication pages
│   │   └── signup/
│   ├── components/     # React components
│   │   ├── landing/    # Landing page components
│   │   └── ui/         # Reusable UI components (Radix UI)
│   ├── hooks/          # Custom React hooks
│   ├── inngest/        # Background job functions
│   ├── lib/            # Utility functions
│   ├── schemas/        # Zod validation schemas
│   ├── server/         # Server-side code
│   └── styles/         # Global styles
├── .env.example        # Environment variables template
└── package.json        # Dependencies and scripts
```

## 🔑 Key Features Explained

### Authentication
- Email/password authentication with bcrypt hashing
- OAuth integration (Discord)
- Session management with NextAuth.js

### Credit System
- Users start with 10 free credits
- Credits are consumed when processing podcasts
- Paystack integration for purchasing additional credits

### File Processing
1. User uploads podcast file
2. File is stored in AWS S3
3. Background job (Inngest) processes the file
4. AI generates multiple clips
5. Clips are stored and made available to user

### Dashboard
- **Upload**: Upload new podcast files
- **Clips**: View and manage generated clips
- **Analytics**: Track usage and performance
- **Billing**: Manage credits and payments
- **Settings**: User preferences and account settings

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Configure environment variables
4. Deploy

### Docker

```bash
docker build -t podcast-clipper .
docker run -p 3000:3000 podcast-clipper
```

### Other Platforms

This Next.js application can be deployed to any platform that supports Node.js:
- AWS Amplify
- Railway
- Render
- DigitalOcean App Platform

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For issues and questions:
- Open an issue on GitHub
- Check the [T3 Stack documentation](https://create.t3.gg/)
- Review component documentation for [Radix UI](https://www.radix-ui.com/primitives/docs/overview/introduction)

---

Built with ❤️ using the [T3 Stack](https://create.t3.gg/)

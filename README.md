Potential of Human is a Next.js 15 website for adaptive personal training, with a working contact backend that emails form submissions and uploaded files to Marc Kleyman.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Contact Backend

The contact form posts to `src/app/api/contact/route.ts` and sends submissions to `marckleyman4@gmail.com`. It supports multiple uploaded files with a 10 MB per-file limit.

Create `.env.local` from `.env.example` and fill in SMTP credentials:

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=marckleyman4@gmail.com
SMTP_PASS=your-app-password-here
SMTP_FROM="Potential of Human <marckleyman4@gmail.com>"
```

For Gmail, use a Google App Password rather than your normal account password.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# 🗺️ Writtr.io Development Roadmap

This roadmap outlines the steps to repair, enhance, and launch Writtr.io.

## Phase 1: Stabilization & Core Fixes (Immediate)
*Goal: Ensure the current application works flawlessly and is robust.*

- [x] **Environment Setup**: Created `.env.example` for easier onboarding.
- [x] **Code Hygiene**: Removed stale TODOs, unused dependencies, and fixed documentation.
- [x] **Refactoring**: Extracted prompt logic to `lib/prompts.ts`.
- [ ] **Transaction Safety**: Enhance `api/generate` to handle credit deduction more safely (consider deducting before generation or using a robust queue system later). *Current status: Functional but could be optimized.*
- [ ] **Error Handling**: Improve UI feedback for `401 Unauthorized` (redirect to sign-in) and quota exceeded errors.
- [ ] **Empty States**: Verify `History` page empty states look good (already implemented).

## Phase 2: Monetization & Payments (Critical for Launch)
*Goal: Make the "Pro" plan functional.*

- [ ] **Stripe Integration**:
    - Set up Stripe account.
    - Create a checkout session API route (`api/stripe/checkout`).
    - Create a webhook handler (`api/stripe/webhook`) to update user plan in DB upon payment success.
    - Connect "Upgrade" button in `Pricing` page and `Navbar` to the checkout route.
- [ ] **Plan Enforcement**:
    - Ensure "Pro" users bypass credit limits.
    - Update `api/generate` to check `user.plan` before checking credits.

## Phase 3: Deployment Prep (Go Live)
*Goal: Get the app on the public web.*

- [ ] **Database Hosting**:
    - Set up a managed PostgreSQL database (e.g., Supabase, Neon, or Vercel Postgres).
    - Update `DATABASE_URL` in Vercel environment variables.
    - Run `npx prisma migrate deploy` during build.
- [ ] **Authentication**:
    - Configure Clerk production keys.
    - Set up redirects for sign-in/sign-up in Clerk dashboard.
- [ ] **Vercel Deployment**:
    - Connect GitHub repo to Vercel.
    - Configure environment variables.
    - Verify build succeeds (`npm run build`).

## Phase 4: Feature Enhancements (Post-Launch)
*Goal: Add value to retain users.*

- [ ] **More Templates**:
    - TikTok Video Scripts
    - YouTube Shorts Descriptions
    - Blog Post Outlines
- [ ] **Editor Improvements**:
    - Allow users to edit the generated text before copying.
    - "Regenerate" button in History view.
- [ ] **Analytics**:
    - Show users how many words they've generated.
    - Admin dashboard to track total usage.
- [ ] **Rate Limiting**:
    - Implement `upstash/ratelimit` to prevent API abuse.

## 🎯 Immediate Next Steps for Developer
1. Set up a Stripe account and get API keys.
2. Implement the Stripe Checkout API route.
3. Test the full "Free vs Pro" flow locally.

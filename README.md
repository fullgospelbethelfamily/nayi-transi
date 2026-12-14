# NAYI TRANSI

Mobile-first pilot app for Zebediela, Limpopo.

## Current pilot scope
- Customer sign-in / registration (Supabase Auth)
- Shop browsing and order request UI
- Parcel and after-hours ride request form
- Driver application and one-time location sharing
- Admin order/request status dashboard (admin role required)

## Important limitations before public operation
This is a pilot build, not yet a production-ready transport or payments platform. Card gateways (PayPal/FNB), payment-proof upload, continuous live tracking, driver dispatch/assignment, customer price-approval flow, full shop portal, age verification and operational/legal checks are not yet complete. A submitted request is not a confirmed booking. Do not accept customer payments through this app until payment verification is implemented and tested.

The database currently has no approved shops, menu items or driver profiles. Add and approve participating merchants and drivers before advertising live service. Do not imply that chain stores have partnered unless they have agreed.

## GitHub Pages deployment
1. In repository Settings -> Pages, set Build and deployment source to **GitHub Actions**.
2. In Settings -> Secrets and variables -> Actions -> Variables, add:
   - `VITE_SUPABASE_URL` = `https://hpcahtqblwaquicmohgw.supabase.co`
   - `VITE_SUPABASE_PUBLISHABLE_KEY` = the project's publishable key from Supabase Dashboard -> Project Settings -> API Keys.
3. Push to `main` or run the Deploy workflow under Actions.
4. The site URL will be `https://fullgospelbethelfamily.github.io/nayi-transi/`.

Only the publishable key may be used in frontend variables. Never add a service_role or secret key.

## Admin
Create the first auth user for `surpricemnong@gmail.com`, confirm the email, then securely assign role `admin` in `public.user_roles`. Never allow public sign-up to select an admin role.

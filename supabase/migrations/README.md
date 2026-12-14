Database work already applied to the dedicated NAYI TRANSI Supabase project:
- initial marketplace schema and RLS
- transport/customer fare and driver commission rules
- catalogue sources and catalogue items
- bank transfer payment proof metadata and user_roles
- admin read/update RLS policies

The migrations were applied directly through the Supabase project tools. Export them into version-controlled SQL migration files before production release. Do not re-run the same migrations blindly.
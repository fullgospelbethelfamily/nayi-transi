-- Run once in the NAYI TRANSI Supabase SQL Editor AFTER the admin has signed up.
insert into public.user_roles (user_id, role)
select id, 'admin'
from auth.users
where lower(email) = lower('surpricemnong@gmail.com')
on conflict (user_id) do update set role = excluded.role;

select u.email, r.role
from public.user_roles r
join auth.users u on u.id = r.user_id
where r.role = 'admin';
# ANEKORIX
ANEKORIX: A modern black-and-gold website for an IT, cybersecurity and creative digital agency. Built with Next.js, TypeScript, Tailwind CSS, Framer Motion and Supabase. Features an animated radar hero, smooth scroll effects, a database-connected contact form and an admin panel to manage team members and client inquiries.

# Setup
1. Create a Supabase project. In the SQL editor run supabase/schema.sql, then supabase/content.sql. (If schema.sql already ran, run only content.sql.)
2. Authentication: turn off public sign-ups, then add your user.
3. Make that user an admin: insert into admins select id from auth.users where email = 'you@example.com';
4. Copy .env.example to .env.local and fill in the URL and anon key.
5. Node 20+: npm install, then npm run dev. Admin is at /admin.
6. Add company details, services and projects at /admin/content.

Deploy: import the repo in Vercel, add the two variables, deploy.

Notes: not yet installed or tested. The form is limited to 3 messages per email and 60 per hour in total; add a CAPTCHA before launch, as a bot could use up that total. Replaced or deleted photos stay in storage.

Not built yet: project images, categories and detail pages, careers, blog, testimonials, statistics, service detail pages, legal pages, content/settings editor, media library, SEO files.

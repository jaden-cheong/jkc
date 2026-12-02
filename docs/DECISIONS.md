# Decision log

| # | Date | Decision | Why | Tradeoff |
| --- | --- | --- | --- | --- |
| D-001 | 2026-12-01 | Store metaphor: projects are products, results are prices | The structure itself shows product taste | Risk of gimmick; kept copy plain and specific |
| D-002 | 2026-12-01 | Next.js + Tailwind on Vercel, no database | Nothing is written by visitors; earn complexity | Adding a guestbook later means adding Supabase then |
| D-003 | 2026-12-01 | Content in typed TypeScript files, not MDX | Case studies are structured (details, composition, sizing, care); types catch missing fields | Long-form prose is less comfortable to write; revisit if essays arrive |
| D-004 | 2026-12-01 | Filters live in the URL (`/shop?category=archive`) | A filtered view can be sent to a recruiter | Slightly more code than local state |
| D-005 | 2026-12-01 | Lookbook tiles show only under "All", at most one per row, same slot | Personality without burying the work | Lookbook gets less exposure inside category views |
| D-006 | 2026-12-01 | Metrics rounded, qualifiers kept (significant, directional) | Honest and readable | Less precise than the source data |
| D-007 | 2026-12-01 | Numbered tiles stand in for photos | Ship before the shoot | Less visual until imagery lands; swap lives in one component |

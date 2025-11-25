# Database Scripts

This directory contains scripts for database management.

## Available Scripts

### 1. run-migrations.ts
Runs all database migration files in order.

**Usage:**
```bash
npm run migrate
```

**What it does:**
- Creates a `schema_migrations` tracking table
- Executes SQL files from `backend/migrations/` directory
- Skips already-executed migrations
- Runs migrations in a transaction (all-or-nothing)

**Migration files:**
1. `001_create_records_table.sql`
2. `002_update_diaries_table.sql`
3. `003_create_themes_table.sql`
4. `004_create_user_themes_table.sql`
5. `005_create_templates_table.sql`
6. `006_create_stickers_table.sql`
7. `007_create_diary_likes_table.sql`

### 2. seed-data.ts
Populates the database with default data.

**Usage:**
```bash
npm run seed
```

**What it does:**
- Inserts 8 default themes
- Inserts 6 diary templates
- Inserts 30 stickers (across 4 categories)
- Checks for existing data to avoid duplicates
- Safe to run multiple times

**Seed data includes:**
- **Themes**: Visual themes for different times/moods
- **Templates**: Pre-formatted diary templates
- **Stickers**: Decorative stickers for diaries

## Quick Start

### First-time setup:
```bash
# Run both migrations and seed data
npm run db:setup
```

### Individual commands:
```bash
# Only run migrations
npm run migrate

# Only run seed data
npm run seed
```

## Requirements

### Environment Variables
Both scripts require these variables in `.env`:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your_supabase_service_role_key
```

### Database Connection
- Migrations use direct PostgreSQL connection
- Seed data uses Supabase client API

## Troubleshooting

### "Could not find the table"
Run migrations first: `npm run migrate`

### "Missing required environment variables"
Check your `.env` file has `SUPABASE_URL` and `SUPABASE_KEY`

### "Migration failed"
Check the error message and verify:
1. Database is accessible
2. SQL syntax is correct
3. No conflicting schema changes

### "Seeding failed"
Ensure:
1. Tables exist (run migrations first)
2. Supabase credentials are correct
3. Network connection is stable

## Adding New Migrations

1. Create a new SQL file in `backend/migrations/`
2. Use sequential numbering: `008_your_migration.sql`
3. Add the filename to the `migrations` array in `run-migrations.ts`
4. Test with `npm run migrate`

## Modifying Seed Data

1. Edit the data arrays in `seed-data.ts`
2. Test with `npm run seed`
3. To re-seed, manually delete existing data first

## Related Documentation

- [Database Setup Guide](../DATABASE_SETUP.md)
- [Seed Data Implementation](../SEED_DATA_IMPLEMENTATION.md)
- [Architecture Documentation](../ARCHITECTURE.md)

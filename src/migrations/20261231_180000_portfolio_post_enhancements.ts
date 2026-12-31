import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-d1-sqlite'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`posts\` ADD COLUMN \`strategic_thesis\` text;`)
  await db.run(sql`ALTER TABLE \`posts\` ADD COLUMN \`audio_briefing_url\` text;`)
  await db.run(sql`ALTER TABLE \`posts\` ADD COLUMN \`audio_duration_seconds\` numeric;`)
  await db.run(sql`ALTER TABLE \`posts\` ADD COLUMN \`keynote_deck_url\` text;`)
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`posts_strategic_thesis_idx\` ON \`posts\` (\`strategic_thesis\`);`,
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP INDEX IF EXISTS \`posts_strategic_thesis_idx\`;`)
  await db.run(sql`ALTER TABLE \`posts\` DROP COLUMN \`keynote_deck_url\`;`)
  await db.run(sql`ALTER TABLE \`posts\` DROP COLUMN \`audio_duration_seconds\`;`)
  await db.run(sql`ALTER TABLE \`posts\` DROP COLUMN \`audio_briefing_url\`;`)
  await db.run(sql`ALTER TABLE \`posts\` DROP COLUMN \`strategic_thesis\`;`)
}

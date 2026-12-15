import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "chilmund_payload"."company_contact" ADD COLUMN IF NOT EXISTS "hr_email" varchar DEFAULT 'hr@chilmund.co.zw';`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "chilmund_payload"."company_contact" DROP COLUMN IF EXISTS "hr_email";`)
}

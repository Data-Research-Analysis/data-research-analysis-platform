import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateHubs1800000040000 implements MigrationInterface {
    name = 'CreateHubs1800000040000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS "dra_hubs" (
                "id" SERIAL NOT NULL,
                "slug" character varying(255) NOT NULL,
                "label" character varying(255) NOT NULL,
                "url" character varying(500) NOT NULL,
                "anchor" character varying(255) NOT NULL,
                "sort_order" integer NOT NULL DEFAULT 0,
                "active" boolean NOT NULL DEFAULT true,
                "created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
                CONSTRAINT "PK_dra_hubs" PRIMARY KEY ("id")
            )
        `);

        await queryRunner.query(`
            ALTER TABLE "dra_articles"
            ADD COLUMN IF NOT EXISTS "hub_id" integer
        `);

        await queryRunner.query(`
            DO $$ BEGIN
                ALTER TABLE "dra_articles"
                ADD CONSTRAINT "FK_dra_articles_hub"
                FOREIGN KEY ("hub_id")
                REFERENCES "dra_hubs"("id")
                ON DELETE SET NULL
                ON UPDATE NO ACTION;
            EXCEPTION
                WHEN duplicate_object THEN null;
            END $$;
        `);

        await queryRunner.query(`
            CREATE INDEX IF NOT EXISTS "IDX_dra_articles_hub_id"
            ON "dra_articles" ("hub_id")
        `);

        await queryRunner.query(`
            CREATE UNIQUE INDEX IF NOT EXISTS "UQ_dra_hubs_slug"
            ON "dra_hubs" ("slug")
        `);

        // Idempotent seed: the eight canonical hubs. New hubs are added from the
        // admin UI, never in code.
        await queryRunner.query(`
            INSERT INTO "dra_hubs" ("slug", "label", "url", "anchor", "sort_order", "active")
            VALUES
                ('agency',      'Agency',       '/agencies',                          'client reporting for agencies',        10, true),
                ('roi',         'ROI',          '/prove-marketing-roi',               'prove marketing roi',                  20, true),
                ('attribution', 'Attribution',  '/connect-marketing-spend-to-revenue','connect marketing spend to revenue',    30, true),
                ('data',        'Data & Stack', '/invisible-drain',                   'stop manual data drudgery',            40, true),
                ('planning',    'Planning',     '/features',                          'paid media planning',                  50, true),
                ('company',     'Company',      '/about',                             'about data research analysis',         60, true),
                ('ga4',         'GA4',          '/articles?category=ga4',             'ga4 alternatives',                     70, true),
                ('reporting',   'Reporting',    '/articles?category=reporting',       'marketing dashboards',                 80, true)
            ON CONFLICT ("slug") DO NOTHING
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX IF EXISTS "UQ_dra_hubs_slug"`);
        await queryRunner.query(`DROP INDEX IF EXISTS "IDX_dra_articles_hub_id"`);
        await queryRunner.query(`ALTER TABLE "dra_articles" DROP CONSTRAINT IF EXISTS "FK_dra_articles_hub"`);
        await queryRunner.query(`ALTER TABLE "dra_articles" DROP COLUMN IF EXISTS "hub_id"`);
        await queryRunner.query(`DROP TABLE IF EXISTS "dra_hubs"`);
    }
}
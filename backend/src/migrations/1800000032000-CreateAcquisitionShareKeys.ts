import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateAcquisitionShareKeys1800000032000 implements MigrationInterface {
    name = 'CreateAcquisitionShareKeys1800000032000';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS "dra_acquisition_share_keys" (
                "id"                   SERIAL PRIMARY KEY,
                "project_id"           INT NOT NULL REFERENCES "dra_projects"("id") ON DELETE CASCADE,
                "created_by"           INT NOT NULL REFERENCES "dra_users_platform"("id") ON DELETE CASCADE,
                "key"                  VARCHAR(1024) NOT NULL UNIQUE,
                "preset"               VARCHAR(50) NOT NULL DEFAULT 'last_90_days',
                "engaged_traffic_only" BOOLEAN NOT NULL DEFAULT TRUE,
                "data_source_id"       INT,
                "created_at"           TIMESTAMP NOT NULL DEFAULT NOW(),
                "expiry_at"            TIMESTAMP NOT NULL
            )
        `);
        await queryRunner.query(`CREATE UNIQUE INDEX IF NOT EXISTS "idx_dra_acquisition_share_keys_project_id" ON "dra_acquisition_share_keys"("project_id")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE IF EXISTS "dra_acquisition_share_keys"`);
    }
}

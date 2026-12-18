import { MigrationInterface, QueryRunner } from "typeorm";

export class AddAuthorJobTitle1800000041000 implements MigrationInterface {
    name = 'AddAuthorJobTitle1800000041000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE "dra_authors"
            ADD COLUMN IF NOT EXISTS "job_title" character varying(255)
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "dra_authors" DROP COLUMN IF EXISTS "job_title"`);
    }
}
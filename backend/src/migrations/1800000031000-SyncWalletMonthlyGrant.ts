import { MigrationInterface, QueryRunner } from "typeorm";

/**
 * Sync each wallet's cached monthly grant to its current allowance.
 *
 * `CreditWalletService.grantMonthly()` snapshots the granted amount onto
 * `dra_credit_wallets.monthly_grant_amount`, and the billing page displays that
 * snapshot directly. When a tier's `credits_per_month` changes out from under
 * existing wallets (e.g. `RaiseFreeMonthlyCredits1800000011000` raising Free
 * from 500 to 600), the snapshot stays stale until the next monthly grant, so
 * the wallet keeps reporting the old figure.
 *
 * This migration refreshes the snapshot immediately for Free-tier orgs (sync to
 * the tier allowance) and for orgs with no active subscription (the Free
 * default). Pro (override/tier) and admin-managed Enterprise wallets are left
 * untouched; their grants self-heal on the next cycle if they ever drift.
 */
export class SyncWalletMonthlyGrant1800000031000 implements MigrationInterface {
    name = 'SyncWalletMonthlyGrant1800000031000';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            UPDATE "dra_credit_wallets" AS w
            SET "monthly_grant_amount" = t."credits_per_month"
            FROM "dra_organization_subscriptions" s
            JOIN "dra_subscription_tiers" t ON t."id" = s."subscription_tier_id"
            WHERE s."is_active" = true
              AND s."organization_id" = w."org_id"
              AND (t."tier_rank" <= 0 OR t."tier_name" ILIKE '%free%')
              AND t."credits_per_month" > 0
              AND w."monthly_grant_amount" IS DISTINCT FROM t."credits_per_month"
        `);

        await queryRunner.query(`
            UPDATE "dra_credit_wallets" AS w
            SET "monthly_grant_amount" = 600
            WHERE w."monthly_grant_amount" IS DISTINCT FROM 600
              AND NOT EXISTS (
                  SELECT 1 FROM "dra_organization_subscriptions" s
                  WHERE s."organization_id" = w."org_id" AND s."is_active" = true
              )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Restore the pre-migration snapshot for Free-tier orgs. This mirrors
        // the revert of RaiseFreeMonthlyCredits1800000011000 (Free back to 500).
        await queryRunner.query(`
            UPDATE "dra_credit_wallets" AS w
            SET "monthly_grant_amount" = 500
            FROM "dra_organization_subscriptions" s
            JOIN "dra_subscription_tiers" t ON t."id" = s."subscription_tier_id"
            WHERE s."is_active" = true
              AND s."organization_id" = w."org_id"
              AND (t."tier_rank" <= 0 OR t."tier_name" ILIKE '%free%')
        `);
    }
}

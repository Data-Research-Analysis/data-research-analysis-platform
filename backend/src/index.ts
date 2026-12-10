import "reflect-metadata";
import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const compression = require('compression');
import { createServer } from 'http';
import { UtilityService } from './services/UtilityService.js';
import { SocketIODriver } from './drivers/SocketIODriver.js';
import { DBDriver } from './drivers/DBDriver.js';
import { generalApiLimiter, publicContentLimiter } from './middleware/rateLimit.js';
import home from './routes/home.js';
import auth from './routes/auth.js';
import user from './routes/user.js';
import project from './routes/project.js';
import project_members from './routes/project_members.js';
import project_invitations from './routes/project_invitations.js';
import organization_invitations from './routes/organization_invitations.js';
import data_source from './routes/data_source.js';
import data_model from './routes/data_model.js';
import data_model_refresh from './routes/data_model_refresh.js';
import data_quality from './routes/data_quality.js';
import dashboard from './routes/dashboard.js';
import dashboard_query from './routes/dashboard_query.js';
import ai_data_modeler from './routes/ai_data_modeler.js';
import insights from './routes/insights.js';
import oauth from './routes/oauth.js';
import sso from './routes/sso.js';
import sso_auth from './routes/sso_auth.js';
import google_analytics from './routes/google_analytics.js';
import google_analytics_overview from './routes/google_analytics_overview.js';
import google_ad_manager from './routes/google_ad_manager.js';
import google_ads from './routes/google_ads.js';
import meta_ads from './routes/meta_ads.js';
import linkedin_ads from './routes/linkedin_ads.js';
import hubspot from './routes/hubspot.js';
import klaviyo from './routes/klaviyo.js';
import geolocation from './routes/geolocation.js';
import performance from './routes/performance.js';
import organizations from './routes/organizations.js';
import workspaces from './routes/workspaces.js';
import promo_codes_user from './routes/promo_codes.js';
import article from './routes/admin/article.js';
import author from './routes/admin/author.js';
import category from './routes/admin/category.js';
import admin_hub from './routes/admin/hub.js';
import image from './routes/admin/image.js';
import enterprise_queries from './routes/admin/enterprise_queries.js';
import enterprise_contact_requests from './routes/admin/enterprise-contact-requests.js';
import downgrade_requests from './routes/admin/downgrade-requests.js';
import promo_codes from './routes/admin/promo-codes.js';
import users from './routes/admin/users.js';
import database from './routes/admin/database.js';
import scheduled_backups from './routes/admin/scheduled_backups.js';
import admin_sitemap from './routes/admin/sitemap.js';
import admin_subscription_tiers from './routes/admin/subscription_tiers.js';
import platform_settings from './routes/admin/platform-settings.js';
import paid_plans from './routes/admin/paid-plans.js';
import account_cancellations from './routes/admin/account-cancellations.js';
import admin_project_members from './routes/admin/project_members.js';
import admin_stats from './routes/admin/stats.js';
import admin_organizations from './routes/admin/organizations.js';
import admin_data_model_health from './routes/admin/data_model_health.js';
import admin_medallion_migration from './routes/admin/medallion-migration.js';
import paddle_sync from './routes/admin/paddle-sync.js';
import admin_jobs from './routes/admin/jobs.js';
import admin_ai_usage from './routes/admin/ai-usage.js';
import admin_credits from './routes/admin/credits.js';
import credits from './routes/credits.js';
import public_article from './routes/article.js';
import public_author from './routes/author.js';
import hub from './routes/hub.js';
import sitemap from './routes/sitemap.js';
import sitemapXml from './routes/sitemap-xml.js';
import subscription from './routes/subscription.js';
import email_preferences from './routes/email_preferences.js';
import notifications from './routes/notifications.js';
import account from './routes/account.js';
import campaigns from './routes/campaigns.js';
import offlineTracking from './routes/offlineTracking.js';
import reports from './routes/reports.js';
import intelligence from './routes/intelligence.js';
import marketing_metrics from './routes/marketing_metrics.js';
import campaign_analysis from './routes/campaign_analysis.js';
import campaign_targets from './routes/campaign_targets.js';
import funnels from './routes/funnels.js';
import paddle_webhook from './routes/paddle-webhook.js';
import lead_generators from './routes/lead-generators.js';
import email_funnels from './routes/email-funnels.js';
import admin_lead_generators from './routes/admin/lead-generators.js';
import admin_email_funnels from './routes/admin/email-funnels.js';
import articles_digest from './routes/admin/articles-digest.js';
import paid_media_plans from './routes/paid_media_plans.js';
import product_events from './routes/product_events.js';
import plan_benchmarks from './routes/plan_benchmarks.js';
import marketing_onboarding from './routes/marketing_onboarding.js';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

console.log('Starting up Data Research Analysis API Server');
const app = express();

// Global error handlers to prevent server crashes
process.on('unhandledRejection', (reason: any, promise: Promise<any>) => {
    console.error('❌ Unhandled Rejection at:', promise);
    console.error('Reason:', reason);
    // Don't crash the server, just log the error
});

process.on('uncaughtException', (error: Error) => {
    console.error('❌ Uncaught Exception:', error);
    // For uncaught exceptions, we should do a graceful shutdown
    // as the application state may be corrupted
    console.log('Performing graceful shutdown...');
    httpServer.close(() => {
        console.log('Server closed. Exiting process.');
        process.exit(1);
    });
    
    // Force exit after 10 seconds if graceful shutdown fails
    setTimeout(() => {
        console.error('Forcefully shutting down after timeout');
        process.exit(1);
    }, 10000);
});

// Create HTTP server that will be shared between Express and Socket.IO
const httpServer = createServer(app);

// Initialize utility services
await UtilityService.getInstance().initialize();

// Initialize NotificationProcessor with database connection
import { NotificationProcessor } from './processors/NotificationProcessor.js';
import { PostgresDriver } from './drivers/PostgresDriver.js';
import { EDataSourceType } from './types/EDataSourceType.js';
import { getAppDataSource } from './datasources/PostgresDS.js';
import { GeolocationService } from './services/GeolocationService.js';

// Initialize GeolocationService independently of database readiness.
// The geolocation route must be functional even when the DB is unavailable.
GeolocationService.getInstance().initialize().catch((error) => {
    console.error('❌ Error initializing GeolocationService:', error);
});
console.log('✅ Geolocation service initialized');

// Wait for database to be ready and initialize NotificationProcessor
try {
    const dbDriver = await DBDriver.getInstance().getDriver(EDataSourceType.POSTGRESQL);
    if (dbDriver) {
        const dataSource = await dbDriver.getConcreteDriver();
        if (dataSource && dataSource.isInitialized) {
            // Initialize AppDataSource cache for services
            await getAppDataSource();
            console.log('✅ AppDataSource cache initialized');
            
            NotificationProcessor.getInstance().initialize(dataSource);
            console.log('✅ Notification processor initialized');
        } else {
            console.warn('⚠️ Database not fully initialized, NotificationProcessor will initialize on first use');
        }
    } else {
        console.warn('⚠️ Database driver not available, NotificationProcessor will initialize on first use');
    }
} catch (error) {
    console.error('❌ Error initializing NotificationProcessor:', error.message);
}

// Initialize OAuth session service (starts cleanup scheduler)
import { OAuthSessionService } from './services/OAuthSessionService.js';
OAuthSessionService.getInstance();
console.log('✅ OAuth session service initialized');

// Start the paid media plan execution engine (durable background loop).
// It recovers interrupted steps, re-queues incomplete plans, and drives each
// step one at a time, pausing at user gates.
import { PlanExecutionEngine } from './services/PlanExecutionEngine.js';
PlanExecutionEngine.getInstance().initialize().catch((error) => {
    console.error('❌ Error initializing plan execution engine:', error);
});

// Initialize scheduled backup service and start scheduler
// Note: Must happen after database initialization
import { ScheduledBackupService } from './services/ScheduledBackupService.js';
const scheduledBackupService = ScheduledBackupService.getInstance();
if (process.env.BACKUP_ENABLED !== 'false') {
    await scheduledBackupService.startScheduler();
}
console.log('✅ Scheduled backup service initialized');

// Initialize data source sync scheduler
import { SchedulerService } from './services/SchedulerService.js';
if (process.env.SYNC_SCHEDULER_ENABLED !== 'false') {
    await SchedulerService.getInstance().initialize();
}
console.log('✅ Data source sync scheduler initialized');

// Start invitation expiration cron job
import { startInvitationExpirationJob } from './jobs/expireInvitations.js';
startInvitationExpirationJob();
console.log('✅ Invitation expiration job started');

// Start nightly data model health re-analysis cron job
import { startDataModelHealthReanalysisJob } from './jobs/reanalyzeDataModelHealth.js';
startDataModelHealthReanalysisJob();

// Start subscription grace period management cron job
import { startSubscriptionGracePeriodJob } from './jobs/subscriptionGracePeriodJob.js';
startSubscriptionGracePeriodJob();

// Start expired cancelled subscription downgrade cron job
import { startExpiredSubscriptionDowngradeJob } from './jobs/expiredSubscriptionDowngradeJob.js';
startExpiredSubscriptionDowngradeJob();

// Start webhook event retention cleanup cron job (GDPR — 90-day TTL for processed events)
import { startWebhookCleanupJob } from './jobs/cleanupWebhookEventsJob.js';
startWebhookCleanupJob();

// Start payment method expiry alert cron job (1st of month 9 AM UTC)
import { startPaymentMethodExpiryJob } from './jobs/paymentMethodExpiryJob.js';
startPaymentMethodExpiryJob();

// Start monthly credit grant / rollover cron job (daily at 00:15 UTC)
import { startCreditRolloverJob } from './jobs/creditRolloverJob.js';
startCreditRolloverJob();

// Wire low-balance auto-recharge: when a consume drops the wallet below the
// org's configured threshold, charge the saved payment method for the selected
// pack. Kept as a setter to avoid a service circular dependency.
import { CreditWalletService } from './services/CreditWalletService.js';
import { CreditCheckoutService } from './processors/CreditCheckoutService.js';
if (CreditWalletService.isEnabled()) {
  console.log('✅ Credit metering enabled (CREDITS_ENABLED=true)');
} else {
  console.warn(
    '⚠️  CREDIT METERING IS OFF (CREDITS_ENABLED is not "true"). Credit pricing and legal copy are live, so do NOT run paid acquisition in this environment until metering is enabled and the ledger reconciles against ai_call_logs.'
  );
}
CreditWalletService.getInstance().setAutoRechargeTrigger((orgId) =>
    CreditCheckoutService.getInstance().maybeAutoRecharge(orgId)
);

// Start account deletion scheduled job
import { ScheduledDeletionJob } from './services/ScheduledDeletionJob.js';
if (process.env.SCHEDULED_DELETION_ENABLED !== 'false') {
    ScheduledDeletionJob.getInstance().start();
    console.log('✅ Scheduled deletion job started');
}

// Initialize and start queue processing service
import { QueueService } from './services/QueueService.js';
QueueService.getInstance().run();
console.log('✅ Queue processing service started');


// Start email funnel worker
import { EmailFunnelWorker } from './jobs/emailFunnelWorker.js';
if (process.env.EMAIL_FUNNEL_ENABLED !== 'false') {
    EmailFunnelWorker.getInstance().start();
    console.log('✅ Email funnel worker started');
}

const port = parseInt(UtilityService.getInstance().getConstants('PORT'));
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Trust proxy to get real client IP from X-Forwarded-For header
// This is essential when behind Nuxt SSR, reverse proxies, or load balancers
app.set('trust proxy', true);

// Increase timeout for large file uploads (10 minutes)
app.use((req, res, next) => {
    req.setTimeout(600000); // 10 minutes
    res.setTimeout(600000);
    next();
});

// CORS configuration - Allow specific origins with credentials
app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    const allowedOrigins = [
      'http://localhost:3000',
      'http://frontend.dataresearchanalysis.test:3000',
      process.env.FRONTEND_URL
    ].filter(Boolean);
    
    if (allowedOrigins.indexOf(origin) !== -1 || origin.includes('localhost') || origin.includes('dataresearchanalysis.test')) {
      callback(null, true);
    } else {
      callback(null, true); // Allow for now, can restrict later
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Origin', 'X-Requested-With', 'Content-Type', 'Accept', 'Authorization', 'Authorization-Type', 'X-Organization-Id', 'x-workspace-id', 'Cache-Control'],
  exposedHeaders: ['Set-Cookie']
}));

// Body parser with high limits for large Excel/file uploads
// CRITICAL: Don't use express.json() before this as it has 100kb default limit
app.use(bodyParser.urlencoded({ limit: '1000mb', extended: true }));
app.use(bodyParser.json({
  limit: '1000mb',
  // Preserve the exact raw bytes for HMAC-verified webhooks (Paddle).
  // The webhook router mounts its own express.json({ verify }), but this
  // global parser runs first and consumes the stream, so that verify never
  // fires. Re-serializing req.body changes key order/whitespace and produces
  // a different signature, so capture the buffer here instead.
  verify: (req: any, _res, buf) => {
    const path = req.path || req.originalUrl || '';
    if (path.startsWith('/paddle')) {
      req.rawBody = buf.toString('utf8');
    }
  },
}));

// Response compression middleware
// Compresses responses with Gzip or Brotli (if supported by client)
// Only compresses responses > 1KB to avoid overhead on small responses
app.use(compression({
  threshold: 1024, // Only compress responses larger than 1KB
  level: 6,        // Balance between compression speed and size (1-9, default 6)
  filter: (req, res) => {
    // Don't compress if client explicitly disables it
    if (req.headers['x-no-compression']) {
      return false;
    }
    // Use default compression filter (checks Content-Type)
    return compression.filter(req, res);
  }
}));

// Apply global rate limiter to all routes
// Individual routes may have stricter limits
app.use(generalApiLimiter);

app.use('/', home);
app.use('/auth', auth);
app.use('/user', user);
app.use('/project', project);
app.use('/project', project_members);
app.use('/project-invitations', project_invitations);
app.use('/organization-invitations', organization_invitations);
app.use('/data-source', data_source);
app.use('/data-model', data_model);
app.use('/refresh', data_model_refresh);
app.use('/data-quality', data_quality);
app.use('/dashboard', dashboard);
app.use('/dashboard', dashboard_query);
app.use('/ai-data-modeler', ai_data_modeler);
app.use('/insights', insights);
app.use('/oauth', oauth);
app.use('/sso', sso);
app.use('/auth/saml', sso_auth);
app.use('/google-analytics', google_analytics);
app.use('/ga4', google_analytics_overview);
app.use('/google-ad-manager', google_ad_manager);
app.use('/google-ads', google_ads);
app.use('/meta-ads', meta_ads);
app.use('/linkedin-ads', linkedin_ads);
app.use('/hubspot', hubspot);
app.use('/klaviyo', klaviyo);
app.use('/geolocation', geolocation);
app.use('/performance', performance);
app.use('/organizations', organizations);
app.use('/workspaces', workspaces);
app.use('/promo-codes', promo_codes_user);
app.use('/admin/article', article);
app.use('/admin/author', author);
app.use('/admin/category', category);
app.use('/admin/hub', admin_hub);
app.use('/admin/image', image);
app.use('/admin/enterprise-queries', enterprise_queries);
app.use('/admin/enterprise-contact-requests', enterprise_contact_requests);
app.use('/admin/downgrade-requests', downgrade_requests);
app.use('/admin/promo-codes', promo_codes);
app.use('/admin/users', users);
app.use('/admin/database', database);
app.use('/admin/scheduled-backups', scheduled_backups);
app.use('/admin/sitemap', admin_sitemap);
app.use('/admin/subscription-tiers', admin_subscription_tiers);
app.use('/admin/platform-settings', platform_settings);
app.use('/admin/paid-plans', paid_plans);
import subscription_analytics from './routes/admin/subscription-analytics.js';
app.use('/admin/subscription-analytics', subscription_analytics);
app.use('/admin/account-cancellations', account_cancellations);
app.use('/admin/projects', admin_project_members);
app.use('/admin/stats', admin_stats);
app.use('/admin/organizations', admin_organizations);
app.use('/admin/data-model-health', admin_data_model_health);
app.use('/admin/medallion-migration', admin_medallion_migration);
app.use('/admin/paddle', paddle_sync);
app.use('/admin/jobs', admin_jobs);
    app.use('/admin/ai-usage', admin_ai_usage);
    app.use('/admin/credits', admin_credits);
app.use('/article', publicContentLimiter, public_article);
app.use('/author', publicContentLimiter, public_author);
app.use('/hub', publicContentLimiter, hub);
app.use('/sitemap.txt', sitemap);
app.use('/sitemap.xml', sitemapXml);
    app.use('/subscription', subscription);
    app.use('/credits', credits);
app.use('/email-preferences', email_preferences);
app.use('/notifications', notifications);
app.use('/account', account);
app.use('/campaigns', campaigns);
app.use('/campaigns', offlineTracking);
app.use('/reports', reports);
app.use('/intelligence', intelligence);
app.use('/marketing-metrics', marketing_metrics);
app.use('/campaign-analysis', campaign_analysis);
app.use('/campaign-targets', campaign_targets);
app.use('/funnels', funnels);
app.use('/plans', paid_media_plans);
import guest_plans from './routes/guest_plans.js';
app.use('/guest/plans', guest_plans);
app.use('/events', product_events);
app.use('/plan-benchmarks', plan_benchmarks);
app.use('/project', marketing_onboarding);
app.use('/paddle', paddle_webhook);
app.use('/lead-generators', lead_generators);
app.use('/email-funnels', email_funnels);
app.use('/admin/lead-generators', admin_lead_generators);
app.use('/admin/email-funnels', admin_email_funnels);
app.use('/admin/articles-digest', articles_digest);

// Ensure private upload directories exist
import fs from 'fs';
fs.mkdirSync(path.join(__dirname, '../private/lead-generators'), { recursive: true });

app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));
app.use('/', express.static(path.join(__dirname, '../public')));

// Initialize Socket.IO with the shared HTTP server
try {
  await SocketIODriver.getInstance().initialize(httpServer);
  console.log('Socket.IO server initialized successfully');
} catch (error) {
  console.error('Failed to initialize Socket.IO server:', error);
}

// Start the HTTP server (handles both Express and Socket.IO)
httpServer.listen(port, () => {
  console.log(`Data Research Analysis server is running at http://localhost:${port}`);
  console.log(`Socket.IO server is also available on the same port`);
});
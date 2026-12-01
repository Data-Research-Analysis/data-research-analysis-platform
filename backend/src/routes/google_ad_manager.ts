import express, { Request, Response } from 'express';
import { validateJWT } from '../middleware/authenticate.js';
import { validate } from '../middleware/validator.js';
import { body, param, matchedData } from 'express-validator';
import { DataSourceProcessor } from '../processors/DataSourceProcessor.js';
import { GoogleAdManagerProcessor } from '../processors/GoogleAdManagerProcessor.js';
import { expensiveOperationsLimiter } from '../middleware/rateLimit.js';

const router = express.Router();

/**
 * List accessible Google Ad Manager networks
 * POST /api/google-ad-manager/networks
 */
router.post('/networks',
    async (req: Request, res: Response, next: any) => {
        next();
    },
    validateJWT,
    validate([
        body('access_token').notEmpty().withMessage('Access token is required')
    ]),
    async (req: Request, res: Response) => {
        try {
            const { access_token } = matchedData(req);
            
            console.log('📊 Fetching GAM networks for user');
            const networks = await GoogleAdManagerProcessor.getInstance().listGAMNetworks(access_token);
            
            res.status(200).send({
                networks: networks,
                count: networks.length,
                message: 'Networks retrieved successfully'
            });
        } catch (error) {
            console.error('❌ Error listing GAM networks:', error);
            res.status(500).send({
                message: 'Failed to retrieve Google Ad Manager networks'
            });
        }
    }
);

/**
 * Get available report types
 * GET /api/google-ad-manager/report-types
 */
router.get('/report-types',
    async (req: Request, res: Response, next: any) => {
        next();
    },
    validateJWT,
    async (req: Request, res: Response) => {
        try {
            const reportTypes = [
                {
                    id: 'revenue',
                    name: 'Revenue Report',
                    description: 'Ad revenue, impressions, clicks, CPM, and CTR by ad unit and country',
                    dimensions: ['Date', 'Ad Unit', 'Country'],
                    metrics: ['Impressions', 'Clicks', 'Revenue', 'CPM', 'CTR']
                },
                {
                    id: 'geography',
                    name: 'Geographic Performance',
                    description: 'Ad performance broken down by country, region, and city',
                    dimensions: ['Date', 'Country', 'Region', 'City'],
                    metrics: ['Impressions', 'Clicks', 'Revenue']
                },
                {
                    id: 'device',
                    name: 'Device & Browser Analysis',
                    description: 'Performance metrics by device category, browser, and operating system',
                    dimensions: ['Date', 'Device Category', 'Browser', 'Operating System'],
                    metrics: ['Impressions', 'Clicks', 'Revenue', 'CTR', 'CPM']
                },
                {
                    id: 'ad_unit',
                    name: 'Ad Unit Performance',
                    description: 'Detailed ad unit metrics including fill rates and eCPM',
                    dimensions: ['Date', 'Ad Unit ID', 'Ad Unit Name'],
                    metrics: ['Impressions', 'Clicks', 'Revenue', 'Fill Rate', 'eCPM', 'CTR']
                },
                {
                    id: 'advertiser',
                    name: 'Advertiser Performance',
                    description: 'Performance by advertiser, order, and line item',
                    dimensions: ['Date', 'Advertiser', 'Order', 'Line Item'],
                    metrics: ['Impressions', 'Clicks', 'Revenue', 'CTR', 'CPM']
                },
                {
                    id: 'time_series',
                    name: 'Daily Aggregates',
                    description: 'Daily performance totals including ad requests and fill rates',
                    dimensions: ['Date'],
                    metrics: ['Impressions', 'Clicks', 'Revenue', 'Ad Requests', 'Fill Rate', 'eCPM', 'CTR']
                }
            ];
            
            res.status(200).send({
                success: true,
                report_types: reportTypes,
                count: reportTypes.length,
                message: 'Report types retrieved successfully'
            });
        } catch (error) {
            console.error('❌ Error getting report types:', error);
            res.status(500).send({
                message: 'Failed to retrieve report types'
            });
        }
    }
);

/**
 * Add Google Ad Manager data source
 * POST /api/google-ad-manager/add-data-source
 */
router.post('/add-data-source',
    expensiveOperationsLimiter,
    async (req: Request, res: Response, next: any) => {
        next();
    },
    validateJWT,
    validate([
        body('name').notEmpty().trim().escape().withMessage('Data source name is required'),
        body('network_code').notEmpty().withMessage('Network code is required'),
        body('network_id').notEmpty().withMessage('Network ID is required'),
        body('network_name').optional().trim(),
        body('access_token').notEmpty().withMessage('Access token is required'),
        body('refresh_token').notEmpty().withMessage('Refresh token is required'),
        body('token_expiry').notEmpty().withMessage('Token expiry is required'),
        body('project_id').notEmpty().toInt().withMessage('Project ID is required'),
        body('report_types').isArray({ min: 1 }).withMessage('At least one report type is required'),
        body('start_date').optional().isISO8601().withMessage('Start date must be ISO 8601 format'),
        body('end_date').optional().isISO8601().withMessage('End date must be ISO 8601 format'),
        body('sync_frequency').optional().isIn(['hourly', 'daily', 'weekly', 'manual'])
    ]),
    async (req: Request, res: Response) => {
        try {
            const {
                name,
                network_code,
                network_id,
                network_name,
                access_token,
                refresh_token,
                token_expiry,
                project_id,
                report_types,
                start_date,
                end_date,
                sync_frequency
            } = matchedData(req);
            
            console.log('📊 Adding GAM data source:', { name, network_code, report_types, project_id });
            
            const dataSourceId = await GoogleAdManagerProcessor.getInstance().addGAMDataSourceFromParams(
                name, network_code, network_id, network_name,
                access_token, refresh_token, token_expiry,
                project_id, report_types, start_date, end_date,
                sync_frequency, req.body.tokenDetails
            );
            
            if (dataSourceId) {
                console.log('✅ GAM data source added successfully:', dataSourceId);
                res.status(201).send({
                    success: true,
                    data_source_id: dataSourceId,
                    message: 'Google Ad Manager data source added successfully'
                });
            } else {
                console.error('❌ Failed to add GAM data source');
                res.status(400).send({
                    success: false,
                    message: 'Failed to add Google Ad Manager data source'
                });
            }
        } catch (error) {
            console.error('❌ Error adding GAM data source:', error);
            res.status(500).send({
                message: 'Failed to add Google Ad Manager data source',
                error: error.message
            });
        }
    }
);

/**
 * Trigger manual sync for Google Ad Manager data source
 * POST /api/google-ad-manager/sync/:dataSourceId
 */
router.post('/sync/:dataSourceId',
    expensiveOperationsLimiter,
    async (req: Request, res: Response, next: any) => {
        next();
    },
    validateJWT,
    validate([
        param('dataSourceId')
            .notEmpty().withMessage('Data source ID is required')
            .isInt({ min: 1 }).withMessage('Data source ID must be a positive integer')
            .toInt()
    ]),
    async (req: Request, res: Response) => {
        try {
            const { dataSourceId } = matchedData(req);
            
            // Defensive check for NaN or invalid ID
            if (!dataSourceId || isNaN(dataSourceId) || !Number.isInteger(dataSourceId) || dataSourceId < 1) {
                console.error('[GAM Sync] Invalid data source ID:', dataSourceId);
                return res.status(400).send({
                    success: false,
                    message: 'Invalid data source ID provided'
                });
            }
            
            console.log(`📊 [GAM Sync] Starting sync for data source ID: ${dataSourceId}`);
            
            // Trigger sync
            const result = await GoogleAdManagerProcessor.getInstance().syncGoogleAdManagerDataSource(
                dataSourceId,
                req.body.tokenDetails
            );
            console.log('📊 [GAM Sync] Sync process completed for data source ID:', dataSourceId, 'Result:', result);
            
            if (result) {
                console.log(`✅ [GAM Sync] Sync completed successfully for data source ID: ${dataSourceId}`);
                res.status(200).send({
                    success: true,
                    message: 'Sync completed successfully'
                });
            } else {
                console.error(`❌ [GAM Sync] Sync failed for data source ID: ${dataSourceId}`);
                res.status(400).send({
                    success: false,
                    message: 'Sync failed'
                });
            }
        } catch (error) {
            console.error('[GAM Sync] Error syncing GAM data:', error);
            res.status(500).send({
                success: false,
                message: 'Failed to sync Google Ad Manager data',
                error: error.message
            });
        }
    }
);

/**
 * Get sync status and history
 * GET /api/google-ad-manager/sync-status/:dataSourceId
 */
router.get('/sync-status/:dataSourceId',
    async (req: Request, res: Response, next: any) => {
        next();
    },
    validateJWT,
    validate([
        param('dataSourceId')
            .notEmpty().withMessage('Data source ID is required')
            .isInt({ min: 1 }).withMessage('Data source ID must be a positive integer')
            .toInt()
    ]),
    async (req: Request, res: Response) => {
        try {
            const { dataSourceId } = matchedData(req);
            
            // Defensive check
            if (!dataSourceId || isNaN(dataSourceId) || dataSourceId < 1) {
                return res.status(400).send({
                    message: 'Invalid data source ID provided'
                });
            }
            
            const { lastSync, history } = await GoogleAdManagerProcessor.getInstance().getGAMSyncStatus(dataSourceId);
            
            res.status(200).send({
                success: true,
                lastSyncTime: lastSync,
                syncHistory: history,
                message: 'Sync status retrieved successfully'
            });
        } catch (error) {
            console.error('❌ Error getting sync status:', error);
            res.status(500).send({
                message: 'Failed to retrieve sync status'
            });
        }
    }
);

/**
 * Delete Google Ad Manager data source
 * DELETE /api/google-ad-manager/data-source/:dataSourceId
 */
router.delete('/data-source/:dataSourceId',
    expensiveOperationsLimiter,
    async (req: Request, res: Response, next: any) => {
        next();
    },
    validateJWT,
    validate([
        param('dataSourceId')
            .notEmpty().withMessage('Data source ID is required')
            .isInt({ min: 1 }).withMessage('Data source ID must be a positive integer')
            .toInt()
    ]),
    async (req: Request, res: Response) => {
        try {
            const { dataSourceId } = matchedData(req);
            
            if (!dataSourceId || isNaN(dataSourceId) || dataSourceId < 1) {
                return res.status(400).send({
                    success: false,
                    message: 'Invalid data source ID provided'
                });
            }
            
            console.log(`📊 Deleting GAM data source: ${dataSourceId}`);
            
            const result = await DataSourceProcessor.getInstance().deleteDataSource(
                dataSourceId,
                req.body.tokenDetails
            );
            
            if (result) {
                console.log(`✅ GAM data source deleted successfully: ${dataSourceId}`);
                res.status(200).send({
                    success: true,
                    message: 'Google Ad Manager data source deleted successfully'
                });
            } else {
                res.status(400).send({
                    success: false,
                    message: 'Failed to delete data source'
                });
            }
        } catch (error) {
            console.error('❌ Error deleting GAM data source:', error);
            res.status(500).send({
                success: false,
                message: 'Failed to delete Google Ad Manager data source',
                error: error.message
            });
        }
    }
);

/**
 * Get rate limit status for Google Ad Manager API
 * GET /api/google-ad-manager/rate-limit
 */
router.get('/rate-limit',
    async (req: Request, res: Response, next: any) => {
        next();
    },
    validateJWT,
    async (req: Request, res: Response) => {
        try {
            const { status, stats } = await GoogleAdManagerProcessor.getInstance().getGAMRateLimitStatus();
            
            res.status(200).send({
                success: true,
                data: { status, stats }
            });
        } catch (error) {
            console.error('❌ Error retrieving rate limit status:', error);
            res.status(500).send({
                success: false,
                message: 'Failed to retrieve rate limit status'
            });
        }
    }
);






export default router;

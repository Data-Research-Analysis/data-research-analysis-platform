import { Router } from 'express';
import { validateJWT } from '../middleware/authenticate.js';
import { requiresProjectRole } from '../middleware/requiresProjectRole.js';
import { GA4OverviewService } from '../services/GA4OverviewService.js';
import { GA4DatePreset } from '../services/GA4DateRangeService.js';
import { BrandingService } from '../services/BrandingService.js';

const router = Router();

router.use(validateJWT);

/**
 * GET /ga4/public/:key
 * Public acquisition overview for an unexpired share key. The captured project,
 * preset and filters are resolved server-side from the key.
 */
router.get('/public/:key', async (req, res) => {
    try {
        const result = await GA4OverviewService.getInstance().getPublicOverviewByKey(req.params.key);
        if (!result) {
            res.status(404).json({ success: false, error: 'Link not found or expired.' });
            return;
        }
        const branding = await BrandingService.getInstance().getBrandingForProject(result.projectId);
        res.json({
            success: true,
            data: result.overview,
            branding,
            projectId: result.projectId,
            preset: result.preset,
            engagedTrafficOnly: result.engagedTrafficOnly,
        });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

/**
 * GET /ga4/share/:projectId
 * The active acquisition share link for a project (or null).
 */
router.get('/share/:projectId', requiresProjectRole(['analyst', 'manager', 'cmo']), async (req, res) => {
    try {
        const projectId = parseInt(req.params.projectId, 10);
        if (isNaN(projectId)) {
            res.status(400).json({ success: false, error: 'Invalid projectId' });
            return;
        }
        const share = await GA4OverviewService.getInstance().getAcquisitionShareKey(projectId);
        res.json({
            success: true,
            share: share
                ? {
                    key: share.key,
                    expiresAt: share.expiresAt,
                    preset: share.preset,
                    engagedTrafficOnly: share.engagedTrafficOnly,
                    dataSourceId: share.dataSourceId,
                }
                : null,
        });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

/**
 * POST /ga4/share
 * Generate / replace the acquisition share link (analyst + manager).
 * Body: { projectId, preset?, engagedTrafficOnly?, dataSourceId?, expiryHours? }
 */
router.post('/share', requiresProjectRole(['analyst', 'manager']), async (req, res) => {
    try {
        const projectId = parseInt(String(req.body.projectId), 10);
        const userId = (req as any).body?.tokenDetails?.user_id ?? 0;
        const expiryHours = parseInt(String(req.body.expiryHours ?? '720'), 10);
        const rawDataSourceId = req.body.dataSourceId;
        const result = await GA4OverviewService.getInstance().generateAcquisitionShareKey(projectId, userId, {
            preset: typeof req.body.preset === 'string' ? req.body.preset : undefined,
            engagedTrafficOnly: req.body.engagedTrafficOnly !== false,
            dataSourceId: rawDataSourceId != null ? parseInt(String(rawDataSourceId), 10) : null,
            expiryHours: isNaN(expiryHours) ? 720 : expiryHours,
        });
        res.json({ success: true, key: result.key, expiresAt: result.expiresAt });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

/**
 * DELETE /ga4/share/:projectId
 * Revoke the acquisition share link (analyst + manager).
 */
router.delete('/share/:projectId', requiresProjectRole(['analyst', 'manager']), async (req, res) => {
    try {
        const projectId = parseInt(req.params.projectId, 10);
        await GA4OverviewService.getInstance().revokeAcquisitionShareKey(projectId);
        res.json({ success: true });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

/**
 * GET /ga4/overview/:projectId?preset=&startDate=&endDate=
 * Prebuilt GA4 overview — KPIs and chart-ready series. Reads the GA4 Data API
 * aggregate tables (no BigQuery layer required).
 */
router.get('/overview/:projectId', async (req, res) => {
    try {
        const projectId = parseInt(req.params.projectId, 10);
        if (isNaN(projectId)) {
            res.status(400).json({ success: false, message: 'Invalid projectId' });
            return;
        }
        const preset = (req.query.preset as GA4DatePreset) || 'last_90_days';
        const startDate = req.query.startDate as string | undefined;
        const endDate = req.query.endDate as string | undefined;
        const rawSource = req.query.dataSourceId as string | undefined;
        const dataSourceId = rawSource != null ? parseInt(rawSource, 10) : undefined;
        if (rawSource != null && isNaN(dataSourceId as number)) {
            res.status(400).json({ success: false, message: 'Invalid dataSourceId' });
            return;
        }
        // Defaults on: the acquisition page shows engaged traffic unless the
        // caller explicitly opts out for raw GA4 parity.
        const rawExclude = req.query.engagedTrafficOnly as string | undefined;
        const engagedTrafficOnly = rawExclude === undefined ? true : rawExclude !== 'false';

        res.json({
            success: true,
            data: await GA4OverviewService.getInstance().getOverviewForPreset(
                projectId,
                preset,
                startDate,
                endDate,
                dataSourceId,
                engagedTrafficOnly,
            ),
        });
    } catch (error: any) {
        res.status(500).json({ success: false, message: 'Failed to load GA4 overview', error: error.message });
    }
});

export default router;

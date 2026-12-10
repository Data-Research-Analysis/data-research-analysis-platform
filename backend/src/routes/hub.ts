import express, { Request, Response } from 'express';
import { validateJWT } from '../middleware/authenticate.js';
import { HubProcessor } from '../processors/HubProcessor.js';

const router = express.Router();

// Public list of active hubs (label, url, anchor, ordering, article count).
// Used by the public article up-link and the "From this hub" strips on landing
// pages, so hub links are resolved from the database rather than hard-coded.
router.get('/list', async (req: Request, res: Response, next: any) => {
    next();
}, validateJWT, async (req: Request, res: Response) => {
    const hubs = await HubProcessor.getInstance().getPublicHubs();
    res.status(200).send(hubs);
});

export default router;
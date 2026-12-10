import express, { Request, Response } from 'express';
import { validateJWT } from '../../middleware/authenticate.js';
import { validate } from '../../middleware/validator.js';
import { body, matchedData, param } from 'express-validator';
import { HubProcessor, IHubInput } from '../../processors/HubProcessor.js';

const router = express.Router();

function buildHubInput(data: any): IHubInput {
    return {
        slug: data.slug ?? undefined,
        label: data.label,
        url: data.url,
        anchor: data.anchor,
        sort_order: data.sort_order ?? null,
        active: data.active ?? undefined,
    };
}

router.get('/list', async (req: Request, res: Response, next: any) => {
    next();
}, validateJWT, async (req: Request, res: Response) => {
    const hubs = await HubProcessor.getInstance().getHubs(false);
    res.status(200).send(hubs);
});

router.post('/add', async (req: Request, res: Response, next: any) => {
    next();
}, validateJWT, validate([
    body('label').notEmpty().trim(),
    body('slug').optional({ nullable: true, checkFalsy: true }).trim().toLowerCase().matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    body('url').notEmpty().trim().matches(/^(\/([a-zA-Z0-9_-]+))?(\/articles\?category=[a-zA-Z0-9_-]+)?$/),
    body('anchor').notEmpty().trim(),
    body('sort_order').optional({ nullable: true }).isInt(),
    body('active').optional({ nullable: true }).isBoolean(),
]), async (req: Request, res: Response) => {
    const data = matchedData(req);
    const hub = await HubProcessor.getInstance().addHub(buildHubInput(data));
    if (hub) {
        res.status(200).send({ message: 'The hub has been added.', hub });
    } else {
        res.status(400).send({ message: 'The hub could not be added.' });
    }
});

router.post('/edit', async (req: Request, res: Response, next: any) => {
    next();
}, validateJWT, validate([
    body('hub_id').notEmpty().trim().toInt(),
    body('label').notEmpty().trim(),
    body('slug').optional({ nullable: true, checkFalsy: true }).trim().toLowerCase().matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    body('url').notEmpty().trim().matches(/^(\/([a-zA-Z0-9_-]+))?(\/articles\?category=[a-zA-Z0-9_-]+)?$/),
    body('anchor').notEmpty().trim(),
    body('sort_order').optional({ nullable: true }).isInt(),
    body('active').optional({ nullable: true }).isBoolean(),
]), async (req: Request, res: Response) => {
    const data = matchedData(req);
    const result = await HubProcessor.getInstance().editHub(data.hub_id, buildHubInput(data));
    if (result) {
        res.status(200).send({ message: 'The hub has been updated.' });
    } else {
        res.status(400).send({ message: 'The hub could not be updated.' });
    }
});

router.delete('/delete/:hub_id', async (req: Request, res: Response, next: any) => {
    next();
}, validateJWT, validate([param('hub_id').notEmpty().trim().toInt()]), async (req: Request, res: Response) => {
    const { hub_id } = matchedData(req);
    const result = await HubProcessor.getInstance().deleteHub(hub_id);
    if (result.success) {
        res.status(200).send({
            message: result.deactivated
                ? 'The hub still has articles, so it has been deactivated instead of deleted.'
                : 'The hub has been deleted.'
        });
    } else {
        res.status(400).send({ message: 'The hub could not be deleted.' });
    }
});

router.get('/:hub_id', async (req: Request, res: Response, next: any) => {
    next();
}, validateJWT, validate([param('hub_id').notEmpty().trim().toInt()]), async (req: Request, res: Response) => {
    const { hub_id } = matchedData(req);
    const hub = await HubProcessor.getInstance().getHub(hub_id);
    if (hub) {
        res.status(200).send(hub);
    } else {
        res.status(404).send({ message: 'Hub not found.' });
    }
});

export default router;
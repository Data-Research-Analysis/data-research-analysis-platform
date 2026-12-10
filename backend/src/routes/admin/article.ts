import express, { Request, Response } from 'express';
import { validateJWT } from '../../middleware/authenticate.js';
import { validate } from '../../middleware/validator.js';
import { body, matchedData, param } from 'express-validator';
import { ArticleProcessor } from '../../processors/ArticleProcessor.js';
const router = express.Router();

router.get('/list', async (req: Request, res: Response, next: any) => {
    next();
}, validateJWT, async (req: Request, res: Response) => {
    const articles = await ArticleProcessor.getInstance().getArticles(req.body.tokenDetails);
    if (articles) {
        res.status(200).send(articles);
    } else {
        res.status(400).send(articles);
    }
});

router.post('/add', async (req: Request, res: Response, next: any) => {
    next();
}, validateJWT, validate([body('title').notEmpty().trim(), body('content').notEmpty(), body('content_markdown').optional(), body('publish_status').notEmpty().trim(), body('categories').notEmpty().isArray(), body('author_id').optional({ nullable: true }), body('hub_id').optional({ nullable: true })]),
async (req: Request, res: Response) => {
    const { title, content, content_markdown, publish_status, categories } = matchedData(req);
    const rawAuthorId = req.body.author_id;
    const authorId = rawAuthorId === undefined
        ? undefined
        : (rawAuthorId === null || rawAuthorId === '' || Number(rawAuthorId) === 0 ? null : Number(rawAuthorId));
    const rawHubId = req.body.hub_id;
    const hubId = rawHubId === undefined
        ? undefined
        : (rawHubId === null || rawHubId === '' || Number(rawHubId) === 0 ? null : Number(rawHubId));
    const result = await ArticleProcessor.getInstance().addArticle(title, content, content_markdown, publish_status, categories, req.body.tokenDetails, authorId, hubId);
    if (result) {
        res.status(200).send({message: 'The article has been added.'});
    } else {
        res.status(400).send({message: 'The article could not be added.'});
    }
});

router.get('/publish/:article_id', async (req: Request, res: Response, next: any) => {
    next();
}, validateJWT, validate([param('article_id').notEmpty().trim().toInt()]),
async (req: Request, res: Response) => {
    const { article_id } = matchedData(req);
    const result = await ArticleProcessor.getInstance().publishArticle(article_id, req.body.tokenDetails);
    if (result) {
        res.status(200).send({message: 'The article has been published.'});
    } else {
        res.status(400).send({message: 'The article could not be published.'});
    }
});

router.get('/unpublish/:article_id', async (req: Request, res: Response, next: any) => {
    next();
}, validateJWT, validate([param('article_id').notEmpty().trim().toInt()]),
async (req: Request, res: Response) => {
    const { article_id } = matchedData(req);
    const result = await ArticleProcessor.getInstance().unpublishArticle(article_id, req.body.tokenDetails);
    if (result) {
        res.status(200).send({message: 'The article has been unpublished.'});
    } else {
        res.status(400).send({message: 'The article could not be unpublished.'});
    }
});

router.delete('/delete/:article_id', async (req: Request, res: Response, next: any) => {
    next();
}, validateJWT, validate([param('article_id').notEmpty().trim().toInt()]), async (req: Request, res: Response) => {
    const { article_id } = matchedData(req);
    //delete the article
    const response: boolean = await ArticleProcessor.getInstance().deleteArticle(article_id, req.body.tokenDetails);
    if (response) {
        res.status(200).send({message: 'The article has been deleted.'});
    } else {
        res.status(400).send({message: 'The article could not be deleted.'});
    }
});

router.post('/edit', async (req: Request, res: Response, next: any) => {
    next();
}, validateJWT, validate([body('article_id').notEmpty().trim().toInt(), body('title').notEmpty().trim(), body('content').notEmpty(), body('content_markdown').optional(), body('categories').notEmpty().isArray(), body('author_id').optional({ nullable: true }), body('hub_id').optional({ nullable: true })]),
async (req: Request, res: Response) => {
    const { article_id, title, content, content_markdown, categories } = matchedData(req);
    const rawAuthorId = req.body.author_id;
    const authorId = rawAuthorId === undefined
        ? undefined
        : (rawAuthorId === null || rawAuthorId === '' || Number(rawAuthorId) === 0 ? null : Number(rawAuthorId));
    const rawHubId = req.body.hub_id;
    const hubId = rawHubId === undefined
        ? undefined
        : (rawHubId === null || rawHubId === '' || Number(rawHubId) === 0 ? null : Number(rawHubId));
    const result = await ArticleProcessor.getInstance().editArticle(article_id, title, content, content_markdown, categories, req.body.tokenDetails, authorId, hubId);
    if (result) {
        res.status(200).send({message: 'The article has been edited.'});
    } else {
        res.status(400).send({message: 'The article could not be edited.'});
    }
});

router.get('/:article_id', async (req: Request, res: Response, next: any) => {
    next();
}, validateJWT, validate([param('article_id').notEmpty().trim().toInt()]),
async (req: Request, res: Response) => {
    const { article_id } = matchedData(req);
    const article = await ArticleProcessor.getInstance().getArticle(article_id, req.body.tokenDetails);
    if (article) {
        res.status(200).send(article);
    } else {
        res.status(404).send({message: 'Article not found.'});
    }
});

// ----------------------------------------------------------------
// Article Version Routes
// ----------------------------------------------------------------

router.get('/:article_id/versions', async (req: Request, res: Response, next: any) => {
    next();
}, validateJWT, validate([param('article_id').notEmpty().trim().toInt()]),
async (req: Request, res: Response) => {
    const { article_id } = matchedData(req);
    const versions = await ArticleProcessor.getInstance().getVersions(article_id, req.body.tokenDetails);
    res.status(200).send(versions);
});

router.get('/:article_id/versions/:version_number', async (req: Request, res: Response, next: any) => {
    next();
}, validateJWT, validate([param('article_id').notEmpty().trim().toInt(), param('version_number').notEmpty().trim().toInt()]),
async (req: Request, res: Response) => {
    const { article_id, version_number } = matchedData(req);
    const version = await ArticleProcessor.getInstance().getVersion(article_id, version_number, req.body.tokenDetails);
    if (version) {
        res.status(200).send(version);
    } else {
        res.status(404).send({message: 'Version not found.'});
    }
});

router.post('/:article_id/versions/:version_number/restore', async (req: Request, res: Response, next: any) => {
    next();
}, validateJWT, validate([param('article_id').notEmpty().trim().toInt(), param('version_number').notEmpty().trim().toInt()]),
async (req: Request, res: Response) => {
    const { article_id, version_number } = matchedData(req);
    const result = await ArticleProcessor.getInstance().restoreVersion(article_id, version_number, req.body.tokenDetails);
    if (result) {
        res.status(200).send({message: `Article restored to version ${version_number}.`});
    } else {
        res.status(400).send({message: 'The article could not be restored to that version.'});
    }
});

export default router;
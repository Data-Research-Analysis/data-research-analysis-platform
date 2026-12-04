import express, { Express, Request, Response } from 'express';
import { UtilityService } from '../services/UtilityService.js';
import { TokenProcessor } from '../processors/TokenProcessor.js';
import { EnterpriseQueryProcessor } from '../processors/EnterpriseQueryProcessor.js';
import { validateJWT } from '../middleware/authenticate.js';
import { publicContentLimiter } from '../middleware/rateLimit.js';
const router = express.Router();

router.get('/generate-token', publicContentLimiter, async (req: Request, res: Response, next: any) => {
    const token = await TokenProcessor.getInstance().generateToken();
    res.status(200).send({token});
});

router.post('/enterprise-inquiry', async (req: Request, res: Response, next: any) => {
    next();
}, validateJWT, async (req: Request, res: Response) => {
    const { first_name, last_name, phone_number, business_email, company_name, agree_to_receive_updates, country } = req.body;
    const result = await EnterpriseQueryProcessor.getInstance().submitEnterpriseInquiry({
        first_name, last_name, phone_number, business_email, company_name, agree_to_receive_updates, country
    });
    if (!result.alreadyExists) {
        res.status(200).send({ message: 'Inquiry submitted successfully', email: result.email });
    } else {
        res.status(400).send({ message: 'The email provided has already been submitted. Please provide a new valid email.', email: result.email });
    }
});

router.post('/verify-recaptcha', async (req: Request, res: Response, next: any) => {
  next();
}, validateJWT, async (req: Request, res: Response) => {
    const { recaptcha_token } = req.body;
    const recaptchaSecret = UtilityService.getInstance().getConstants('RECAPTCHA_SECRET');
    console.log('Verifying recaptcha token', recaptcha_token);
    console.log('Recaptcha secret', recaptchaSecret);
    let response = {success: false};
    try {
      const requestOptions = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
      };
      const url = `https://www.google.com/recaptcha/api/siteverify?secret=${recaptchaSecret}&response=${recaptcha_token}`;
      const responseData = await fetch(
        url,
        requestOptions,
      );
      response = await responseData.json();
      res.status(200).send(response);
      
    } catch (error) {
      console.error("Error while verifying recaptcha", error);
      res.status(400).send({message: 'Error while verifying recaptcha', error});
    }
});

export default router;
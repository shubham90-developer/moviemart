import express from 'express';
import { getTermsCondition, updateTermsCondition } from './terms-condition.controller';
import { auth } from '../../middlewares/authMiddleware';
import { adminMiddleware } from '../../middlewares/adminMiddleware';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Terms & Conditions
 *     description: Manage terms and conditions document
 */

/**
 * @swagger
 * /v1/api/terms-condition:
 *   get:
 *     summary: Get terms and conditions
 *     description: Returns the current terms and conditions. Creates a default one if none exists.
 *     tags: [Terms & Conditions]
 *     responses:
 *       200:
 *         description: Terms and conditions retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 statusCode:
 *                   type: integer
 *                 message:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/TermsCondition'
 */
// Get privacy policy (public)
router.get('/', getTermsCondition);

/**
 * @swagger
 * /v1/api/terms-condition:
 *   put:
 *     summary: Update terms and conditions
 *     description: Update the terms and conditions content. Admin only.
 *     tags: [Terms & Conditions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               content:
 *                 type: string
 *                 description: HTML or markdown content
 *             required: [content]
 *     responses:
 *       200:
 *         description: Terms and conditions updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 statusCode:
 *                   type: integer
 *                 message:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/TermsCondition'
 */
// Update privacy policy (admin only)
router.put('/', auth('admin'), updateTermsCondition);

export const TermsConditionRouter = router;
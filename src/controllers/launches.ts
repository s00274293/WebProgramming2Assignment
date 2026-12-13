import { Request, Response } from 'express';
import { LaunchService } from '../services/launches';
import { createLaunchZSchema } from '../models/launches';

const launchService = new LaunchService();

export class LaunchController {

  /**
 * @openapi
 * /launches:
 *   get:
 *     summary: Retrieve all rocket launches
 *     tags:
 *       - Launches
 *     responses:
 *       200:
 *         description: Successfully retrieved launches
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Launch'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ServerErrorResponse'
 */
  getLaunches = async (_req: Request, res: Response): Promise<void> => {
  try {
    const launches = await launchService.getAllLaunches();
    res.status(200).json(launches);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching launches', error });
  }
};

/**
 * @openapi
 * /launches/favorites:
 *   get:
 *     summary: Retrieve all favorite rocket launches
 *     tags:
 *       - Launches
 *     responses:
 *       200:
 *         description: Successfully retrieved favorite launches
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Launch'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ServerErrorResponse'
 */
  getAllFavorites = async (_req: Request, res: Response): Promise<void> => {
    try {
      const favorites = await launchService.getAllFavorites();
      res.status(200).json(favorites);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching favorite launches', error });
    }
  };


/**
 * @openapi
 * /launches/{id}:
 *   get:
 *     summary: Get a launch by ID
 *     tags:
 *       - Launches
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB launch identifier.
 *         schema:
 *           type: string
 *           example: "65a1b2c3d4e5f67890123456"
 *     responses:
 *       200:
 *         description: Launch found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Launch'
 *       404:
 *         description: Launch not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MessageResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ServerErrorResponse'
 */
  getLaunchById = async (req: Request, res: Response): Promise<void> => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const launch = await launchService.getLaunchById(id);
    res.status(200).json(launch);
};


/**
 * @openapi
 * /launches:
 *   post:
 *     summary: Create a new launch
 *     tags:
 *       - Launches
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateLaunchInput'
 *     responses:
 *       201:
 *         description: Successfully created Rocket Launch
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Launch'
 *       400:
 *         description: Request body failed validation
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ValidationErrorResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ServerErrorResponse'
 *       401:
 *         description: Missing, invalid or expired access token
 *     security:
 *       - bearerAuth: []
 */
  createLaunch = async (req: Request, res: Response): Promise<void> => {
  try {
    const newLaunch = await launchService.createLaunch(req.body);
    res.status(201).json(newLaunch);
  } catch (error) {
    res.status(500).json({ message: 'Error inserting launch into MongoDB', error });
  }
};

/**
 * @openapi
 * /launches/{id}:
 *   put:
 *     summary: Replace a launch by ID
 *     tags:
 *       - Launches
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB launch identifier.
 *         schema:
 *           type: string
 *         example: "65a1b2c3d4e5f67890123456"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateLaunchInput'
 *     responses:
 *       200:
 *         description: Launch updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Launch'
 *       400:
 *         description: Request body failed validation
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ValidationErrorResponse'
 *       404:
 *         description: Launch not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MessageResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ServerErrorResponse'
 *       401:
 *         description: Missing, invalid or expired access token
 *     security:
 *       - bearerAuth: []
 */
  updateLaunch = async (req: Request, res: Response): Promise<void> => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const updatedLaunch = await launchService.updateLaunch(id, req.body);
    res.status(200).json(updatedLaunch);
};


/**
* @openapi
* /launches/{id}:
*   delete:
*     summary: Delete a Rocket Launch by ID
*     tags:
*       - Launches
*     parameters:
*       - in: path
*         name: id
*         required: true
*         description: MongoDB launch identifier.
*         schema:
*           type: string
*           example: "65a1b2c3d4e5f67890123456"
*     responses:
*       200:
*         description: Launch deleted
*         content:
*           application/json:
*             schema:
*               $ref: '#/components/schemas/DeleteLaunchResponse'
*       404:
*         description: Launch not found
*         content:
*           application/json:
*             schema:
*               $ref: '#/components/schemas/MessageResponse'
*       500:
*         description: Internal server error
*         content:
*           application/json:
*             schema:
*               $ref: '#/components/schemas/ServerErrorResponse'
*       401:
*         description: Missing, invalid or expired access token
*     security:
*       - bearerAuth: []
*/
  deleteLaunch = async (_req: Request, res: Response): Promise<void> => {
    const id = Array.isArray(_req.params.id) ? _req.params.id[0] : _req.params.id;
    await launchService.deleteLaunch(id);
    
    res.status(200).json({
      success: true,
      data: `Launch with id ${_req.params.id} deleted successfully`
    });

};

/**
 * @openapi
 * /launches/upcoming:
 *   get:
 *     summary: Retrieve upcoming rocket launches
 *     tags:
 *       - Launches
 *     responses:
 *       200:
 *         description: Successfully retrieved upcoming launches, ordered by date
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Launch'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ServerErrorResponse'
 */
getUpcomingLaunches = async (_req: Request, res: Response): Promise<void> => {
  try {
    const launches = await launchService.getUpcomingLaunches();
    res.status(200).json(launches);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching upcoming launches', error });
  }
};

/**
 * @openapi
 * /launches/{id}/favorite:
 *   patch:
 *     summary: Set a launch's favorite status
 *     tags:
 *       - Launches
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB launch identifier.
 *         schema:
 *           type: string
 *           example: "65a1b2c3d4e5f67890123456"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - favorite
 *             properties:
 *               favorite:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Favorite status updated
 *       400:
 *         description: Request body failed validation
 *       401:
 *         description: Missing, invalid or expired access token
 */
setFavorite = async (req: Request, res: Response): Promise<void> => {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const updatedLaunch = await launchService.setFavorite( id, req.body.favorite );


    res.status(200).json({
      success: true,
      data: `Launch with id ${req.params.id} favorite status updated`
    });
  }
  
};


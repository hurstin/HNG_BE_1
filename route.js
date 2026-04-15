import express from 'express';
import { 
  createProfile, 
  getProfileById, 
  getAllProfiles, 
  deleteProfile 
} from './controller.js';

const router = express.Router();

router.route('/profiles')
  .post(createProfile)
  .get(getAllProfiles);

router.route('/profiles/:id')
  .get(getProfileById)
  .delete(deleteProfile);

export default router;
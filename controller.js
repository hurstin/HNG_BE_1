import { v7 as uuidv7 } from 'uuid';
import Profile from './models/Profile.js';
import { fetchProfileData } from './utils/enrichment.js';
import { Op } from 'sequelize';
import sequelize from './database.js';

export const createProfile = async (req, res) => {
  try {
    const { name } = req.body;

    if (name === undefined || name === null || name === '') {
      return res.status(400).json({
        status: 'error',
        message: 'Missing or empty name'
      });
    }

    if (typeof name !== 'string') {
      return res.status(422).json({
        status: 'error',
        message: 'Invalid type'
      });
    }

    // Check for existing profile (Idempotency) - case insensitive
    const existingProfile = await Profile.findOne({
      where: sequelize.where(
        sequelize.fn('lower', sequelize.col('name')),
        name.toLowerCase()
      )
    });

    if (existingProfile) {
      return res.status(200).json({
        status: 'success',
        message: 'Profile already exists',
        data: existingProfile
      });
    }

    // Enrich data
    let enrichedData;
    try {
      enrichedData = await fetchProfileData(name);
    } catch (err) {
      if (err.status === 502) {
        return res.status(502).json({
          status: '502',
          message: `${err.externalApi} returned an invalid response`
        });
      }
      throw err;
    }

    // Create profile
    const profile = await Profile.create({
      id: uuidv7(),
      name,
      ...enrichedData,
      created_at: new Date().toISOString()
    });

    res.status(201).json({
      status: 'success',
      data: profile
    });

  } catch (error) {
    if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
      return res.status(422).json({ status: 'error', message: 'Invalid type or constraint violation' });
    }
    console.error(error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

export const getProfileById = async (req, res) => {
  try {
    const { id } = req.params;
    const profile = await Profile.findByPk(id);

    if (!profile) {
      return res.status(404).json({
        status: 'error',
        message: 'Profile not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: profile
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

export const getAllProfiles = async (req, res) => {
  try {
    const { gender, country_id, age_group } = req.query;
    const where = {};

    if (gender) where.gender = { [Op.like]: gender };
    if (country_id) where.country_id = { [Op.like]: country_id };
    if (age_group) where.age_group = { [Op.like]: age_group };

    const profiles = await Profile.findAll({ where });

    // Return abbreviated results as per example
    const data = profiles.map(p => ({
      id: p.id,
      name: p.name,
      gender: p.gender,
      age: p.age,
      age_group: p.age_group,
      country_id: p.country_id
    }));

    res.status(200).json({
      status: 'success',
      count: data.length,
      data
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

export const deleteProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedCount = await Profile.destroy({ where: { id } });

    if (deletedCount === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Profile not found'
      });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};
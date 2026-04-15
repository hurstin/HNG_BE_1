import { DataTypes } from 'sequelize';
import sequelize from '../database.js';

const Profile = sequelize.define('Profile', {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true, // For idempotency check at DB level too
  },
  gender: {
    type: DataTypes.STRING,
  },
  gender_probability: {
    type: DataTypes.FLOAT,
  },
  sample_size: {
    type: DataTypes.INTEGER,
  },
  age: {
    type: DataTypes.INTEGER,
  },
  age_group: {
    type: DataTypes.STRING,
  },
  country_id: {
    type: DataTypes.STRING,
  },
  country_probability: {
    type: DataTypes.FLOAT,
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  }
}, {
  tableName: 'profiles',
  schema: 'my_schema',
  timestamps: false,
});

export default Profile;

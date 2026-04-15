import { Sequelize } from 'sequelize';

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: false,
  define: {
    timestamps: false, // We will handle created_at manually as per UUID v7 requirements or use Sequelize's createdAt and rename it
  }
});

export default sequelize;

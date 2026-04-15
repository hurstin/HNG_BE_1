import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('postgresql://syppczaqswupgfpzrsgg:pbgftwongmyvznfzbwxhroxyzbucdy@9qasp5v56q8ckkf5dc.leapcellpool.com:6438/audxmpyaabgzjxpwqfsq?schema=myschema', {
  dialect: 'postgres',
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  },
  logging: false
});

export default sequelize;

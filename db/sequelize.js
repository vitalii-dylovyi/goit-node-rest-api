import { Sequelize, DataTypes } from 'sequelize';

const sequelize = new Sequelize(
  'postgresql://db_contacts_9pq4_user:YZzuULD0Iqk6zzOitWJKkqJrVr3wAXWX@dpg-d6henra4d50c73f9q8c0-a.frankfurt-postgres.render.com/db_contacts_9pq4?ssl=true',
);

const Contact = sequelize.define('contact', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  favorite: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
});

export async function connect() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log('Database connection successful');
  } catch (err) {
    console.error('Database connection error:', err.message);
    process.exit(1);
  }
}

export { sequelize, Contact };

import "dotenv/config";
import { Sequelize } from "sequelize";

export const sequelize = new Sequelize(
  process.env.PG_URL,
  {
    logging: console.log,
    define: {
      timestamps: false,
    }
  }
);

// try {
//   await sequelize.authenticate();
//   console.log("Connection has been established successfully.");
//   await sequelize.close();
// } catch (error) {
//   console.error("Unable to connect to the database:", error);
// }

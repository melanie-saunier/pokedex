import { Model, DataTypes } from "sequelize";
import { sequelize } from "./sequelize.js";

export class Team extends Model {}

Team.init(
  {
    name: {
      type: DataTypes.TEXT,
      allowNull: false,
      unique: true
    },
    description: {
      type: DataTypes.TEXT
    }
  },
  {
    sequelize,
    modelName: "Team",
    tableName: "team"
  }
);
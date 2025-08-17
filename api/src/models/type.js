import { Model, DataTypes } from "sequelize";
import { sequelize } from "./sequelize.js";

export class Type extends Model {}

Type.init(
  {
    name: {
      type: DataTypes.TEXT,
      allowNull: false,
      unique: true
    },
    color: {
      type: DataTypes.CHAR(7),
      allowNull: false
    }
  },
  {
    sequelize,
    modelName: "Type",
    tableName: "type"
  }
);
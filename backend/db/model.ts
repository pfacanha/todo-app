import { DataTypes } from "sequelize";
import sequelize from "../lib/sequelize";

// Define the Assignment model
const Assignment = sequelize.define(
  "Assignment",
  {
    id: {
      type: DataTypes.INTEGER, // Use INTEGER for auto-increment
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    task: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    isCompleted: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    },
  },
  {}
);

// Check if the model was registered
console.log(Assignment === sequelize.models.Assignment); // true
export default Assignment;

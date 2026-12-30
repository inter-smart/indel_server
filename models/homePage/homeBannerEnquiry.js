const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const HomeBannerEnquiry = sequelize.define(
    "HomeBannerEnquiry",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      phone: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      // Required on submit, but nullable so deleting a state never blocks or removes enquiries
      state_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "states",
          key: "id",
        },
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      },
      pincode: {
        type: DataTypes.STRING(6),
        allowNull: true,
      },
    },
    {
      tableName: "home_banner_enquiries",
      timestamps: true,
    }
  );

  HomeBannerEnquiry.associate = (models) => {
    HomeBannerEnquiry.belongsTo(models.CareerStates, {
      foreignKey: "state_id",
      as: "state",
      onDelete: "SET NULL",
    });
  };

  return HomeBannerEnquiry;
};

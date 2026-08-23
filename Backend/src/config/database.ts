import "dotenv/config";
import { DataSource } from "typeorm";
import { users } from "../entity/user";

export const data_source = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USER || "diet",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "diet",
  synchronize: true,
  logging: true,
  entities: [users],
});

export const connect_to_database = async () => {
  try {
    await data_source.initialize();
    console.log("successfully connected");
  } catch (error) {
    console.error(error);
  }
};

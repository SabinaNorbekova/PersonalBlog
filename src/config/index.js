import "dotenv/config";

export const config = {
  app: {
    port: process.env.port,
  },
  db: {
    url: process.env.DB_URI,
  },
};

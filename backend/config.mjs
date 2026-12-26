
import dotenv from 'dotenv';

dotenv.config();

export const URI = process.env.mongodb;
export const port = process.env.PORT || process.env.port || 8080;
export const secretToken = process.env.secretToken;

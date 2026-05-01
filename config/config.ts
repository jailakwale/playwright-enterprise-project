import * as dotenv from 'dotenv'; 
// dotenv loads environment variables from a file into process.env

import path from 'path'; 
// Node.js module to handle file paths safely across OS

import { EnvConfig } from './types'; 
// Import our TypeScript type for strong typing


// Determine which environment to load
// If ENV is not provided, default to 'qa'
const env = process.env.ENV || 'qa';


// Resolve correct .env file path dynamically
const envPath = path.resolve(__dirname, `./env/${env}.env`);


// Load environment variables from selected file
dotenv.config({ path: envPath });


// Build a strongly-typed config object
export const config: EnvConfig = {
  baseURL: process.env.BASE_URL as string,  
  // 'as string' tells TypeScript: "Trust me, this exists"

  apiURL: process.env.API_URL as string,

  username: process.env.USERNAME as string,

  password: process.env.PASSWORD as string,
};
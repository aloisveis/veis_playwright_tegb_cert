import dotenv from "dotenv";
dotenv.config();

function required(name: string): string {
  const value = process.env[name];
  if (!value)
    throw new Error(`Missing env variable: ${name}. Check your .env file.`);
  return value;
}

export const envConfig = {
  baseUrl: required("BASE_URL"),
  apiUrl: required("API_URL"),
  user: required("TEGB_USER"),
  password: required("TEGB_PASSWORD"),
};

export function apiUrl(path: string): string {
  return `${envConfig.apiUrl.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

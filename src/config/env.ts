import dotenv from 'dotenv';
dotenv.config();
const required = ['SLACK_BOT_TOKEN', 'SLACK_APP_TOKEN', 'SLACK_SIGNING_SECRET', 'SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY', 'ANTHROPIC_API_KEY'];
for (const v of required) { if (!process.env[v]) throw new Error(`Missing: ${v}`); }
export const config = { slack: { botToken: process.env.SLACK_BOT_TOKEN!, appToken: process.env.SLACK_APP_TOKEN!, signingSecret: process.env.SLACK_SIGNING_SECRET! }, supabase: { url: process.env.SUPABASE_URL!, key: process.env.SUPABASE_SERVICE_ROLE_KEY! }, anthropic: { apiKey: process.env.ANTHROPIC_API_KEY! }, port: parseInt(process.env.PORT || '3000', 10) };
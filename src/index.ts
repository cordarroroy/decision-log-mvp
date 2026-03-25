import { app, registerSlackHandlers } from './slack/app';
import { config } from './config/env';
async function start() { await registerSlackHandlers(); await app.start(config.port); console.log('✅ DecisionLog app is running on port', config.port); }
start().catch(console.error);
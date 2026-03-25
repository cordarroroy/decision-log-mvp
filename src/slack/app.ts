import { App } from '@slack/bolt';
import { config } from '../config/env';
import { createDecision, getDecisions } from '../db/decisions';
import { handleLogDecisionShortcut } from './shortcuts/logDecision';

export const app = new App({
 token: config.slack.botToken,
 signingSecret: config.slack.signingSecret,
 socketMode: true,
 appToken: config.slack.appToken,
});

export async function registerSlackHandlers() {
 app.shortcut('log_decision', async (stuff) => {
 console.log('🔥 Shortcut triggered:', stuff.shortcut);
 await handleLogDecisionShortcut(stuff);
 });
 
 app.command('/decision', async ({ ack, command, say }: any) => {
 await ack();
 try {
 const query = command.text?.toLowerCase() || '';
 const decisions = await getDecisions('default-workspace');
 const matches = decisions.filter(d => 
 d.title.toLowerCase().includes(query) || 
 d.context.toLowerCase().includes(query)
 );
 if (matches.length === 0) {
 await say(`No decisions found matching: "${query}"`);
 } else {
 const results = matches.map(d => `• *${d.title}* (${d.category})`).join('\n');
 await say(`Found ${matches.length} decision(s):\n${results}`);
 }
 } catch (error) {
 console.error('Search error:', error);
 await say('Search failed.');
 }
 });
 
 app.command('/decisions', async ({ ack, command, say }: any) => {
 await ack();
 try {
 const decisions = await getDecisions('default-workspace');
 if (decisions.length === 0) {
 await say('No decisions logged yet.');
 } else {
 const recent = decisions.slice(-10).reverse();
 const results = recent.map(d => `• *${d.title}* (${d.category})`).join('\n');
 await say(`📋 Recent Decisions (${decisions.length} total):\n${results}`);
 }
 } catch (error) {
 console.error('List error:', error);
 await say('Failed to load decisions.');
 }
 });
 
 app.view('capture_decision', async ({ ack, view }: any) => {
 await ack();
 try {
 const title = view.state.values.title_block?.title_input?.value || '';
 const context = view.state.values.context_block?.context_input?.value || '';
 const category = view.state.values.category_block?.category_select?.selected_option?.value || 'infrastructure';
 await createDecision({
 title, context, alternatives: '', category: category as any, owners: [],
 source_channel: 'slack', source_message_ts: '0', workspace_id: 'default-workspace', logged_by: 'user',
 });
 console.log('✅ Decision saved:', title);
 } catch (error) {
 console.error('Error:', error);
 }
 });
}

import { supabase } from './client';
import { Decision, CreateDecisionInput } from '../types/index';
export async function createDecision(input: CreateDecisionInput): Promise<Decision> { const { data, error } = await supabase.from('decisions').insert([input]).select().single(); if (error) throw error; return data; }
export async function getDecisions(workspaceId: string): Promise<Decision[]> { const { data, error } = await supabase.from('decisions').select('*').eq('workspace_id', workspaceId).eq('status', 'active'); if (error) throw error; return data || []; }
export async function getDecisionById(id: string): Promise<Decision> { const { data, error } = await supabase.from('decisions').select('*').eq('id', id).single(); if (error) throw error; return data; }
export async function archiveDecision(id: string): Promise<Decision> { const { data, error } = await supabase.from('decisions').update({ status: 'archived' }).eq('id', id).select().single(); if (error) throw error; return data; }
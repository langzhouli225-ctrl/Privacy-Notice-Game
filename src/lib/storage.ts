import { SubmissionData } from '../types';

const STORAGE_KEY = 'privacy_notice_game_sessions';

export const getLocalSessions = (): SubmissionData[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (error) {
    console.error('Error getting local sessions:', error);
    return [];
  }
};

export const saveLocalSession = (session: SubmissionData) => {
  try {
    const existing = getLocalSessions();
    // Check if exists, update or add
    const index = existing.findIndex(s => s.id === session.id);
    if (index >= 0) {
      existing[index] = session;
    } else {
      existing.unshift(session);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  } catch (error) {
    console.error('Error saving local session:', error);
  }
};

/**
 * Submits the audit results to Supabase (if configured) and returns the result state.
 * Fallbacks to saving in localStorage if remote fails or credentials are not defined.
 */
export async function submitGameSession(sessionData: Omit<SubmissionData, 'created_at' | 'updated_at'>): Promise<{
  success: boolean;
  type: 'local' | 'supabase';
  error?: string;
}> {
  const finalSession: SubmissionData = {
    ...sessionData,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  // Save to local storage regardless
  saveLocalSession(finalSession);

  const supabaseUrl = (((import.meta as any).env?.VITE_SUPABASE_URL) || '').trim();
  const supabaseKey = (((import.meta as any).env?.VITE_SUPABASE_ANON_KEY) || '').trim();

  if (!supabaseUrl || !supabaseKey) {
    console.log('No Supabase configuration detected. Saved locally.');
    return { success: true, type: 'local' };
  }

  try {
    const payload = {
      id: finalSession.id,
      user_name: finalSession.user_name,
      started_at: finalSession.started_at,
      submitted_at: finalSession.submitted_at,
      duration_seconds: finalSession.duration_seconds,
      final_score: finalSession.final_score,
      identification_score: finalSession.identification_score,
      quality_score: finalSession.quality_score,
      reasoning_score: finalSession.reasoning_score,
      answers: finalSession.answers,
      created_at: finalSession.created_at,
      updated_at: finalSession.updated_at
    };

    const response = await fetch(`${supabaseUrl}/rest/v1/privacy_notice_game_sessions`, {
      method: 'POST',
      headers: {
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Supabase API response error (${response.status}): ${errText}`);
    }

    console.log('Successfully saved to Supabase!');
    return { success: true, type: 'supabase' };
  } catch (error: any) {
    console.error('Failed to write to Supabase, fallback to localStorage successful. Error:', error);
    return { success: true, type: 'local', error: error?.message || 'Database write failed' };
  }
}

import { NextResponse } from 'next/server';
import type { AgentMessage, AppLanguage } from '@/types/tokutei';
import { runTokuteiAgent } from '../../../../agent/runner';

export const runtime = 'nodejs';

function isValidMessage(item: unknown): item is AgentMessage {
  if (!item || typeof item !== 'object') return false;
  const candidate = item as Record<string, unknown>;
  return (
    (candidate.role === 'user' || candidate.role === 'assistant') &&
    typeof candidate.content === 'string'
  );
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      messages?: unknown;
      lang?: unknown;
    };

    const explicitLang: AppLanguage | undefined =
      body?.lang === 'id' ? 'id' : body?.lang === 'vi' ? 'vi' : undefined;

    if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
      return NextResponse.json(
        {
          error:
            explicitLang === 'id'
              ? 'Permintaan tidak valid: diperlukan { messages: AgentMessage[] }.'
              : 'Invalid request body: expected non-empty { messages: AgentMessage[] }.',
        },
        { status: 400 }
      );
    }

    const validMessages: AgentMessage[] = body.messages
      .filter(isValidMessage)
      .map((m, idx) => ({
        id: typeof m.id === 'string' ? m.id : `msg-${idx}`,
        role: m.role,
        content: m.content.slice(0, 4000),
        toolCalls: Array.isArray(m.toolCalls) ? m.toolCalls : undefined,
        timestamp: typeof m.timestamp === 'number' ? m.timestamp : Date.now(),
      }));

    if (validMessages.length === 0) {
      return NextResponse.json(
        {
          error:
            explicitLang === 'id'
              ? 'Tidak ada pesan valid dalam permintaan.'
              : 'No valid messages found in request.',
        },
        { status: 400 }
      );
    }

    const result = await runTokuteiAgent(validMessages, explicitLang);

    return NextResponse.json({
      reply: result.reply,
      toolCalls: result.toolCalls,
      mode: result.mode,
      lang: result.lang,
    });
  } catch (error) {
    console.error('[API /api/agent] Error:', error);
    return NextResponse.json(
      { error: 'Unable to process AI Sensei request. Please try again.' },
      { status: 500 }
    );
  }
}

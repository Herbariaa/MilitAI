/**
 * Optional client for militai-gateway. The static site never imports this module
 * unless one of the gated demos opts in through VITE_GATEWAY_URL.
 */
export const gatewayUrl = (import.meta.env.VITE_GATEWAY_URL ?? '').trim().replace(/\/+$/, '');
export const gatewayEnabled = gatewayUrl.length > 0;
const gatewayApiKey = (import.meta.env.VITE_GATEWAY_API_KEY ?? '').trim();

const CALLER_KEY = 'militai.gateway.caller';

function callerId(): string {
  try {
    const existing = window.localStorage.getItem(CALLER_KEY);
    if (existing) return existing;
    const id = `militai-web-${crypto.randomUUID()}`;
    window.localStorage.setItem(CALLER_KEY, id);
    return id;
  } catch {
    return 'militai-web';
  }
}

export class GatewayError extends Error {
  readonly status: number;
  readonly code: string | undefined;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = 'GatewayError';
    this.status = status;
    this.code = code;
  }
}

/**
 * Call POST {gatewayUrl}/api/tools/{tool}/invoke. The gateway forwards the JSON
 * payload unchanged to the configured upstream and records the call itself.
 */
export async function invokeGateway<T>(tool: string, action: string, payload: unknown): Promise<T> {
  if (!gatewayEnabled) {
    throw new GatewayError('VITE_GATEWAY_URL is not configured', 0, 'gateway_disabled');
  }
  let response: Response;
  try {
    response = await fetch(`${gatewayUrl}/api/tools/${encodeURIComponent(tool)}/invoke`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(gatewayApiKey ? { 'X-API-Key': gatewayApiKey } : {}),
        'X-Caller': callerId(),
        'X-Action': action,
      },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new GatewayError(`Gateway unreachable: ${reason}`, 0, 'gateway_unreachable');
  }

  const text = await response.text();
  let data: unknown;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  if (!response.ok) {
    const body = typeof data === 'object' && data !== null ? (data as Record<string, unknown>) : {};
    const code = typeof body.error === 'string' ? body.error : undefined;
    const message =
      (typeof body.message === 'string' && body.message) ||
      (typeof body.detail === 'string' && body.detail) ||
      (typeof body.error === 'string' && body.error) ||
      text ||
      `Gateway returned HTTP ${response.status}`;
    throw new GatewayError(message, response.status, code);
  }
  return data as T;
}

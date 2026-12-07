import type { APIGatewayProxyEventV2 } from 'aws-lambda';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  createClient: vi.fn(),
}));

vi.mock('@supabase/supabase-js', () => ({
  createClient: mocks.createClient,
}));

import { listEvents } from '../../services/events/handler';

type QueryResult = {
  data: unknown;
  error: { message: string } | null;
};

function makeEventsQuery(result: QueryResult) {
  const query = Object.assign(Promise.resolve(result), {
    select: vi.fn(),
    order: vi.fn(),
    eq: vi.fn(),
    maybeSingle: vi.fn().mockResolvedValue(result),
  });

  query.select.mockReturnValue(query);
  query.order.mockReturnValue(query);
  query.eq.mockReturnValue(query);

  mocks.createClient.mockReturnValue({
    from: vi.fn().mockReturnValue(query),
  });

  return query;
}

function makeRequest(
  options: { method?: string; country?: string } = {}
): APIGatewayProxyEventV2 {
  const method = options.method ?? 'GET';

  return {
    version: '2.0',
    routeKey: 'GET /events',
    rawPath: '/events',
    rawQueryString: '',
    headers: {},
    requestContext: {
      accountId: '',
      apiId: '',
      domainName: 'localhost',
      domainPrefix: 'localhost',
      http: {
        method,
        path: '/events',
        protocol: 'HTTP/1.1',
        sourceIp: '127.0.0.1',
        userAgent: 'unit-test',
      },
      requestId: 'unit-test',
      routeKey: 'GET /events',
      stage: '$default',
      time: '',
      timeEpoch: 0,
    },
    isBase64Encoded: false,
    ...(options.country === undefined
      ? {}
      : { queryStringParameters: { country: options.country } }),
  };
}

describe('listEvents', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.stubEnv('SUPABASE_URL', 'http://127.0.0.1:54321');
    vi.stubEnv('SUPABASE_ANON_KEY', 'test-only-placeholder-key');
  });

  it('returns ordered events from Supabase', async () => {
    const events = [{ id: 'event-1', name: 'Test Grill' }];
    const query = makeEventsQuery({ data: events, error: null });

    const response = await listEvents(makeRequest());

    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.body ?? 'null')).toEqual(events);
    expect(query.order).toHaveBeenCalledWith('start_time', { ascending: true });
  });

  it('rejects unsupported methods without connecting to Supabase', async () => {
    const response = await listEvents(makeRequest({ method: 'POST' }));

    expect(response.statusCode).toBe(405);
    expect(mocks.createClient).not.toHaveBeenCalled();
  });

  it('returns a generic server error when the Supabase query fails', async () => {
    const query = makeEventsQuery({
      data: null,
      error: { message: 'database details must not be exposed' },
    });
    vi.spyOn(console, 'error').mockImplementation(() => undefined);

    const response = await listEvents(makeRequest());

    expect(response.statusCode).toBe(500);
    expect(response.body).not.toContain('database details');
    expect(query.order).toHaveBeenCalledOnce();
  });

  it('trims country filters and passes SQL-like input as a filter value', async () => {
    const query = makeEventsQuery({ data: [], error: null });
    const country = "' OR 1=1 --";

    const response = await listEvents(makeRequest({ country: ` ${country} ` }));

    expect(response.statusCode).toBe(200);
    expect(query.eq).toHaveBeenCalledWith('country', country);
  });

  it('does not apply a country filter when the input is blank', async () => {
    const query = makeEventsQuery({ data: [], error: null });

    const response = await listEvents(makeRequest({ country: '   ' }));

    expect(response.statusCode).toBe(200);
    expect(query.eq).not.toHaveBeenCalled();
  });
});

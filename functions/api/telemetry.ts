interface Env {
  CF_API_TOKEN: string;
  CF_ZONE_ID: string;
}

export const onRequest: PagesFunction<Env> = async (context) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
  };

  if (context.request.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  const { CF_API_TOKEN, CF_ZONE_ID } = context.env;

  if (!CF_API_TOKEN || !CF_ZONE_ID) {
    return new Response(
      JSON.stringify({ error: 'Missing CF_API_TOKEN or CF_ZONE_ID environment variables' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  const now = new Date();
  const since = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const until = now.toISOString();

  const query = `
    query {
      viewer {
        zones(filter: { zoneTag: "${CF_ZONE_ID}" }) {
          httpRequests1dGroups(limit: 30, filter: { date_geq: "${since.split('T')[0]}", date_leq: "${until.split('T')[0]}" }) {
            sum {
              requests
              bytes
              cachedBytes
              threats
              pageViews
            }
            uniq {
              uniques
            }
          }
        }
      }
    }
  `;

  try {
    const response = await fetch('https://api.cloudflare.com/client/v4/graphql', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${CF_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query }),
    });

    if (!response.ok) {
      const text = await response.text();
      return new Response(
        JSON.stringify({ error: `Cloudflare API error [${response.status}]: ${text}` }),
        { status: response.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json() as any;
    const zones = data?.data?.viewer?.zones;

    if (!zones || zones.length === 0) {
      return new Response(
        JSON.stringify({ error: 'No zone data found' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const groups = zones[0].httpRequests1dGroups;

    const totals = groups.reduce(
      (acc: any, g: any) => ({
        requests: acc.requests + (g.sum.requests || 0),
        bytes: acc.bytes + (g.sum.bytes || 0),
        cachedBytes: acc.cachedBytes + (g.sum.cachedBytes || 0),
        threats: acc.threats + (g.sum.threats || 0),
        pageViews: acc.pageViews + (g.sum.pageViews || 0),
        visitors: acc.visitors + (g.uniq.uniques || 0),
      }),
      { requests: 0, bytes: 0, cachedBytes: 0, threats: 0, pageViews: 0, visitors: 0 }
    );

    return new Response(JSON.stringify(totals), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    return new Response(
      JSON.stringify({ error: err.message || 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
};

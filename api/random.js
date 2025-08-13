module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    return res.end();
  }
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET,POST,OPTIONS');
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ error: 'Method not allowed' }));
  }

  const send = (code, obj) => {
    res.statusCode = code;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(obj));
  };

  if (req.method === 'GET') {
    let minStr;
    let maxStr;
    if (req.query && (req.query.min !== undefined || req.query.max !== undefined)) {
      minStr = req.query.min;
      maxStr = req.query.max;
    } else {
      const url = new URL(req.url, 'http://localhost');
      minStr = url.searchParams.get('min');
      maxStr = url.searchParams.get('max');
    }
    const min = Number(minStr);
    const max = Number(maxStr);
    if (typeof min !== 'number' || typeof max !== 'number') {
      return send(400, { error: 'min and max must be numbers' });
    }
    if (!Number.isFinite(min) || !Number.isFinite(max)) {
      return send(400, { error: 'min and max must be finite numbers' });
    }
    if (Math.floor(min) !== min || Math.floor(max) !== max) {
      return send(400, { error: 'min and max must be integers' });
    }
    if (max < min) {
      return send(400, { error: 'max must be greater than or equal to min' });
    }

    const value = Math.floor(Math.random() * (max - min + 1)) + min;
    return send(200, { value });
  }

  let bodyFromReq = req && req.body !== undefined ? req.body : undefined;
  if (bodyFromReq && typeof bodyFromReq === 'string') {
    try {
      bodyFromReq = JSON.parse(bodyFromReq);
    } catch (_) {
      bodyFromReq = undefined;
    }
  }

  if (bodyFromReq && typeof bodyFromReq === 'object') {
    const { min, max } = bodyFromReq || {};
    if (typeof min !== 'number' || typeof max !== 'number') {
      return send(400, { error: 'min and max must be numbers' });
    }
    if (!Number.isFinite(min) || !Number.isFinite(max)) {
      return send(400, { error: 'min and max must be finite numbers' });
    }
    if (Math.floor(min) !== min || Math.floor(max) !== max) {
      return send(400, { error: 'min and max must be integers' });
    }
    if (max < min) {
      return send(400, { error: 'max must be greater than or equal to min' });
    }

    const value = Math.floor(Math.random() * (max - min + 1)) + min;
    return send(200, { value });
  }

  let raw = '';
  req.on('data', chunk => {
    raw += chunk;
  });
  req.on('end', () => {
    let body = {};
    if (raw) {
      try {
        body = JSON.parse(raw);
      } catch (_) {
        return send(400, { error: 'Invalid JSON' });
      }
    }

    const { min, max } = body || {};
    if (typeof min !== 'number' || typeof max !== 'number') {
      return send(400, { error: 'min and max must be numbers' });
    }
    if (!Number.isFinite(min) || !Number.isFinite(max)) {
      return send(400, { error: 'min and max must be finite numbers' });
    }
    if (Math.floor(min) !== min || Math.floor(max) !== max) {
      return send(400, { error: 'min and max must be integers' });
    }
    if (max < min) {
      return send(400, { error: 'max must be greater than or equal to min' });
    }

    const value = Math.floor(Math.random() * (max - min + 1)) + min;
    return send(200, { value });
  });
};



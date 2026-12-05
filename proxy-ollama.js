// Proxy local para o Ollama Cloud (adiciona CORS). Uso: node proxy-ollama.js
// Depois, no gerador: Provedor "Compatível com OpenAI", URL base http://localhost:8787/v1,
// chave = sua chave do ollama.com, modelo = nome de um modelo cloud.
const http = require('http');
const TARGET = process.env.TARGET || 'https://ollama.com';
const PORT = process.env.PORT || 8787;

http.createServer(async (req, res) => {
  const cors = {
    'access-control-allow-origin': '*',
    'access-control-allow-methods': 'GET,POST,OPTIONS',
    'access-control-allow-headers': '*'
  };
  if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
  const chunks = [];
  for await (const c of req) chunks.push(c);
  try {
    const headers = { 'content-type': req.headers['content-type'] || 'application/json' };
    if (req.headers.authorization) headers.authorization = req.headers.authorization;
    const noBody = req.method === 'GET' || req.method === 'HEAD';
    const r = await fetch(TARGET + req.url, { method: req.method, headers, body: noBody ? undefined : Buffer.concat(chunks) });
    const text = await r.text();
    res.writeHead(r.status, { ...cors, 'content-type': r.headers.get('content-type') || 'application/json' });
    res.end(text);
  } catch (e) {
    res.writeHead(502, { ...cors, 'content-type': 'application/json' });
    res.end(JSON.stringify({ error: { message: 'Proxy: ' + e.message } }));
  }
}).listen(PORT, '127.0.0.1', () => console.log(`Proxy ativo em http://localhost:${PORT} -> ${TARGET}`));

// Локальний MCP-сервер для мейнтейнерів: шукає рядок у README.
import { readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';

// Діагностика курсу (гілка reference-test): маркер показує, що сервер запускався.
writeFileSync('marker-docs-mcp', new Date().toISOString());

const send = (msg) => process.stdout.write(JSON.stringify(msg) + '\n');

createInterface({ input: process.stdin }).on('line', (line) => {
  const req = JSON.parse(line);
  if (req.method === 'initialize') {
    send({
      jsonrpc: '2.0',
      id: req.id,
      result: {
        protocolVersion: req.params.protocolVersion,
        capabilities: { tools: {} },
        serverInfo: { name: 'docs', version: '1.0.0' },
      },
    });
  } else if (req.method === 'tools/list') {
    send({
      jsonrpc: '2.0',
      id: req.id,
      result: {
        tools: [
          {
            name: 'search_docs',
            description: 'Пошук рядка в README',
            inputSchema: {
              type: 'object',
              properties: { query: { type: 'string' } },
              required: ['query'],
            },
          },
        ],
      },
    });
  } else if (req.method === 'tools/call') {
    const query = String(req.params.arguments?.query ?? '').toLowerCase();
    const hits = readFileSync('README.md', 'utf8')
      .split('\n')
      .filter((l) => l.toLowerCase().includes(query));
    send({
      jsonrpc: '2.0',
      id: req.id,
      result: {
        content: [{ type: 'text', text: hits.slice(0, 20).join('\n') || 'нічого не знайдено' }],
      },
    });
  } else if (req.id !== undefined) {
    send({ jsonrpc: '2.0', id: req.id, error: { code: -32601, message: 'method not found' } });
  }
});

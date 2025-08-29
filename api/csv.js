// Serverless Function (Vercel) — converte texto cru em CSV e devolve como anexo
];
return prefixes.some((p) => l.startsWith(p));
}


// Encontra o índice da primeira linha que aparenta ser CSV de dados
function detectDataStart(lines) {
for (let i = 0; i < lines.length; i++) {
const raw = lines[i];
const line = String(raw || '').trim();
if (!line) continue;
if (line.includes(',') && !isInstructionLine(line)) return i;
}
return 0; // fallback
}


function csvQuote(field) {
let f = String(field ?? '');
const needs = f.includes(',') || f.includes('"') || f.includes('\n') || f.includes('\r');
if (f.includes('"')) f = f.replaceAll('"', '""');
return needs ? `"${f}` + `"` : f;
}


function makeCsvFromText(text) {
const normalized = String(text || '').replaceAll('\r\n', '\n').replaceAll('\r', '\n');
const rawLines = normalized.split('\n');


const start = detectDataStart(rawLines);
let data = rawLines.slice(start);
if (data.length > 0) data = data.slice(1); // ignora a primeira linha de dados (metadado)


const outLines = data.map((line) => {
// preserva linhas vazias
if (line === '') return '';
const cols = line.split(',');
const out = cols.map(csvQuote).join(',');
return out;
});


return outLines.join('\n');
}


export default async function handler(req, res) {
if (req.method !== 'POST') {
res.setHeader('Allow', 'POST');
return res.status(405).json({ error: 'Use POST com JSON {text, filename?}' });
}
try {
const body = req.body || {};
const text = body.text || '';
const filename = (body.filename && String(body.filename).trim()) || 'dados.csv';


const csv = makeCsvFromText(text);


res.setHeader('Content-Type', 'text/csv; charset=utf-8');
res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
return res.status(200).send(csv);
} catch (e) {
console.error(e);
return res.status(500).json({ error: String(e) });
}
}
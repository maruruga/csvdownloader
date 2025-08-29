# CSV Downloader API (Vercel)


Gera um arquivo `.csv` baixável a partir de texto cru.


## Endpoint
POST /csv
Content-Type: application/json


Body JSON:
{
"text": "...texto de entrada...",
"filename": "dados.csv" // (opcional)
}


Resposta 200:
- Cabeçalhos:
- Content-Type: text/csv; charset=utf-8
- Content-Disposition: attachment; filename="dados.csv"
- Corpo: conteúdo CSV (binário/texto)


## Como funciona
- Detecta onde começam os dados CSV (primeira linha com vírgula que não pareça instrução).
- Ignora a **primeira linha de dados** (metadado), por regra do seu produto.
- Usa vírgula como separador; aspas duplas para campos com vírgula/aspas/quebra de linha (RFC 4180).
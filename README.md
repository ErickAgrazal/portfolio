# Erick Agrazal Portfolio

Static Astro portfolio for Erick Agrazal, focused on engineering leadership,
agent-native products, teaching, and selected systems work.

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run test:unit
npm run check
npm run build
npm run test:e2e
```

## Container

```bash
docker build -t erick-portfolio:local .
docker run --rm -p 8080:80 erick-portfolio:local
```

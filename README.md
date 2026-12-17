# Gladys SMTP CLY (fork de test)

External integration for [Gladys Assistant](https://gladysassistant.com) that sends emails over SMTP.
User documentation: [français](docs/fr.md) · [English](docs/en.md).

## Development

```bash
npm install
npm run format:check && npm run lint && npm test
```

## Publishing

1. First release: `git tag v1.0.0 && git push origin v1.0.0`.
2. Make the `ghcr.io/achernareridani/gladys-smtp` package public.
3. Add the `gladys-assistant-integration` topic to the repository.

Later releases: Actions → Release → Run workflow.

# Contributing

Thanks for your interest in Vector. This is an early prototype, not a live marketplace. Please keep contributions consistent with that status.

## Before changing the project

- Read [README.md](README.md) and [the project guide](docs/PROJECT-GUIDE.md).
- Keep demo listings, prices, profiles, and illustrations clearly labelled as examples.
- Do not add visitor records, private contact details, credentials, or local database files.
- Do not describe test activity as a sale, customer booking, or delivered order.
- Keep the Bun application and static concept pages distinct in documentation.

## Local setup

Install [Bun](https://bun.sh/), then:

```sh
cd vector
bun install
bun run start
```

For automatic server reload:

```sh
bun run dev
```

## Change guidelines

- Keep Bun interface changes available in English and Arabic.
- Preserve right-to-left layout support.
- Treat submitted form data as untrusted input.
- Keep dashboard keys and webhook endpoints in local environment configuration.
- Use focused commits with clear verbs.
- Explain what changed and how it was checked in pull requests.

## Automated checks

From the repository root, run

```sh
node scripts/check.mjs
```

The checks require Node 24 and cover source syntax and static asset references. GitHub Actions runs them on pushes and pull requests. Run the Bun app locally for changes that affect server behavior.

## Before opening a pull request

- Review the diff for secrets, database files, generated dependencies, and personal data.
- Start the app locally and check affected screens in demo mode.
- Confirm sample labels and illustration captions remain visible.
- Update docs when routes, configuration, or prototype limitations change.

Avoid features that imply a live service without a confirmed operator and permission plan.

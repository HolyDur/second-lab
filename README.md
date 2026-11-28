# second-lab

`second-lab` is a small TypeScript utility library used to demonstrate package setup, semantic versioning, and the gradual addition of type safety. It includes arithmetic and string helpers, number formatting, grouping by object keys, and a configurable logger.

## Getting started

```sh
npm i
npm run demo
npm run build
```

The build produces CommonJS, ESM, and TypeScript declaration files in `dist/`.

## API

```ts
import { add, capitalize, formatNumber, groupBy, Logger } from 'second-lab';

add([2, 3, 4]); // 9
capitalize('hello'); // 'Hello'
formatNumber(123.456); // '123.456' with the sample .env settings

groupBy(
  [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
  ],
  'name',
);

const logger = new Logger('debug');
logger.info('Application started');
logger.debug('Extra details');
```

`groupBy<T>` accepts a key from the item type, so invalid keys fail at compile time. The `add` function accepts an array of numbers in version 2.0.0.

## Configuration

Copy `.env.example` to `.env` or create `.env` in the repository root. `APP_PRECISION` must be an integer from 0 to 10; it defaults to `2`. `LOG_LEVEL` accepts `silent`, `info`, or `debug`; it defaults to `info`. The local `.env` file is ignored by Git.

## Release history

| Version | Change                                                                                    | Release tag                                                         |
| ------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| 0.1.0   | Added `add` and `capitalize` with permissive `any` parameters.                            | [v0.1.0](https://github.com/HolyDur/second-lab/releases/tag/v0.1.0) |
| 0.2.0   | Added `number` and `string` types to the existing functions.                              | [v0.2.0](https://github.com/HolyDur/second-lab/releases/tag/v0.2.0) |
| 0.3.0   | Added `NumberFormatOptions` and `formatNumber`.                                           | [v0.3.0](https://github.com/HolyDur/second-lab/releases/tag/v0.3.0) |
| 0.4.0   | Added the `User` interface and generic `groupBy<T>`.                                      | [v0.4.0](https://github.com/HolyDur/second-lab/releases/tag/v0.4.0) |
| 0.5.0   | Added `Logger` and validated `.env` configuration with Zod.                               | [v0.5.0](https://github.com/HolyDur/second-lab/releases/tag/v0.5.0) |
| 1.0.0   | Stabilized the public exports, added package entry points, and prohibited explicit `any`. | [v1.0.0](https://github.com/HolyDur/second-lab/releases/tag/v1.0.0) |
| 2.0.0   | Changed `add` to accept `number[]`, a breaking API change.                                | [v2.0.0](https://github.com/HolyDur/second-lab/releases/tag/v2.0.0) |

Before a release commit, the Husky pre-commit hook runs lint, formatting, and type checks. The commit-msg hook checks Conventional Commit messages.

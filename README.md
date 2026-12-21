# dataset-review-ui

Review suggested labels and export decisions as local JSON.

## Run and test

Use a clean checkout. CI runs the same commands.

```sh
node --test
```

## Example

Open index.html in a modern browser. Review the three synthetic rows and download the decisions. The third suggestion is deliberately wrong. The baseline uses zero external calls. CI verifies counts and export data.

## Limitations

Decisions last until reload. No server, authentication or remote synchronization. The automated test covers the data model only.

[Contribute](CONTRIBUTING.md) · [Security](SECURITY.md) · [MIT](LICENSE)

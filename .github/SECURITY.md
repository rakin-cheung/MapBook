# Security policy

Map-Kit is a static HTML/SVG/JavaScript project. The most likely security
problems are malicious content in contributions, unsafe external links,
secret leakage, compromised dependencies or hosting misconfiguration.

## Reporting a vulnerability

Please do not open a public issue for a vulnerability, secret leak, or
privacy-sensitive problem. Use GitHub's private vulnerability reporting /
security advisory for this repository if available. Otherwise contact the
maintainer through the repository owner's GitHub profile and include only
the minimum details needed to reproduce the issue.

Do not include real secrets in a report. If a key or token was exposed, say
where it was exposed and rotate it first if you control it.

## Scope

In scope:

- Cross-site scripting or unsafe HTML injection in the map UI
- Leaked API keys, tokens, private data, or personal information
- Malicious or compromised code introduced into the project
- Hosting/deployment configuration that exposes non-public files
- Third-party assets or links that create a security risk

Out of scope:

- Disagreement with a statistic, boundary, or place name (use a data issue)
- Vulnerabilities in upstream services that do not affect this project
- The fact that public static files can be downloaded or copied

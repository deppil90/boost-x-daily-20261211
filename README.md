# Boost-X Daily — 11 December 2026

Entry for the make.fun Boost-X daily bounty (edition of 11 December 2026).

`POSTS.json` names four quote posts by [@pilpek](https://x.com/pilpek) on X,
each quoting a different recent [make.fun](https://make.fun) post and carrying
the edition's play code.

`main.ts` validates `POSTS.json` (1–4 `@pilpek` status URLs) and copies it
unchanged into the output directory (`MAKEFUN_OUTPUT_DIR`, or the current
directory when unset):

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

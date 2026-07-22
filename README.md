# action-loop-system-dynamics

The GitHub Action adapter (role `:github-action-adapter` per
[`kotoba-lang/loop-ux-kaizen`](https://github.com/kotoba-lang/loop-ux-kaizen)'s
`resources/repository-rules.edn` taxonomy) for
[`kotoba-lang/loop-system-dynamics`](https://github.com/kotoba-lang/loop-system-dynamics).

## Why this exists

`loop-system-dynamics`'s own README carried "an `action-loop-system-
dynamics` (GitHub Action adapter) ... once a resident CI schedule is
wanted" as a documented, not-yet-built "Next" item since its first cycle.
Per `repository-rules.edn`:

```edn
{:prefix "action-"
 :role :github-action-adapter
 :must [:expose-action-yml :pin-external-revisions :emit-check-result]
 :must-not [:own-domain-contract :hide-provider-neutral-core]
 :examples ["action-ux-kaizen"]}
```

This is the first real instance of the `action-*` role anywhere in
`kotoba-lang` -- even the taxonomy's own named example (`action-ux-kaizen`)
does not exist as a repo yet.

## Use

```yaml
- uses: kotoba-lang/action-loop-system-dynamics@main
  with:
    cycle: bin/run.cljs
```

See [`action.yml`](action.yml) for every input (which cycle to run, extra
classpath entries a specific cycle needs, and the pinned revisions this
action checks out `loop-system-dynamics`/`kotoba-lang/dynamics` at).
Creating/using this action does **not** itself turn on any resident
schedule anywhere -- a consuming repo's own workflow (`on: schedule: ...`)
opts in explicitly.

## What this action deliberately does NOT do

- Does not reimplement `observe`/`evaluate`/`decide`/`act` -- it checks out
  `loop-system-dynamics` at a pinned commit and runs its own real `bin/`
  entry point unmodified. `loop-system-dynamics` stays runnable identically
  outside GitHub Actions.
- Does not maintain a second copy of which sibling checkouts each cycle
  needs -- see `loop-system-dynamics`'s own README for that; `classpath-
  extra` is how a caller states it explicitly per invocation.

## License

MIT.

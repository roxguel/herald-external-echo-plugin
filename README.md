# Herald External Echo Plugin

Minimal plugin for validating `InstallPlugin(gitUrl)` without restarting Herald.

## Publish and test

1. Create a new GitHub repository containing these files at its root.
2. Commit and push it.
3. In Herald Settings > Plugins, install the repository URL.
4. Review the manifest and enable the plugin.
5. The server log must contain `[external.echo] initialized`.
6. Disable it and verify `[external.echo] destroyed` appears.

This plugin intentionally only logs lifecycle events. It requests no permissions
and has no network, filesystem, or event-bus behavior of its own.

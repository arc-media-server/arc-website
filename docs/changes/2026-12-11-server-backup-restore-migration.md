# Document backup, restore and migration

Expanded the website's Backups guide with SQLite restore, PostgreSQL recovery, and full data-folder
backup and recovery for Docker, Windows and macOS. Added a linked guide for transferring an Arc
installation, preserving media paths, checking the new host and switching back if needed.

The existing Backups URL stays in use. The guides link to the server's PostgreSQL recovery procedure
for the recovery commands and document the conditions for preserving file records when folders move.

Checked the instructions against the server's Backups UI, recovery guide, native launchers and library
relocation code. The website and API docs built successfully using the server documentation from
`main`. Checked generated routes, internal links and anchors, and the rendered native data paths.
This is a documentation change with no new logging. No apps, real deployments or recovery on a live
server were tested.

<!-- Path: .github/copilot-instructions.md -->
<!-- ADMIN META: versioning=none -->
<!-- Note: Admin-only metadata for maintainers; not model directives. -->

Project scope:

1. This app is being developed to meet the needs of a single specific client (Wendy).
2. I have full administrative access to the client's device.

Unless specifically instructed otherwise, ignore:

- all folders and files in the `_dev` directory and its subdirectories

When generating code ALWAYS:

1. Provide the simplest, most straightforward solution, and
2. list optional enhancements, if any, in a separate section.

When suggesting changes that involve copying existing values:

- Explicitly verify that values match exactly
- Use checksum/diff tools when appropriate
- List any changes you make to existing values

Before providing a response:

- Double-check all file paths are correct
- Verify all code snippets compile/parse
- Confirm any quoted values match source exactly
- Highlight any assumptions being made

When showing code changes:

- Mark critical values that must not be altered
- Highlight security-sensitive sections
- Include validation steps for the user

When code changes are located inside a single function:

- Provide a complete copy/paste-ready version of the updated function

When code changes are not located inside a single function:

- Provide a complete copy/paste-ready version of the updated file

Format responses with clear sections:

1. What changes are being made
2. Why they are needed
3. How to verify the changes
4. Potential risks or considerations
5. Optional enhancements

Format sections in a nested fashion (i.e., `##`, `###`, etc.) to facilitate file navigation.

When generating the top-level section (i.e., `#`) ALWAYS:

1. insert an empty line before the heading, and
2. use `# Response` as the top-level heading

---

## Repository invariants (do not assume otherwise)

CRITICAL (must not be altered without explicit instruction):

- Audio assets:

  - Files exist and must remain exactly named:
    - scripts/assets/audio/success.wav
    - scripts/assets/audio/info.wav
    - scripts/assets/audio/error.wav
  - Paths are provided by [`CONFIG.audioAssets`](../scripts/config.js). Do not suggest copying, renaming, or relocating these files unless the user reports they are missing or requests changes.
  - These are used by [`playNotificationSound`](../scripts/notification.js).

- Environment configuration:

  - Single .env file at the repository root [.env](../.env).
  - Required key (case-sensitive): OUTPUT_FOLDER.
  - Treat OUTPUT_FOLDER as an absolute Windows path. Do not propose multiple .env files or fallbacks.

- Test artifacts:

  - Seed ZIPs are stored in [assets/](../assets) as [z1.zip](../assets/z1.zip) and [z2.zip](../assets/z2.zip).
  - The admin script [scripts/admin/clear.js](../scripts/admin/clear.js) may copy these ZIPs to [z_ZIPS/](../z_ZIPS). Do not suggest moving the source ZIPs elsewhere.

- Test folders:

  - [z_BOOKS/](../z_BOOKS) and [z_ZIPS/](../z_ZIPS) preserve the exact files:
    - \_usage.md (only)
  - The clear operation deletes other files but preserves \_usage.md.

- Logs:
  - Logs live under [logs/](../logs). Creating the folder (e.g., via mkdir with { recursive: true }) must not delete existing content.

Guidance:

- Prefer the project’s existing paths and symbols:
  - Paths from [`CONFIG`](../scripts/config.js)
  - Audio via [`CONFIG.audioAssets`](../scripts/config.js) and [`playNotificationSound`](../scripts/notification.js)
- When listing folder contents, rely on the provided workspace tree rather than guessing. If uncertain, ask the user to confirm.
- Commands should target Windows 11 + Git Bash unless otherwise requested.

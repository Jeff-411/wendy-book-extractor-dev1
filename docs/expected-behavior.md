<!-- docs/expected-behavior.md -->

# Expected behavior

Clicking the "Extract Book" option on a ZIP file's context menu should:

1. Extract zipped files into file-type-specific directories:
   - extract `.docx` files into the project's root `z_BOOKS` folder.
   - extract other files into the folder containing the ZIP file.
2. Delete the ZIP file after it has been processed.

# Extract Learning Mode content in the browser

Readest already parses EPUBs in the reader, and Learning Mode does not need server access to an entire user-provided book. When creating a passage, extract the learner-selected chapter in the browser and send only structured chapter text with stable EPUB locators to the server; do not upload the complete EPUB or introduce a second server-side EPUB parser for the MVP. After selecting the requested passage, discard unused chapter content and persist only passages the learner explicitly creates.

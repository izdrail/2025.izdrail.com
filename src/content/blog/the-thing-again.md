---
title: "The thing again"
description: "A Monday-morning satire about a hidden device check in Claude Desktop, a hosts file and a coaster."
pubDate: 2026-12-28
---

This column is satire. The people at the desk are made up. The file is real.

Arthur signed in at twenty past nine and then remembered, about thirty seconds later, what the laptop was doing. Not the fan, which had started. The other thing.

He knew the list because the researchers at LiteLoaderCC had taken the file apart in Christmas week and published it: the BIOS settings, the edits to the hosts file he had made in 2014 to stop a game updating itself, the ports that were open, the sessions, the user names, and the tools he had loaded, including the ones people install to watch a program that is watching them.

None of it appeared on the screen. The screen showed a grey cityscape and the time. Somewhere under the window, an 8,291-byte description of the machine was being assembled and sent, and the machine did not ask him whether it was accurate, because it did not need to.

He tried to work out whether he would pass. He could account for the hosts file. He could not account for the ports, which had been open since a printer he no longer owned. There was a debugger in a folder from a weekend when he had meant to fix something and had made tea instead.

"Beatrice," he said, "what do you know about my BIOS?"

She came in with two mugs and put one on the coaster, which was the only part of the desk he had ever organised. "Is it doing the thing again?"

"It's doing the thing again."

"Didn't they switch it off?"

"On the twenty-seventh."

"Then it's off."

Arthur nodded and kept his hand where it was, on the trackpad. The fan wound down over the next minute, in stages, like someone deciding not to say something. Beatrice took her mug back out to the kitchen. The cityscape stayed where it was. The smudge on the bezel stayed where it was. Arthur sat and waited to be described again.

### The facts behind the jokes

- The file is `resources/umber-finch.bin` in Claude Desktop for Windows: 191,337 bytes in build 19.39161.4, 255,597 in build 20.3155.1. About thirty seconds after sign-in the client posts to `/api/organizations/{org}/device_check_token`, and the reply carries a 64-character challenge, a list of 26 requested checks and a 670-byte grant whose first 32 bytes are an AES-256-GCM key.
- That key decrypts one block of the file into an 814-byte descriptor and a 61,712-byte WebAssembly program. Run in an offline harness, it made 153 native queries and built a 136-field, 8,291-byte report: hardware identifiers, TPM and Secure Boot status, proxy settings, hosts-file edits, listening ports, sessions, user names, and loaded tools including Frida, MinHook and Sandboxie.
- The researchers say server-side flags, sign-in type, enterprise policy and geography decide whether it fires, and that it never touched chat histories. [Their record](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/main/README.en.md) and [Chip Dispatch](https://chipdispatch.com/articles/153-native-system-queries-anthropic-pulls-hidden-claude-desktop-device-check) reported it. Anthropic engineer Addy Osmani said on 27 December that it was a limited anti-abuse test aimed at account farms and unauthorised resellers, and that it is switched off.

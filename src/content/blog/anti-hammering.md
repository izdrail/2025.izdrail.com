---
title: "Anti-hammering"
description: "A billion Windows 11 devices trust a four-digit PIN because the TPM refuses to let anyone guess too much. A Raspberry Pi Pico has resigned from that arrangement."
pubDate: 2026-11-30
---

There are more than one billion devices running Windows 11, and for most of them the front door key is a PIN as short as four digits. This is considered acceptable because behind the front door stands the TPM's anti-hammering protection, a feature with the name of a council recycling initiative, whose entire job is to make sure nobody simply tries every number. That was, at any rate, the arrangement.

Researchers at Technische Universität Berlin have now published a paper titled "Hello Again: Exploiting Replay Protected Monotonic Counters to Brute-Force Windows Hello PINs" at ACM CCS 2026, and the arrangement has not survived. The team built an interposer board around a Raspberry Pi Pico 2 W, a microcontroller that retails for slightly less than a takeaway lunch, and wired it between the motherboard and its SPI flash chip. Every time the machine reboots, the little board quietly rolls the PIN failure counter back, like a doorman resetting the "days since last incident" sign.

The mathematics are bracing. The Windows lock screen permits five guesses per boot, which with the counter perpetually reset works out to about 4.14 tries a minute. A four-digit PIN that anti-hammering had stretched to a worst case of 69 days now falls in at most 40 hours. In the live demonstration the researchers began at 1000, walked up the number line, and found the correct PIN after 236 tries, a net 57 minutes. That is roughly the length of a quarterly review, except that something gets done.

BitLocker owners may wish to look away. The worst case for a default six-digit BitLocker PIN has fallen from 19 years to 20 days, which is a dramatic revision of anyone's retirement plans for that disk. The Hello attack leaned on a flaw in AMD's processor firmware, while the BitLocker attack used a flaw in Winbond-made flash sitting on an Intel machine. The flaws, like the blame, are distributed.

Intel, to its credit, responded with the serenity of a company holding an empty parcel. The research, it said, "did not demonstrate a vulnerability in an Intel component", and customers should contact their system manufacturer, a phrase which translates loosely as "anyone else". AMD, for its part, has confirmed the firmware flaw and promises fixes for most affected chips between November and February 2027, a window described by calendar enthusiasts as "the future".

The researchers' own advice is admirably modest: add at least two digits to your Windows Hello and BitLocker PINs, which pushes the brute-force time back up from days to months or years. Their code is public on GitHub, should you wish to test your own doorman. The industry's guidance, in short, is that users should choose a longer number while the industry chooses a later date.

*This article is satire. The research, the numbers and the corporate statements are real; the interpretation is served with a raised eyebrow. Any resemblance to your four-digit PIN is your own lookout.*

## The facts behind the jokes

- The paper is "Hello Again: Exploiting Replay Protected Monotonic Counters to Brute-Force Windows Hello PINs", by Christian Werling, Matti Finder, Hans Niklas Jacob, Julian Prein, Niclas Kühnapfel and Jean-Pierre Seifert of Technische Universität Berlin, published at ACM CCS 2026 on 14 November 2026. Code: github.com/mattifinder/rpmc_attacks.
- Windows Hello is the primary authentication on over one billion Windows 11 devices, with PINs as short as four digits; short PINs are viable only because of the TPM's anti-hammering rate limiting (ACM CCS 2026 abstract).
- The interposer uses a Raspberry Pi Pico 2 W between the motherboard and the SPI flash chip and rolls back the PIN failure counter on every reboot. With five lock-screen guesses per boot it sustains about 4.14 tries a minute; a four-digit PIN's worst case drops from 69 days to 40 hours, and the demo found the correct PIN after 236 tries in a net 57 minutes (ITmedia, 30 November 2026).
- For a default six-digit BitLocker PIN the worst case drops from 19 years to 20 days (The Hacker News).
- The Hello attack used a flaw in AMD processor firmware; the BitLocker attack used a flaw in Winbond-made flash on an Intel machine. AMD confirmed the flaw and plans fixes for most chips between November and February 2027. Intel's advisory (INTEL-2026-11-16-001) says the research demonstrated no Intel vulnerability and requires physical access plus a vulnerable third-party SPI flash device.
- The researchers advise adding at least two digits to Windows Hello and BitLocker PINs.

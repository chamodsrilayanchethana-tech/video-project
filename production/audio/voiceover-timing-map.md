# Voice-over timing map — Cockroach Fear

## Source and confidence
The project records the original narration as a 66.76-second mono PCM WAV at 24 kHz / 16-bit. The original WAV is the timing master and must remain un-stretched and un-pitch-shifted. The audio bytes are not currently present in the connected repository tree, so the render cannot yet be truthfully described as containing the original narration until the WAV is restored to `my-video/public/cockroach-fear/voice.wav`.

The existing SRT provides phrase-level windows. Earlier silence detection recorded pauses near 3.18, 5.63, 9.27, 14.37, 22.03, 28.60, 35.84, 43.97, 49.71, 52.06, 59.12, 61.43 and 63.25 seconds. These are useful edit points, not word-level forced alignment. Do not claim exact word synchronization.

| Scene | Audio in | Audio out | Spoken content | Visual action | Caption timing |
|---|---:|---:|---|---|---|
| 1 | 0.25 | 3.18 | Why are so many people afraid of cockroaches? | Establish kitchen, stickman and roach | Existing SRT window |
| 2 | 3.84 | 5.63 | It’s not only because they look creepy. | Roach insert to character reaction | Existing SRT window |
| 3 | 6.30 | 9.27 | Cockroaches move quickly, suddenly, and unpredictably. | Fast floor-level tracking | Existing SRT window |
| 4 | 9.76 | 14.36 | Your brain is designed to notice fast movements because they could signal danger. | Neural movement-detection metaphor | Existing SRT window |
| 5 | 14.86 | 22.03 | Their long legs, twitching antennae, and ability to appear from dark places can trigger a powerful disgust response. | Macro feature inserts and shadow reveal | Existing SRT window |
| 6 | 22.59 | 28.60 | This reaction may have developed because insects and dirty environments were sometimes linked to disease and contamination. | Clean, non-graphic environment metaphor | Existing SRT window |
| 7 | 29.09 | 35.84 | But fear is not always instinctive. Many people learn it by watching parents, friends, or other people panic around cockroaches. | Observational two-shot / learned reaction | Existing SRT window |
| 8 | 36.37 | 43.97 | One unexpected fact is that cockroaches are not trying to attack you. | Roach turns away; calm framing | Existing SRT window |
| 9 | 44.33 | 49.71 | When they run toward you, they are usually searching for darkness or trying to escape. | Roach tracks toward dark doorway | Existing SRT window |
| 10 | 50.07 | 59.12 | For some people, the fear becomes so intense that it turns into a phobia called katsaridaphobia. | Calm push-in and term reveal | Existing SRT window |
| 11 | 59.91 | 66.44 | So the next time you see a cockroach, your brain may not be saying, “That insect is dangerous.” It may simply be saying, “That thing moved fast, came from the dark, and I don’t know where it went.” | Return to opening scene and pull back | Existing SRT window |

## Synchronization rules
- Keep the WAV at its native duration and sample rate; resample only during final mux if required by the export pipeline.
- Use the SRT text verbatim. Do not silently rewrite punctuation, wording or sentence order.
- Phrase windows are approximate. Before final delivery, run word-level alignment against the actual WAV and inspect the start/end of each phrase.
- Preserve pauses and the complete audio tail to 66.76 s. No scene cut may trim the first or last syllable.
- Until the WAV is restored and muxed, the output is a silent picture/animatic render, not a finished narrated master.
# Story design notes — contains the solution

Author reference only. The game is self-guided: one of the players can read each unlocked story sheet aloud. The app reveals the ending after the culprit choice is locked. These notes are not part of play.

## Premise and motive

The victim is Professor Adrian Vale, the neurology department chair. Blackwater House is an isolated retreat venue with a garden records shed. All six guests are neurologists at the same department, attending the Blackwater Neurology Retreat. A commercial neurological outcomes research-and-teaching partnership is under independent review. Vale has assembled all six colleagues because they each have responsibilities or claims tied to it.

Dr. Silver knowingly falsified pilot-study records to secure a grant milestone. Exposure would end the deal and his career. He kills Vale after an early-morning confrontation, then tries and fails to retrieve the review from the shed safe. He takes Vale’s phone to suppress their history of contact and conceals it in the shed. The neurological evidence links the assailant’s functional problems to Silver’s confirmed diagnosis; illness is neither the motive nor a suggestion that people with that diagnosis are violent.

This is a fictional narrative added to the existing clinical puzzle. The physical clues support a game inference, not a forensic rule that neck marks, footprints, scratch patterns, speech, or an unlabelled prescription can uniquely prove a diagnosis or guilt. The post-lock ending supplies documentary corroboration and the motive; players are not expected to solve the fraud from a hidden document.

## Timeline

- Before the retreat: Silver’s grant deception; disputed licensing, protocol amendments, staffing promises and bursary transfers; four saved early-morning voicemails on different dates. Keep their exact timestamps as heard in the existing recording.
- Previous evening: six neurologists arrive. Vale announces the review will be circulated after breakfast. A severe storm washes out the only vehicle road. The guests move their cars and close the gates. No facility staff stay overnight; the six guests and Vale are the only people on the property.
- Before dawn: rain eases. Silver confronts and kills Vale, takes his phone and key, crosses to the records shed, fails at the safe, drops the key and conceals the phone. The bottle ends up near the drain; the scene alone does not establish how or who left it.
- Morning: the retreat members notice Vale through the study doorway and call the detective. They wait outside as instructed. The detective arrives on foot across the flooded approach and is the first to enter the study. Responding officers photograph the scene and tracks afterward.
- Later that day: emergency access permits removal of the body; the preliminary examination report arrives while detectives continue the scene investigation. The story does not require a completed autopsy within minutes or an ambulance driving through the overnight flood.
- Investigation: examiner’s report → sheltered muddy path → shed safe and dropped key → recovered phone and dated voicemails → damaged prednisone bottle → suspect records → diagnosis assignment → culprit choice.
- After lock: the review’s underlying records corroborate Silver’s deception. Read the ending.

## Guest stakes

| Guest | Connection to Vale | What they stand to lose |
| --- | --- | --- |
| Silver | Consultant neurologist / research lead | Funding and career; concealed fraud is the actual motive |
| Emerald | Consultant neurologist / clinical governance signatory | Reputation for amendments she says she did not approve |
| Charcoal | Consultant neurologist / creator of examination and localisation recordings | Ownership and credit for licensed material |
| Burgundy | Consultant neurologist / postgraduate training lead | His trainees being scapegoated for the records |
| Navy | Consultant neurologist / service coordinator | Promised time, pay and a permanent role |
| Rust | Academic neurologist / training bursary representative | Donor trust and funds promised for training |

The motives are contextual red herrings. Do not invent extra weakness, handedness, dosing, symptom progression or guilty behaviour in an improvised interview. Keep the clinical answer matrix unchanged.

## Self-guided reading and printing

Story mode is optional and defaults to Off. The switch beside Debug mode shows or hides the entire story layer without changing medical requirements. With Story mode On, the five numbered culprit chapters appear before their matching clues. Any player can read a sheet aloud; no facilitator is needed. “Inspect the evidence” marks that sheet read on the device. Players can reopen it from the clue page. Reading does not award answers or skip requirements. Existing completed clues do not become locked again.

The suspect briefing appears before the first suspect task. Guest backstories appear beside their names throughout the suspect section and under each diagnosis selector. These contain no diagnosis key.

The app and printable HTML are generated from the Markdown files in this directory. Edit the Markdown, run `npm run build:story`, and commit the source and generated files. `npm run build:pages` regenerates the browser content automatically. Run `python scripts/export-story-pdf.py` with Python Playwright and Chromium installed to refresh the PDF. For a dependency-free alternative, open `story-print.html` and use the browser’s Print / Save as PDF command.

Print `Player_Story_Packet.pdf` or `story-print.html` for players. They include the five clue chapters, suspect briefing and guest files; the ending and these author notes are excluded. Players can print an individual chapter as it opens, or use the packet and read only the chapter matching their current clue. The app supplies every transition and reveals the ending automatically.

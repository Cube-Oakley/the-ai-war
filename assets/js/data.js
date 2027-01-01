/* ============================================================
   THE AI WAR — dataset
   One object per entry. Edit freely; the UI reads this at load.
   stance: -100 (closed / concentrated) … +100 (open / distributed)
   actions are newest-first; `src` indexes into the entity's sources.
   The optional previous field records the last review before a score change.
   Log every move in scoreChanges. Keep earlier entries and source indices.
   Each entry's `updated` is the day that score and writeup were last judged.
   The dataset `updated` is the newest of those dates. Do not refresh a card
   you did not reopen. Action dates are when the thing happened.
   Politicians: `featured: true` stays on the front page. `featured: false`
   is on the full politician chart (index.html?view=politicians) and still
   turns up in front-page search. Use featured for household names only.
   ============================================================ */
window.AI_WAR = {
  updated: "2026-12-31",
  // Keep older headlines for changes.html. Use src to distinguish same-day actions.
  highlights: [
    { date: "2026-12-31", title: "US lab River AI releases the weights of River-1-Base, a 2.66-trillion-parameter model", ids: ["river-ai", "igor-babuschkin"] },
    { date: "2026-12-31", title: "SpaceX opens a limited Grok 5 beta and pledges support for machine learning research", ids: ["xai", "elon-musk"], src: 6 },
    { date: "2026-12-31", title: "CBS explains how the chip bill would limit exports and remote access to computing power", ids: ["cbs", "donald-trump", "nvidia"] },
    { date: "2026-12-30", title: "Ant Group releases LLaDA3.0-Air-Preview for text and images under the MIT licence", ids: ["ant-group"] },
    { date: "2026-12-29", title: "Telegram switches its offline speech models and software to Apache 2.0", ids: ["telegram"] },
    { date: "2026-12-29", title: "Axios examines how Anthropic tested for resold Claude accounts on users’ computers", ids: ["axios", "anthropic"] },
    { date: "2026-12-29", title: "OpenBMB publishes MiniCPM-o 5.5 weights under Apache 2.0", ids: ["openbmb"] },
    { date: "2026-12-29", title: "Musk says the Grok 4.8 beta stays with SpaceX, Tesla and trusted partners", ids: ["elon-musk", "xai"] },
    { date: "2026-12-28", title: "Sand AI posts MAGI-2 weights, with commercial use held behind a separate licence", ids: ["sand-ai"] },
    { date: "2026-12-28", title: "Ant Group publishes LLaDA3.0-Live weights for a local speech model", ids: ["ant-group"], src: 5 },
    { date: "2026-12-28", title: "Ant Group publishes Duo 1.2 weights under a licence that excludes the United States", ids: ["ant-group"], src: 3 },
    { date: "2026-12-28", title: "Moonshot opens the Kimi K3.2 Flash API while the weights stay unpublished", ids: ["moonshot"] },
    { date: "2026-12-27", title: "Trump says he will not sign the chip export bill and will let it become law", ids: ["donald-trump"] },
    { date: "2026-12-27", title: "Google limits Gemini’s help with breaking widely used cryptography", ids: ["google-deepmind"] },
    { date: "2026-12-27", title: "Sanders says Congress should pause advanced AI and ban superintelligence", ids: ["bernie-sanders"] },
    { date: "2026-12-27", title: "Hinton calls for pre-release testing and a ban on open weights for newer, more powerful models", ids: ["geoffrey-hinton"] },
    { date: "2026-12-26", title: "Magnitude improves local model support for AMD computers", ids: ["magnitude"] },
    { date: "2026-12-25", title: "Ant Group shows how to run Ling-3.3-flash under an MIT licence", ids: ["ant-group"] },
    { date: "2026-12-24", title: "Tencent releases full and compressed Hy4.1 flash weights", ids: ["tencent"] },
    { date: "2026-12-24", title: "Trump says he will sign the chip export bill", ids: ["donald-trump"] },
    { date: "2026-12-23", title: "Altman proposes a federal agency with power to set limits on advanced AI", ids: ["sam-altman", "openai"] },
    { date: "2026-12-23", title: "GLM-5.4 is downloadable, with a review for large commercial providers", ids: ["zhipu"] },
    { date: "2026-12-23", title: "Semafor reports a coalition forming against US download checks", ids: ["open-intelligence-foundation", "clement-delangue", "mozilla", "josh-gottheimer", "john-moolenaar"] },
    { date: "2026-12-23", title: "Cohere and Aleph Alpha merge around a promise of local control", ids: ["cohere", "aidan-gomez"] },
    { date: "2026-12-23", title: "A CMU group keeps its model public but excludes Anthropic from the new licence", ids: ["chenyan-xiong"] },
    { date: "2026-12-23", title: "Blumenthal urges four AI companies to protect whistleblowers", ids: ["richard-blumenthal"] },
    { date: "2026-12-23", title: "Four states pursue independent checks on high-risk AI releases in court", ids: ["peter-neronha", "raul-torrez", "russell-coleman", "john-formella"] },
    { date: "2026-12-22", title: "Kimi K3.2 Flash reaches the apps with downloads promised later", ids: ["moonshot"] },
    { date: "2026-12-22", title: "Axios examines which work continued during Anthropic’s slowdown", ids: ["axios", "anthropic", "dario-amodei"] },
    { date: "2026-12-22", title: "Scott Kupor backs open weights as a check on concentrated power", ids: ["scott-kupor"] },
    { date: "2026-12-21", title: "Claude Opus 5.6 sends some research requests to an older model", ids: ["anthropic", "sam-mccandlish", "dario-amodei"], src: 8 },
    { date: "2026-12-21", title: "OpenAI offers selected partners access to GPT-Ada through Voyager", ids: ["openai", "sam-altman"] },
    { date: "2026-12-21", title: "Reflection invites applications for Beam 2.0 Base weights", ids: ["reflection"] },
    { date: "2026-12-21", title: "House passes chip export bill targeting unauthorised copying of private models", ids: ["brian-mast", "gregory-meeks", "bill-huizenga", "tom-cotton", "jim-banks", "andy-kim"] },
    { date: "2026-12-21", title: "Jacob Robinson argues that publishing model weights is protected speech", ids: ["jacob-robinson", "peter-neronha", "raul-torrez"] },
    { date: "2026-12-21", title: "Delangue challenges Warren’s call for scrutiny of the Nvidia deal", ids: ["clement-delangue", "elizabeth-warren", "hugging-face", "nvidia"] },
    { date: "2026-12-21", title: "Mistral offers its new Voxtral audio previews through hosted services", ids: ["mistral"] },
    { date: "2026-12-20", title: "Four senators seek antitrust review of Nvidia’s planned Hugging Face purchase", ids: ["maria-cantwell", "elizabeth-warren", "chuck-schumer", "adam-schiff", "nvidia", "hugging-face"] },
    { date: "2026-12-20", title: "Nvidia and Musk join the debate over limits on AI research", ids: ["nvidia", "elon-musk", "jensen-huang", "clement-delangue"], src: 5 },
    { date: "2026-12-19", title: "Researchers say they cancelled Claude after Anthropic announced limits", ids: ["chenyan-xiong", "nathan-lambert"] },
    { date: "2026-12-18", title: "Meta releases Muse Glimmer 1.5 for single-GPU computers", ids: ["meta", "mark-zuckerberg"] },
    { date: "2026-12-18", title: "Andrew Ng explains why he joined the petition against TRACE download checks", ids: ["andrew-ng", "open-intelligence-foundation", "jeff-dean", "yann-lecun", "clement-delangue"] },
    { date: "2026-12-17", title: "Stuart Russell calls for AI developers to provide safety evidence to get a licence", ids: ["stuart-russell"] },
    { date: "2026-12-16", title: "Jeffries releases an AI Bill of Rights that calls for review before frontier models ship", ids: ["hakeem-jeffries", "josh-gottheimer"] },
    { date: "2026-12-16", title: "Trahan releases a stronger FRONTIER draft with power to suspend a model", ids: ["lori-trahan"] },
    { date: "2026-12-16", title: "Perplexity publishes Hydra 1 Flash and the software that lets copies of the model work together", ids: ["perplexity"] },
    { date: "2026-12-15", title: "Nvidia releases Nemotron 3.5 Decision for routing tasks between models and tools", ids: ["nvidia"] },
    { date: "2026-12-15", title: "Ai2 limits its Olmo preview to approved researchers", ids: ["allen-ai"] },
    { date: "2026-12-14", title: "DeepSeek releases updated V4.1 Flash weights under the MIT licence", ids: ["deepseek"] },
    { date: "2026-12-14", title: "Banks and Kim exclude open weights from the powers in their frontier oversight bill", ids: ["jim-banks", "andy-kim"] },
    { date: "2026-12-11", title: "Thinking Machines publishes the base model behind Inkling 2 Mini", ids: ["thinking-machines"] },
    { date: "2026-12-11", title: "Newsom orders California to prepare an emergency AI shutoff and study limits on self-improvement", ids: ["gavin-newsom"] },
    { date: "2026-12-10", title: "Cotton introduces a bill to help US organisations adopt American open models", ids: ["tom-cotton"] },
    { date: "2026-12-10", title: "Huang proposes that Nvidia retain ownership of Vera Rubin systems at regional cloud providers", ids: ["jensen-huang", "nvidia", "techcrunch"] },
    { date: "2026-12-09", title: "The TRACE Act would require identity checks for downloads of covered AI models", ids: ["josh-gottheimer", "john-moolenaar"] },
    { date: "2026-12-09", title: "Trahan introduces H.R. 11312 on liability for modifications to open models", ids: ["lori-trahan"] },
    { date: "2026-12-08", title: "Microsoft seeks power for the government to delay dangerous frontier releases", ids: ["microsoft"] },
    { date: "2026-12-07", title: "Cohere releases two speech recognition models for local use", ids: ["cohere", "aidan-gomez"] },
    { date: "2026-12-07", title: "California lawmakers introduce the ASSURE Act", ids: ["rebecca-bauer-kahan", "josh-becker", "robert-rivas", "steve-padilla"] },
    { date: "2026-12-07", title: "CBS links Nvidia’s 2020 Mellanox agreement to later Chinese access to computing power", ids: ["cbs", "techcrunch", "new-republic", "nvidia", "jensen-huang"] },
    { date: "2026-12-04", title: "Alibaba publishes Qwen4-35B-A3B under Apache 2.0", ids: ["alibaba"] },
    { date: "2026-12-01", title: "Amazon releases Ergo, a 1.1-trillion-parameter model developers can host themselves", ids: ["amazon"] },
    { date: "2026-12-01", title: "Google releases CellGemma under Apache 2.0", ids: ["google-deepmind", "sundar-pichai"] },
    { date: "2026-11-30", title: "Ai2 releases five Olmicro models with training data, code and intermediate weights", ids: ["allen-ai"] },
    { date: "2026-11-30", title: "Amodei calls for government power to stop frontier training and releases", ids: ["dario-amodei", "anthropic"] },
    { date: "2026-11-23", title: "Nvidia reinstates Jensen Huang after Trump intervenes", ids: ["jensen-huang", "donald-trump", "nvidia"] },
    { date: "2026-11-20", title: "Thinking Machines releases Inkling 2 Mini for local use", ids: ["thinking-machines"] },
    { date: "2026-11-16", title: "Alibaba launches Qwen4-Max through its hosted service", ids: ["alibaba"] },
    { date: "2026-11-12", title: "Thinking Machines publishes Inkling 2 Small weights a week after launching on Tinker", ids: ["thinking-machines"] },
    { date: "2026-10-29", title: "Mistral releases the weights of Large 4 after three weeks of hosted access", ids: ["mistral"] },
    { date: "2026-10-24", title: "Moonshot announces Kimi K3.1 Pro with a later date for downloads", ids: ["moonshot"] },
    { date: "2026-10-16", title: "Reflection publishes Beam 1.0 under Apache 2.0", ids: ["reflection"] },
    { date: "2026-10-15", title: "Meta releases Muse Spark Open and Apple demonstrates how to run it on Macs", ids: ["meta", "mark-zuckerberg", "apple"] },
    { date: "2026-10-06", title: "Mistral opens a Large 4 API preview and promises weights by the end of October", ids: ["mistral"] },
    { date: "2026-09-24", title: "Casar introduces a House bill to ban artificial superintelligence", ids: ["greg-casar", "bernie-sanders"] },
    { date: "2026-09-23", title: "Bengio urges the UN Security Council to back licensing for frontier AI", ids: ["yoshua-bengio"] },
    { date: "2026-09-18", title: "Hinton and Russell call for independent evaluators inside AI labs", ids: ["geoffrey-hinton", "stuart-russell"] },
    { date: "2026-09-03", title: "Nvidia agrees to buy Hugging Face and promises to preserve hardware choice", ids: ["jensen-huang", "nvidia", "hugging-face", "clement-delangue"] },
    { date: "2026-08-11", title: "Babuschkin explains how River plans to publish weights and sell training services", ids: ["river-ai", "igor-babuschkin", "nvidia", "ycombinator"] },
    { date: "2026-08-04", title: "The US voluntary frontier review framework leaves open models outside its scope", ids: ["donald-trump"] },
    { date: "2026-07-27", title: "Moonshot publishes Kimi K3 weights", ids: ["moonshot"] },
    { date: "2026-07-27", title: "Anthropic opposes a blanket ban on open weights and backs mandatory testing", ids: ["anthropic", "dario-amodei"] },
    { date: "2026-07-24", title: "Nvidia and Microsoft launch an industry letter defending open weights", ids: ["nvidia-open-letter", "nvidia", "jensen-huang", "microsoft", "mozilla"] },
    { date: "2026-06-30", title: "Commerce lifts the restriction on access to Claude Fable 5", ids: ["donald-trump", "howard-lutnick", "anthropic"] },
    { date: "2026-06-12", title: "US export restrictions prompt Anthropic to take Fable 5 and Mythos 5 offline", ids: ["donald-trump", "howard-lutnick", "anthropic"] },
    { date: "2026-06-10", title: "Igor Babuschkin introduces River AI and its model training service", ids: ["igor-babuschkin", "river-ai"] },
    { date: "2026-05-20", title: "Cohere releases Command A+ weights under Apache 2.0", ids: ["cohere"] },
    { date: "2026-04-24", title: "DeepSeek launches V4-Pro and V4-Flash", ids: ["deepseek"] },
    { date: "2025-11-20", title: "Ai2 publishes Olmo 3 with training data, code and intermediate weights", ids: ["allen-ai"] },
    { date: "2025-09-29", title: "Newsom signs California’s frontier AI transparency law", ids: ["gavin-newsom", "scott-wiener"] },
    { date: "2025-08-23", title: "Musk announces Grok 2.5 weights and estimates six months until Grok 3", ids: ["elon-musk", "xai"] },
    { date: "2025-08-05", title: "OpenAI releases both gpt-oss models for download", ids: ["openai", "sam-altman"] },
    { date: "2025-03-12", title: "Google launches Gemma 3 with downloadable weights", ids: ["google-deepmind"] },
    { date: "2025-01-15", title: "OpenAI announces funding for four Axios local newsrooms", ids: ["axios", "openai"] },
    { date: "2024-07-23", title: "Zuckerberg makes the case for open AI in a public letter", ids: ["mark-zuckerberg", "meta"] },
    { date: "2024-03-17", title: "xAI releases Grok-1 weights under Apache 2.0", ids: ["xai", "elon-musk"] },
    { date: "2023-12-06", title: "Apple publishes MLX for researchers running models on Macs", ids: ["apple"] },
    { date: "2023-05-01", title: "Hinton leaves Google to speak publicly about AI risk", ids: ["geoffrey-hinton"] },
    { date: "2023-03-22", title: "The Future of Life Institute calls for a six-month pause on training systems more powerful than GPT-4", ids: ["fli", "elon-musk", "yoshua-bengio"] },
  ],

  // Dated score changes, kept when later reviews replace a card’s previous field.
  // The December 17–29 entries are reconstructed from the published revisions.
  scoreChanges: [
    { date: "2026-12-31", id: "geoffrey-hinton", from: -62, to: -86, src: 4, note: "ABC’s full transcript added a crucial detail. Hinton also called for a ban on open weights for newer, more powerful models." },
    { date: "2026-12-31", id: "stuart-russell", from: -50, to: -76, src: 3, note: "The earlier score covered independent inspections. Russell also wants to block releases that fail mandatory safety tests." },
    { date: "2026-12-31", id: "ant-group", from: 82, to: 85, src: 8, note: "The MIT licence on LLaDA3.0-Air-Preview gives developers a second large model they can run and modify independently." },
    { date: "2026-12-31", id: "xai", from: 22, to: 16, src: 6, note: "SpaceX gets credit for backing AI research with Grok 5. Its terms restrict competing uses, beta access is selective and the public weights still stop at Grok 2." },
    { date: "2026-12-31", id: "elon-musk", from: 26, to: 22, src: 12, note: "Musk explicitly backed using Grok 5 to develop other AI systems. His estimate for publishing Grok 3 weights has passed, and Grok 5 remains in limited beta." },
    { date: "2026-12-31", id: "nvidia", from: 92, to: 89, src: 16, note: "Nvidia plans to retain ownership of Vera Rubin systems at regional cloud providers. Its own weights and the two Mistral previews remain downloadable." },
    { date: "2026-12-31", id: "jensen-huang", from: 94, to: 90, src: 9, note: "Huang proposed inspections and end-user disclosure for regional cloud providers. He continues to defend access to downloadable models." },
    { date: "2026-12-31", id: "cbs", from: -52, to: -22, src: 0, note: "The earlier review confused the date of the agreement with the dates of chip purchases. CBS acknowledged that the original sale dates were unknown." },
    { date: "2026-12-31", id: "techcrunch", from: -36, to: -12, src: 3, note: "The earlier review relied on one headline. Wider coverage includes the case against broad restrictions on public weights and Huang’s explanation of his hardware plan." },
    { date: "2026-12-29", id: "google-deepmind", from: 54, to: 50, src: 6, note: "Google put new limits on some Gemini research requests while keeping Gemma downloadable." },
    { date: "2026-12-29", id: "xai", from: 26, to: 22, src: 5, note: "Musk described the Grok 4.8 test as limited to SpaceX, Tesla and trusted partners." },
    { date: "2026-12-29", id: "elon-musk", from: 30, to: 26, src: 6, note: "His latest Grok update described a private test, with no timetable for a wider release." },
    { date: "2026-12-29", id: "geoffrey-hinton", from: -54, to: -62, src: 3, note: "The first review of the ABC interview covered his call for FDA-style testing before release." },
    { date: "2026-12-29", id: "hakeem-jeffries", from: -50, to: -64, src: 1, note: "The AI Bill of Rights he released calls for mandatory review before deploying frontier models." },
    { date: "2026-12-29", id: "lori-trahan", from: -58, to: -66, src: 6, note: "Her revised FRONTIER proposal gives Commerce power to suspend work on a model, including internal use." },
    { date: "2026-12-26", id: "alibaba", from: 86, to: 80, src: 3, note: "Alibaba offered Qwen4-Max as a hosted model and published the smaller Qwen4 weights." },
    { date: "2026-12-26", id: "allen-ai", from: 94, to: 90, src: 2, note: "Ai2 limited its next Olmo preview to approved researchers and restricted publication of results." },
    { date: "2026-12-26", id: "openai", from: -58, to: -65, src: 7, note: "Voyager gives selected partners access to GPT-Ada on projects OpenAI approves." },
    { date: "2026-12-26", id: "anthropic", from: -84, to: -90, src: 8, note: "Claude Opus 5.6 directs some pretraining research requests to an older model." },
    { date: "2026-12-26", id: "sam-altman", from: -55, to: -66, src: 3, note: "He proposed a federal agency to inspect labs and set limits on advanced AI." },
    { date: "2026-12-26", id: "dario-amodei", from: -86, to: -90, src: 4, note: "He called for government power to stop risky frontier training and releases." },
    { date: "2026-12-26", id: "donald-trump", from: 46, to: 34, src: 7, note: "He said he would sign the bill restricting chip exports and unauthorised copying of private models." },
    { date: "2026-12-26", id: "elizabeth-warren", from: -74, to: -76, src: 10, note: "She called for blocking development and release when safety standards are unmet." },
    { date: "2026-12-26", id: "jim-banks", from: -60, to: 6, src: 5, note: "Section 10 of his frontier oversight bill expressly excludes open weights from its new powers." },
    { date: "2026-12-26", id: "tom-cotton", from: -64, to: 14, src: 5, note: "His Open-Source AI Leadership Act would help US developers distribute downloadable models." },
    { date: "2026-12-26", id: "pete-ricketts", from: -50, to: -46, src: 2, note: "The review distinguished controls on chipmaking equipment from a direct ban on model downloads." },
    { date: "2026-12-26", id: "john-kennedy", from: -58, to: -42, src: 4, note: "His emergency control proposal puts the shutdown decision in the hands of a human operator." },
    { date: "2026-12-26", id: "andy-kim", from: -60, to: -18, src: 5, note: "His bill with Banks protects open weights from its new powers while he backs chip controls." },
    { date: "2026-12-26", id: "john-moolenaar", from: -68, to: -70, src: 8, note: "He defended tighter export restrictions in the House after backing TRACE download checks." },
    { date: "2026-12-26", id: "david-mccormick", from: -34, to: -38, src: 2, note: "He cosponsored the Senate package restricting foreign access to advanced chips." },
    { date: "2026-12-26", id: "adam-schiff", from: -56, to: -68, src: 4, note: "His MONITOR proposal would require approval before sharing certain frontier weights." },
    { date: "2026-12-26", id: "chuck-schumer", from: -58, to: -18, src: 2, note: "He questioned whether Nvidia’s purchase of Hugging Face could limit choices for independent developers." },
    { date: "2026-12-26", id: "mark-kelly", from: -56, to: -60, src: 3, note: "His proposal gives federal examiners power to pause specific work at frontier labs." },
    { date: "2026-12-26", id: "michael-bennet", from: -60, to: -68, src: 3, note: "He asked OpenAI to support a regulator with the power to delay releases." },
    { date: "2026-12-26", id: "bill-huizenga", from: 12, to: -10, src: 5, note: "He helped move restrictions on chip exports and copying private models through the House." },
    { date: "2026-12-26", id: "axios", from: -14, to: -4, src: 6, note: "The newsroom examined who could get early access to models before their public release." },
    { date: "2026-12-17", id: "josh-gottheimer", from: -58, to: -70, src: 6, note: "His TRACE Act would make covered platforms collect identifying details before a download." },
    { date: "2026-12-17", id: "john-moolenaar", from: -60, to: -68, src: 9, note: "He cosponsored the TRACE Act’s identity checks on downloads of covered models." },
    { date: "2026-12-17", id: "gavin-newsom", from: -42, to: -62, src: 2, note: "His order told California agencies to prepare for an emergency shutoff and study limits on AI self-improvement." },
  ],

  entities: [

    /* ---------------- COMPANIES ---------------- */

    {
      updated: "2026-12-31", previous: {"updated":"2026-12-26","stance":92},
      id: "nvidia", name: "Nvidia", short: "Nvidia", kind: "company",
      role: "Chipmaker and developer of open models",
      stance: 89, trend: "open", trendNote: "Released three models with partners or on its own while tightening control of some cloud hardware.",
      confidence: "strong", image: "assets/img/nvidia.jpg", mono: "NV",
      summary: "Nvidia released Nemotron 3.5 Decision and helped train two downloadable Mistral models in December. It also backed River AI. On the hardware side, Nvidia plans to keep ownership of the Vera Rubin systems it supplies to regional cloud providers and require them to identify their users.",
      actions: [
        { date: "2026-12-20", title: "Defends open research as Claude restrictions draw criticism", detail: "Nvidia’s AI account questioned limits on AI research and shared an excerpt of Jensen Huang’s March interview about open models. The post did not name Anthropic.", src: [5, 6, 7] },
        { date: "2026-12-20", title: "Senators question its proposed purchase of Hugging Face", detail: "Four senators asked the Justice Department to look at how control of model discovery and deployment could favour Nvidia’s chips. Huang’s announcement explicitly promised hardware choice.", src: [8, 9] },
        { date: "2026-12-17", title: "Co-trains the models behind both Mistral 5 previews", detail: "Mistral credits Nvidia as a partner in training both base models. Developers can download the resulting Nano and Flash previews under Mistral’s licence.", src: [10, 11] },
        { date: "2026-12-15", title: "Releases Nemotron 3.5 Decision 8B", detail: "Developers can download a model that chooses between tools, routes requests and classifies text. Nvidia provided local serving instructions and put the weights under the OpenMDW 1.1 licence.", src: [12, 13] },
        { date: "2026-12-10", title: "Plans to retain ownership of some cloud systems", detail: "Jensen Huang told Congress that regional cloud providers would get Vera Rubin systems under terms that let Nvidia inspect them and require providers to disclose end users. The stated purpose is to prevent resale or diversion.", src: [16, 17] },
        { date: "2026-12-01", title: "Announces Nemotron 4 with the first release due in 2027", detail: "Nvidia said Super would be the first of the new family, followed by Ultra and Lightning. It also announced work on models for fields including finance, medicine and driving.", src: [0, 1] },
        { date: "2026-11-30", title: "Announces a location check for specialist cloud providers outside the US", detail: "Nvidia said it would require non-US providers that specialise in GPU rentals to use Fleet Intelligence. The tool lets customers verify hardware identity and location for export audits.", src: [18] },
        { date: "2026-09-03", title: "Agrees to buy Hugging Face for $12.93B", detail: "If the companies complete the deal, the chipmaker will own a major distribution channel for other labs’ weights. Huang says developers will still be able to use competing hardware.", src: [2] },
        { date: "2026-08-11", title: "Backs River AI alongside AMD Ventures", detail: "River named Nvidia as a strategic investor in its seed and Series A announcement. The lab later released River-1-Base for public download.", src: [14, 15] },
        { date: "2026-07-24", title: "Launches the 'Open Weights and American AI Leadership' letter", detail: "Jensen Huang's first-ever X post is a coalition letter telling Washington not to restrict open-weight models before risks are demonstrated. It grows from 25 to 133 signatories in three days.", src: [3] },
        { date: "2026-07-17", title: "Huang defends Chinese open models", detail: "Says American firms should 'absolutely' be free to run Chinese models: 'These Chinese models are excellent. Open-source models that are excellent should be used.'", src: [4] }
      ],
      reasons: [
        "Its own December release and joint work with Mistral produced three model downloads.",
        "Nvidia organised the open-weights letter and backed researchers who want to use AI to build other models.",
        "The cloud plan would give Nvidia more say over the hardware some developers need to run large models. It would leave public weight downloads available."
      ],
      caution: "Huang says developers will still be able to choose other hardware on Hugging Face. Four senators worry about what control of the hub would let Nvidia do. Their letter asks for an investigation and makes no finding of wrongdoing.",
      sources: [
        { title: "NVIDIA Open Models Advance Frontier for Enterprises and Industries", publisher: "NVIDIA Newsroom", date: "2026-12-01", url: "https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries" },
        { title: "Nvidia announces Nemotron 4 open models with Huang back as CEO", publisher: "CNBC", date: "2026-12-01", url: "https://www.cnbc.com/2026/12/01/nvidia-nemotron-4-open-models.html" },
        { title: "State of Open Source AI 2026 (Nvidia–Hugging Face deal)", publisher: "Mozilla", date: "2026-09", url: "https://stateofopensource.ai/state-of-open-source-ai-v1-1.pdf" },
        { title: "Tech leaders issue letter to train Uncle Sam about value of open-weight AI", publisher: "The Register", date: "2026-07-24", url: "https://www.theregister.com/ai-and-ml/2026/07/24/tech-leaders-issue-letter-to-train-uncle-sam-about-value-of-open-weight-ai/5278533" },
        { title: "Jensen Huang defends Chinese AI: 'Open-source models that are excellent should be used'", publisher: "TechSpot", date: "2026-07", url: "https://www.techspot.com/news/113210-nvidia-jensen-huang-defends-chinese-ai-open-source.html" },
        { title: "Nvidia shares Huang’s March comments on open research", publisher: "The Next Web", date: "2026-12-20", url: "https://thenextweb.com/news/nvidia-anthropic-research-block-musk-no-claude-licence" },
        { title: "Nvidia’s post about freedom to do research", publisher: "Nvidia AI on X", date: "2026-12-20", url: "https://x.com/NVIDIAAI/status/2134458337437864235" },
        { title: "Nvidia, Musk and Delangue respond to Claude research controls", publisher: "Axios", date: "2026-12-20", url: "https://www.axios.com/2026/12/20/anthropic-claude-research-nvidia-musk-ai" },
        { title: "Signed letter to the Justice Department on Nvidia and Hugging Face", publisher: "US Senate", date: "2026-12-20", url: "https://www.commerce.senate.gov/wp-content/uploads/2026/12/2026.12.20-Letter-to-DOJ-re-NVIDIAs-Acquisition-of-Hugging-Face.pdf" },
        { title: "Hugging Face acquisition agreement and hardware choice", publisher: "Jensen Huang · Nvidia", date: "2026-09-03", url: "https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/" },
        { title: "Mistral 5 Nano and Flash preview releases", publisher: "Mistral AI", date: "2026-12-17", url: "https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview/" },
        { title: "Mistral 5 Ecosystem Open-Weight License · clauses 2 and 3", publisher: "Mistral on Hugging Face", date: "2026-12-17", url: "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview/blob/main/LICENSE.md" },
        { title: "Nemotron 3.5 Decision 8B · distribution and licence", publisher: "Nvidia on Hugging Face", date: "2026-12-15", url: "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16" },
        { title: "Model routing and classification with Nemotron 3.5 Decision", publisher: "Nvidia Developer Forums", date: "2026-12-15", url: "https://forums.developer.nvidia.com/t/build-faster-model-routing-and-classification-with-nvidia-nemotron-3-5-decision-8b/392449" },
        { title: "River AI · seed and Series A participants", publisher: "River AI", date: "2026-08-11", url: "https://river.ai/series-seed-series-a-funding" },
        { title: "River-1-Base · downloadable weights", publisher: "River AI on Hugging Face", date: "2026-12-31", url: "https://huggingface.co/riverai-org/River-1-Base" },
        { title: "Statement to the House Intelligence Committee · regional cloud terms, page 2", publisher: "Jensen Huang", date: "2026-12-10", url: "https://www.courthousenews.com/wp-content/uploads/2026/12/jensen-huang-house-intel-cmte-opening-statement.pdf" },
        { title: "Huang outlines his plan to prevent chip diversion", publisher: "TechCrunch", date: "2026-12-10", url: "https://techcrunch.com/2026/12/10/here-is-jensen-huangs-plan-to-stop-nvidia-chip-diversion/" },
        { title: "Export controls and Fleet Intelligence for non-US cloud providers", publisher: "Nvidia", date: "2026-11-30", url: "https://nvidianews.nvidia.com/news/nvidia-announces-expanded-national-security-and-export-controls-compliance-programs" }
      ],
      tags: ["open-weights", "nemotron", "policy", "hardware", "vera-rubin", "cloud"]
    },

    {
      updated: "2026-12-26",
      id: "meta", name: "Meta", short: "Meta", kind: "company",
      role: "Muse and Llama models for local use alongside hosted AI",
      stance: 86, trend: "open", trendNote: "Glimmer 1.5 brings a permissive licence to a model built for one GPU.",
      confidence: "strong", image: "assets/img/meta.png", mono: "M",
      summary: "Meta’s Muse models put different amounts of control in the hands of the user. You can run December’s Glimmer 1.5 on a suitably equipped PC under Apache 2.0. You can also download the much larger Spark Open under a more restrictive licence. Meta continues to offer a separate hosted Spark line.",
      actions: [
        { date: "2026-12-18", title: "Releases Muse Glimmer 1.5 for a single GPU", detail: "Meta published the weights of a 30-billion-parameter model under Apache 2.0. It says a Mac or PC with one suitable consumer GPU can run the model locally, including tasks with image input.", src: [6, 7] },
        { date: "2026-10-15", title: "Releases Muse Spark Open weights", detail: "An 816B / 42B-active multimodal model with a 1M-token context, sharing the base of closed Muse Spark 1.3. Weights are downloadable and Meta says the model runs locally, including on two Apple M5 Ultra Mac Studios. The licence is the Muse Model License with limited commercial terms, not Apache 2.0.", src: [0, 1] },
        { date: "2026-08-10", title: "Manifesto against concentration, plus Muse Glimmer", detail: "Zuckerberg argues the main risk is one entity with too much control. Meta opens Muse Glimmer under Apache 2.0 and says weights for a Muse Spark version are coming. Muse Spark 1.2 itself stays closed that day.", src: [2, 3] },
        { date: "2026-07-24", title: "Signs the open-weights letter on day one", detail: "Meta is one of the 25 founding signatories, alongside Nvidia, Microsoft, Mistral, Mozilla and Hugging Face.", src: [4] },
        { date: "2024-07-23", title: "Publishes 'Open Source AI is the Path Forward'", detail: "Zuckerberg argues open weights let more people build, inspect and localise AI — the founding text of the American open camp.", src: [5] }
      ],
      reasons: [
        "Glimmer 1.5 puts a current model within reach of people with a single consumer GPU.",
        "Meta followed through on its promise to publish a version of Spark. Its custom licence limits some commercial uses.",
        "Zuckerberg has repeatedly linked publishing weights to preventing one company from controlling AI."
      ],
      caution: "The licences vary even within Muse. The Glimmer licence does not extend to Spark Open, and neither download gives you the entire training pipeline.",
      sources: [
        { title: "Introducing Muse Spark Open", publisher: "Meta AI Research", date: "2026-10-15", url: "https://research.meta.ai/blog/muse-spark-open" },
        { title: "Muse Spark is now an open-weights model", publisher: "PyTorch", date: "2026-10-15", url: "https://pytorch.org/blog/muse-spark-open/" },
        { title: "Zuckerberg: AI's biggest risk is one entity with too much control", publisher: "Axios", date: "2026-08-10", url: "https://www.axios.com/2026/08/10/zuckerberg-ai-manifesto-meta" },
        { title: "Meta just picked a side in a big debate over the future of AI", publisher: "CNN", date: "2026-08-10", url: "https://www.cnn.com/2026/08/10/tech/meta-glimmer-mark-zuckerberg-future-of-ai" },
        { title: "Open-weights letter signatory coverage", publisher: "The Register", date: "2026-07-24", url: "https://www.theregister.com/ai-and-ml/2026/07/24/tech-leaders-issue-letter-to-train-uncle-sam-about-value-of-open-weight-ai/5278533" },
        { title: "Zuckerberg: Open Source AI Is the Path Forward", publisher: "LWN.net", date: "2024-07-23", url: "https://lwn.net/Articles/982954/" },
        { title: "Muse Glimmer 1.5 and local inference", publisher: "Meta Research", date: "2026-12-18", url: "https://research.meta.ai/blog/muse-glimmer-1-5" },
        { title: "Muse Glimmer 1.5 30B · model card and licence", publisher: "Meta on Hugging Face", date: "2026-12-18", url: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B" }
      ],
      tags: ["open-weights", "muse", "glimmer", "llama", "apache-2.0"]
    },

    {
      updated: "2026-12-05",
      id: "amazon", name: "Amazon", short: "Amazon", kind: "company",
      role: "AWS; released Ergo, its first frontier-class open model",
      stance: 64, trend: "open", trendNote: "Ergo (Dec 2026) is a genuine change of direction.",
      confidence: "strong", image: "assets/img/amazon.jpg", mono: "A",
      summary: "Amazon spent years selling closed Nova models through Bedrock. On 1 December 2026 it released Ergo, a 1.1-trillion-parameter open-weights coding model, explicitly to give customers control and to give America a home-grown open model to compete with China and with OpenAI/Anthropic.",
      actions: [
        { date: "2026-12-01", title: "Releases Ergo, a 1.1T open-weights model", detail: "An agentic coding model under an Amazon open-weights licence, downloadable in 4/8-bit or full precision, also served on Bedrock. Amazon calls it the most capable US open-weights model.", src: [0, 1] },
        { date: "2026-07-27", title: "Joins the open-weights letter", detail: "Amazon is added to the signatory list after the launch, with Google, AMD, Intel and others.", src: [2] }
      ],
      reasons: [
        "Ships a frontier-scale open model, not a small research checkpoint.",
        "Frames open weights as customer control and national competitiveness — a strategic, not incidental, commitment.",
        "Still runs closed Nova models and a proprietary cloud, so not a pure open player."
      ],
      caution: "Ergo is 'open weights', not open source: training code and data are not released, and it carries Amazon's own licence.",
      sources: [
        { title: "Introducing Amazon Ergo: a fast, cost-effective open-weights model", publisher: "Amazon", date: "2026-12-01", url: "https://www.aboutamazon.com/amazon-ergo" },
        { title: "Amazon releases its first open-weight model, Ergo", publisher: "TechCrunch", date: "2026-12-01", url: "https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/" },
        { title: "OpenAI signs open-weights letter; Google and Amazon follow", publisher: "AI Stock Wire", date: "2026-07-27", url: "https://aistockwire.com/blog/openai-signs-open-weights-letter-anthropic-holdout-july-2026" }
      ],
      tags: ["open-weights", "ergo", "aws"]
    },

    {
      updated: "2026-12-29", previous: {"updated":"2026-12-26","stance":54},
      id: "google-deepmind", name: "Google DeepMind", short: "Google", kind: "company",
      role: "Gemini (closed) + Gemma (open)",
      stance: 50, trend: "steady", trendNote: "Downloadable Gemma models, and a new limit on what Gemini will do with cryptography.",
      confidence: "strong", image: "assets/img/google-deepmind.jpg", mono: "G",
      summary: "Google gives researchers and developers their own copies of Gemma models, including recent ones for health and biology. Google still decides who gets to use the most specialised Gemini systems. On 27 December it also began limiting Gemini Carbon and Neon from helping break widely used cryptography. For the Titanium security model, even existing partners face a second round of screening.",
      actions: [
        { date: "2026-12-27", title: "Limits Gemini’s help with breaking widely used cryptography", detail: "Google DeepMind said it is updating its prohibited-use policy and rolling out safeguards on Gemini Carbon and Neon. The safeguards are meant to stop the models from helping break widely used cryptographic schemes, weaken the hardness assumptions under them, or narrow complexity gaps in ways that affect cryptography. Defensive security work, post-quantum migration and textbook study remain allowed. Gemma downloads are not part of this change.", src: [6, 7] },
        { date: "2026-12-16", title: "Limits Gemini Titanium to approved security partners", detail: "Google put its new cybersecurity model in Fairwind Beacon, a programme with additional vetting and security requirements. The release offers approved teams access through Google.", src: [5] },
        { date: "2026-12-01", title: "Releases CellGemma under Apache 2.0", detail: "An 8B (4.5B effective) open biological foundation model that predicts how cells respond to drugs, cytokines and CRISPR edits. Runs in ~18 GB VRAM.", src: [0, 1] },
        { date: "2026-12", title: "Releases MedGemma 2 for health AI", detail: "The next generation of its open medical model, built on Gemma 4, with native medical tool-calling and grounding.", src: [2] },
        { date: "2026-07-25", title: "Pichai backs the open-weights letter", detail: "Google's CEO publicly supports the letter, citing Gemma, and Google is added to the signatory list.", src: [3] },
        { date: "2025-03-12", title: "Launches Gemma 3", detail: "Open weights in 1B/4B/12B/27B sizes, 140+ languages, 128k context — the most capable single-GPU open model from a major US lab at release.", src: [4] }
      ],
      reasons: [
        "Consistent multi-year open-weight programme across general, medical and biological models.",
        "Joined the 2026 pro-open-weights letter publicly.",
        "The flagship Gemini family remains closed, and the newest models now refuse a further class of research requests."
      ],
      caution: "The licence depends on which Gemma model you download. The December cryptography safeguards apply to hosted Gemini Carbon and Neon. Google says they should affect a limited set of requests and can refuse legitimate work by mistake.",
      sources: [
        { title: "CellGemma: predicting cell responses…", publisher: "Google", date: "2026-12-01", url: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/" },
        { title: "Google DeepMind releases CellGemma, an open model", publisher: "MarkTechPost", date: "2026-12-02", url: "https://www.marktechpost.com/2026/12/01/google-deepmind-cellgemma-open-model-cell-response/" },
        { title: "Introducing MedGemma 2", publisher: "Google Research", date: "2026-12", url: "https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/" },
        { title: "Sundar Pichai on supporting the open-weights letter", publisher: "X", date: "2026-07-25", url: "https://x.com/sundarpichai/status/2081026488158040181" },
        { title: "Gemma 3: Google's new open model based on Gemini 2.0", publisher: "Google", date: "2025-03-12", url: "https://blog.google/innovation-and-ai/technology/developers-tools/gemma-3/" },
        { title: "Gemini Titanium and Fairwind Beacon access", publisher: "Google", date: "2026-12-16", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/" },
        { title: "Dedicated cryptanalysis safeguards for Gemini", publisher: "Google DeepMind", date: "2026-12-27", url: "https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/" },
        { title: "Google adding cryptanalysis safeguards to Gemini Neon and Carbon", publisher: "9to5Google", date: "2026-12-27", url: "https://9to5google.com/2026/12/27/gemini-neon-carbon-safeguards/" }
      ],
      tags: ["open-weights", "gemma", "mixed"]
    },

    {
      updated: "2026-12-31",
      id: "mistral", name: "Mistral AI", short: "Mistral", kind: "company",
      role: "European lab behind Mistral and Voxtral",
      stance: 80, trend: "open", trendNote: "Downloadable Mistral 5 previews come with new commercial limits.",
      confidence: "strong", image: "assets/img/mistral.png", mono: "M",
      summary: "Mistral gave developers access to Large 4 through its API on 6 October and published the weights on 29 October. The December Mistral 5 Nano and Flash previews came with downloads and limits on commercial use. The company offered its latest audio previews through its own services.",
      actions: [
        { date: "2026-12-21", title: "Offers four Voxtral 3.1 audio previews through its services", detail: "Mistral directed users to its API and AI Studio to try transcription and speech synthesis. The release notes offer no weight download for these previews.", src: [2] },
        { date: "2026-12-17", title: "Publishes the Mistral 5 Nano and Flash previews", detail: "Nvidia and Mistral trained the base models together. Mistral finished training them and posted both sets of weights, 95B and 422B parameters, under its own licence.", src: [3, 4] },
        { date: "2026-10-29", title: "Releases Mistral Large 4 weights", detail: "Mistral released an updated version of its trillion-parameter model. Developers could now run it on their own servers under the Mistral Ecosystem Open-Weight licence.", src: [5, 6] },
        { date: "2026-10-06", title: "Offers Large 4 through an API preview", detail: "Mistral invited developers to try the hosted model while outside teams tested it. It promised downloads by the end of the month.", src: [0] },
        { date: "2026-07-24", title: "Founding signatory of the open-weights letter", detail: "Signs at launch alongside Nvidia, Meta, Microsoft, Mozilla, Hugging Face and Y Combinator.", src: [1] }
      ],
      reasons: [
        "Mistral released the weights of both Mistral 5 previews, including the larger 422B Flash model.",
        "An independent team can adapt a copy on its own equipment. Running a competing model service requires a separate deal.",
        "Mistral also signed the industry letter defending open weights."
      ],
      caution: "For Mistral 5, either offering models as a service or exceeding $1 billion in group revenue over any 12 months triggers a separate licence. The terms exempt limited internal testing and use through official products.",
      sources: [
        { title: "Introducing Mistral Large 4 · API preview", publisher: "Mistral AI", date: "2026-10-06", url: "https://mistral.ai/news/mistral-large-4/" },
        { title: "Open-weights letter coverage", publisher: "The Register", date: "2026-07-24", url: "https://www.theregister.com/ai-and-ml/2026/07/24/tech-leaders-issue-letter-to-train-uncle-sam-about-value-of-open-weight-ai/5278533" },
        { title: "Voxtral 3.1 preview and access options", publisher: "Mistral AI", date: "2026-12-21", url: "https://docs.mistral.ai/resources/release-notes/2026-12-21-voxtral-3-1-audio-family" },
        { title: "Mistral 5 Nano and Flash preview releases", publisher: "Mistral AI", date: "2026-12-17", url: "https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview/" },
        { title: "Mistral 5 Ecosystem Open-Weight License · clauses 2 and 3", publisher: "Mistral on Hugging Face", date: "2026-12-17", url: "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview/blob/main/LICENSE.md" },
        { title: "Mistral Large 4 · weight release", publisher: "Mistral AI", date: "2026-10-29", url: "https://mistral.ai/news/mistral-large-4-oss/" },
        { title: "Mistral Large 4 · model card and downloads", publisher: "Mistral on Hugging Face", date: "2026-10-29", url: "https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B" }
      ],
      tags: ["open-weights", "europe", "nemotron", "voxtral", "mistral-5"]
    },

    {
      updated: "2026-12-26",
      id: "deepseek", name: "DeepSeek", short: "DeepSeek", kind: "company",
      role: "Chinese open-weight lab",
      stance: 90, trend: "open", trendNote: "V4.1 Flash remains downloadable. DeepSeek now spells out when it would withhold weights.",
      confidence: "strong", image: "assets/img/deepseek.png", mono: "DS",
      summary: "DeepSeek publishes its main models under MIT terms, including December’s V4.1 Flash update. Its new risk policy explains when the lab would keep a future model private. That distinction matters to developers who can keep the files they already have.",
      actions: [
        { date: "2026-12-14", title: "Posts updated V4.1 Flash weights under MIT terms", detail: "DeepSeek’s December revision is available to download as a separate checkpoint. Developers can keep using it if the hosted service moves on to a newer model.", src: [3, 4] },
        { date: "2026-12", title: "Sets out when it would withhold future weights", detail: "For a model at or above the frontier in a given risk area, DeepSeek now requires its reviewers to document a margin of safety before it can release the weights. The policy assesses downloads and hosted services separately.", src: [5, 6] },
        { date: "2026-10-17", title: "Releases V4.1-Flash, an open multimodal MoE", detail: "An MIT-licensed vision-and-reasoning model in the V4 Flash line.", src: [0] },
        { date: "2026-08-13", title: "Releases V4-Pro-0813 with MIT weights", detail: "One of the most permissive frontier open-weight releases of the year — commercial use, self-hosting and redistribution allowed.", src: [1] },
        { date: "2026-04-24", title: "Launches V4-Pro and V4-Flash", detail: "V4-Pro at ~1.6T total / 49B active, V4-Flash at 284B / 13B active, both MIT-licensed with a 1M-token context.", src: [2] }
      ],
      reasons: [
        "DeepSeek made successive versions of both Pro and Flash available for independent use.",
        "The December download still permits commercial reuse and modification.",
        "The risk policy sets a higher bar for releasing weights when a model reaches the frontier in a risk area."
      ],
      caution: "This is DeepSeek’s own release policy. It sets conditions for future releases and leaves the licences on previous downloads intact.",
      sources: [
        { title: "DeepSeek releases V4.1-Flash, an open multimodal MoE", publisher: "The Open Weights", date: "2026-10-17", url: "https://theopenweights.com/news/deepseek-v4-pro-0813-7o26" },
        { title: "DeepSeek V4 open weights: MIT licence", publisher: "andrew.ooo", date: "2026-08", url: "https://andrew.ooo/answers/deepseek-v4-open-weights-mit-license-august-2026/" },
        { title: "DeepSeek V4 ships 1M context, open weights", publisher: "WinBuzzer", date: "2026-04-27", url: "https://winbuzzer.com/2026/04/27/deepseek-v4-open-weights-launch-xcxwbn/" },
        { title: "December update to DeepSeek V4.1 Flash", publisher: "DeepSeek", date: "2026-12-14", url: "https://api-docs.deepseek.com/news/news261214/" },
        { title: "DeepSeek V4.1 Flash 1214 · model card and licence", publisher: "DeepSeek on Hugging Face", date: "2026-12-14", url: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214" },
        { title: "Systemic Risk Management Policy Summary · section II.2", publisher: "DeepSeek", date: "2026-12", url: "https://fe-static.deepseek.com/chat/transparency/b1175a43248a48eecf814aea5f31a97ee12a229b3f11fc782d68e3d89424752e.pdf" },
        { title: "When DeepSeek’s review can stop an open-weight release", publisher: "Undeniable Progress", date: "2026-12-04", url: "https://undeniableprogress.com/deepseek-risk-policy-open-weights-tiers/" }
      ],
      tags: ["open-weights", "china", "mit"]
    },

    {
      updated: "2026-12-26", previous: {"updated":"2026-12-05","stance":86},
      id: "alibaba", name: "Alibaba / Qwen", short: "Alibaba · Qwen", kind: "company",
      role: "Alibaba Cloud · Qwen model family",
      stance: 80, trend: "steady", trendNote: "Releases smaller Qwen4 weights under Apache 2.0. The Max launch offered hosted access.",
      confidence: "strong", image: "assets/img/alibaba.jpg", mono: "Q",
      summary: "Alibaba lets developers download, modify and redistribute Qwen4-35B-A3B under Apache 2.0. That freedom varies by model. The Qwen4-Max launch gave users access through Alibaba’s services. The previous Qwen3.8 flagship is downloadable under a separate licence with conditions for commercial providers.",
      actions: [
        { date: "2026-12-04", title: "Releases Qwen4-35B-A3B under Apache 2.0", detail: "The model files are available for local use. Hugging Face documented support in tools including llama.cpp, MLX and Transformers.", src: [1, 2] },
        { date: "2026-11-16", title: "Launches Qwen4-Max as a hosted model", detail: "Alibaba offered the new flagship through its API, subscription plan and apps. It promised downloadable versions of smaller models in the family.", src: [3] },
        { date: "2026-08", title: "Releases Qwen3.8 models on different terms", detail: "The 27B model uses Apache 2.0. The Max licence requires separate permission for commercial use by certain model service or AI work assistant businesses when group revenue exceeds $50 million over twelve consecutive months.", src: [4, 5] },
        { date: "2026-06", title: "Accused of large-scale Claude distillation", detail: "Anthropic tells Congress that Alibaba's Qwen lab used ~25,000 fake accounts for 29 million Claude exchanges between April and June 2026. Alibaba disputes the framing.", src: [0] }
      ],
      reasons: [
        "The smaller Qwen4 and Qwen3.8 models can run outside Alibaba’s services.",
        "Alibaba also released the weights of a previous flagship. Its licence puts extra conditions on some commercial uses.",
        "The launch of Qwen4-Max gave users less control than the smaller December release."
      ],
      caution: "A licence on one Qwen model does not automatically apply to the others. The score follows the releases and their terms. The separate dispute about how Qwen was trained carries no weight here.",
      sources: [
        { title: "Anthropic accuses Alibaba's Qwen of largest Claude distillation", publisher: "AI Weekly", date: "2026-06-24", url: "https://aiweekly.co/alerts/anthropic-accuses-alibabas-qwen-of-largest-claude-distillation" },
        { title: "Qwen4-35B-A3B · files and Apache 2.0 licence", publisher: "Qwen on Hugging Face", date: "2026-12-04", url: "https://huggingface.co/Qwen/Qwen4-35B-A3B" },
        { title: "Welcome Qwen 4 · running the model on your own hardware", publisher: "Hugging Face", date: "2026-12-04", url: "https://huggingface.co/blog/qwen4" },
        { title: "Alibaba introduces Qwen4-Max on QwenCloud and its apps", publisher: "Alibaba Cloud", date: "2026-11-16", url: "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max" },
        { title: "Qwen3.8-Max · separate licensing for some commercial services", publisher: "Qwen on Hugging Face", date: "2026-08", url: "https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B/blob/main/LICENSE" },
        { title: "Alibaba releases Qwen3.8-27B and Qwen3.8 flagship weights", publisher: "Alibaba Cloud", date: "2026-08-17", url: "https://www.alibabacloud.com/blog/alibaba-unveils-qwen3-8-27b-and-releases-weights-of-qwen3-8-flagship-model_603463" }
      ],
      tags: ["qwen", "qwen4", "qwen3.8", "open-weights", "apache-2.0", "china"]
    },

    {
      updated: "2026-12-29",
      id: "moonshot", name: "Moonshot AI", short: "Moonshot · Kimi", kind: "company",
      role: "Kimi models with a gap between app access and downloads",
      stance: 90, trend: "steady", trendNote: "K3.2 Flash is on the API. The weights are still unpublished.",
      confidence: "strong", image: "assets/img/moonshot.png", mono: "K",
      summary: "Moonshot has given outsiders downloadable versions of Kimi K3 and K3.1 Pro. For K3.2 Flash it started with its own apps, then opened the API. Someone who wants to run Flash on their own hardware still has to wait. Moonshot’s Hugging Face account, checked on 29 December, still lists K3.1 Pro and K3 as the newest Kimi weight releases.",
      actions: [
        { date: "2026-12-28", title: "Opens the Kimi K3.2 Flash API and still withholds the weights", detail: "Moonshot’s API platform lists kimi-k3.2-flash, with a 1-million-token context and image and video input. The December changelog records the model coming online, and coverage dated 28 December describes the API as live. The launch note had promised API access and open weights in the coming weeks. The weights were still absent from Moonshot’s Hugging Face account on 29 December.", src: [5, 7, 6, 2] },
        { date: "2026-12-22", title: "Launches Kimi K3.2 Flash in its apps and promises weights later", detail: "Moonshot made Flash available in Kimi Work, Code, the website and the app. It put API access and a weight release in the coming weeks, with no firm download date in the announcement.", src: [2] },
        { date: "2026-10-24", title: "Announces Kimi K3.1 Pro with a separate download schedule", detail: "The company launched K3.1 Pro on its own services and set a 4 November target for the files. The model is now available from Moonshot’s own repository under its K3.1 Pro licence.", src: [3, 4] },
        { date: "2026-07-27", title: "Publishes Kimi K3 weights", detail: "2.8T total / ~104B active parameters, native vision, 1M context, on Hugging Face under a Kimi licence that permits commercial use with attribution.", src: [0, 1] },
        { date: "2026-07-16", title: "Announces K3 at WAIC with an open-weights promise", detail: "API access first, full weights two weeks later — and the deadline was met.", src: [1] }
      ],
      reasons: [
        "The K3 and K3.1 Pro files let other operators run and adapt large Kimi models.",
        "At launch, Moonshot controlled access to K3.2 Flash. Its announcement earns no extra credit for weights until the files arrive."
      ],
      caution: "These are distinct checkpoints. Having K3.1 Pro on disk does not give a developer K3.2 Flash.",
      sources: [
        { title: "Kimi K3: specs, benchmarks, open weights", publisher: "Yotta Labs", date: "2026-07-23", url: "https://www.yottalabs.ai/post/kimi-k3-specs-benchmarks-how-to-access-2026" },
        { title: "Kimi K3 launches with 2.8T parameters, open weights July 27", publisher: "Crypto Briefing", date: "2026-07-16", url: "https://cryptobriefing.com/kimi-k3-open-weights-july-27/" },
        { title: "Kimi K3.2 Flash · rollout and plans for weights", publisher: "Moonshot AI", date: "2026-12-22", url: "https://www.kimi.com/en/blog/kimi-k3-2-flash" },
        { title: "Kimi K3.1 Pro · announcement and release plan", publisher: "Moonshot AI", date: "2026-10-24", url: "https://www.kimi.com/en/blog/kimi-k3-1-pro" },
        { title: "Kimi K3.1 Pro · model files and licence", publisher: "Moonshot on Hugging Face", date: "2026-11", url: "https://huggingface.co/moonshotai/Kimi-K3.1-Pro" },
        { title: "Kimi API changelog · Kimi K3.2 Flash comes online", publisher: "Moonshot AI", date: "2026-12", url: "https://platform.kimi.com/docs/changelog" },
        { title: "Moonshot AI models on Hugging Face, checked 29 December", publisher: "Moonshot on Hugging Face", date: "2026-12-29", url: "https://huggingface.co/moonshotai" },
        { title: "Kimi K3.2 Flash API goes live", publisher: "OrcaRouter", date: "2026-12-28", url: "https://www.orcarouter.ai/blog/kimi-k3-2-flash-api-live" }
      ],
      tags: ["open-weights", "china", "kimi", "k3.2", "flash"]
    },

    {
      updated: "2026-12-26",
      id: "zhipu", name: "Z.ai (Zhipu AI)", short: "Z.ai · GLM", kind: "company",
      role: "GLM family; coding-focused open weights",
      stance: 82, trend: "open", trendNote: "The GLM-5.4 weights are out under a new commercial licence.",
      confidence: "strong", image: "assets/img/zhipu.png", mono: "GLM",
      summary: "Z.ai published GLM-5.4 and instructions for running it on infrastructure you control. Smaller teams can modify and redistribute the model. The new licence gives Z.ai a say in commercial use by large businesses that sell access to models.",
      actions: [
        { date: "2026-12-23", title: "Makes GLM-5.4 downloadable with a review for large providers", detail: "Z.ai posted the weights and a guide to running them locally. The licence lets users fine-tune and share their own versions. Large model-service providers that meet its revenue test must pass a security review before commercial use.", src: [2, 3, 4] },
        { date: "2026-08-14", title: "Releases GLM-5.3", detail: "Continues the open-weight GLM line; 5.2 had already topped an open-weights leaderboard.", src: [0] },
        { date: "2026-06-16", title: "Ships GLM-5.2 weights under MIT", detail: "A 753B / 40B-active MoE with 1M context; the weights landed on 17 June, with strong agentic-coding benchmarks.", src: [1] }
      ],
      reasons: [
        "The public repository includes the flagship weights and local deployment instructions.",
        "The licence permits fine-tuning and redistribution, which lets people build a service independently of Z.ai.",
        "A security review applies to certain large providers. That limits competition at the top end."
      ],
      caution: "GLM-5.2’s MIT terms do not carry over. GLM-5.4 requires review when the licensee or an affiliate offers models as a service and their combined revenue exceeds $1 billion over any consecutive 12 months.",
      sources: [
        { title: "GLM-5.2 — benchmarks, specs, release", publisher: "AI Release Tracker", date: "2026-06-16", url: "https://aireleasetracker.com/model/zai/glm-5.2" },
        { title: "GLM-5.2: open weights, confirmed benchmarks", publisher: "AI Beat", date: "2026-06-18", url: "https://ai-beat.github.io/news/2026/06/glm-5-2-weights-delivered/" },
        { title: "GLM-5.4 commercial terms · security review", publisher: "Z.ai licence", date: "2026-12-23", url: "https://huggingface.co/zai-org/GLM-5.4/blob/main/LICENSE" },
        { title: "GLM-5.4 · model and local serving guide", publisher: "Z.ai on Hugging Face", date: "2026-12-23", url: "https://huggingface.co/zai-org/GLM-5.4" },
        { title: "GLM-5.4 · first upload and licence update", publisher: "Release history", date: "2026-12-23", url: "https://huggingface.co/zai-org/GLM-5.4/commits/main" }
      ],
      tags: ["open-weights", "china", "glm", "glm-5.4", "commercial-licence"]
    },

    {
      updated: "2026-12-31", previous: {"updated":"2026-12-29","stance":82},
      id: "ant-group", name: "Ant Group / inclusionAI", short: "Ant · Ling", kind: "company",
      role: "The team behind Ling, LLaDA and Duo",
      stance: 85, trend: "open", trendNote: "Another MIT-licensed release adds text and image processing to the models people can run themselves.",
      confidence: "strong", image: null, mono: "Ant",
      summary: "Ant Group’s inclusionAI team now offers two large models under the MIT licence, Ling-3.3-flash and LLaDA3.0-Air-Preview. Developers can download them, modify them and run them independently. The same team’s Duo video model has a different licence that excludes several markets, including the US.",
      actions: [
        { date: "2026-12-30", title: "Posts LLaDA3.0-Air-Preview weights under MIT terms", detail: "The model reads images and text. Ant published the weight files and a guide to running the 233 GiB download on four GPUs. The model card explicitly applies the MIT licence to the weights.", src: [8, 9, 10, 11] },
        { date: "2026-12-28", title: "Publishes LLaDA3.0-Live weights for local speech use", detail: "inclusionAI posted the LLaDA3.0-Live checkpoint, with separate Thinker and Talker weights. The model is a full-duplex speech system for Chinese and English. Hugging Face lists the repository under Apache 2.0. The model card says the inference code uses that licence and points to the Apache file shipped with the Thinker.", src: [5, 6, 7] },
        { date: "2026-12-28", title: "Publishes Duo 1.2 weights under a licence that excludes the US", detail: "inclusionAI posted the Duo 1.2 causal-base weights, plus distilled and quantized packages. The model card says the weights were initialized from MiniMax H3 and carry that licence. The licence grants rights only outside the European Union, the United Kingdom, South Korea and the United States. People in those places are invited to ask MiniMax for a separate licence.", src: [3, 4] },
        { date: "2026-12-25", title: "Publishes a guide to running Ling-3.3-flash under MIT terms", detail: "The team posted the model files on 24 December and updated its serving guide the next day. The model handles text, images and video. Developers can run it outside Ant’s hosted service.", src: [0, 1, 2] }
      ],
      reasons: [
        "Air and Ling both give developers commercial reuse rights and a way to operate outside Ant’s service.",
        "The separate LLaDA3.0-Live release also lets people run a speech model locally.",
        "Duo’s geographical limits keep the entire catalogue from earning the same credit."
      ],
      caution: "Duo uses the MiniMax H3 licence. Its standard grant excludes the EU, UK, South Korea and US. That restriction does not carry over to Air or Ling.",
      sources: [
        { title: "Ling-3.3-flash · MIT licence and local deployment guide", publisher: "inclusionAI", date: "2026-12-25", url: "https://huggingface.co/inclusionAI/Ling-3.3-flash" },
        { title: "Ling-3.3-flash · checkpoint files", publisher: "Hugging Face", date: "2026-12-24", url: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main" },
        { title: "Ant Group’s Ling release and the separate hosted service", publisher: "AskWhys", date: "2026-12-26", url: "https://www.askwhys.com/ling-3-3-flash-open-weights-api-price/" },
        { title: "Duo-1.2-causal-base · weights and licence note", publisher: "inclusionAI on Hugging Face", date: "2026-12-28", url: "https://huggingface.co/inclusionAI/Duo-1.2-causal-base" },
        { title: "MiniMax H3 Community License · excluded territories", publisher: "inclusionAI on Hugging Face", date: "2026-08-02", url: "https://huggingface.co/inclusionAI/Duo-1.2-causal-base/blob/main/LICENSE" },
        { title: "LLaDA3.0-Live · weights and model card", publisher: "inclusionAI on Hugging Face", date: "2026-12-28", url: "https://huggingface.co/inclusionAI/LLaDA3.0-Live" },
        { title: "LLaDA3.0-Live · Apache 2.0 licence file with the Thinker", publisher: "inclusionAI on Hugging Face", date: "2026-12-28", url: "https://huggingface.co/inclusionAI/LLaDA3.0-Live/blob/main/thinker/LICENSE-APACHE-2.0" },
        { title: "LLaDA3.0-Live source and download guide", publisher: "inclusionAI on GitHub", date: "2026-12-28", url: "https://github.com/inclusionAI/LLaDA3.0-Live" },
        { title: "LLaDA3.0-Air-Preview · weight licence and local setup", publisher: "inclusionAI on Hugging Face", date: "2026-12-30", url: "https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview" },
        { title: "Air · checkpoint files", label: "Weight files", publisher: "Hugging Face", date: "2026-12-30", url: "https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview/tree/main" },
        { title: "Air · date of first upload", label: "Upload history", publisher: "Hugging Face", date: "2026-12-30", url: "https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview/commits/main" },
        { title: "Ant Group releases its LLaDA3.0-Air vision and language model", publisher: "Pandaily", date: "2026-12-31", url: "https://pandaily.com/ant-group-inclusionai-llada3-air-preview-vision-language-model-open-source" }
      ],
      tags: ["open-weights", "china", "inclusionai", "ling-3.3", "mit", "llada", "llada3.0-air-preview", "duo"]
    },

    {
      updated: "2026-12-26",
      id: "tencent", name: "Tencent / Hunyuan", short: "Tencent · Hy", kind: "company",
      role: "Hunyuan models for local and hosted use",
      stance: 76, trend: "open", trendNote: "Full and compressed Hy4.1 flash downloads, with conditions on commercial hosting.",
      confidence: "strong", image: "assets/img/tencent.png", mono: "T",
      summary: "Tencent offers two versions of Hy4.1 flash for people who want to run it themselves. The smaller download makes that practical on less hardware. The licence leaves Tencent with approval rights over some large model providers.",
      actions: [
        { date: "2026-12-24", title: "Releases Hy4.1 flash in two sizes for self-hosting", detail: "Tencent published a 220-billion-parameter model and a compressed INT4 edition. Its release guide points to three download sites. Section 10 of the Tencent Hy licence sets conditions for selling model access.", src: [0, 1, 2] }
      ],
      reasons: [
        "Both the standard model and the compressed INT4 version are available outside Tencent’s cloud.",
        "The licence lets people run and adapt their own copies. It treats large commercial providers differently."
      ],
      caution: "Under section 10, model-service operators need a separate licence above $50 million in worldwide gross revenue over any 12 months, or for use in a product over 100 million monthly active users. Strictly internal use has an exception.",
      sources: [
        { title: "Hy4.1 flash and INT4 downloads", publisher: "Tencent Hunyuan", date: "2026-12-24", url: "https://github.com/Tencent-Hunyuan/Hy4.1-flash" },
        { title: "Hy4.1 flash · downloadable model files", publisher: "Tencent on Hugging Face", date: "2026-12-24", url: "https://huggingface.co/tencent/Hy4.1-flash/tree/main" },
        { title: "Tencent Hy License 1.0 · terms for model providers in section 10", publisher: "Tencent licence", date: "2026-12-24", url: "https://github.com/Tencent-Hunyuan/Hy4.1-flash/blob/main/LICENSE" }
      ],
      tags: ["open-weights", "hunyuan", "china", "hy4.1", "int4"]
    },

    {
      updated: "2026-12-26",
      id: "reflection", name: "Reflection AI", short: "Reflection", kind: "company",
      role: "Beam models and access to the underlying base weights",
      stance: 48, trend: "closed", trendNote: "Moving from an Apache release to selective access for the next base model.",
      confidence: "strong", image: "assets/img/reflection.png", mono: "R",
      summary: "Anyone can download Reflection’s first Beam model and adapt it. For the next version, the company is asking firms to apply for the underlying base model, the version a team would use to specialise the model itself. Reflection will choose who gets those files.",
      actions: [
        { date: "2026-12-21", title: "Opens applications for Beam 2.0 Base weights", detail: "Reflection will consider companies with the staff and resources to adapt the model safely. It plans to supply approved teams with a proprietary licence and copies of the base weights after safety reviews and the 2027 launch.", src: [0] },
        { date: "2026-10-16", title: "Releases Beam 1.0 under Apache 2.0", detail: "Reflection posted weights on Hugging Face along with deployment tools. Developers can evaluate, modify and host this version themselves.", src: [1] }
      ],
      reasons: [
        "Beam 1.0 is already available to self-host under Apache 2.0.",
        "The new plan gives approved teams a local copy of Beam 2.0 Base while keeping control of who qualifies."
      ],
      caution: "The application covers Beam 2.0 Base. The final post-trained Beam 2.0 is a separate release. The announcement gave no one an immediate download.",
      sources: [
        { title: "Beam 2.0 Base · application and licence conditions", publisher: "Reflection AI", date: "2026-12-21", url: "https://reflection.ai/blog/beam2-base-access" },
        { title: "Beam 1.0 release and self-hosting", publisher: "Reflection AI", date: "2026-10-16", url: "https://reflection.ai/blog/beam-is-available" }
      ],
      tags: ["beam", "open-weights", "licensed-access", "apache-2.0"]
    },

    {
      updated: "2026-12-26",
      id: "cohere", name: "Cohere", short: "Cohere", kind: "company",
      role: "Canadian AI lab, now combined with Germany’s Aleph Alpha",
      stance: 72, trend: "open", trendNote: "Publishes language and speech models alongside private deployments.",
      confidence: "strong", image: null, mono: "Co",
      summary: "Cohere wants governments and businesses to be able to run AI under their own rules. It offers private installations and has given everyone the weights for several models under Apache 2.0. Buying a private installation and taking a public copy give the customer different degrees of control.",
      actions: [
        { date: "2026-12-23", title: "Completes its merger with Aleph Alpha", detail: "The companies will operate under the Cohere name. They aim to let governments and businesses decide where to run AI and which rules to apply to their data. The merger combines two potential suppliers.", src: [0] },
        { date: "2026-12-07", title: "Publishes two speech recognition models", detail: "Cohere released Transcribe 2 and its smaller Nano version under Apache 2.0, with a choice of local use or hosted transcription.", src: [1, 2] },
        { date: "2026-05-20", title: "Releases Command A+ weights under Apache 2.0", detail: "Cohere made the model downloadable so independent operators could inspect and adapt it, including for commercial use.", src: [3, 4] }
      ],
      reasons: [
        "Cohere’s Command A+ and Transcribe 2 downloads give independent teams models they can adapt and host.",
        "The Aleph Alpha merger expands its business serving organisations that want to control their own infrastructure.",
        "A private installation can keep data local while still leaving the vendor in control of the software."
      ],
      caution: "The merger announcement commits to local control for customers. It makes no promise to release every model or the full enterprise platform.",
      sources: [
        { title: "Cohere and Aleph Alpha complete their merger", publisher: "Cohere", date: "2026-12-23", url: "https://cohere.com/blog/cohere-and-aleph-alpha-complete-business-combination" },
        { title: "Transcribe 2 and Nano · release announcement", publisher: "Cohere", date: "2026-12-07", url: "https://cohere.com/blog/transcribe-2" },
        { title: "Transcribe 2 · model card and weights", publisher: "Cohere Labs on Hugging Face", date: "2026-12", url: "https://huggingface.co/CohereLabs/cohere-transcribe-2.0" },
        { title: "Command A+ release and Apache 2.0 terms", publisher: "Cohere", date: "2026-05-20", url: "https://cohere.com/blog/cohere-releases-command-a-plus" },
        { title: "Command A+ · weights and instructions", publisher: "Cohere Labs on Hugging Face", date: "2026-05", url: "https://huggingface.co/CohereLabs/command-a-plus-05-2026-fp8" }
      ],
      tags: ["aleph-alpha", "canada", "germany", "command-a+", "transcribe", "open-weights", "apache-2.0"]
    },

    {
      updated: "2026-12-26",
      id: "hugging-face", name: "Hugging Face", short: "Hugging Face", kind: "company",
      role: "Model repository and developer platform with a proposed sale to Nvidia",
      stance: 60, trend: "open", trendNote: "Its CEO is defending open research while senators question the sale.",
      confidence: "strong", image: "assets/img/hugging-face.png", mono: "HF",
      summary: "Hugging Face gives developers a place to publish, find and download models from many labs. Its CEO argues that curbing independent research concentrates power. The proposed Nvidia sale has prompted the same question about Hugging Face itself. Who would control which models developers find and how they run them?",
      actions: [
        { date: "2026-12-23", title: "CEO joins the debate over proposed download rules", detail: "Semafor reported that Clément Delangue and other open-model advocates were organising in Washington around the proposed TRACE bill.", src: [2, 3] },
        { date: "2026-12-21", title: "Pushes back on Warren’s request for antitrust scrutiny", detail: "Delangue said the push for closer review of Nvidia’s planned purchase of Hugging Face was a mistake. He argued that delays made it harder for his team to compete and offered to meet Warren.", src: [4, 5, 2] },
        { date: "2026-12-20", title: "Senators seek scrutiny of the proposed Nvidia deal", detail: "Cantwell, Warren, Schumer and Schiff asked the Justice Department to examine the risk that a new owner could favour its own products in search results or deployment options.", src: [6, 7, 8] },
        { date: "2026-12-19", title: "Delangue objects to Claude research limits", detail: "The CEO argued that restricting how developers use Claude to research new models would disadvantage legitimate projects and concentrate power.", src: [9, 10] },
        { date: "2026-09-03", title: "Nvidia agrees to acquire Hugging Face for $12.93B", detail: "The companies announced an agreement that would put a major hub for open models under a chip supplier. Nvidia says it will continue to support other hardware.", src: [0] },
        { date: "2026-07-24", title: "Signs the open-weights letter at launch", detail: "One of 25 founding signatories, alongside Nvidia, Meta, Microsoft, Mozilla, Mistral and Y Combinator.", src: [1] }
      ],
      reasons: [
        "Public repositories let independent developers distribute their own models and adapt other people’s work.",
        "Its CEO has opposed research restrictions and is reportedly helping organise a response to download rules.",
        "A sale to the leading chip supplier would concentrate control over two important parts of the market."
      ],
      caution: "Nvidia has promised that competing hardware will remain an option. The senators asked for antitrust review. They did not establish that any ranking or default had changed.",
      sources: [
        { title: "State of Open Source AI 2026 (Nvidia–Hugging Face deal)", publisher: "Mozilla", date: "2026-09", url: "https://stateofopensource.ai/state-of-open-source-ai-v1-1.pdf" },
        { title: "Open-weights letter signatory coverage", publisher: "AI Stock Wire", date: "2026-07-25", url: "https://aistockwire.com/blog/openai-signs-open-weights-letter-anthropic-holdout-july-2026" },
        { title: "Open-source AI supporters organise in Washington", publisher: "Semafor", date: "2026-12-23", url: "https://www.semafor.com/article/12/23/2026/open-source-ai-backers-are-organizing-for-a-washington-fight" },
        { title: "Open-model groups and the debate over TRACE", publisher: "CTOL", date: "2026-12-23", url: "https://www.ctol.digital/news/open-source-ai-coalition-washington-lobbying-whistleblower-protections-2027/" },
        { title: "Hugging Face CEO challenges call to scrutinise Nvidia deal", publisher: "Bloomberg Law", date: "2026-12-21", url: "https://news.bloomberglaw.com/antitrust/hugging-face-ceo-calls-doj-scrutiny-of-nvidia-deal-a-mistake" },
        { title: "Reply to Elizabeth Warren on the Nvidia deal", publisher: "Clément Delangue on X", date: "2026-12-21", url: "https://x.com/ClementDelangue/status/2135078348040614310" },
        { title: "Signed letter to the Justice Department on Nvidia and Hugging Face", publisher: "US Senate", date: "2026-12-20", url: "https://www.commerce.senate.gov/wp-content/uploads/2026/12/2026.12.20-Letter-to-DOJ-re-NVIDIAs-Acquisition-of-Hugging-Face.pdf" },
        { title: "Four senators call for antitrust scrutiny of the proposed acquisition", publisher: "Senate Commerce Committee", date: "2026-12-21", url: "https://www.commerce.senate.gov/press/dem/release/cantwell-warren-schumer-schiff-call-on-doj-to-scrutinize-nvidias-acquisition-of-hugging-face-block-transaction-if-it-finds-violations-of-antitrust-law/" },
        { title: "Hugging Face acquisition agreement and hardware choice", publisher: "Jensen Huang · Nvidia", date: "2026-09-03", url: "https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/" },
        { title: "Response to Sam McCandlish on limits to AI research", publisher: "Clément Delangue on X", date: "2026-12-19", url: "https://x.com/ClementDelangue/status/2134178008927748568" },
        { title: "Nvidia, Musk and Delangue respond to Claude research controls", publisher: "Axios", date: "2026-12-20", url: "https://www.axios.com/2026/12/20/anthropic-claude-research-nvidia-musk-ai" }
      ],
      tags: ["open-weights", "infrastructure", "nvidia"]
    },

    {
      updated: "2026-12-07",
      id: "apple", name: "Apple", short: "Apple", kind: "company",
      role: "The machines and the open MLX stack people run weights on",
      stance: 64, trend: "open", trendNote: "Does not ship foundation weights. Ships the desktop that runs other labs' open weights locally.",
      confidence: "strong", image: "assets/img/apple.png", mono: "A",
      summary: "Apple does not release its own foundation-model weights. What it ships is the other half of local AI: Apple silicon with a large pool of unified memory, and MLX, its open-source array framework, which runs other labs' weights on the machine in front of you. On 15 October 2026 its machine-learning group showed Muse Spark Open, Mistral Medium 3.5 and Qwen 3.8 running locally on Mac Studio, including a frontier-scale model split across several Macs over Thunderbolt. Apple Intelligence and Private Cloud Compute stay closed. On this axis the score is the machine and the open tooling, not a weight release.",
      actions: [
        { date: "2026-10-15", title: "Shows frontier open weights running locally on Mac Studio", detail: "An Apple ML research post benchmarks Muse Spark Open (816B), Mistral Medium 3.5 and Qwen 3.8 with MLX on Mac Studio, including multi-Mac inference over Thunderbolt RDMA. Muse Spark Open is the model that does not fit on one machine; MLX splits it across several.", src: [0] },
        { date: "2023-12-06", title: "Releases MLX as open source", detail: "MLX is Apple's array framework for Apple silicon, published so researchers can run and fine-tune models on their own Macs. The framework is open even though Apple's consumer assistant is not.", src: [1] }
      ],
      reasons: [
        "A person can download someone else's open weights and run them on hardware Apple designs and documents for that job.",
        "MLX is open source, and the 15 October 2026 post is a first-party demo of other labs' open weights, not an API.",
        "Apple does not release foundation weights, and Apple Intelligence stays a closed product. That is why this is not the top band."
      ],
      caution: "Apple Intelligence and Private Cloud Compute are closed. The score is the hardware and MLX, which let people run weights they already have under their own control.",
      sources: [
        { title: "Local and Distributed Large LLM Inference with MLX and RDMA on Mac Studio", publisher: "Apple Machine Learning Research", date: "2026-10-15", url: "https://machinelearning.apple.com/research/mlx-distributed-inference" },
        { title: "MLX", publisher: "GitHub — ml-explore", date: "2023-12-06", url: "https://github.com/ml-explore/mlx" }
      ],
      tags: ["hardware", "local-inference", "mlx"]
    },

    {
      updated: "2026-12-31", previous: {"updated":"2026-12-29","stance":22},
      id: "xai", name: "xAI / SpaceX Super Intelligence", short: "xAI", kind: "company",
      role: "Developer of Grok, now part of SpaceX",
      stance: 16, trend: "closed", trendNote: "SpaceX pledges support for AI research in the Grok 5 beta. The public weight releases still stop at Grok 2.",
      confidence: "strong", image: "assets/img/xai.png", mono: "xAI",
      summary: "SpaceX says Grok 5 will answer legitimate machine learning questions. That matters to researchers who want help building models of their own. SpaceX still decides who gets into the beta, restricts competing uses and keeps the weights private. The most recent Grok that anyone can download is Grok 2, which Musk announced as Grok 2.5.",
      actions: [
        { date: "2026-12-31", title: "Commits to supporting machine learning research with Grok 5", detail: "SpaceX says Grok 5 is designed to help with legitimate machine learning work. Musk said the team had taken care to preserve that capability. Grok 5 with Grok Build ranked first on FrontierRSI v1.2, a test of AI research tasks. That result leaves open which requests the public service will accept.", src: [6, 12, 13, 14] },
        { date: "2026-12-31", title: "Opens applications for a limited Grok 5 beta", detail: "People can apply to test Grok 5. The developer documentation limits beta API access to selected enterprise teams. SpaceX announced no general release date or weight download. The public xAI catalogue still lists Grok-1 and Grok-2.", src: [11, 7, 9, 10] },
        { date: "2026-12-29", title: "Keeps the Grok 4.8 beta inside SpaceX, Tesla and trusted partners", detail: "Musk answered a post that expected a public release by saying the model was just beta testing within SpaceX, Tesla and trusted partners. He named no public date and published no weights.", src: [4, 5] },
        { date: "2026-10-27", title: "Sets conditions on training other models with Grok outputs", detail: "Section 3.2 of the standard enterprise terms requires express permission in the customer’s order form to train AI systems on Grok outputs. The agreement treats beta offerings separately, so individual beta terms may differ.", src: [16] },
        { date: "2026-08-14", title: "Restricts the use of Grok to build competing products", detail: "The published use policy covers consumers, developers and businesses. It restricts using the service or its outputs to develop products or services that compete with SpaceX Super Intelligence, including indirect competition.", src: [15] },
        { date: "2026-07-24", title: "Absent from the open-weights letter", detail: "xAI is not among the 25 founding signatories or the later additions, unlike Nvidia, Meta, Microsoft, OpenAI, Google and Amazon.", src: [0] },
        { date: "2026-07", title: "Open-sources its Grok Build coding agent", detail: "A tool release, not model weights; the Grok frontier models remain closed.", src: [1] },
        { date: "2025-08-23", title: "Releases Grok 2.5 weights", detail: "The checkpoint is available under the Grok 2 Community Licence. At the time, Musk estimated that Grok 3 weights would follow in about six months.", src: [2, 8] },
        { date: "2024-03-17", title: "Releases Grok-1 weights under Apache 2.0", detail: "A genuine permissive release that established xAI's open reputation.", src: [3] }
      ],
      reasons: [
        "Help designing experiments or debugging training code can make it easier for independent teams to build their own models. SpaceX gets credit for explicitly supporting that work.",
        "The use policy still limits competing projects. Access to a capable assistant gives a researcher less control than a copy they can run independently.",
        "Grok-1 and Grok-2 remain available. Musk’s estimated date for Grok 3 weights has passed, and the newest model still depends on SpaceX for access."
      ],
      caution: "Grok 5 is in limited beta. The score gives partial credit for the research commitment. General availability, actual behaviour at scale and any future weight release remain open questions.",
      sources: [
        { title: "OpenAI signs open-weights letter; Anthropic and xAI hold out", publisher: "AI Stock Wire", date: "2026-07-25", url: "https://aistockwire.com/blog/openai-signs-open-weights-letter-anthropic-holdout-july-2026" },
        { title: "xAI and Grok history, 2023–2026", publisher: "Taskade", date: "2026-10-10", url: "https://www.taskade.com/blog/xai-grok-history" },
        { title: "Grok 2.5 open weights", publisher: "AI Release Tracker", date: "2025-08-23", url: "https://aireleasetracker.com/model/xai/grok-2.5" },
        { title: "Why Elon Musk's 'open-sourcing' Grok matters — and why it doesn't", publisher: "TechCrunch", date: "2024-03-18", url: "https://techcrunch.com/2024/03/18/why-elon-musks-ai-company-open-sourcing-grok-matters-and-why-it-doesnt/" },
        { title: "Just beta testing within SpaceX, Tesla and trusted partners", publisher: "Elon Musk on X", date: "2026-12-29", url: "https://x.com/elonmusk/status/2137710054447194571" },
        { title: "Musk says Grok 4.8 testing stays inside Tesla and SpaceX", publisher: "Benzinga", date: "2026-12-29", url: "https://www.benzinga.com/trading-ideas/long-ideas/26/12/64481580/elon-musk-grok-4-8-testing" },
        { title: "Introducing Grok 5 · support for machine learning and beta access", publisher: "SpaceX Super Intelligence", date: "2026-12-31", url: "https://spacexsi.com/news/grok-5" },
        { title: "Public Grok weight repositories · checked 31 December", publisher: "xAI on Hugging Face", date: "2026-12-31", url: "https://huggingface.co/xai-org" },
        { title: "Musk announces Grok 2.5 weights and sets a target for Grok 3", publisher: "TechCrunch", date: "2025-08-24", url: "https://techcrunch.com/2025/08/24/elon-musk-says-xai-has-open-sourced-grok-2-5/" },
        { title: "Musk describes the limited Grok 5 test", publisher: "Tesla North", date: "2026-12-30", url: "https://teslanorth.com/2026/12/30/grok-5-beta-select-users-musk/" },
        { title: "Grok 5 and River-1-Base · who can run each model", publisher: "Simon Willison", date: "2026-12-31", url: "https://simonwillison.net/2026/Dec/31/grok-5-river-1/" },
        { title: "Grok 5 Beta · eligibility for API access", publisher: "SpaceXSI Docs", date: "2026-12-31", url: "https://docs.grok.com/developers/grok-5-beta" },
        { title: "Musk on Grok 5’s support for AI research", publisher: "Elon Musk on X", date: "2026-12-31", url: "https://x.com/elonmusk/status/2138751939575746665" },
        { title: "Grok 5 beta access and Musk’s statement on research", publisher: "TestingCatalog", date: "2026-12-31", url: "https://www.testingcatalog.com/spacexsi-launches-grok-5-in-closed-beta-and-ultra-users/" },
        { title: "FrontierRSI v1.2 · AI research leaderboard on 31 December", publisher: "Abundant AI", date: "2026-12-31", url: "https://www.frontier-rsi.org/" },
        { title: "Acceptable Use Policy · restrictions on competing uses", publisher: "SpaceX Super Intelligence", date: "2026-08-14", url: "https://spacexsi.com/legal/acceptable-use-policy" },
        { title: "Enterprise terms · sections 1.4 and 3.2 on betas and training with outputs", publisher: "SpaceX Super Intelligence", date: "2026-10-27", url: "https://spacexsi.com/legal/terms-of-service-enterprise" }
      ],
      tags: ["mixed", "grok", "open-weights", "grok-4.8", "grok-5", "spacexsi", "spacexai", "ai-research", "machine-learning", "ai/ml"]
    },

    {
      updated: "2026-12-08",
      id: "microsoft", name: "Microsoft", short: "Microsoft", kind: "company",
      role: "Ships open Phi; now wants a government halt on the frontier",
      stance: -28, trend: "closed", trendNote: "December ask is a release veto on frontier models. Open weights stay carved out.",
      confidence: "moderate", image: "assets/img/microsoft.jpg", mono: "MS",
      summary: "Microsoft still ships the open Phi line and its CEO signed the July 2026 open-weights letter. On 8 December 2026 he asked for legal limits on the most dangerous AI capabilities, government evaluations of advanced frontier models, and cloud providers who know which customers are accessing models. Brad Smith's blog, which that post points to, asks for legal authority to halt and delay a frontier release judged too dangerous, and says that testing mandate should not cover models below the true frontier, including the open-weight ecosystem. A hand that can hold a frontier release back is closed. The carve-out, Phi, and the July letter are why this stops well short of a weights ban.",
      actions: [
        { date: "2026-12-08", title: "Calls for a government halt on frontier releases", detail: "Nadella posts five asks, led by legal limits on the most dangerous capabilities and government evaluations of advanced frontier models. Smith's blog says the government should have explicit legal authority to halt and delay a model deemed too dangerous, and that this requirement should not be placed on models that are not at the true frontier, including the open-weight ecosystem. The same-day white paper says government testing at the true frontier should be mandatory before release, and that secure open-weight models expand access and choice.", src: [2, 3, 4] },
        { date: "2026-07-24", title: "Signs the open-weights letter at launch", detail: "Nadella posts nine minutes after Huang: 'Open-weight models are essential to a healthy AI ecosystem.'", src: [0] },
        { date: "2026", title: "Keeps shipping open Phi models", detail: "The Phi family remains a substantial open-weight line (dozens of checkpoints), even as Microsoft's frontier access runs through OpenAI.", src: [1] }
      ],
      reasons: [
        "December 2026 ask: legal limits on the most dangerous capabilities, mandatory government testing before a true-frontier release, and authority to halt that release.",
        "The same documents carve the open-weight ecosystem out of that testing mandate. Phi is still shipping, and the July open-weights letter still stands.",
        "The frontier it sells through Azure remains OpenAI's closed models. Cloud know-your-customer rules are a gate on who may use hosted high-risk capabilities, not a ban on publishing weights."
      ],
      caution: "The post, the blog, and the white paper agree on a frontier release gate and on leaving ordinary open-weight models outside it. 'True frontier' is not defined as a compute threshold. The July open-weights sentence is still Nadella's, and it is not withdrawn.",
      sources: [
        { title: "Satya Nadella: 'Open-weight models are essential to a healthy AI ecosystem'", publisher: "X", date: "2026-07-24", url: "https://x.com/satyanadella/status/2080646162483417097" },
        { title: "Microsoft Phi and MAI model list", publisher: "LLMLearner", date: "2026-11", url: "https://llmlearner.com/providers/microsoft" },
        { title: "Satya Nadella: 'AI safety can't wait'", publisher: "X", date: "2026-12-08", url: "https://x.com/satyanadella/status/2130308889682063790" },
        { title: "AI safety can't wait", publisher: "Brad Smith / Microsoft", date: "2026-12-08", url: "https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/" },
        { title: "AI Safety Can't Wait", publisher: "Microsoft", date: "2026-12-08", url: "https://aka.ms/AISafetyPolicyPaper" }
      ],
      tags: ["phi", "openai", "frontier-gate"]
    },

    {
      updated: "2026-12-26", previous: {"updated":"2026-12-07","stance":-58},
      id: "openai", name: "OpenAI", short: "OpenAI", kind: "company",
      role: "GPT models, ChatGPT and the gpt-oss releases",
      stance: -65, trend: "closed", trendNote: "Access to GPT-Ada now depends on the partner and the project.",
      confidence: "strong", image: "assets/img/openai.jpg", mono: "OA",
      summary: "OpenAI has shown that it can put capable weights in people’s hands with gpt-oss. Its new Voyager programme gives OpenAI much more control. The company picks the partners, approves the work and may run the experiments itself.",
      actions: [
        { date: "2026-12-23", title: "CEO proposes a federal regulator for the largest labs", detail: "Sam Altman wants common limits for advanced systems that could cause catastrophic harm. Labs would need to show they can safely go beyond those limits.", src: [5, 6] },
        { date: "2026-12-21", title: "Gives selected partners access to GPT-Ada through Voyager", detail: "OpenAI started with a small group of companies and research institutions. It will approve individual projects. Some partners will use Codex, the API or partner services. For others, OpenAI staff will run experiments on their behalf.", src: [7] },
        { date: "2026-10-20", title: "In-house lobbying names safety frameworks, not open weights", detail: "OpenAI OpCo's third-quarter LD-2 lists federal AI safety and oversight frameworks, the Thune-Klobuchar discussion draft, the Secure Frontier AI Act, and frontier-model cybersecurity evaluations. It does not name open weights, distillation, or export controls. The second-quarter filing was broader: artificial intelligence, cloud, cybersecurity, copyright. An LD-2 names the subject. It does not record the ask, so the July allegation of a ban on open rivals stays an allegation.", src: [4] },
        { date: "2026-08-10", title: "Free ChatGPT tier limited to one model", detail: "As of August 2026, free accounts can use only GPT-5.6 Luna; Terra and Sol require a subscription or API payment. Access is tiered by model, not just by message count.", src: [0] },
        { date: "2026-07-25", title: "Signs the open-weights letter — a day late", detail: "OpenAI joins after the launch, following Altman's 'both open source and proprietary models' post; critics noted it was absent from the founding list.", src: [1] },
        { date: "2026-07-21", title: "Accused of lobbying against open rivals", detail: "White House AI czar David Sacks accuses OpenAI and Anthropic of pushing Washington to ban open-weight competitors like Meta's Llama — an allegation, not a confirmed policy.", src: [2] },
        { date: "2025-08-05", title: "Releases gpt-oss-120b and gpt-oss-20b", detail: "Its first open-weight LLMs since GPT-2, Apache 2.0 — but positioned as a complement to the closed hosted frontier, and there has been no newer open line since.", src: [3] }
      ],
      reasons: [
        "OpenAI decides who can use GPT-Ada and for which projects. It has offered no download through Voyager.",
        "The company signed a letter defending open weights and released two models under Apache 2.0 in 2025.",
        "Its CEO now favours federal limits on the capabilities of the most advanced systems."
      ],
      caution: "Voyager is an initial rollout. OpenAI says it wants to use the results to inform wider access. Altman’s agency is a proposal and would apply only to a narrow group of developers.",
      sources: [
        { title: "ChatGPT: what's free in 2026 and what isn't", publisher: "Engadget", date: "2026-08-12", url: "https://www.engadget.com/2234173/chatgpt-free-features-2026/" },
        { title: "OpenAI signs open-weights letter; Anthropic and xAI hold out", publisher: "AI Stock Wire", date: "2026-07-25", url: "https://aistockwire.com/blog/openai-signs-open-weights-letter-anthropic-holdout-july-2026" },
        { title: "Sacks accuses top AI labs of lobbying to ban open-source rivals", publisher: "Startup Fortune", date: "2026-07-21", url: "https://startupfortune.com/david-sacks-accuses-top-ai-labs-of-lobbying-to-ban-open-source-rivals/" },
        { title: "Introducing gpt-oss", publisher: "OpenAI", date: "2025-08-05", url: "https://openai.com/index/introducing-gpt-oss/" },
        { title: "LD-2, OpenAI OpCo, third quarter 2026", publisher: "LDA / US Senate", date: "2026-10-20", url: "https://lda.gov/filings/public/filing/81e83fa3-9a11-4cbd-be37-3032cb4696f4/print/" },
        { title: "Sam Altman proposes a new federal agency", publisher: "TechCrunch", date: "2026-12-23", url: "https://techcrunch.com/2026/12/23/sam-altman-proposes-a-new-federal-agency-says-ai-safety-requires-the-attention-of-the-federal-government/" },
        { title: "Altman’s full proposal on common limits and inspections", publisher: "Tom’s Guide", date: "2026-12-23", url: "https://www.tomsguide.com/ai/openais-sam-altman-says-ai-is-now-smarter-than-people-in-some-important-ways-and-pitches-a-new-federal-agency" },
        { title: "Introducing OpenAI Voyager · availability", publisher: "OpenAI", date: "2026-12-21", url: "https://openai.com/index/voyager/" }
      ],
      tags: ["openai", "gpt-oss", "gpt-ada", "voyager", "api-access", "regulation"]
    },

    {
      updated: "2026-12-31", previous: {"updated":"2026-12-08","stance":-84},
      id: "anthropic", name: "Anthropic", short: "Anthropic", kind: "company",
      role: "Claude developer and advocate for mandatory testing",
      stance: -90, trend: "closed", trendNote: "Opus 5.6 routes some AI researchers to an older model.",
      confidence: "strong", image: "assets/img/anthropic.jpg", mono: "A",
      summary: "Anthropic keeps Claude’s weights private and now limits how customers can use its newest Opus model to build other language models. Its internal research models have different rules. The company also wants the government to be able to stop risky training runs and releases, including its own.",
      actions: [
        { date: "2026-12-28", title: "Discloses and removes a test for resold Claude accounts", detail: "Anthropic said it tested ways to identify accounts resold to banned users or people in unsupported regions. The test ran from 15 to 27 December on fewer than 10% of personal desktop accounts. The company said it did not read chats or typed text and was deleting the data.", src: [11, 12] },
        { date: "2026-12-21", title: "Routes pretraining research away from Claude Opus 5.6", detail: "In the Claude apps, a request flagged as work on pretraining a language model switches to Opus 5.5 with a notice. API developers can opt into that fallback. Anthropic also trained both new 5.6 models to limit their help with this research.", src: [8, 9] },
        { date: "2026-12-21", title: "Reports a two-week delay on some of its own research", detail: "Anthropic says it held back a new internal model for 14 days from work aimed at building a more capable successor. Staff could use it for safety work after review and continue other research with earlier models.", src: [10] },
        { date: "2026-12-18", title: "Explains why customers and staff get different research tools", detail: "Co-founder Sam McCandlish said the pretraining limits would cover language models of every size. Anthropic excludes its internal research models from these particular limits. It also backs legal waiting periods for frontier developers.", src: [9] },
        { date: "2026-12-08", title: "Prohibits using Claude to break widely used cryptography, or to solve the math under it", detail: "The usage policy's new section, 'Do Not Develop Cryptographic Attacks,' forbids novel or improved methods to break widely used cryptography, including legacy schemes, and novel techniques for solving the mathematical problems that cryptography relies on. The written policy still allows teaching published work, implementing cryptography, designing new schemes, and unrelated math research. The safeguard Anthropic switched on the same day may block some of that anyway, including new cryptography design and overlapping number theory and computational complexity, and it applies to every customer, including the Cyber Verification Program.", src: [6, 7] },
        { date: "2026-10-20", title: "In-house lobbying names export controls, distillation and OVERWATCH", detail: "Anthropic's own third-quarter LD-2, and the second-quarter filing posted 20 July, list the AI OVERWATCH Act, the MATCH Act and the Chip Security Act under export controls and distillation, plus the BIS AI diffusion rule. An LD-2 names the subject. It does not say whether the ask was to tighten or loosen. The public position is still no ban on open weights, with chip controls and anti-distillation rules.", src: [4, 5] },
        { date: "2026-07-27", title: "Publishes its open-weights position: no ban, but testing for all", detail: "Amodei says open-weight models without dangerous capabilities are a public good, but calls for mandatory pre-release safety testing of every capable model, tighter chip controls and action against distillation.", src: [0] },
        { date: "2026-07-24", title: "The conspicuous holdout on the open-weights letter", detail: "Anthropic does not sign the Nvidia/Microsoft letter and declines to comment — the only major US frontier lab absent at launch.", src: [1] },
        { date: "2026-06", title: "Pushes a crackdown on Chinese distillation", detail: "Tells Congress that Alibaba's Qwen used ~25,000 fake accounts for 29 million Claude exchanges — part of its case for policy intervention against open rivals.", src: [2] },
        { date: "2026-02", title: "Anthropic puts $20M into the pro-regulation Public First network", detail: "Plus $1M personally from Amodei; the PAC backs candidates who want stronger AI guardrails and mandatory testing.", src: [3] }
      ],
      reasons: [
        "Researchers using the Claude apps can lose access to the newest model in the middle of a task. Anyone running their own copy would control that choice.",
        "Anthropic asks for legal power to stop risky releases and a waiting period for all frontier labs.",
        "The company tried a shorter delay on some of its own work. That matters, though its internal models still have capabilities it withholds from users."
      ],
      caution: "The desktop test concerned account access and ended in December. The score rests on private weights, the research limits and Anthropic’s push for release controls. The company opposes a blanket ban on open weights.",
      sources: [
        { title: "Our position on open-weights models", publisher: "Anthropic / Dario Amodei", date: "2026-07-27", url: "https://www.anthropic.com/news/position-open-weights-models" },
        { title: "OpenAI signs open-weights letter; Anthropic hasn't", publisher: "AI Stock Wire", date: "2026-07-25", url: "https://aistockwire.com/blog/openai-signs-open-weights-letter-anthropic-holdout-july-2026" },
        { title: "Anthropic accuses Alibaba's Qwen of largest Claude distillation", publisher: "AI Weekly", date: "2026-06-24", url: "https://aiweekly.co/alerts/anthropic-accuses-alibabas-qwen-of-largest-claude-distillation" },
        { title: "Anthropic gives $20 million to group pushing for AI regulations", publisher: "CNBC", date: "2026-02-12", url: "https://www.cnbc.com/2026/02/12/anthropic-gives-20-million-to-group-pushing-for-ai-regulations-.html" },
        { title: "LD-2, Anthropic in-house, third quarter 2026", publisher: "LDA / US Senate", date: "2026-10-20", url: "https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/" },
        { title: "LD-2, Anthropic in-house, second quarter 2026", publisher: "LDA / US Senate", date: "2026-07-20", url: "https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/" },
        { title: "Updates to our Usage Policy and cyber safeguards for cryptanalysis", publisher: "Anthropic", date: "2026-12-08", url: "https://claude.com/changelog/cyber-safeguards-cryptanalysis" },
        { title: "Usage Policy: Do Not Develop Cryptographic Attacks", publisher: "Anthropic", date: "2026-12-08", url: "https://www.anthropic.com/legal/aup" },
        { title: "Claude Opus 5.6 and Sonnet 5.6 · limits on pretraining research", publisher: "Anthropic", date: "2026-12-21", url: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6" },
        { title: "Expanding our safeguards on AI research", publisher: "Sam McCandlish · Anthropic", date: "2026-12-18", url: "https://www.anthropic.com/news/expanding-safeguards-ai-research" },
        { title: "Report on the first internal waiting period", publisher: "Anthropic", date: "2026-12-21", url: "https://www.anthropic.com/news/piloting-a-speed-limit" },
        { title: "Removing a fraud prevention test from Claude", publisher: "Anthropic", date: "2026-12-28", url: "https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude" },
        { title: "Axios reviews the Claude Desktop account test and Anthropic’s response", publisher: "Axios", date: "2026-12-29", url: "https://www.axios.com/2026/12/29/anthropic-backlash-claude-secret-tracking-tool" }
      ],
      tags: ["claude", "opus-5.6", "pretraining", "safety", "release-controls", "export-controls"]
    },

    {
      updated: "2026-12-29",
      id: "openbmb", name: "OpenBMB", short: "OpenBMB", kind: "company",
      role: "MiniCPM models from Tsinghua’s THUNLP lab and ModelBest",
      stance: 84, trend: "open", trendNote: "MiniCPM-o 5.5 weights are downloadable under Apache 2.0.",
      confidence: "moderate", image: null, mono: "OB",
      summary: "OpenBMB published MiniCPM-o 5.5 on 29 December 2026. The 35-billion-parameter model, with about 3 billion parameters active, can be downloaded from Hugging Face and ModelScope. The weights and code are under Apache 2.0, and the project also posts quantized files for local use. An API had been available since 23 December. The download is what lets someone run the model without staying on that service.",
      actions: [
        { date: "2026-12-29", title: "Publishes MiniCPM-o 5.5 weights under Apache 2.0", detail: "The project announced that the blog, weights and deployment guides were available. Hugging Face lists BF16 files and GGUF, AWQ and GPTQ packages. The model card says the weights and code use the Apache License 2.0.", src: [0, 1, 2] },
        { date: "2026-12-23", title: "Opens a MiniCPM-o 5.5 API before the weights", detail: "The repository news lists an API release on 23 December. That service let people try the model through OpenBMB’s platform. The weight files followed on 29 December.", src: [1] }
      ],
      reasons: [
        "The weights are public, so a developer can run and adapt the model without an OpenBMB account.",
        "Apache 2.0 lets people use, modify and redistribute the files, including for commercial work.",
        "Quantized packages make local use more practical than the full BF16 download alone."
      ],
      caution: "This card scores the MiniCPM-o 5.5 release. It is not a judgment of every earlier MiniCPM model. The hosted API remains a separate way to use the same model.",
      sources: [
        { title: "MiniCPM-o 5.5 · weights and Apache 2.0 licence", publisher: "OpenBMB on Hugging Face", date: "2026-12-29", url: "https://huggingface.co/openbmb/MiniCPM-o-5_5" },
        { title: "MiniCPM-o · open-source release notes", publisher: "OpenBMB on GitHub", date: "2026-12-29", url: "https://github.com/OpenBMB/MiniCPM-o" },
        { title: "MiniCPM-o 5.5 model guide", publisher: "OpenBMB", date: "2026-12-29", url: "https://github.com/OpenBMB/MiniCPM-o/blob/main/docs/minicpm_o5dot5_en.md" }
      ],
      tags: ["open-weights", "apache-2.0", "minicpm", "china"]
    },

    {
      updated: "2026-12-29",
      id: "sand-ai", name: "Sand AI", short: "Sand AI", kind: "company",
      role: "MAGI video and audio models",
      stance: 52, trend: "open", trendNote: "MAGI-2 weights are downloadable. Commercial use needs a separate licence.",
      confidence: "moderate", image: null, mono: "SA",
      summary: "Sand AI posted the MAGI-2 weights so people can download a 482-billion-parameter model that generates video and sound together. The files are public. The community licence allows personal, academic and other non-commercial use. A company that wants to use the model, including for internal tests, needs a separate written licence. The weights also may not be used to train other models without permission. Running the release as published takes eight GPUs with about 240 GB of memory each.",
      actions: [
        { date: "2026-12-28", title: "Posts MAGI-2 weights under a non-commercial licence", detail: "The Hugging Face repository holds the 482B transformer weights. The model card says non-commercial use is free and that any commercial use, including hosted service and for-profit internal evaluation, needs a separate written licence. It also bars using MAGI-2 or its outputs to train other models without written permission. The licence file is dated 29 December 2026.", src: [0, 1, 2] }
      ],
      reasons: [
        "The weights can be downloaded, so researchers can inspect and run the model outside Sand AI’s hosted service.",
        "The licence withholds commercial use unless Sand AI grants a separate deal.",
        "The ban on training other models limits how far the release can travel into later systems."
      ],
      caution: "Downloadable weights count as open access here. The non-commercial terms and the hardware requirement still decide who can actually use this release. A hosted MAGI-2 service is a different product from the download.",
      sources: [
        { title: "MAGI-2 · weights, hardware and licence summary", publisher: "Sand AI on Hugging Face", date: "2026-12-28", url: "https://huggingface.co/sand-ai/MAGI-2" },
        { title: "MAGI Model Community License Agreement v1.0", publisher: "Sand AI on Hugging Face", date: "2026-12-29", url: "https://huggingface.co/sand-ai/MAGI-2/blob/main/LICENSE" },
        { title: "Sand AI releases MAGI-2 weights", publisher: "TechMeasured", date: "2026-12-28", url: "https://techmeasured.com/ai/sand-ai-magi-2-482b-video-audio-open-weights-eight-240gb-gpus-no-commercial-use" }
      ],
      tags: ["open-weights", "video", "non-commercial", "magi-2"]
    },

    {
      updated: "2026-12-31",
      id: "river-ai", name: "River AI", short: "River AI", kind: "company",
      role: "US lab behind River-1-Base and a service for training open models",
      stance: 86, trend: "open", trendNote: "Published the full base model and lets customers take trained weights elsewhere.",
      confidence: "strong", image: "assets/img/river-ai.webp", mono: "RA",
      summary: "River AI put all 2.66 trillion parameters of River-1-Base up for download. A team with enough hardware can train its own version, run it outside River’s cloud and sell a product built on it. River also lets paying customers export the weights they train on its servers.",
      actions: [
        { date: "2026-12-31", title: "Releases River-1-Base and revises the licence twice on launch day", detail: "River published 254 weight files and code for running the model. It uses 52.8 billion parameters per token. The final revision that day allows commercial reuse and redistribution. Under section 10, a model created, trained or improved with the covered work must include “River” in its name when released externally.", src: [0, 1, 2, 3, 4, 8] },
        { date: "2026-08-11", title: "Explains how it will sell training while giving away weights", detail: "Co-founder Igor Babuschkin said River planned to publish the models it pretrains and charge for tools to customise them. River named Nvidia, AMD Ventures and Y Combinator among its backers.", src: [5, 6, 7] }
      ],
      reasons: [
        "Anyone can obtain the base weights and adapt them without an invitation or a River account.",
        "Teams that use River’s training service can take their finished model to another provider.",
        "The custom licence has naming, notice and acceptable-use conditions. The public download and commercial rights carry the most weight here."
      ],
      caution: "This is a base model for text completion and further training. It needs additional work to behave like a chat assistant. The full download is 5.32 TB, well beyond a typical laptop.",
      sources: [
        { title: "Introducing River-1-Base · release and weight export options", publisher: "River AI", date: "2026-12-31", url: "https://river.ai/river-1-base" },
        { title: "River-1-Base · model card and storage requirements", label: "Model card", publisher: "River AI on Hugging Face", date: "2026-12-31", url: "https://huggingface.co/riverai-org/River-1-Base" },
        { title: "River-1-Base · downloadable weights and code", label: "Weight files", publisher: "Hugging Face", date: "2026-12-31", url: "https://huggingface.co/riverai-org/River-1-Base/tree/main" },
        { title: "River Open Model License Agreement · sections 2, 4, 10 and 11", label: "Licence", publisher: "River AI on Hugging Face", date: "2026-12-31", url: "https://huggingface.co/riverai-org/River-1-Base/blob/89ec1a28776df17cd27a4289a83b4ff00e93e298/LICENSE" },
        { title: "River-1-Base · launch-day licence revisions through 89ec1a2", label: "Revision history", publisher: "Hugging Face", date: "2026-12-31", url: "https://huggingface.co/riverai-org/River-1-Base/commits/main" },
        { title: "Interview with Igor Babuschkin on ownership and training", publisher: "General Catalyst", date: "2026-08-11", url: "https://www.generalcatalyst.com/stories/own-your-ai-experience" },
        { title: "River AI’s funding and model customisation tools", publisher: "Reuters via Investing.com", date: "2026-08-11", url: "https://www.investing.com/news/stock-market-news/xai-cofounders-startup-river-ai-raises-11-billion-to-expand-custom-ai-tools-4851820" },
        { title: "Seed and Series A investors and training service", publisher: "River AI", date: "2026-08-11", url: "https://river.ai/series-seed-series-a-funding" },
        { title: "Grok 5 and River-1-Base · who can run each model", publisher: "Simon Willison", date: "2026-12-31", url: "https://simonwillison.net/2026/Dec/31/grok-5-river-1/" }
      ],
      tags: ["open-weights", "river-1-base", "river 1", "2.66t", "united states", "self-hosting"]
    },

    {
      updated: "2026-12-31",
      id: "thinking-machines", name: "Thinking Machines Lab", short: "Thinking Machines", kind: "company",
      role: "US developer of the Inkling model family and Tinker training service",
      stance: 88, trend: "open", trendNote: "Published both the trained assistant and the underlying base model for Inkling 2 Mini.",
      confidence: "strong", image: "assets/img/thinking-machines.webp", mono: "TM",
      summary: "Thinking Machines lets people download several generations of Inkling. For Inkling 2 Mini, the lab went a step further. It released the model from before it was trained to follow instructions, giving other researchers a starting point for building a different assistant.",
      actions: [
        { date: "2026-12-11", title: "Publishes Inkling 2 Mini Base under Apache 2.0", detail: "The lab put the pretrained weights on Hugging Face. Researchers can study the model before instruction tuning, compare it with the finished assistant and try their own training methods.", src: [0, 1] },
        { date: "2026-11-20", title: "Releases Inkling 2 Mini for download", detail: "The text and image model ships under Apache 2.0. Developers can run it on their own hardware or use Tinker. Fermion Research later compressed it for smaller computers.", src: [2, 3] },
        { date: "2026-11-12", title: "Follows a week of hosted access with the Inkling 2 Small weights", detail: "The 5 November launch began on Tinker while the lab arranged outside testing. On 12 November it added a public download under Apache 2.0.", src: [4, 5] },
        { date: "2026-07-31", title: "Sets out its approach to staged releases", detail: "The lab argued that public weights let people inspect and change a model’s behaviour. It also reserved the option to limit access based on safety evaluations.", src: [6] }
      ],
      reasons: [
        "The lab followed through on a dated promise to move from hosted access to public weights.",
        "Publishing both versions of Mini gives outsiders more control over how the model learns to respond.",
        "The lab still decides which future models pass its release tests."
      ],
      sources: [
        { title: "Inkling 2 Mini Base · research release", publisher: "Thinking Machines Lab", date: "2026-12-11", url: "https://thinkingmachines.ai/news/inkling-2-mini-base/" },
        { title: "Inkling 2 Mini Base · weights and Apache 2.0 terms", publisher: "Hugging Face", date: "2026-12-11", url: "https://huggingface.co/thinkingmachines/Inkling-2-Mini-Base" },
        { title: "Inkling 2 Mini · model card and local setup", publisher: "Thinking Machines Lab", date: "2026-11-20", url: "https://thinkingmachines.ai/model-card/inkling-2-mini/" },
        { title: "How Fermion adapted Inkling 2 Mini to fit smaller machines", publisher: "Tom’s Hardware", date: "2026-12-26", url: "https://www.tomshardware.com/tech-industry/artificial-intelligence/ai-startup-crams-26-4b-reasoning-model-into-4-8gb-file-for-fanless-macbook-air-and-8gb-nvidia-gpus-neutrino-2-hits-102-tokens-per-second-but-early-testers-report-endless-loops" },
        { title: "Introducing Inkling 2 Small · 12 November update", publisher: "Thinking Machines Lab", date: "2026-11-12", url: "https://thinkingmachines.ai/news/inkling-2-small/" },
        { title: "Inkling 2 Small · model weights and licence", publisher: "Hugging Face", date: "2026-11-12", url: "https://huggingface.co/thinkingmachines/Inkling-2-Small" },
        { title: "A Safe Path to Open Weights", publisher: "Thinking Machines Lab", date: "2026-07-31", url: "https://thinkingmachines.ai/blog/a-safe-path-to-open-weights/" }
      ],
      tags: ["open-weights", "inkling", "tinker", "apache-2.0", "united states"]
    },

    {
      updated: "2026-12-31",
      id: "perplexity", name: "Perplexity", short: "Perplexity", kind: "company",
      role: "AI search provider and developer of Hydra 1 Flash",
      stance: 68, trend: "open", trendNote: "Published both its research model and the software that coordinates agents.",
      confidence: "moderate", image: "assets/img/perplexity.webp", mono: "P",
      summary: "Perplexity released Hydra 1 Flash so developers can run a research model on their own servers. It also published the software that lets several copies split up a question, share findings and check one another’s work. The company’s web search remains a separate service.",
      actions: [
        { date: "2026-12-16", title: "Publishes Hydra 1 Flash and its research tools", detail: "Perplexity adapted GLM-5.3-Flash into a 321-billion-parameter model. The weights carry an MIT licence. The software for running a team of agents uses Apache 2.0 and can connect to a local model server.", src: [0, 1, 2, 3] }
      ],
      reasons: [
        "Others can operate the model and modify how the agents work together.",
        "The default setup uses an API key for Perplexity search. Downloading Hydra does not give a developer a copy of its search index."
      ],
      caution: "This placement rests on the Hydra release. Perplexity also sells hosted search and model access.",
      sources: [
        { title: "Hydra 1 Flash · licence and self-hosting instructions", publisher: "Perplexity on Hugging Face", date: "2026-12-16", url: "https://huggingface.co/perplexity-ai/hydra-1-flash/blob/main/README.md" },
        { title: "Hydra 1 Flash · release history", publisher: "Hugging Face", date: "2026-12-16", url: "https://huggingface.co/perplexity-ai/hydra-1-flash/commits/main" },
        { title: "Hydra · code, licence and API requirements", publisher: "Perplexity on GitHub", date: "2026-12-31", url: "https://github.com/perplexityai/hydra" },
        { title: "How Perplexity trained Hydra for group research", publisher: "Perplexity", date: "2026-12-16", url: "https://www.perplexity.ai/en-GB/hub/blog/hydra-multi-agent-rl-for-research" }
      ],
      tags: ["open-weights", "hydra", "search", "glm", "agents", "mit"]
    },

    {
      updated: "2026-12-31",
      id: "telegram", name: "Telegram", short: "Telegram", kind: "company",
      role: "Messaging service behind TinyASR speech recognition",
      stance: 72, trend: "open", trendNote: "Switched TinyASR to terms that also allow distribution in proprietary apps.",
      confidence: "moderate", image: "assets/img/telegram.png", mono: "TG",
      summary: "Telegram made speech recognition small enough to run on a phone without sending audio to a server. It published the language packs and then changed the licence so developers can also ship them inside closed-source apps.",
      actions: [
        { date: "2026-12-29", title: "Moves TinyASR from GPL to Apache 2.0", detail: "Telegram changed the licence on the speech models and the code that runs them. Developers can now distribute the Apache versions in proprietary software while meeting the licence’s notice requirements.", src: [0, 1, 2, 3] },
        { date: "2026-12-17", title: "Releases TinyASR for offline transcription", detail: "A developer can download just the language packs an app needs. Each takes about 30 to 38 MiB, small enough to ship with a mobile or browser app.", src: [4, 0] }
      ],
      reasons: [
        "The public files and small downloads let people transcribe speech without relying on Telegram’s servers.",
        "The original licence already permitted commercial use. The change broadens how developers can distribute their apps."
      ],
      caution: "The score covers a specialised speech model. It makes no claim about access to Telegram’s messaging infrastructure.",
      sources: [
        { title: "TinyASR · publication and licence history", publisher: "Hugging Face", date: "2026-12-29", url: "https://huggingface.co/TelegramMessenger/TinyASR/commits/main" },
        { title: "TinyASR · Apache 2.0 terms for the models", publisher: "Telegram on Hugging Face", date: "2026-12-29", url: "https://huggingface.co/TelegramMessenger/TinyASR/raw/main/LICENSE" },
        { title: "TinyASR library · licence change", publisher: "Dmytro Karaush on GitHub", date: "2026-12-29", url: "https://github.com/dkaraush/tinyasr/commit/ded454fb883c967cbb970a866170ada4b7f85fc9" },
        { title: "Telegram eases TinyASR licensing for closed-source apps", publisher: "The Defiant", date: "2026-12-29", url: "https://thedefiant.io/frontier/ai/telegram-eases-tinyasr-licensing-for-closed-source-apps" },
        { title: "TinyASR · language packs and usage", publisher: "Telegram on Hugging Face", date: "2026-12-17", url: "https://huggingface.co/TelegramMessenger/TinyASR" }
      ],
      tags: ["open-weights", "tinyasr", "speech", "offline", "apache-2.0"]
    },

    /* ---------------- PEOPLE ---------------- */

    {
      updated: "2026-12-31",
      id: "igor-babuschkin", name: "Igor Babuschkin", short: "Babuschkin", kind: "person",
      role: "River AI co-founder and CEO, formerly a co-founder of xAI",
      stance: 84, trend: "open", trendNote: "His lab followed through on his public commitment to publish pretrained weights.",
      confidence: "strong", image: null, mono: "IB",
      summary: "Babuschkin argues that people whose work helped train a model should be able to get a copy. In August he said River would make money helping customers adapt models. In December his team released River-1-Base for anyone to download.",
      actions: [
        { date: "2026-12-31", title: "His team puts River-1-Base on Hugging Face", detail: "River published the base model and described how customers can export their trained weights or keep the work on their own servers.", src: [0, 1] },
        { date: "2026-08-11", title: "Makes a public commitment to share pretrained weights", detail: "In an interview with investor General Catalyst, Babuschkin argued that pretraining draws on public work and that the resulting weights should be available to everyone.", src: [2, 3] },
        { date: "2026-06-10", title: "Introduces River AI", detail: "Babuschkin introduced an API for adapting models and set out his goal of letting people own and control the systems they use.", src: [4] }
      ],
      reasons: [
        "He made a specific commitment to publish weights, and his team delivered a model people can run independently.",
        "The business he described earns money from customisation even if the customer takes the model elsewhere."
      ],
      caution: "The release is a team effort. The score reflects his public position and what River has shipped under his leadership.",
      sources: [
        { title: "River-1-Base launch and export options", publisher: "River AI", date: "2026-12-31", url: "https://river.ai/river-1-base" },
        { title: "River-1-Base · published files", publisher: "Hugging Face", date: "2026-12-31", url: "https://huggingface.co/riverai-org/River-1-Base/tree/main" },
        { title: "Own Your AI Experience · interview with Igor Babuschkin", publisher: "General Catalyst", date: "2026-08-11", url: "https://www.generalcatalyst.com/stories/own-your-ai-experience" },
        { title: "The xAI co-founder’s new company and training service", publisher: "Reuters via Investing.com", date: "2026-08-11", url: "https://www.investing.com/news/stock-market-news/xai-cofounders-startup-river-ai-raises-11-billion-to-expand-custom-ai-tools-4851820" },
        { title: "Introducing River AI", publisher: "Igor Babuschkin · River AI", date: "2026-06-10", url: "https://river.ai/introducing-river-ai.html" }
      ],
      tags: ["open-weights", "river-ai", "river-1-base", "united states"]
    },

    {
      updated: "2026-12-31", previous: {"updated":"2026-12-26","stance":94},
      id: "jensen-huang", name: "Jensen Huang", short: "Jensen Huang", kind: "person",
      role: "CEO, Nvidia",
      stance: 90, trend: "open", trendNote: "Defends open models while proposing tighter controls on regional cloud providers.",
      confidence: "strong", image: "assets/img/jensen-huang.jpg", mono: "JH",
      summary: "Huang led a public campaign to protect open weights and defended the right of US developers to run Chinese models. In December he also outlined a plan for Nvidia to keep ownership of some systems that cloud providers use to run those models.",
      actions: [
        { date: "2026-12-20", title: "Nvidia shares his March interview on open AI", detail: "During the debate over Claude’s research restrictions, Nvidia posted an older clip of Huang arguing for open models. Its timing reflects the company’s decision to share it.", src: [5, 6] },
        { date: "2026-12-10", title: "Proposes end-user disclosure for regional cloud providers", detail: "Huang told the House Intelligence Committee that Nvidia planned to supply Vera Rubin to regional providers only if Nvidia retained the systems, could inspect them and knew who used them. He said this would help stop diversion of advanced chips.", src: [9, 10] },
        { date: "2026-11-23", title: "Reinstated as CEO after Trump intervenes", detail: "Nvidia's board reverses his resignation after Trump says he 'convinced' the board; Huang says he is 'honored to return'. The episode ties the open camp's leading CEO directly to presidential power.", src: [0, 1] },
        { date: "2026-09-03", title: "Promises hardware choice if Nvidia buys Hugging Face", detail: "In the acquisition announcement Huang said developers could keep choosing their cloud, framework and chips. Four senators later asked the Justice Department to examine whether the deal could undermine that choice.", src: [7, 8] },
        { date: "2026-07-27", title: "'Attackers have frontier AI. Defenders need a frontier AI ecosystem'", detail: "Frames open weights as a security argument, not just a business one, on the Hugging Face incident and the Open Secure AI Alliance.", src: [2] },
        { date: "2026-07-24", title: "Uses his first X post to launch the open-weights letter", detail: "A 25-company letter grows to 133 signatories in three days; the ask is that Washington not restrict open weights before demonstrating risk.", src: [3] },
        { date: "2026-07-17", title: "Defends the right to run Chinese open models", detail: "'These Chinese models are excellent. Open-source models that are excellent should be used.'", src: [4] }
      ],
      reasons: [
        "He used his first post on X to promote a coalition defending access to weights.",
        "He defended the right to run foreign models during a debate over restricting them.",
        "He made a specific commitment to keep Hugging Face usable with competing hardware.",
        "His plan would reduce cloud providers’ control of their equipment. It applies to a particular class of customers and hardware."
      ],
      caution: "Nvidia’s December post resurfaced a March interview. The September promise about the acquisition concerns future conduct, and senators have asked for an independent review.",
      sources: [
        { title: "Jensen Huang reinstated as Nvidia CEO after Trump intervenes", publisher: "The Guardian", date: "2026-11-23", url: "https://www.theguardian.com/technology/2026/nov/23/jensen-huang-reinstated-as-nvidia-chief-executive" },
        { title: "Why Trump is defending former Nvidia CEO Jensen Huang", publisher: "CNN", date: "2026-11-17", url: "https://www.cnn.com/2026/11/17/politics/trump-nvidia-jensen-huang-china" },
        { title: "50 signed Nvidia's open-weights letter; Anthropic didn't", publisher: "Native First", date: "2026-08-13", url: "https://nativefirst.ai/blog/nvidia-open-weights-letter/" },
        { title: "Open-weights letter launch coverage", publisher: "The Register", date: "2026-07-24", url: "https://www.theregister.com/ai-and-ml/2026/07/24/tech-leaders-issue-letter-to-train-uncle-sam-about-value-of-open-weight-ai/5278533" },
        { title: "Huang defends Chinese AI", publisher: "TechSpot", date: "2026-07", url: "https://www.techspot.com/news/113210-nvidia-jensen-huang-defends-chinese-ai-open-source.html" },
        { title: "Nvidia, Musk and Delangue respond to Claude research controls", publisher: "Axios", date: "2026-12-20", url: "https://www.axios.com/2026/12/20/anthropic-claude-research-nvidia-musk-ai" },
        { title: "Nvidia’s post about freedom to do research", publisher: "Nvidia AI on X", date: "2026-12-20", url: "https://x.com/NVIDIAAI/status/2134458337437864235" },
        { title: "Hugging Face acquisition agreement and hardware choice", publisher: "Jensen Huang · Nvidia", date: "2026-09-03", url: "https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/" },
        { title: "Signed letter to the Justice Department on Nvidia and Hugging Face", publisher: "US Senate", date: "2026-12-20", url: "https://www.commerce.senate.gov/wp-content/uploads/2026/12/2026.12.20-Letter-to-DOJ-re-NVIDIAs-Acquisition-of-Hugging-Face.pdf" },
        { title: "Statement to the House Intelligence Committee · regional cloud terms, page 2", publisher: "Jensen Huang", date: "2026-12-10", url: "https://www.courthousenews.com/wp-content/uploads/2026/12/jensen-huang-house-intel-cmte-opening-statement.pdf" },
        { title: "Huang outlines his plan to prevent chip diversion", publisher: "TechCrunch", date: "2026-12-10", url: "https://techcrunch.com/2026/12/10/here-is-jensen-huangs-plan-to-stop-nvidia-chip-diversion/" }
      ],
      tags: ["open-weights", "nvidia", "policy", "trump", "vera-rubin", "cloud"]
    },

    {
      updated: "2026-12-26",
      id: "mark-zuckerberg", name: "Mark Zuckerberg", short: "Mark Zuckerberg", kind: "person",
      role: "CEO, Meta",
      stance: 86, trend: "open", trendNote: "Meta followed Spark Open with a model people can run on a home computer.",
      confidence: "strong", image: "assets/img/mark-zuckerberg.jpg", mono: "MZ",
      summary: "Zuckerberg argues that giving one organisation too much control over AI is itself a risk. Meta went from promising a downloadable version of Spark to shipping it. In December the company released a smaller model under Apache 2.0 that more people can afford to run.",
      actions: [
        { date: "2026-12-18", title: "Meta releases a version of Glimmer for home computers", detail: "The company published Muse Glimmer 1.5 with an Apache 2.0 licence. A person with a suitable GPU can keep a copy and change it without going back to Meta for each request.", src: [5, 6] },
        { date: "2026-10-15", title: "Meta releases Muse Spark Open under his open-weights line", detail: "The 816B-parameter model he promised in August lands as downloadable weights, including a path to run it locally. The licence is Meta's, with limited commercial terms.", src: [3] },
        { date: "2026-08-10", title: "Warns that AI's biggest risk is one entity with too much control", detail: "Publishes the manifesto and opens Muse Glimmer under Apache 2.0, framing distributed access as the defence against concentrated AI power. The frontier Spark weights are promised, not shipped, that day.", src: [0, 4, 1] },
        { date: "2024-07-23", title: "'Open Source AI is the Path Forward'", detail: "Argues open weights expand who can build and inspect AI, and that closed approaches make the ecosystem less safe over time.", src: [2] }
      ],
      reasons: [
        "Has made open weights a public doctrine, repeatedly, over years.",
        "The company shipped Muse Spark Open, a frontier-scale downloadable model, after he promised it.",
        "Explicitly names concentration of AI power as the risk to avoid.",
        "The open flagship carries Meta's own licence. Individuals can still download, inspect and run it, which is the part that counts."
      ],
      caution: "The December release is an action by Meta under his leadership. His own case against concentration is in his earlier writing.",
      sources: [
        { title: "Zuckerberg outlines Meta's ambitions for AI", publisher: "AP", date: "2026-08-10", url: "https://apnews.com/article/meta-ai-mark-zuckerberg-artificial-intelligence-df8a4e7d7825470d09e8090367457c2c" },
        { title: "Zuckerberg manifesto pushes an open-source approach", publisher: "TechXplore", date: "2026-08-10", url: "https://techxplore.com/news/2026-08-zuckerberg-manifesto-source-approach-ai.html" },
        { title: "Open Source AI Is the Path Forward", publisher: "LWN.net", date: "2024-07-23", url: "https://lwn.net/Articles/982954/" },
        { title: "Introducing Muse Spark Open", publisher: "Meta AI Research", date: "2026-10-15", url: "https://research.meta.ai/blog/muse-spark-open" },
        { title: "Zuckerberg: AI's biggest risk is one entity with too much control", publisher: "Axios", date: "2026-08-10", url: "https://www.axios.com/2026/08/10/zuckerberg-ai-manifesto-meta" },
        { title: "Muse Glimmer 1.5 and local inference", publisher: "Meta Research", date: "2026-12-18", url: "https://research.meta.ai/blog/muse-glimmer-1-5" },
        { title: "Muse Glimmer 1.5 30B · model card and licence", publisher: "Meta on Hugging Face", date: "2026-12-18", url: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B" }
      ],
      tags: ["open-weights", "llama", "manifesto"]
    },

    {
      updated: "2026-12-05",
      id: "sundar-pichai", name: "Sundar Pichai", short: "Sundar Pichai", kind: "person",
      role: "CEO, Google and Alphabet",
      stance: 52, trend: "open", trendNote: "Uses Gemma as his open-weights credential; Gemini stays closed.",
      confidence: "moderate", image: "assets/img/sundar-pichai.jpg", mono: "SP",
      summary: "Pichai talks about open weights as a Google tradition — Gemma, open-source contributions, 'we have consistently made open weights models' — and personally signed Google onto the 2026 letter. But his company's frontier product is Gemini, sold as a closed service, so his position is strategically mixed.",
      actions: [
        { date: "2026-07-25", title: "Personally endorses the open-weights letter", detail: "Posts that he is 'very happy to support this on behalf of Google', citing Google's open-source record and the Gemma open-weight line.", src: [0] },
        { date: "2026-12-01", title: "Promotes CellGemma as an open milestone", detail: "Frames an Apache-2.0 biological model as an 'exciting milestone for AI in biology' rather than a proprietary product.", src: [1] }
      ],
      reasons: [
        "Personal, public support for the 2026 open-weights letter.",
        "Google keeps releasing genuinely useful open models under his tenure.",
        "But the flagship Gemini line he sells is closed, which caps how open his position can be."
      ],
      sources: [
        { title: "Sundar Pichai on supporting the open-weights letter", publisher: "X", date: "2026-07-25", url: "https://x.com/sundarpichai/status/2081026488158040181" },
        { title: "Google lifts the lid on its CellGemma AI model", publisher: "Pharmaphorum", date: "2026-12", url: "https://pharmaphorum.com/news/google-lifts-lid-its-cellgemma-ai-model" }
      ],
      tags: ["open-weights", "gemma", "mixed"]
    },

    {
      updated: "2026-12-26",
      id: "yann-lecun", name: "Yann LeCun", short: "Yann LeCun", kind: "person",
      role: "Turing laureate; co-founder, AMI Labs",
      stance: 84, trend: "open", trendNote: "Signs the public petition against identifying users to access covered models.",
      confidence: "strong", image: "assets/img/yann-lecun.jpg", mono: "YL",
      summary: "LeCun argues that giving a few companies control over the assistants people rely on is itself a risk. He has now put his name to a concrete access question by signing the letter opposing mandatory identity checks for downloads under TRACE.",
      actions: [
        { date: "2026-12", title: "Signs a letter opposing identity checks on covered model downloads", detail: "The public list includes his name. The letter urges Congress to reject TRACE as written and protect people’s ability to study, change and run models they obtain lawfully.", src: [3, 4, 5] },
        { date: "2026-03-10", title: "Launches AMI Labs with ~$1.03B", detail: "A Paris-based lab for world models, co-founded with Pascale Fung, after leaving Meta — a bet on a different architecture and an open research culture.", src: [0] },
        { date: "2025-07-08", title: "Defends open-source AI against restriction", detail: "At AI for Good in Geneva: restricting open research to slow rivals is 'a bit like shooting yourself in the foot'. Open systems let users choose their own biases, like reading different news sources.", src: [1] },
        { date: "2025-05-31", title: "Calls for a shared, distributed open model", detail: "At the Paris AI Action Summit, describes training open platforms across distributed data centres so many countries contribute to a common model.", src: [2] }
      ],
      reasons: [
        "He has argued publicly for a shared base of models that many people can build on.",
        "His signature supports independent access to model weights and the right to study and change them."
      ],
      caution: "The petition lists individual signers. It gives no date for LeCun’s signature and makes no claim that his employer endorsed it.",
      sources: [
        { title: "Yann LeCun's AMI Labs raises $1.03B to build world models", publisher: "TechCrunch", date: "2026-03-09", url: "https://techcrunch.com/2026/03/09/yann-lecuns-ami-labs-raises-1-03-billion-to-build-world-models/" },
        { title: "Meta's Yann LeCun defends open-source AI amid geopolitical tension", publisher: "Observer", date: "2025-07-08", url: "https://observer.com/2025/07/metas-yann-lecun-defends-open-source-a-i-amid-geopolitical-tension/" },
        { title: "LeCun: nations should contribute to a shared open-source AI model", publisher: "Business Insider", date: "2025-05-31", url: "https://www.businessinsider.com/meta-yann-lecun-shared-open-source-ai-model-2025-5" },
        { title: "Public petition to Congress on TRACE and list of signers", publisher: "Open Intelligence Foundation", date: "2026-12", url: "https://openintelligence.foundation/protect-open-models/" },
        { title: "TRACE and the public letter · signers and Ng’s newsletter", publisher: "Cowry Tech News", date: "2026-12-20", url: "https://cowrytechnews.com/trace-act-open-weight-ai-kyc-bill/" },
        { title: "H.R. 11301 · TRACE Act · identity checks and covered models", publisher: "GovInfo", date: "2026-12-09", url: "https://www.govinfo.gov/content/pkg/BILLS-119hr11301ih/pdf/BILLS-119hr11301ih.pdf" }
      ],
      tags: ["open-weights", "research", "ami-labs"]
    },

    {
      updated: "2026-12-05",
      id: "timnit-gebru", name: "Timnit Gebru", short: "Timnit Gebru", kind: "person",
      role: "Founder, DAIR Institute",
      stance: 62, trend: "open", trendNote: "Anti-concentration critique from the outside, not a lab position.",
      confidence: "moderate", image: "assets/img/timnit-gebru.jpg", mono: "TG",
      summary: "Gebru's target is concentrated AI power rather than closed weights specifically. DAIR practises 'distributed AI research', and her 2026 Right Livelihood Award citation is explicitly for 'challenging concentrated power in artificial intelligence'. That places her firmly on the open/distributed side, even though she is sceptical of the open camp's techno-optimism.",
      actions: [
        { date: "2026-09-30", title: "Awarded the 2026 Right Livelihood Award", detail: "Cited 'for challenging concentrated power in artificial intelligence and pioneering digital technology rooted in justice, lived experience and human agency'.", src: [0] },
        { date: "2026-08-13", title: "Argues the harms are here now, not hypothetical", detail: "On Democracy Now, contrasts superintelligence hype with labour, environmental and bias harms already produced by large models.", src: [1] }
      ],
      reasons: [
        "Her public work is explicitly about who owns and controls AI.",
        "DAIR is an independent, distributed research institute, not a frontier lab.",
        "She is a critic of both closed labs and the open camp's growth-at-any-cost assumptions."
      ],
      caution: "Not an open-weights policy advocate per se; placed by her anti-concentration position.",
      sources: [
        { title: "Press conference with 2026 Right Livelihood Laureate Timnit Gebru", publisher: "Right Livelihood / YouTube", date: "2026-09-30", url: "https://www.youtube.com/watch?v=lB57Pg84wEc" },
        { title: "'Deep Unlearning': Timnit Gebru on AI hype, ethics and bias", publisher: "Democracy Now!", date: "2026-08-13", url: "https://www.democracynow.org/2026/8/13/timnit_gebru" }
      ],
      tags: ["anti-concentration", "ethics", "dair"]
    },

    {
      updated: "2026-12-05",
      id: "marc-andreessen", name: "Marc Andreessen", short: "Marc Andreessen", kind: "person",
      role: "Co-founder, Andreessen Horowitz (a16z)",
      stance: 70, trend: "open", trendNote: "a16z signed the open-weights letter at launch.",
      confidence: "strong", image: "assets/img/marc-andreessen.jpg", mono: "MA",
      summary: "Andreessen has spent years calling AI regulation a cartel-building exercise and defending open-source AI as free speech. His firm signed the 2026 open-weights letter at launch and funds 'little tech' challengers to the incumbents — making him one of the open camp's most vocal VC allies.",
      actions: [
        { date: "2026-07-24", title: "a16z signs the open-weights letter at launch", detail: "One of the founding signatories alongside Nvidia, Meta, Microsoft, Mistral, Mozilla and Y Combinator.", src: [0] },
        { date: "2023-07-11", title: "'Bootleggers' want a cartel'", detail: "Argues incumbents invite regulation to build moats, and calls bans on open-source AI an attack on free speech: 'You're literally telling people they can't write code and put it on the internet.'", src: [1] }
      ],
      reasons: [
        "Consistent public position that open-source AI is a free-speech and competition issue.",
        "The firm put its name on the 2026 open-weights letter.",
        "Funds challengers rather than the closed frontier labs."
      ],
      sources: [
        { title: "Open-weights letter signatory coverage", publisher: "The Register", date: "2026-07-24", url: "https://www.theregister.com/ai-and-ml/2026/07/24/tech-leaders-issue-letter-to-train-uncle-sam-about-value-of-open-weight-ai/5278533" },
        { title: "Marc Andreessen on AI regulation: 'Bootleggers' want 'cartel'", publisher: "Fortune", date: "2023-07-11", url: "https://fortune.com/2023/07/11/vc-billionaire-marc-andreessen-ai-regulation-bootleggers-big-companies-cartel/" }
      ],
      tags: ["open-weights", "vc", "regulation"]
    },

    {
      updated: "2026-12-31", previous: {"updated":"2026-12-29","stance":26},
      id: "elon-musk", name: "Elon Musk", short: "Elon Musk", kind: "person",
      role: "SpaceX CEO and co-founder of xAI",
      stance: 22, trend: "closed", trendNote: "Says Grok 5 retains its ability to help other AI developers. Access remains selective.",
      confidence: "moderate", image: "assets/img/elon-musk.jpg", mono: "EM",
      summary: "Musk says his team deliberately preserved Grok 5’s ability to help other AI developers. That follows his public defence of independent research. His company controls who gets into the beta, and the Grok 3 weights he expected to publish in early 2026 are still missing from xAI’s public catalogue.",
      actions: [
        { date: "2026-12-31", title: "Says Grok 5 is “not nerfed” for AI research", detail: "Musk said the team retained Grok 5’s ability to help other AI developers. He pointed to the FrontierRSI research benchmark. SpaceX’s announcement also singles out legitimate machine learning work.", src: [12, 13, 7] },
        { date: "2026-12-31", title: "Announces a limited Grok 5 beta", detail: "Musk invited feedback from selected testers. SpaceX opened applications and limited API access to selected enterprise teams. The announcement included no weights.", src: [9, 8, 14] },
        { date: "2026-12-29", title: "Says the Grok 4.8 beta is limited to SpaceX, Tesla and trusted partners", detail: "Replying to a post that priced a public release, Musk wrote that the model was just beta testing within SpaceX, Tesla and trusted partners. He gave no public date and no weight download.", src: [5, 6] },
        { date: "2026-12-20", title: "Agrees with Nvidia’s defence of open research", detail: "After Anthropic announced limits on using Claude for language model research, Musk endorsed an Nvidia post questioning such restrictions. Nvidia had shared an old interview clip of Jensen Huang.", src: [2, 3, 4] },
        { date: "2026-07-24", title: "xAI stays off the open-weights letter", detail: "While Nvidia, Meta, Microsoft, OpenAI, Google and Amazon sign, xAI is absent.", src: [0] },
        { date: "2025-08-23", title: "Puts a six-month estimate on a Grok 3 release", detail: "When announcing Grok 2.5 weights, Musk said Grok 3 should follow in roughly six months. By 31 December 2026, xAI’s public Hugging Face account still listed only the first two generations.", src: [10, 11] },
        { date: "2024-03-17", title: "Open-sources Grok-1", detail: "Releases the weights under Apache 2.0, positioning xAI against 'ClosedAI' — the moment that built his open-source reputation.", src: [1] }
      ],
      reasons: [
        "His earlier releases put usable weights in other people’s hands. His new statement makes a specific commitment about the help researchers can expect from Grok 5.",
        "SpaceX’s published use policy still restricts work on competing products. The Grok 3 estimate has passed, and the latest model is only available through a service."
      ],
      caution: "Musk gave an estimate for Grok 3 and no date for Grok 5 weights. The announcement leaves open whether Grok 5 and the earlier Grok 4.8 beta were the same model.",
      sources: [
        { title: "OpenAI signs letter; Anthropic and xAI hold out", publisher: "AI Stock Wire", date: "2026-07-25", url: "https://aistockwire.com/blog/openai-signs-open-weights-letter-anthropic-holdout-july-2026" },
        { title: "Why Elon Musk's 'open-sourcing' Grok matters — and why it doesn't", publisher: "TechCrunch", date: "2024-03-18", url: "https://techcrunch.com/2024/03/18/why-elon-musks-ai-company-open-sourcing-grok-matters-and-why-it-doesnt/" },
        { title: "Reply to Nvidia AI", publisher: "Elon Musk on X", date: "2026-12-20", url: "https://x.com/elonmusk/status/2134520549023871275" },
        { title: "Nvidia, Musk and Delangue respond to Claude research controls", publisher: "Axios", date: "2026-12-20", url: "https://www.axios.com/2026/12/20/anthropic-claude-research-nvidia-musk-ai" },
        { title: "Nvidia shares Huang’s March comments on open research", publisher: "The Next Web", date: "2026-12-20", url: "https://thenextweb.com/news/nvidia-anthropic-research-block-musk-no-claude-licence" },
        { title: "Just beta testing within SpaceX, Tesla and trusted partners", publisher: "Elon Musk on X", date: "2026-12-29", url: "https://x.com/elonmusk/status/2137710054447194571" },
        { title: "Musk says Grok 4.8 testing stays inside Tesla and SpaceX", publisher: "Benzinga", date: "2026-12-29", url: "https://www.benzinga.com/trading-ideas/long-ideas/26/12/64481580/elon-musk-grok-4-8-testing" },
        { title: "Introducing Grok 5 · support for machine learning and beta access", publisher: "SpaceX Super Intelligence", date: "2026-12-31", url: "https://spacexsi.com/news/grok-5" },
        { title: "Musk describes the limited Grok 5 test", publisher: "Tesla North", date: "2026-12-30", url: "https://teslanorth.com/2026/12/30/grok-5-beta-select-users-musk/" },
        { title: "Grok 5 beta announcement", publisher: "Elon Musk on X", date: "2026-12-31", url: "https://x.com/elonmusk/status/2138440381725319215" },
        { title: "Musk announces Grok 2.5 weights and sets a target for Grok 3", publisher: "TechCrunch", date: "2025-08-24", url: "https://techcrunch.com/2025/08/24/elon-musk-says-xai-has-open-sourced-grok-2-5/" },
        { title: "Public Grok weight repositories · checked 31 December", publisher: "xAI on Hugging Face", date: "2026-12-31", url: "https://huggingface.co/xai-org" },
        { title: "Musk on Grok 5’s support for AI research", publisher: "Elon Musk on X", date: "2026-12-31", url: "https://x.com/elonmusk/status/2138751939575746665" },
        { title: "Grok 5 beta access and Musk’s statement on research", publisher: "TestingCatalog", date: "2026-12-31", url: "https://www.testingcatalog.com/spacexsi-launches-grok-5-in-closed-beta-and-ultra-users/" },
        { title: "Grok 5 Beta · eligibility for API access", publisher: "SpaceXSI Docs", date: "2026-12-31", url: "https://docs.grok.com/developers/grok-5-beta" },
        { title: "Acceptable Use Policy · restrictions on competing uses", publisher: "SpaceX Super Intelligence", date: "2026-08-14", url: "https://spacexsi.com/legal/acceptable-use-policy" }
      ],
      tags: ["mixed", "grok", "open-weights", "grok-4.8", "grok-5", "spacexsi", "spacexai", "ai-research", "machine-learning", "ai/ml"]
    },

    {
      updated: "2026-12-26",
      id: "sam-mccandlish", name: "Sam McCandlish", short: "McCandlish", kind: "person",
      role: "Co-founder and Responsible Scaling Officer, Anthropic",
      stance: -80, trend: "closed", trendNote: "Designed to slow the use of Claude to build new language models.",
      confidence: "strong", image: null, mono: "SM",
      summary: "McCandlish made the public case for limiting Claude’s help with language model research, including work on small models. He says a discovery can spread well beyond its original lab. That leaves Anthropic deciding which research tasks outsiders can do with the newest Claude.",
      actions: [
        { date: "2026-12-21", title: "Anthropic puts the announced restriction into Opus 5.6", detail: "The release notes describe the filter McCandlish announced three days earlier. In Claude’s apps it moves flagged work to the preceding model and tells the user.", src: [0, 1] },
        { date: "2026-12-18", title: "Defends restrictions even for small language model projects", detail: "In a signed explanation he said the same ideas can help train both small and large models. He supported a possible 60 to 90 day wait for frontier developers and a government power to stop training or release.", src: [1] }
      ],
      reasons: [
        "He defended withholding some research capabilities from paying users while keeping them in Anthropic’s internal models.",
        "He also backed government authority to halt risky training and releases across frontier labs, including his own."
      ],
      caution: "His argument concerns a hosted research tool. He says customers should be told about a block and allowed to continue on an earlier model. It is a narrower claim than a call to outlaw open weights.",
      sources: [
        { title: "Claude Opus 5.6 and Sonnet 5.6 · limits on pretraining research", publisher: "Anthropic", date: "2026-12-21", url: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6" },
        { title: "Expanding our safeguards on AI research", publisher: "Sam McCandlish · Anthropic", date: "2026-12-18", url: "https://www.anthropic.com/news/expanding-safeguards-ai-research" }
      ],
      tags: ["anthropic", "claude", "pretraining", "safety", "release-controls"]
    },

    {
      updated: "2026-12-26",
      id: "clement-delangue", name: "Clément Delangue", short: "Delangue", kind: "person",
      role: "Co-founder and CEO, Hugging Face",
      stance: 86, trend: "open", trendNote: "Says restricting research concentrates power in a few labs.",
      confidence: "strong", image: "assets/img/clement-delangue.jpg", mono: "CD",
      summary: "Delangue wants a small company, a researcher or a community group to be able to adapt an existing model without having to build one from scratch. He argues that letting a few providers decide which experiments are allowed makes AI less safe by concentrating power.",
      actions: [
        { date: "2026-12-23", title: "Reportedly helps organise opposition to new download rules", detail: "Semafor identified Delangue among advocates coordinating a response to the proposed TRACE bill in Washington. The report describes an emerging coalition.", src: [0, 1] },
        { date: "2026-12-21", title: "Pushes back on Warren’s request for antitrust scrutiny", detail: "Delangue said the push for closer review of Nvidia’s planned purchase of Hugging Face was a mistake. He argued that delays made it harder for his team to compete and offered to meet Warren.", src: [2, 3, 0] },
        { date: "2026-12-19", title: "Challenges Anthropic’s decision to limit research with Claude", detail: "In a reply to Sam McCandlish, Delangue argued that the restrictions put more power in fewer hands, hurt legitimate researchers and businesses and could leave bad actors undeterred.", src: [4, 5] },
        { date: "2026-12-16", title: "Explains what a developer needs to reproduce a model", detail: "In a Big Technology interview, Delangue said downloadable weights let smaller firms customise models. For someone to reproduce the training, he also wants the data and training scripts published.", src: [6, 7] },
        { date: "2026-12", title: "Signs a letter opposing identity checks on covered model downloads", detail: "The public list includes his name. The letter urges Congress to reject TRACE as written and protect people’s ability to study, change and run models they obtain lawfully.", src: [9, 10, 11] },
        { date: "2026-09-03", title: "Hugging Face agrees to a sale to Nvidia", detail: "Nvidia says the hub would continue to support models and hardware from across the industry. The proposed deal would put the platform under a major hardware supplier.", src: [8] }
      ],
      reasons: [
        "He publicly challenged Anthropic’s decision to restrict pretraining research.",
        "He describes a spectrum from downloadable weights to publishing enough data and code for others to reproduce training.",
        "He leads a platform where developers distribute models that other people can run."
      ],
      caution: "Nvidia has agreed to buy Hugging Face. The pending deal raises a separate question about who controls that distribution channel.",
      sources: [
        { title: "Open-source AI supporters organise in Washington", publisher: "Semafor", date: "2026-12-23", url: "https://www.semafor.com/article/12/23/2026/open-source-ai-backers-are-organizing-for-a-washington-fight" },
        { title: "Open-model groups and the debate over TRACE", publisher: "CTOL", date: "2026-12-23", url: "https://www.ctol.digital/news/open-source-ai-coalition-washington-lobbying-whistleblower-protections-2027/" },
        { title: "Hugging Face CEO challenges call to scrutinise Nvidia deal", publisher: "Bloomberg Law", date: "2026-12-21", url: "https://news.bloomberglaw.com/antitrust/hugging-face-ceo-calls-doj-scrutiny-of-nvidia-deal-a-mistake" },
        { title: "Reply to Elizabeth Warren on the Nvidia deal", publisher: "Clément Delangue on X", date: "2026-12-21", url: "https://x.com/ClementDelangue/status/2135078348040614310" },
        { title: "Response to Sam McCandlish on limits to AI research", publisher: "Clément Delangue on X", date: "2026-12-19", url: "https://x.com/ClementDelangue/status/2134178008927748568" },
        { title: "Nvidia, Musk and Delangue respond to Claude research controls", publisher: "Axios", date: "2026-12-20", url: "https://www.axios.com/2026/12/20/anthropic-claude-research-nvidia-musk-ai" },
        { title: "Clément Delangue on the case for open source AI", publisher: "Big Technology", date: "2026-12-16", url: "https://www.youtube.com/watch?v=2zjsNsweoH4" },
        { title: "Interview transcript · degrees of openness from 4 minutes in", publisher: "Big Technology via OpenNash", date: "2026-12-16", url: "https://podcasts.opennash.com/shows/big-technology-podcast/the-case-for-open-source-ai-with-clem-delangue-b6dd00/" },
        { title: "Hugging Face acquisition agreement and hardware choice", publisher: "Jensen Huang · Nvidia", date: "2026-09-03", url: "https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/" },
        { title: "Public petition to Congress on TRACE and list of signers", publisher: "Open Intelligence Foundation", date: "2026-12", url: "https://openintelligence.foundation/protect-open-models/" },
        { title: "TRACE and the public letter · signers and Ng’s newsletter", publisher: "Cowry Tech News", date: "2026-12-20", url: "https://cowrytechnews.com/trace-act-open-weight-ai-kyc-bill/" },
        { title: "H.R. 11301 · TRACE Act · identity checks and covered models", publisher: "GovInfo", date: "2026-12-09", url: "https://www.govinfo.gov/content/pkg/BILLS-119hr11301ih/pdf/BILLS-119hr11301ih.pdf" }
      ],
      tags: ["clem", "hugging-face", "open-weights", "open-source", "pretraining", "trace"]
    },

    {
      updated: "2026-12-26",
      id: "aidan-gomez", name: "Aidan Gomez", short: "Aidan Gomez", kind: "person",
      role: "Co-founder and CEO, Cohere",
      stance: 67, trend: "open", trendNote: "Argues that more countries should have the ability to build and run AI.",
      confidence: "strong", image: "assets/img/aidan-gomez.jpg", mono: "AG",
      summary: "Gomez wants hospitals, banks and governments to be able to inspect models, adapt them and operate them in their own facilities. Cohere has released weights on permissive terms and sells private deployments to institutions.",
      actions: [
        { date: "2026-12-23", title: "Cohere completes its combination with Aleph Alpha", detail: "Under Gomez, Cohere brought the two companies together around a pitch to governments and industry. Customers would choose where to deploy the systems and how to govern them.", src: [0] },
        { date: "2026-12-07", title: "Cohere releases speech models for local use", detail: "The company made Transcribe 2 and Nano available under Apache 2.0, following Command A+ in May.", src: [1, 2] },
        { date: "2026-10-29", title: "Argues for more countries and companies building frontier AI", detail: "Writing with Nicholas Frosst and Ivan Zhang, Gomez argued that organisations should be able to inspect, adapt and run AI in their own environments. They made the case for a major supplier outside the US and China.", src: [3] }
      ],
      reasons: [
        "In a joint essay he argued that more countries should be able to build frontier AI and choose the laws their systems operate under.",
        "Cohere released both a language model and speech recognition models under Apache 2.0.",
        "The merger with Aleph Alpha may give customers more local control while reducing the number of independent vendors."
      ],
      caution: "His strongest personal argument is for institutional and national control. The evidence for broader public access comes from the files Cohere actually published.",
      sources: [
        { title: "Cohere and Aleph Alpha complete their merger", publisher: "Cohere", date: "2026-12-23", url: "https://cohere.com/blog/cohere-and-aleph-alpha-complete-business-combination" },
        { title: "Transcribe 2 and Nano · release announcement", publisher: "Cohere", date: "2026-12-07", url: "https://cohere.com/blog/transcribe-2" },
        { title: "Command A+ release and Apache 2.0 terms", publisher: "Cohere", date: "2026-05-20", url: "https://cohere.com/blog/cohere-releases-command-a-plus" },
        { title: "Who Gets to Build the Frontier for AI", publisher: "Cohere co-founders", date: "2026-10-29", url: "https://cohere.com/blog/who-gets-to-build-the-frontier-for-ai" }
      ],
      tags: ["cohere", "aleph-alpha", "open-weights", "sovereign-ai", "canada"]
    },

    {
      updated: "2026-12-26",
      id: "nathan-lambert", name: "Nathan Lambert", short: "N. Lambert", kind: "person",
      role: "Executive director, Trillium Labs · founder of Interconnects",
      stance: 81, trend: "open", trendNote: "Promotes open research and publicly cancelled Claude.",
      confidence: "strong", image: null, mono: "NL",
      summary: "Lambert helped build Olmo at the Allen Institute for AI. At Trillium Labs he wants outsiders to be able to study how training shapes a model’s behaviour. He also made his decision to cancel Claude public during the dispute over access to research tools.",
      actions: [
        { date: "2026-12-19", title: "Publicly shares his Claude cancellation", detail: "Lambert posted his cancellation after Anthropic announced restrictions on language model research. Tom’s Guide documented it alongside a university group’s decision to leave.", src: [0, 1, 2] },
        { date: "2026-12-16", title: "Outlines how others could study model behaviour", detail: "Lambert and Tom Zick described work on public datasets, tests and training methods for open models. The aim is to let independent teams examine how labs shape the way a model behaves.", src: [3, 4] }
      ],
      reasons: [
        "He helped develop a family of open models and now leads an independent research lab.",
        "His lab plans to make data, models and tests available for other researchers to study.",
        "His cancellation is a protest. His actual work on models carries more weight here."
      ],
      caution: "The December research update describes ongoing projects and plans. It does not establish that every proposed dataset or model has shipped.",
      sources: [
        { title: "Lambert shares his cancellation", publisher: "Nathan Lambert on X", date: "2026-12-19", url: "https://x.com/natolambert/status/2134323421626404967" },
        { title: "Researchers cancel Claude subscriptions after the new limits", publisher: "Tom’s Guide", date: "2026-12-21", url: "https://www.tomsguide.com/ai/claude/anthropic-facing-declaude-boycott-over-claude-opus-5-6-limits-and-secret-downgrades-to-older-ai-models" },
        { title: "Expanding our safeguards on AI research", publisher: "Sam McCandlish · Anthropic", date: "2026-12-18", url: "https://www.anthropic.com/news/expanding-safeguards-ai-research" },
        { title: "Trillium Labs winter research update", publisher: "Nathan Lambert and Tom Zick", date: "2026-12-16", url: "https://blog.trilliumlabs.org/p/trillium-labs-update-winter-2026" },
        { title: "Lambert’s current role and previous work on Olmo", publisher: "Interconnects", date: "2026-12", url: "https://www.interconnects.ai/about" }
      ],
      tags: ["trillium-labs", "interconnects", "olmo", "ai2", "open-research", "claude"]
    },

    {
      updated: "2026-12-26",
      id: "chenyan-xiong", name: "Chenyan Xiong", short: "C. Xiong", kind: "person",
      role: "Associate professor, Carnegie Mellon University",
      stance: 52, trend: "open", trendNote: "Cancelled his group’s Claude subscriptions while the group kept weights public with a new exclusion.",
      confidence: "moderate", image: null, mono: "CX",
      summary: "Xiong said he cancelled Claude for his research group after Anthropic announced limits on language model research. A few days later his group changed the licence on a model it shares publicly. Independent researchers can still download the files, but the new terms single out Anthropic.",
      actions: [
        { date: "2026-12-23", title: "His CMU group changes the licence on a public model", detail: "The RePro rephraser files remain downloadable. The group now uses MITNC-1.0 for its contribution. Section 2 withholds permission from Anthropic and affiliates and limits passing material on to them.", src: [0, 1, 2] },
        { date: "2026-12-19", title: "Says he cancelled his group’s Claude subscriptions", detail: "Xiong announced the decision after Anthropic described the limits on using Claude for pretraining research. He also raised a concern about academics sharing records of their work with the provider.", src: [3, 4, 5, 6] }
      ],
      reasons: [
        "Xiong publicly chose to end his group’s subscriptions to a service that limits outside research.",
        "His lab distributes weights that others can run. Its latest terms exclude one provider and its affiliates, which limits how open the licence is."
      ],
      caution: "The cancellation is Xiong’s statement. The licence change is an action by his research group. The terms leave independent users free to choose tools for their own purposes, and the underlying Qwen portions keep their Apache 2.0 licence.",
      sources: [
        { title: "MITNC-1.0 · section 2 and independent users", publisher: "CMU research group", date: "2026-12-23", url: "https://huggingface.co/cx-cmu/repro-rephraser-4B/blob/d5125c517a11950361fe97dd5e7a4c7ce29e7d33/LICENSE" },
        { title: "RePro rephraser · model files and licence change", publisher: "CMU research group", date: "2026-12-23", url: "https://huggingface.co/cx-cmu/repro-rephraser-4B/tree/main" },
        { title: "RePro model card · base model and licence", publisher: "CMU research group", date: "2026-12-23", url: "https://huggingface.co/cx-cmu/repro-rephraser-4B" },
        { title: "Researchers cancel Claude subscriptions after the new limits", publisher: "Tom’s Guide", date: "2026-12-21", url: "https://www.tomsguide.com/ai/claude/anthropic-facing-declaude-boycott-over-claude-opus-5-6-limits-and-secret-downgrades-to-older-ai-models" },
        { title: "Xiong on cancelling Claude for his research group", publisher: "Chenyan Xiong on X", date: "2026-12-19", url: "https://x.com/XiongChenyan/status/2134148604495647143" },
        { title: "Chenyan Xiong and the research group", publisher: "Carnegie Mellon University", date: "2026-12", url: "https://www.cs.cmu.edu/~cx/" },
        { title: "Expanding our safeguards on AI research", publisher: "Sam McCandlish · Anthropic", date: "2026-12-18", url: "https://www.anthropic.com/news/expanding-safeguards-ai-research" }
      ],
      tags: ["cmu", "carnegie-mellon", "claude", "mitnc", "open-weights", "research"]
    },

    {
      updated: "2026-12-26",
      id: "andrew-ng", name: "Andrew Ng", short: "Andrew Ng", kind: "person",
      role: "Founder, DeepLearning.AI · co-founder, Coursera",
      stance: 82, trend: "open", trendNote: "Signed the letter opposing mandatory identification for model downloads.",
      confidence: "strong", image: "assets/img/andrew-ng.jpg", mono: "AN",
      summary: "Ng argues that people should be able to choose between many providers and run open models for themselves. He objected to TRACE because mandatory identification would make downloads harder for legitimate users while doing little to stop determined offenders.",
      actions: [
        { date: "2026-12-18", title: "Explains why he signed the petition against TRACE", detail: "In his newsletter, as reported by Cowry Tech News, Ng said the proposed checks could be easy to evade while burdening ordinary users of downloadable models and their derivatives. His name appears on the public petition.", src: [0, 1, 2] },
        { date: "2026-08", title: "Warns against a few companies deciding who can use AI", detail: "At the Ai4 conference, Ng argued that openness and competition among providers give more people a choice over how they use AI.", src: [3] }
      ],
      reasons: [
        "He signed the public petition asking Congress to drop compulsory identification for lawful access to covered models.",
        "He has argued for competition between many sources of AI so no small group can determine the terms for everyone."
      ],
      caution: "The argument about how effective identity checks would be is Ng’s assessment. TRACE has been proposed in Congress.",
      sources: [
        { title: "TRACE and the public letter · signers and Ng’s newsletter", publisher: "Cowry Tech News", date: "2026-12-20", url: "https://cowrytechnews.com/trace-act-open-weight-ai-kyc-bill/" },
        { title: "Public petition to Congress on TRACE and list of signers", publisher: "Open Intelligence Foundation", date: "2026-12", url: "https://openintelligence.foundation/protect-open-models/" },
        { title: "H.R. 11301 · TRACE Act · identity checks and covered models", publisher: "GovInfo", date: "2026-12-09", url: "https://www.govinfo.gov/content/pkg/BILLS-119hr11301ih/pdf/BILLS-119hr11301ih.pdf" },
        { title: "Ng, Li and Hinton on access to AI at Ai4", publisher: "TechCrunch", date: "2026-08-12", url: "https://techcrunch.com/2026/08/12/as-ai-safety-concerns-mount-three-pioneers-make-the-case-for-staying-open/" }
      ],
      tags: ["deeplearning.ai", "coursera", "trace", "hr11301", "open-weights"]
    },

    {
      updated: "2026-12-26",
      id: "jeff-dean", name: "Jeff Dean", short: "Jeff Dean", kind: "person",
      role: "Discovery Loop co-founder · former chief scientist at Google",
      stance: 59, trend: "open", trendNote: "Confirms he signed the public letter opposing TRACE.",
      confidence: "moderate", image: "assets/img/jeff-dean.jpg", mono: "JD",
      summary: "Dean publicly backed open models and joined a petition against requiring people to identify themselves before downloading certain weights. That is a concrete position on a proposed barrier to access. His new company’s release plans are a separate question.",
      actions: [
        { date: "2026-12-16", title: "Confirms his support for the open-model petition", detail: "Dean said he signed and considers open models important to AI. The petition asks Congress to reject the proposed download registration requirements in TRACE. His name is on the public list.", src: [0, 1, 2, 3] },
        { date: "2026-12-02", title: "New lab Discovery Loop announces its funding", detail: "After leaving Google, Dean co-founded the AI research company. This establishes his role when he signed the letter. It carries no weight in the score.", src: [4] }
      ],
      reasons: [
        "He confirmed his signature on a letter that asks for the right to run and modify publicly available models independently.",
        "The proposal he opposed would also apply to some models derived from foreign weights."
      ],
      caution: "Dean signed as an individual. His name on the letter cannot establish the position of either Discovery Loop or Google.",
      sources: [
        { title: "Confirms his signature on the petition", publisher: "Jeff Dean on X", date: "2026-12-16", url: "https://x.com/JeffDean/status/2133181605690683397" },
        { title: "Public petition to Congress on TRACE and list of signers", publisher: "Open Intelligence Foundation", date: "2026-12", url: "https://openintelligence.foundation/protect-open-models/" },
        { title: "TRACE and the public letter · signers and Ng’s newsletter", publisher: "Cowry Tech News", date: "2026-12-20", url: "https://cowrytechnews.com/trace-act-open-weight-ai-kyc-bill/" },
        { title: "Dean confirms his support for open models and the letter (Chinese)", publisher: "AREX Research", date: "2026-12-16", url: "https://www.arex-research.com/articles/bf2a13a0-a9c6-4e40-b71c-f7147dcee9a2" },
        { title: "Dean’s move from Google to Discovery Loop", publisher: "TechCrunch", date: "2026-12-02", url: "https://techcrunch.com/2026/12/02/jeff-deans-new-startup-discovery-loop-raises-whopping-1-2b-seed/" }
      ],
      tags: ["discovery-loop", "google", "trace", "hr11301", "open-weights"]
    },

    {
      updated: "2026-12-26",
      id: "jacob-robinson", name: "Jacob Robinson", short: "Jacob Robinson", kind: "person",
      role: "Lawyer and advocate for open model publication",
      stance: 65, trend: "open", trendNote: "Defends publishing model weights and opposes mandatory identification for downloads.",
      confidence: "moderate", image: null, mono: "JR",
      summary: "Robinson argues that model files convey scientific knowledge and people should be free to publish them. On Bankless he opposed proposed identity checks for downloads and challenged the attempt by four states to restrict the release of high-risk models.",
      actions: [
        { date: "2026-12-21", title: "Makes the case for a right to share weights", detail: "In a Bankless interview, Robinson argued that publishing a model can be protected expression. He criticised the TRACE Act’s proposed download checks and discussed the four-state lawsuit seeking limits on high-risk releases.", src: [0, 1, 2, 3] }
      ],
      reasons: [
        "He defends the right to publish weights and for other researchers to build on them.",
        "He supports prosecuting unlawful conduct by users while opposing restrictions based on what someone might later do with a model."
      ],
      caution: "This is his argument about free speech. The court documents describe a narrower request for outside scrutiny of high-risk models. No ruling on his argument is implied.",
      sources: [
        { title: "Interview with Jacob Robinson · model publication at 34:36", publisher: "Bankless via Noise", date: "2026-12-21", url: "https://bringnoise.com/s/bankless/e/bankless-66/transcript" },
        { title: "Could Congress end anonymous downloads of open-weight models?", publisher: "Bankless", date: "2026-12-21", url: "https://www.youtube.com/watch?v=-b3RHD7RGl0" },
        { title: "H.R. 11301 · TRACE Act · identity checks and covered models", publisher: "GovInfo", date: "2026-12-09", url: "https://www.govinfo.gov/content/pkg/BILLS-119hr11301ih/pdf/BILLS-119hr11301ih.pdf" },
        { title: "States’ motion for preliminary injunction · monitoring on p. 70 and signatories on p. 75", publisher: "US District Court, Rhode Island", date: "2026-12-16", url: "https://nmdoj.gov/wp-content/uploads/2-PI-Motion.pdf#page=70" }
      ],
      tags: ["first-amendment", "open-weights", "free-speech", "trace-act", "hr11301", "lawsuit"]
    },

    {
      updated: "2026-12-26", previous: {"updated":"2026-12-05","stance":-55},
      id: "sam-altman", name: "Sam Altman", short: "Sam Altman", kind: "person",
      role: "CEO, OpenAI",
      stance: -66, trend: "closed", trendNote: "Proposes federal limits on what the most capable systems can do.",
      confidence: "strong", image: "assets/img/sam-altman.jpg", mono: "SA",
      summary: "Altman has defended room for both downloadable and proprietary AI. His latest proposal gives a federal agency power to inspect the leading labs and set limits on advanced systems. OpenAI itself chooses who can work with GPT-Ada and on which projects.",
      actions: [
        { date: "2026-12-23", title: "Calls for a federal agency to inspect labs and set limits", detail: "Altman proposed common limits for a small number of advanced systems. Developers would need to make a safety case to go further. He also proposed inspections and eventually limiting how far AI could surpass people.", src: [3, 4, 5] },
        { date: "2026-12-21", title: "OpenAI starts Voyager with a small group of partners", detail: "Under Altman, OpenAI chose to grant access to GPT-Ada on a project-by-project basis. The launch offers hosted use and experiments run by OpenAI staff.", src: [6] },
        { date: "2026-08", title: "Oversees narrower free-tier model access", detail: "Under the August 2026 limits, free accounts only get GPT-5.6 Luna while the stronger models require payment — a clear 'gate the good model' posture.", src: [0] },
        { date: "2026-07-24", title: "'Both open source and proprietary models'", detail: "Posts support for the open-weights letter before OpenAI signs a day later; the phrasing keeps the closed frontier as the priority.", src: [1] },
        { date: "2025-08-05", title: "Presides over the gpt-oss release", detail: "OpenAI's first open-weight LLMs since GPT-2 ship under Apache 2.0 — a side channel, not the flagship.", src: [2] }
      ],
      reasons: [
        "He wants the most advanced developers to demonstrate safety before going beyond common capability limits.",
        "OpenAI’s current rollout gives a small set of organisations access to a hosted model under project-specific rules.",
        "His support for the open-weights letter and the release of gpt-oss still count in his favour."
      ],
      caution: "Altman confined his proposal to a few labs, including his own, and systems with a plausible risk of catastrophic harm. He did not propose a general licence to publish weights.",
      sources: [
        { title: "ChatGPT: what's free in 2026 and what isn't", publisher: "Engadget", date: "2026-08-12", url: "https://www.engadget.com/2234173/chatgpt-free-features-2026/" },
        { title: "OpenAI signs the open-weights letter a day late", publisher: "AI Stock Wire", date: "2026-07-25", url: "https://aistockwire.com/blog/openai-signs-open-weights-letter-anthropic-holdout-july-2026" },
        { title: "Introducing gpt-oss", publisher: "OpenAI", date: "2025-08-05", url: "https://openai.com/index/introducing-gpt-oss/" },
        { title: "Sam Altman proposes a new federal agency", publisher: "TechCrunch", date: "2026-12-23", url: "https://techcrunch.com/2026/12/23/sam-altman-proposes-a-new-federal-agency-says-ai-safety-requires-the-attention-of-the-federal-government/" },
        { title: "Proposal for a federal agency to oversee advanced AI", publisher: "Sam Altman on X", date: "2026-12-23", url: "https://x.com/sama/status/2135841878721589325" },
        { title: "Altman’s full proposal on common limits and inspections", publisher: "Tom’s Guide", date: "2026-12-23", url: "https://www.tomsguide.com/ai/openais-sam-altman-says-ai-is-now-smarter-than-people-in-some-important-ways-and-pitches-a-new-federal-agency" },
        { title: "Introducing OpenAI Voyager · availability", publisher: "OpenAI", date: "2026-12-21", url: "https://openai.com/index/voyager/" }
      ],
      tags: ["openai", "gpt-oss", "voyager", "gpt-ada", "regulation"]
    },

    {
      updated: "2026-12-26", previous: {"updated":"2026-12-05","stance":-86},
      id: "dario-amodei", name: "Dario Amodei", short: "Dario Amodei", kind: "person",
      role: "CEO, Anthropic",
      stance: -90, trend: "closed", trendNote: "Wants government reviewers to be able to block frontier training and release.",
      confidence: "strong", image: "assets/img/dario-amodei.jpg", mono: "DA",
      summary: "Amodei wants permanent outside evaluators inside the leading labs, mandatory tests and a government power to stop systems judged too dangerous. His plan covers private work inside Anthropic as well as what other developers can make available to the public.",
      actions: [
        { date: "2026-12-21", title: "Anthropic reports on the waiting period he announced", detail: "The company says it completed a 14-day trial with one new model. Researchers waited to use it to improve the next generation, with exceptions for safety work and other tasks.", src: [3, 4] },
        { date: "2026-11-30", title: "Proposes government power to stop training and releases", detail: "In his second essay on slowing the frontier, Amodei called for mandatory tests and outside evaluators working inside labs. He wants officials to be able to block commercial release and internal training or deployment for unacceptable risks.", src: [4, 3] },
        { date: "2026-07-27", title: "Publishes Anthropic's open-weights position", detail: "No ban on open weights, but mandatory safety testing for all sufficiently capable models, stronger chip controls and a crackdown on industrial-scale distillation.", src: [0] },
        { date: "2026-07", title: "Explains his fear of open models", detail: "Argues open weights are harder to monitor and cannot be withdrawn once released, and warns about biology's attacker-defender asymmetry.", src: [1] },
        { date: "2026-02", title: "Backs the pro-regulation Public First network", detail: "Anthropic pledges $20M and Amodei gives $1M personally to a PAC backing candidates who want stronger AI guardrails.", src: [2] }
      ],
      reasons: [
        "He explicitly wants government authority to block commercial release and internal development in high-risk cases.",
        "He argues for tests that apply to capable models even when the developer wants to publish the weights.",
        "Anthropic tried one of his proposals on an internal model. Its own researchers had to wait before using it for some work."
      ],
      caution: "Amodei says he opposes a general ban on open weights. His proposal calls for a defined process for decisions to stop a model. The two-week trial was voluntary.",
      sources: [
        { title: "Our position on open-weights models", publisher: "Anthropic", date: "2026-07-27", url: "https://www.anthropic.com/news/position-open-weights-models" },
        { title: "Anthropic's Amodei responds: doesn't oppose open-weight models, but fears Chinese AI", publisher: "TechCrunch", date: "2026-07-27", url: "https://techcrunch.com/2026/07/27/anthropics-dario-amodei-responds-doesnt-oppose-open-weight-models-but-fears-chinese-ai/" },
        { title: "Anthropic CEO gave $1M to AI safety super PAC", publisher: "The Hill", date: "2026-07-16", url: "https://thehill.com/policy/technology/5972753-anthropic-ceo-gave-1m-to-ai-safety-super-pac/" },
        { title: "Report on the first internal waiting period", publisher: "Anthropic", date: "2026-12-21", url: "https://www.anthropic.com/news/piloting-a-speed-limit" },
        { title: "We Must Pace the Frontier, Part 2", publisher: "Dario Amodei", date: "2026-11-30", url: "https://darioamodei.com/post/we-must-pace-the-frontier-part-2" }
      ],
      tags: ["closed-frontier", "safety-testing", "super-pac"]
    },

    {
      updated: "2026-12-05",
      id: "ilya-sutskever", name: "Ilya Sutskever", short: "Ilya Sutskever", kind: "person",
      role: "Co-founder, Safe Superintelligence Inc. (SSI)",
      stance: -74, trend: "steady", trendNote: "Building one closed, safety-first superintelligence.",
      confidence: "moderate", image: "assets/img/ilya-sutskever.jpg", mono: "IS",
      summary: "Sutskever's bet is the opposite of the open camp's: one lab, one goal, no products until a safe superintelligence exists. SSI ships nothing open, and its entire premise is that the path to safety is a small, carefully controlled effort rather than dispersed weights.",
      actions: [
        { date: "2026-08", title: "SSI prepares its first model", detail: "SSI's long-promised system is built around continual learning and safety, with no open-weight release; the lab's stated plan is to ship nothing else until then.", src: [0, 1] },
        { date: "2025", title: "Founds SSI around 'safe superintelligence'", detail: "A deliberately closed, single-goal lab — the organisational expression of the 'keep it controlled' argument.", src: [1] }
      ],
      reasons: [
        "No open models at all; the lab is built around a single controlled project.",
        "His safety framing treats broad release as a risk to be managed, not a public good.",
        "The company's name and structure are the position."
      ],
      caution: "SSI discloses little; placement rests on its stated mission and absence of releases.",
      sources: [
        { title: "Ilya Sutskever's SSI model: what is confirmed", publisher: "AI Tools Review", date: "2026-08-24", url: "https://aitoolsreview.co.uk/insights/ilya-sutskever-superintelligence-model" },
        { title: "Ilya Sutskever SSI model release coverage", publisher: "Geeky Gadgets", date: "2026-08-24", url: "https://www.geeky-gadgets.com/ilya-sutskever-ssi-ai-model/" }
      ],
      tags: ["closed-frontier", "ssi", "safety"]
    },

    {
      updated: "2026-12-31", previous: {"updated":"2026-12-29","stance":-62},
      id: "geoffrey-hinton", name: "Geoffrey Hinton", short: "Geoffrey Hinton", kind: "person",
      role: "Computer scientist and Turing Award recipient",
      stance: -86, trend: "closed", trendNote: "Calls for a ban on publishing the weights of newer, more powerful models.",
      confidence: "strong", image: "assets/img/geoffrey-hinton.jpg", mono: "GH",
      summary: "Hinton wants regulators to require testing before large companies release AI. On ABC he went further, calling for a ban on publishing the weights of newer, more powerful models. He argues that once the weights are available, someone can adapt a model for harm without paying the cost of training it from scratch.",
      actions: [
        { date: "2026-12-27", title: "Calls for a ban on open weights for newer, more powerful models", detail: "Asked what he would do first, Hinton proposed an FDA-style test before release and a ban on open weights. He then specified newer, more powerful models and distinguished sharing trained weights from publishing source code.", src: [4, 3] },
        { date: "2026-09-18", title: "Signs the call for embedded independent evaluators", detail: "With Stuart Russell and more than 100 others, asks frontier companies to give outside evaluators access comparable to senior employees, and to let them publish. The letter says this complements public transparency. It does not ask the government to license or ban releases.", src: [0, 1] },
        { date: "2023-05-01", title: "Leaves Google to warn about AI risk", detail: "The most decorated living neural-network pioneer becomes a public voice for taking AI risk seriously, which later gets cited by people who want development slowed.", src: [2] }
      ],
      reasons: [
        "The proposed ban would prevent people from getting their own copies even if a lab wanted to release them.",
        "Independent evaluation leaves room for a public release. His December proposal would close that route for the models it covers."
      ],
      caution: "ABC published the full transcript on 30 December. The previous assessment covered the testing proposal and missed the call for a ban in the same interview. Hinton gave no precise capability threshold.",
      sources: [
        { title: "Minimum Conditions for Embedding Evaluators", publisher: "AI Evaluator Forum", date: "2026-09-18", url: "https://aievaluatorforum.org/initiatives/embedded-evaluation-letter" },
        { title: "Anthropic and OpenAI need independent safety evaluators, experts say", publisher: "CNBC", date: "2026-09-18", url: "https://www.cnbc.com/2026/09/18/ai-safety-evaluators-anthropic-openai-models-security.html" },
        { title: "Geoffrey Hinton quits Google and warns over dangers of machine learning", publisher: "The Guardian", date: "2023-05-02", url: "https://www.theguardian.com/technology/2023/may/02/geoffrey-hinton-godfather-of-ai-quits-google-warns-dangers-of-machine-learning" },
        { title: "Hinton says AI should face an FDA-style check before release", label: "ABC report", publisher: "ABC News", date: "2026-12-27", url: "https://abcnews.com/Politics/godfather-ai-warns-world-risks-bleak-future-ai/story?id=139072111" },
        { title: "This Week · full 27 December interview, including the question on regulation", label: "ABC transcript", publisher: "ABC News", date: "2026-12-30", url: "https://abcnews.com/Politics/week-transcript-12-27-26-geoffrey-hinton-sen/story?id=139074509" }
      ],
      tags: ["ai-safety", "evaluation", "regulation", "open-weights", "release-ban"]
    },

    {
      updated: "2026-12-31", previous: {"updated":"2026-12-07","stance":-50},
      id: "stuart-russell", name: "Stuart Russell", short: "Stuart Russell", kind: "person",
      role: "UC Berkeley AI professor and author of Human Compatible",
      stance: -76, trend: "closed", trendNote: "Wants developers to pass safety tests before they can release a model.",
      confidence: "strong", image: "assets/img/stuart-russell.jpg", mono: "SR",
      summary: "Russell wants governments to require safety evidence before allowing a developer to operate. At the Hindustan Times Leadership Summit he spelled out what that means for a model that fails a mandatory test. The developer would have to withhold it. He also encouraged India to train its own models to reduce reliance on foreign providers.",
      actions: [
        { date: "2026-12-17", title: "Calls for licences tied to safety evidence", detail: "On the Suffering and Social Change podcast, Russell argued that governments should make a licence conditional on developers showing that their systems are safe. He described the proposal about 23 minutes into the interview.", src: [4, 5] },
        { date: "2026-11-14", title: "Says a failed safety test should stop a release", detail: "At the Hindustan Times Leadership Summit, Russell backed mandatory testing with the power to block release. He also urged India to build models in its own languages so that local users would have an alternative if a foreign service cut them off.", src: [3, 6] },
        { date: "2026-09-18", title: "Co-signs the embedded-evaluator letter", detail: "Joins Hinton and more than 100 others in setting minimum conditions for independent evaluators: independence, publication, and access comparable to senior employees. The letter does not propose a government licence for training or release.", src: [0, 1] }
      ],
      reasons: [
        "The September letter would give outside evaluators access to lab systems and let them publish their findings.",
        "His later proposals would give regulators power to prevent a release, even if the developer wanted to share the weights.",
        "The proposals leave room for developers to distribute a model once it passes the tests."
      ],
      caution: "The earlier assessment covered the September letter alone. The November and December statements describe a stricter policy. Neither calls for a blanket ban on all open weights.",
      sources: [
        { title: "Minimum Conditions for Embedding Evaluators", publisher: "AI Evaluator Forum", date: "2026-09-18", url: "https://aievaluatorforum.org/initiatives/embedded-evaluation-letter" },
        { title: "Geoffrey Hinton, AI watchdogs press OpenAI and Anthropic on safety plan", publisher: "Business Insider", date: "2026-09-18", url: "https://www.businessinsider.com/geoffrey-hinton-ai-watchdogs-openai-anthropic-safety-2026-9" },
        { title: "Stuart J. Russell — biography and positions", publisher: "Wikipedia", date: "2026", url: "https://en.wikipedia.org/wiki/Stuart_J._Russell" },
        { title: "Russell on mandatory release tests and Indian models · summit recap", label: "Summit recap", publisher: "Hindustan Times", date: "2026-12-14", url: "https://www.hindustantimes.com/india-news/at-htls-stuart-russell-says-ai-that-learns-from-humans-is-picking-up-our-survival-instinct-101794641912873.html/" },
        { title: "Stuart Russell on licensing · interview transcript excerpts at 23:32", publisher: "Stance Point", date: "2026-12-17", url: "https://getstancepoint.com/recordings/prove-its-safe-before-you-build-it-stuart-russell-on-self-improving-bf625b825677" },
        { title: "Stuart Russell on evidence of safety · recording at 23:32", publisher: "Suffering and Social Change", date: "2026-12-17", url: "https://www.youtube.com/watch?v=ArKlAwW0POY&t=1412s" },
        { title: "Leadership Summit · 14 November programme", label: "Programme", publisher: "Hindustan Times", date: "2026-11-14", url: "https://www.hindustantimes.com/india-news/htls-hindustan-times-leadership-summit-2026-live-updates-geopolitics-economics-showbiz-jaishankar-akhilesh-noel-tata-101794621889757-page-3.html" }
      ],
      tags: ["ai-safety", "evaluation", "control", "licensing"]
    },

    {
      updated: "2026-12-07",
      id: "yoshua-bengio", name: "Yoshua Bengio", short: "Yoshua Bengio", kind: "person",
      role: "Turing laureate; co-chair, UN Independent Scientific Panel on AI",
      stance: -58, trend: "closed", trendNote: "Told the Security Council that frontier AI should be licensed before it is trained or deployed.",
      confidence: "strong", image: "assets/img/yoshua-bengio.jpg", mono: "YB",
      summary: "Bengio's September 2026 speech to the UN Security Council names three threats: catastrophic misuse, power concentration, and loss of control. The remedy he asks for is a licence. Developers would have to show independent experts that a frontier system is safe to train and safe to deploy, report incidents, and carry liability insurance, on the model of aviation and nuclear technology. He also says decisions about the technology should not be left to a handful of companies and countries. The anti-concentration sentence is real. The mechanism is a gate on who may train and ship.",
      actions: [
        { date: "2026-09-23", title: "Tells the Security Council to license frontier AI", detail: "Says no company and no country should develop a system that could cause large-scale harm, that developers must prove safety to independent experts before training and deployment, and that frontier AI should be licensed like medicine, aviation and nuclear energy.", src: [0] }
      ],
      reasons: [
        "A licence to train and a licence to deploy is a pre-release gate, which this axis counts as closed.",
        "He names power concentration as a threat, which is the open camp's argument, and then answers it with an international licensing body rather than with released weights.",
        "One speech is the current record used here. Older comments about not open-sourcing weaponisable systems are not re-scored on top of it."
      ],
      caution: "He is arguing for shared international control, not for a private lab's monopoly. The score follows the licence, which narrows who may build and release.",
      sources: [
        { title: "Speech at the UN Security Council", publisher: "Yoshua Bengio", date: "2026-09-23", url: "https://yoshuabengio.org/en/blog/professor-yoshua-bengios-speech-un-security-council" }
      ],
      tags: ["licensing", "international", "ai-safety"]
    },

    {
      updated: "2026-12-05",
      id: "bill-gates", name: "Bill Gates", short: "Bill Gates", kind: "person",
      role: "Microsoft co-founder; Gates Foundation co-chair",
      stance: -58, trend: "closed", trendNote: "Wants mandatory monitoring and new regulators, not voluntary pledges.",
      confidence: "strong", image: "assets/img/bill-gates.jpg", mono: "BG",
      summary: "Gates moved hard into the regulation camp in 2026. In August he published an essay arguing the 'turbulent AI era' has arrived and the industry is crossing every safety threshold it once promised to respect; in September he told NBC that self-regulation is not enough and that safeguards must be a required thing. His specific proposal — mandatory monitoring of any model that can design molecules, including free models, written so it cannot be stripped out — is a control position that reaches open weights.",
      actions: [
        { date: "2026-08-26", title: "Warns the 'turbulent AI era' has arrived", detail: "Publishes a 5,000-word essay saying AI is blowing past its own warning signs and proposing new national and international institutions, 'Human Reserved' jobs and a tax on AI tokens and robots.", src: [0, 3] },
        { date: "2026-08-26", title: "Calls for monitoring that survives open release", detail: "Says any model capable of designing new molecules should be mandatorily monitored, covering free models as well as commercial ones, and written so a company cannot copy the model and strip the monitoring out.", src: [0, 3] },
        { date: "2026-09-27", title: "Says self-regulation is not enough", detail: "On Meet the Press, calls for federal legislation: 'You need law enforcement and the politicians to get into the discussion about what safeguards and monitoring look like. And that has to be a required thing.'", src: [1, 2] }
      ],
      reasons: [
        "Wants mandatory, legally required monitoring rather than voluntary commitments.",
        "His monitoring proposal explicitly covers free/open models, pulling against the open camp.",
        "Calls the Trump administration's voluntary framework 'empty' because it has no threshold or consequence.",
        "Still an AI optimist on balance, which keeps him short of the hardest control positions."
      ],
      caution: "A regulator rather than a weight-licensing hardliner; the score reflects his monitoring and institution-building agenda.",
      sources: [
        { title: "'I am very concerned': Bill Gates says the world needs a plan to deal with AI", publisher: "GeekWire", date: "2026-08-26", url: "https://www.geekwire.com/2026/i-am-very-concerned-bill-gates-says-the-world-needs-a-plan-to-deal-with-ai-and-he-has-three-ideas-to-start/" },
        { title: "Bill Gates calls for federal AI regulation, says self-regulation is not enough", publisher: "Quartz", date: "2026-10-13", url: "https://qz.com/bill-gates-federal-ai-regulation-self-regulation-101326" },
        { title: "Bill Gates pushes for AI safeguards, warns self-regulation is not enough", publisher: "USA Today", date: "2026-09-27", url: "https://www.usatoday.com/story/tech/2026/09/27/bill-gates-ai-safeguards-self-regulation/91980659007/" },
        { title: "A turbulent AI era — and critical choices to make", publisher: "Gates Notes", date: "2026-08-26", url: "https://www.gatesnotes.com/work/make-ai-work-for-everyone/reader/a-turbulent-ai-era-and-critical-choices-to-make" }
      ],
      tags: ["regulation", "monitoring", "institutions"]
    },

    /* ---------------- POLITICIANS ---------------- */

    {
      updated: "2026-12-31", previous: {"updated":"2026-12-07","stance":46},
      id: "donald-trump", name: "Donald Trump", short: "Donald Trump", kind: "politician", featured: true,
      role: "President of the United States",
      stance: 34, trend: "closed", trendNote: "Will let new limits on advanced US chips become law without his signature.",
      confidence: "strong", image: "assets/img/donald-trump.jpg", mono: "DT",
      summary: "Trump’s administration left open models outside its voluntary frontier review programme. It also showed that it can cut off a hosted model, then restore it. On 27 December he said he would not sign the chip export bill and would let it become law without his signature. That keeps the tighter controls on who abroad can get the hardware to build and run advanced models.",
      actions: [
        { date: "2026-12-27", title: "Says he will not sign the chip export bill and will let it become law", detail: "Trump wrote that he would not sign the Export Controls Modernization Act because it was unnecessary and damaging to relations with China. He also said he would allow the legislation to move forward. NBC reported that the bill was sent to him on 21 December, so it becomes law if he neither signs nor vetoes it by 1 January. AP reported that the new controls will become law on 1 January.", src: [12, 13, 14, 15] },
        { date: "2026-12-24", title: "Says he will sign the Export Controls Modernization Act", detail: "Trump said he would sign S. 6088 after it cleared Congress. The bill tightens access to advanced US chips for countries including China and targets some unauthorised copying of private American models.", src: [7, 8, 9, 10, 11] },
        { date: "2026-11-23", title: "Intervenes to reinstate Jensen Huang", detail: "After Huang resigns, Trump says he 'convinced' Nvidia's board to bring him back: 'The country needs Jensen's leadership.' The open camp's leading CEO returns with presidential backing.", src: [0] },
        { date: "2026-09-29", title: "Hosts AI executives, including Huang and Brockman, at the White House", detail: "A public show of alignment between the administration and the AI industry.", src: [1] },
        { date: "2026-08-04", title: "Excludes open models from the federal AI review framework", detail: "The voluntary framework defines a 'covered frontier model' as closed-source with state-of-the-art capability and national-security risk — so open-weight models avoid the review.", src: [2] },
        { date: "2026-06-30", title: "Commerce lifts the Fable 5 cutoff", detail: "Secretary Lutnick tells Anthropic the export-control restriction on Fable 5 is lifted after the company agrees to keep working with the government on release protocols. Mythos 5 stays with a smaller set of organisations.", src: [4] },
        { date: "2026-06-12", title: "Commerce orders Fable 5 and Mythos 5 cut off", detail: "A Bureau of Industry and Security letter requires a licence before either model can go to any foreign person, anywhere, including inside the United States. Anthropic takes both models offline for every customer. Axios reported that the administration had first asked Anthropic to pause the release.", src: [5, 6] },
        { date: "2025-07", title: "Launches the 'America's AI Action Plan'", detail: "A light-touch, innovation-first agenda: boost adoption, build infrastructure, export American AI, and avoid precautionary regulation.", src: [3] }
      ],
      reasons: [
        "The explicit exemption for open models is the clearest positive signal.",
        "The temporary cutoff of two Anthropic models showed the reach of federal controls over hosted access.",
        "He is letting tighter chip controls become law. They would limit access to some computing power overseas while leaving public weight releases legal."
      ],
      caution: "As of 31 December the bill was expected to become law on 1 January without Trump’s signature. His score reflects his stated position on the bill.",
      sources: [
        { title: "Jensen Huang reinstated as Nvidia CEO after Trump intervenes", publisher: "The Guardian", date: "2026-11-23", url: "https://www.theguardian.com/technology/2026/nov/23/jensen-huang-reinstated-as-nvidia-chief-executive" },
        { title: "Trump and Huang at the White House AI meeting (photo/caption)", publisher: "AP", date: "2026-09-29", url: "https://apnews.com/article/trump-huang-nvidia-china-spies-affairs-e5ab261b27bf80d1562a345923bf6a59" },
        { title: "Trump AI framework excludes open models", publisher: "Axios", date: "2026-08-04", url: "https://www.axios.com/2026/08/04/trump-ai-framework-open-models" },
        { title: "America's AI Action Plan", publisher: "The White House", date: "2025-07", url: "https://www.whitehouse.gov/wp-content/uploads/2025/07/Americas-AI-Action-Plan.pdf" },
        { title: "U.S. lifts ban on Anthropic's Fable 5 AI model", publisher: "NBC News", date: "2026-06-30", url: "https://www.nbcnews.com/business/business-news/commerce-department-gives-green-light-anthropic-bring-back-fable-5-rcna352501" },
        { title: "Statement on the US government directive to suspend access to Fable 5 and Mythos 5", publisher: "Anthropic", date: "2026-06-12", url: "https://www.anthropic.com/news/fable-mythos-access" },
        { title: "Trump admin blocks foreign access to Anthropic's most powerful AI", publisher: "Axios", date: "2026-06-12", url: "https://www.axios.com/2026/06/12/anthropic-trump-mythos-fable-national-security" },
        { title: "Trump on signing the export controls bill despite reservations", publisher: "NBC News", date: "2026-12-24", url: "https://www.nbcnews.com/business/economy/trump-sign-export-controls-bill-reservations-rcna616312" },
        { title: "Trump says he will sign the chip export bill", publisher: "Axios", date: "2026-12-24", url: "https://www.axios.com/2026/12/24/trump-chip-export-control-veto-nvidia" },
        { title: "Beijing responds to the proposed restrictions", publisher: "Axios", date: "2026-12-25", url: "https://www.axios.com/2026/12/25/china-us-chips-rare-earths" },
        { title: "S. 6088 · Export Controls Modernization Act · enrolled text, sections 2 to 6", publisher: "GovInfo", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/pdf/BILLS-119s6088enr.pdf" },
        { title: "House roll call 382 · S. 6088", publisher: "Clerk of the House", date: "2026-12-21", url: "https://clerk.house.gov/Votes/2026382" },
        { title: "Trump will not sign the export control bill but will allow it to become law", publisher: "NBC News", date: "2026-12-27", url: "https://www.nbcnews.com/politics/white-house/trump-wont-sign-ai-chip-export-bill-unanimously-passed-cong-rcna616142" },
        { title: "Trump says he won’t sign the chips export control bill but it will become law", publisher: "AP", date: "2026-12-27", url: "https://apnews.com/article/trump-china-chips-nvidia-controls-c71d4ef00d5decd2a4ab04734edd265d" },
        { title: "Trump says he won’t sign the chip export bill but will let it become law", publisher: "ABC News", date: "2026-12-27", url: "https://abcnews.com/Politics/trump-sign-chip-export-control-bill-become-law/story?id=139199507" },
        { title: "What the chip export bill would do · updated 31 December", publisher: "CBS News", date: "2026-12-31", url: "https://www.cbsnews.com/news/trump-chip-law-export-controls-modernization-act/" }
      ],
      tags: ["white-house", "open-weights", "export-controls", "s6088", "nvidia", "anthropic"]
    },

    {
      updated: "2026-12-07",
      id: "howard-lutnick", name: "Howard Lutnick", short: "Howard Lutnick", kind: "politician", featured: true,
      role: "US Secretary of Commerce",
      stance: -58, trend: "closed", trendNote: "Ordered Fable 5 and Mythos 5 offline, then let Fable back with conditions.",
      confidence: "strong", image: "assets/img/howard-lutnick.jpg", mono: "HL",
      summary: "Lutnick is the official who put the government's hand on the switch. On 12 June 2026 he sent Anthropic an export-control letter: no foreign person, anywhere, could receive Fable 5 or Mythos 5 without a Bureau of Industry and Security licence. Anthropic could not separate foreign-person access from everyone else's, so both models went dark. On 30 June he lifted the Fable 5 restriction after Anthropic agreed to keep coordinating releases with the government. Mythos 5 stayed narrower. That is closed hands in the literal sense: an approved-user list for a model that was already shipping.",
      actions: [
        { date: "2026-06-30", title: "Lifts the Fable 5 restriction", detail: "Writes Anthropic that the export-control order on Fable 5 is lifted, citing the company's cooperation on protocols for Mythos, Fable and future models, and a duty to report malicious activity. Mythos 5 returns only to a smaller set of organisations.", src: [0] },
        { date: "2026-06-12", title: "Orders a licence for any foreign-person access to Fable 5 and Mythos 5", detail: "The letter, under Export Control Reform Act authorities, covers deemed exports inside the United States as well as transfers abroad, and warns of criminal and civil penalties. Anthropic disables both models for all customers the same day.", src: [1, 2] }
      ],
      reasons: [
        "He required a government licence before a deployed frontier model could be shown to foreign persons, including the company's own employees.",
        "The practical effect was a total cutoff, not a targeted export denial.",
        "He later restored Fable 5, tied to continued government review of future releases, which is a gate with a key rather than a permanent ban."
      ],
      caution: "This is an access order against a closed API model, not a rule against open weights. The score is about who was allowed to use the model.",
      sources: [
        { title: "U.S. lifts ban on Anthropic's Fable 5 AI model", publisher: "NBC News", date: "2026-06-30", url: "https://www.nbcnews.com/business/business-news/commerce-department-gives-green-light-anthropic-bring-back-fable-5-rcna352501" },
        { title: "Statement on the US government directive to suspend access to Fable 5 and Mythos 5", publisher: "Anthropic", date: "2026-06-12", url: "https://www.anthropic.com/news/fable-mythos-access" },
        { title: "Trump admin blocks foreign access to Anthropic's most powerful AI", publisher: "Axios", date: "2026-06-12", url: "https://www.axios.com/2026/06/12/anthropic-trump-mythos-fable-national-security" }
      ],
      tags: ["model-cutoff", "export-controls", "commerce"]
    },

    {
      updated: "2026-12-07",
      id: "john-ratcliffe", name: "John Ratcliffe", short: "John Ratcliffe", kind: "politician", featured: true,
      role: "Director of the CIA",
      stance: -56, trend: "closed", trendNote: "Called frontier-model capabilities digital nuclear weapons, the week the government had just gated two of them.",
      confidence: "strong", image: null, mono: "JR",
      summary: "On 30 June 2026, at the AWS summit in Washington, Ratcliffe said it would not be misplaced to refer to frontier AI models' capabilities as akin to digital nuclear weapons. That was the day Commerce lifted the Fable 5 cutoff and left Mythos 5 inside a smaller circle. AFP reported the line as a defense of that hard line: the most powerful models treated like something the government controls, not something anyone can download. In the same speech he told the room the CIA has to move fast and adopt the technology, and that a risk-free approach does not exist. He wants the agency holding and using the models. He does not want them loose.",
      actions: [
        { date: "2026-06-30", title: "Calls frontier models digital nuclear weapons", detail: "At the AWS summit he says that in conversations with the president's other national-security and economic advisors, they are talking about the impact of frontier AI models, and that it would not be misplaced to call their capabilities akin to digital nuclear weapons. He also says the CIA cannot wait for a risk-free approach and has cut technology-acquisition timelines from roughly three years to six months.", src: [0, 1] }
      ],
      reasons: [
        "Nuclear weapons are the precedent for a government licence. He applied that metaphor to frontier models the same week the government was deciding who could still use Fable and Mythos.",
        "He wants the CIA to adopt the technology quickly. The closed move is who else is allowed to hold it, not a call to stop building.",
        "He did not file a bill or order a cutoff. Lutnick did that. This is the frame from the intelligence chief."
      ],
      caution: "The prepared remarks posted by the CIA do not include the nuclear line. Two accounts of the delivered speech do. A clip of it circulated again on 7 December 2026. He is not in Congress, so he is not on the member-by-member page.",
      sources: [
        { title: "CIA chief highlights major shifts in agency's tech approach", publisher: "The Record", date: "2026-06-30", url: "https://therecord.media/cia-chief-ratcliffe-highlights-major-shifts-in-agencys-tech-approach" },
        { title: "CIA boss compares cutting-edge AI to nuclear weapons", publisher: "AFP via France 24", date: "2026-06-30", url: "https://www.france24.com/en/live-news/20260630-cia-boss-compares-cutting-edge-ai-to-nuclear-weapons" }
      ],
      tags: ["national-security", "frontier-control", "nuclear-metaphor"]
    },

    {
      updated: "2026-12-05",
      id: "jd-vance", name: "JD Vance", short: "JD Vance", kind: "politician", featured: true,
      role: "Vice President of the United States",
      stance: 74, trend: "open", trendNote: "The administration's open-AI evangelist.",
      confidence: "strong", image: "assets/img/jd-vance.jpg", mono: "JV",
      summary: "Vance is the Trump administration's most explicit pro-open-weights voice: his Paris AI summit speech warned that 'excessive regulation' would strangle the technology, and he helped broker the deal that brought Jensen Huang back to Nvidia in November 2026. He consistently frames American AI leadership as an open, competitive project.",
      actions: [
        { date: "2026-11", title: "Plays a key role in Huang's reinstatement", detail: "The New York Times reports Vance was central to the discussions between the White House, Huang and Nvidia's board.", src: [0] },
        { date: "2025-02-11", title: "Warns against 'excessive regulation' at the Paris AI summit", detail: "Calls for international regimes that 'foster the creation of AI technology rather than strangle it', and promotes an open, optimistic US approach.", src: [1] }
      ],
      reasons: [
        "On the record against precautionary AI regulation.",
        "Helped secure the open camp's leading CEO's return to Nvidia.",
        "His framing is competitiveness and openness, not safety-first gating."
      ],
      sources: [
        { title: "Jensen Huang reinstated as Nvidia CEO after Trump intervenes", publisher: "The Guardian", date: "2026-11-23", url: "https://www.theguardian.com/technology/2026/nov/23/jensen-huang-reinstated-as-nvidia-chief-executive" },
        { title: "JD Vance address at the Paris AI Action Summit (transcript)", publisher: "American Rhetoric", date: "2025-02-11", url: "https://www.americanrhetoric.com/speeches/JDvanceparisAIsummitspeech.htm" }
      ],
      tags: ["open-weights", "deregulation", "paris-summit"]
    },

    {
      updated: "2026-12-05",
      id: "thomas-massie", name: "Thomas Massie", short: "Thomas Massie", kind: "politician", featured: true,
      role: "US Representative, Kentucky (until Jan 2027)",
      stance: 72, trend: "open", trendNote: "Anti-regulation libertarian; 'you can't ban math'.",
      confidence: "moderate", image: "assets/img/thomas-massie.jpg", mono: "TM",
      summary: "Massie's position is libertarian rather than pro-open-weights specifically: AI is 'nothing more than ones and zeroes, and you can't ban math'. That makes him a reliable opponent of gating, licensing and pre-release review — and an ally of the open camp even without a dedicated open-weights bill. He lost his 2026 primary, so his influence is time-limited.",
      actions: [
        { date: "2026-09-15", title: "'You can't ban math'", detail: "Says AI is nothing more than ones and zeroes and cannot be meaningfully banned, amid congressional debate over how to regulate it.", src: [0] },
        { date: "2026-10-08", title: "Mocks the politics of AI", detail: "Posts 'Artificial Intelligence is a term historically reserved for politicians', reflecting his scepticism of the regulatory category itself.", src: [1] },
        { date: "2026-05-19", title: "Loses his primary", detail: "Defeated by Trump-backed Ed Gallrein; has filed for 2028. Reduces his near-term legislative leverage.", src: [2] }
      ],
      reasons: [
        "Opposes banning or licensing AI on principle — the core open-camp demand.",
        "Consistent libertarian record against regulating code and speech.",
        "No dedicated open-weights bill, and he is leaving this Congress — hence confidence is moderate."
      ],
      caution: "Placement is inferred from his anti-regulation record, not a specific open-weight vote.",
      sources: [
        { title: "Lawmakers uncertain on how to regulate AI; Massie says 'you can't ban math'", publisher: "WHAS11", date: "2026-09-15", url: "https://www.whas11.com/article/news/politics/lawmakers-in-congress-uncertain-on-how-to-regulate-ai-development/417-9c8ecc45-5c4d-4653-b925-d2db87c13484" },
        { title: "Massie on AI and politics", publisher: "X", date: "2026-10-08", url: "https://x.com/RepThomasMassie/status/2108240290624438325" },
        { title: "Thomas Massie (2026 primary)", publisher: "Wikipedia", date: "2026-11", url: "https://en.wikipedia.org/wiki/Thomas_Massie" }
      ],
      tags: ["open-weights", "libertarian", "anti-regulation"]
    },

    {
      updated: "2026-12-05",
      id: "david-sacks", name: "David Sacks", short: "David Sacks", kind: "politician", featured: true,
      role: "White House AI & crypto czar; co-chair, PCAST",
      stance: 88, trend: "open", trendNote: "The administration's loudest open-weights partisan.",
      confidence: "strong", image: "assets/img/david-sacks.jpg", mono: "DS",
      summary: "Sacks is the open camp's man inside the White House. He pushed Trump to scrap a review executive order, attacked Anthropic for allegedly lobbying to ban open rivals, and argued publicly that the US would lose the AI race if it restricted Chinese open-weight models. His influence is the main reason the 2026 federal framework exempts open models.",
      actions: [
        { date: "2026-07-25", title: "Accuses Anthropic of trying to 'ban competitors'", detail: "After Anthropic stayed off the open-weights letter, Sacks says it is lobbying to eliminate rivals rather than fixing its distillation defences.", src: [0] },
        { date: "2026-07-17", title: "Warns the US is losing the open-model race to China", detail: "After Kimi K3's release, argues the US is in danger of falling behind and pitches a hands-off approach to Chinese open weights.", src: [1] },
        { date: "2026-05", title: "Urges Trump to scrap an AI review executive order", detail: "Successfully pushes the president to drop a measure that would have subjected AI models to government review — part of his light-touch programme.", src: [2] }
      ],
      reasons: [
        "Shapes federal AI policy directly and consistently favours open-weight access.",
        "Publicly attacks the closed camp's lobbying and pre-release-review agenda.",
        "His advice produced the August 2026 exemption for open models."
      ],
      sources: [
        { title: "White House AI czar David Sacks accuses Anthropic of seeking to ban competitors", publisher: "The Agent Times", date: "2026-07-25", url: "https://theagenttimes.com/articles/white-house-ai-czar-david-sacks-accuses-anthropic-of-seeking-63315256" },
        { title: "Sacks says Chinese open-weight models push the US", publisher: "Axios", date: "2026-07-17", url: "https://www.axios.com/2026/07/17/sacks-kimi-open-source-weights-trump" },
        { title: "Meet Trump's AI whisperer pushing for limited regulation", publisher: "The Guardian", date: "2026-09-20", url: "https://www.theguardian.com/us-news/2026/sep/20/david-sacks-trump-ai-czar" }
      ],
      tags: ["open-weights", "policy", "white-house"]
    },

    {
      updated: "2026-12-26", previous: {"updated":"2026-12-07","stance":-74},
      id: "elizabeth-warren", name: "Elizabeth Warren", short: "Elizabeth Warren", kind: "politician", featured: true,
      role: "US Senator, Massachusetts; ranking member, Senate Banking",
      stance: -76, trend: "closed", trendNote: "Calls for power to block unsafe releases and for scrutiny of Nvidia’s purchase of the model hub.",
      confidence: "strong", image: "assets/img/elizabeth-warren.jpg", mono: "EW",
      summary: "Warren wants federal standards for frontier AI and the power to stop models that fail them. She has also pushed for tighter chip controls. On distribution she takes a different approach, asking the Justice Department to protect developers who depend on Hugging Face from possible discrimination by a new owner.",
      actions: [
        { date: "2026-12-21", title: "Welcomes House passage of the export package she cosponsored", detail: "Warren joined S. 6088 in the Senate, then welcomed House passage of the package, including provisions from her OVERWATCH proposal with Jim Banks to limit exports of advanced AI chips.", src: [4, 5, 6, 7] },
        { date: "2026-12-20", title: "Warns against handing one chipmaker control of Hugging Face", detail: "Warren signed a letter questioning whether Nvidia could favour its own products in search rankings or deployment tools. The senators asked the Justice Department to investigate.", src: [8, 9] },
        { date: "2026-12-09", title: "Calls for blocking development and release if standards fail", detail: "In a speech at the Council on Foreign Relations, Warren confirmed her earlier call for a pause on frontier development. She asked for binding standards and a stop to training and release when developers fall short.", src: [10] },
        { date: "2026-12-03", title: "Accuses Huang of lying to Congress", detail: "As ranking member of the Banking Committee, Warren aggressively questions Huang and says she is weighing a criminal referral after his testimony on chip diversion and his relationship with a Chinese businesswoman.", src: [0] },
        { date: "2026-11-09", title: "Pushes the AI OVERWATCH Act with Jim Banks", detail: "After Huang confirms the relationship, Warren and Banks call for the bill — included in the FY2027 NDAA — to cut off pathways for China to obtain advanced AI chips and close export-control loopholes.", src: [1] },
        { date: "2026-10-06", title: "Presses the White House on industry-shaped AI oversight", detail: "With Richard Blumenthal, demands communications between AI companies and the administration, calling the voluntary evaluation process inadequate and industry-designed.", src: [2] },
        { date: "2026-09-17", title: "Backs a pause on advanced AI", detail: "Publicly supports calls to pause frontier AI development, aligning with the safety camp's slowdown position.", src: [3] }
      ],
      reasons: [
        "In her own speech she backed a pause and explicitly called for blocking development and release if a model fails required standards.",
        "She co-wrote OVERWATCH and backed the final export package.",
        "Her request to preserve competition on Hugging Face is evidence in favour of independent access to models."
      ],
      caution: "Warren’s proposed stop power is conditional. The antitrust letter also has a condition. It asks DOJ to block the sale if it finds a violation.",
      sources: [
        { title: "Jensen Huang testimony recap: Nvidia CEO's grilling marks beginning of Congress inquiry", publisher: "CNBC", date: "2026-12-03", url: "https://www.cnbc.com/2026/12/03/nvidia-ceo-jensen-huang-testimony-live-updates.html" },
        { title: "Sens. Banks, Warren statement on national security concerns surrounding NVIDIA", publisher: "US Senate", date: "2026-11-09", url: "https://www.banks.senate.gov/news/press-releases/sens-banks-warren-statement-on-national-security-concerns-surrounding-nvidia/" },
        { title: "Warren, Blumenthal push White House on AI industry influence on Trump policies", publisher: "US Senate", date: "2026-10-06", url: "https://www.warren.senate.gov/newsroom/press-releases/warren-blumenthal-push-white-house-on-ai-industry-influence-on-trump-policies/" },
        { title: "Elizabeth Warren backs advanced AI pause", publisher: "explainx.ai", date: "2026-09-17", url: "https://www.explainx.ai/blog/elizabeth-warren-backs-advanced-ai-pause-2026" },
        { title: "Warren on passage of OVERWATCH, MATCH and related measures", publisher: "Senate Banking Committee", date: "2026-12-21", url: "https://www.banking.senate.gov/newsroom/minority/warren-statement-on-house-passage-of-export-control-bills/" },
        { title: "Sponsors of S. 6088 · Senate legislative day of 19 December", publisher: "Congressional Record", date: "2026-12-19", url: "https://www.govinfo.gov/content/pkg/CREC-2026-12-19/html/CREC-2026-12-19-pt1-PgS6822.htm" },
        { title: "S. 6088 · Export Controls Modernization Act · enrolled text, sections 2 to 6", publisher: "GovInfo", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/pdf/BILLS-119s6088enr.pdf" },
        { title: "House roll call 382 · S. 6088", publisher: "Clerk of the House", date: "2026-12-21", url: "https://clerk.house.gov/Votes/2026382" },
        { title: "Signed letter to the Justice Department on Nvidia and Hugging Face", publisher: "US Senate", date: "2026-12-20", url: "https://www.commerce.senate.gov/wp-content/uploads/2026/12/2026.12.20-Letter-to-DOJ-re-NVIDIAs-Acquisition-of-Hugging-Face.pdf" },
        { title: "Four senators call for antitrust scrutiny of the proposed acquisition", publisher: "Senate Commerce Committee", date: "2026-12-21", url: "https://www.commerce.senate.gov/press/dem/release/cantwell-warren-schumer-schiff-call-on-doj-to-scrutinize-nvidias-acquisition-of-hugging-face-block-transaction-if-it-finds-violations-of-antitrust-law/" },
        { title: "Warren’s speech to the Council on Foreign Relations", publisher: "Senate Banking Committee", date: "2026-12-09", url: "https://www.banking.senate.gov/newsroom/minority/warren-outlines-path-forward-on-ai-in-speech-at-council-on-foreign-relations/" }
      ],
      tags: ["frontier-ai", "pause", "s6088", "overwatch", "hugging-face", "antitrust", "nvidia"]
    },

    {
      updated: "2026-12-26", previous: {"updated":"2026-12-07","stance":-60},
      id: "jim-banks", name: "Jim Banks", short: "Jim Banks", kind: "politician", featured: false,
      role: "US Senator, Indiana; co-author of the AI OVERWATCH Act",
      stance: 6, trend: "steady", trendNote: "His frontier oversight bill expressly leaves open weights out of its new powers.",
      confidence: "strong", image: "assets/img/congress/B001299.jpg", mono: "JB",
      summary: "Banks wants incentives for American open weights and wrote a specific protection for them into a frontier oversight bill. He also wants Commerce to stop risky work at covered labs and keep advanced chips away from China. A developer’s location and the kind of model they build make a difference in his proposals.",
      actions: [
        { date: "2026-12-20", title: "Cosponsors export controls incorporating his OVERWATCH proposal", detail: "The Senate passed S. 6088 by consent. Banks and Warren had pushed its restrictions on sending advanced AI chips to China and other countries of concern.", src: [2, 3, 4] },
        { date: "2026-12-14", title: "Excludes open weights from new Commerce powers", detail: "Banks introduced S. 5953 with Andy Kim. It would let Commerce temporarily halt specified high-risk activities by covered developers. Section 10 withholds authority under the bill to regulate the creation, release, modification or use of open-weight models.", src: [5, 6] },
        { date: "2026-11-09", title: "With Warren, says Huang's relationship makes the chip cut urgent", detail: "Their joint statement says Huang's confirmation of a relationship with a suspected Chinese intelligence asset raises questions Nvidia must answer, and that Congress should pass the AI OVERWATCH Act in the defense bill to cut off pathways for China to obtain advanced chips.", src: [0] },
        { date: "2026-08-14", title: "Asks the White House to back American open-weight models", detail: "Reuters reports a Banks letter asking for incentives so U.S. companies develop open-weight models, and also to limit dependence on Chinese open-weight models and make it harder for those firms to use American semiconductors. He writes that America cannot afford to see Chinese open models proliferate and then be weaponized.", src: [1] },
        { date: "2026-04", title: "Introduces the AI OVERWATCH Act with Warren", detail: "The bill codifies restrictions on exports of the most advanced AI chips to foreign adversaries. It was included in the Senate's fiscal 2027 National Defense Authorization Act.", src: [0] }
      ],
      reasons: [
        "The August letter asked the White House to support US open-weight development.",
        "Section 10 of his December bill protects the development, release and use of open weights from its new powers.",
        "He would give Commerce temporary stop powers for other covered work and restrict access to the hardware overseas."
      ],
      caution: "The open-weight provision applies to S. 5953. It does not change the export rules in S. 6088 or limit authority that already exists under other laws.",
      sources: [
        { title: "Sens. Banks, Warren statement on national security concerns surrounding NVIDIA", publisher: "US Senate", date: "2026-11-09", url: "https://www.banks.senate.gov/news/press-releases/sens-banks-warren-statement-on-national-security-concerns-surrounding-nvidia/" },
        { title: "Republican senator urges Trump to back US open-weight AI models", publisher: "Reuters", date: "2026-08-14", url: "https://www.reuters.com/business/republican-senator-urges-trump-back-us-open-weight-ai-models-amid-industry-2026-08-14/" },
        { title: "Sponsors of S. 6088 · Senate legislative day of 19 December", publisher: "Congressional Record", date: "2026-12-19", url: "https://www.govinfo.gov/content/pkg/CREC-2026-12-19/html/CREC-2026-12-19-pt1-PgS6822.htm" },
        { title: "S. 6088 · Export Controls Modernization Act · enrolled text, sections 2 to 6", publisher: "GovInfo", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/pdf/BILLS-119s6088enr.pdf" },
        { title: "Warren on passage of OVERWATCH, MATCH and related measures", publisher: "Senate Banking Committee", date: "2026-12-21", url: "https://www.banking.senate.gov/newsroom/minority/warren-statement-on-house-passage-of-export-control-bills/" },
        { title: "S. 5953 · Frontier Model Visibility Act · sections 6 and 10", publisher: "GovInfo", date: "2026-12-14", url: "https://www.govinfo.gov/content/pkg/BILLS-119s5953is/pdf/BILLS-119s5953is.pdf" },
        { title: "Banks and Kim on the Frontier Model Visibility Act", publisher: "Sen. Jim Banks", date: "2026-12-14", url: "https://www.banks.senate.gov/news/press-releases/sen-banks-kim-introduce-bill-to-improve-visibility-into-frontier-models/" }
      ],
      tags: ["s5953", "open-weights", "s6088", "overwatch", "export-controls", "frontier-model-visibility-act"]
    },

    {
      updated: "2026-12-26", previous: {"updated":"2026-12-07","stance":-64},
      id: "tom-cotton", name: "Tom Cotton", short: "Tom Cotton", kind: "politician", featured: true,
      role: "US Senator, Arkansas; chair, Senate Intelligence",
      stance: 14, trend: "open", trendNote: "Introduced a bill promoting American open models alongside tighter chip controls.",
      confidence: "strong", image: "assets/img/congress/C001095.jpg", mono: "TC",
      summary: "Cotton’s Open-Source AI Leadership Act would help US developers distribute models that people can download and run. He also wants tighter controls on advanced chips going to China. The new assessment gives more weight to his explicit protection for open models because it directly addresses who can use them.",
      actions: [
        { date: "2026-12-20", title: "Leads the export package through the Senate", detail: "Cotton sponsored S. 6088. It tightens rules on advanced chip exports and remote access and orders a review of foreign entities that extract capabilities from closed US models without permission. The House passed it the next day.", src: [1, 2, 3, 4] },
        { date: "2026-12-10", title: "Introduces the Open-Source AI Leadership Act", detail: "S. 5896 directs Commerce to find and remove obstacles to using American open models. It also calls for assessments of risks from foreign models. Section 4 expressly denies any new power under the bill to ban or restrict an open model.", src: [5, 6] },
        { date: "2026-12-06", title: "Makes the case for tracking chip exports", detail: "On 60 Minutes, Cotton argued that Chinese military companies had gained access to advanced US chips through Megaspeed. The company denied wrongdoing. He also said Nvidia had lobbied against his chip-tracking proposal.", src: [0] }
      ],
      reasons: [
        "His Open-Source AI Leadership Act directs Commerce to help people adopt eligible US models. A public weight download can qualify.",
        "Section 4 gives the department no new authority to restrict any open model under that bill.",
        "His separate export package limits access to chips and targets some unauthorised copying of closed US models. His support for wider access has a clear national boundary."
      ],
      caution: "S. 5896 is a proposal. Its protection limits what Commerce can do under that particular act. Other export powers still apply.",
      sources: [
        { title: "60 Minutes transcript: the lawmakers pressing Nvidia's Jensen Huang for answers", publisher: "CBS News", date: "2026-12-06", url: "https://www.cbsnews.com/news/the-lawmakers-pressing-nvidias-jensen-huang-for-answers-60-minutes-transcript/" },
        { title: "Sponsors of S. 6088 · Senate legislative day of 19 December", publisher: "Congressional Record", date: "2026-12-19", url: "https://www.govinfo.gov/content/pkg/CREC-2026-12-19/html/CREC-2026-12-19-pt1-PgS6822.htm" },
        { title: "S. 6088 · Export Controls Modernization Act · enrolled text, sections 2 to 6", publisher: "GovInfo", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/pdf/BILLS-119s6088enr.pdf" },
        { title: "Cotton on passage of the chip controls", publisher: "Sen. Tom Cotton", date: "2026-12-20", url: "https://www.cotton.senate.gov/news/press-releases/cotton-bill-to-tighten-chip-export-controls-passes-senate/" },
        { title: "House roll call 382 · S. 6088", publisher: "Clerk of the House", date: "2026-12-21", url: "https://clerk.house.gov/Votes/2026382" },
        { title: "S. 5896 · Open-Source AI Leadership Act · sections 2 to 5", publisher: "GovInfo", date: "2026-12-10", url: "https://www.govinfo.gov/content/pkg/BILLS-119s5896is/pdf/BILLS-119s5896is.pdf" },
        { title: "American open model development and adoption", publisher: "Sen. Tom Cotton", date: "2026-12-10", url: "https://www.cotton.senate.gov/news/press-releases/cotton-introduces-bill-to-accelerate-american-open-ai-model-development-and-adoption/" }
      ],
      tags: ["s5896", "open-source-ai-leadership-act", "open-weights", "s6088", "export-controls", "nvidia"]
    },

    {
      updated: "2026-12-07",
      id: "chris-van-hollen", name: "Chris Van Hollen", short: "Chris Van Hollen", kind: "politician", featured: false,
      role: "US Senator, Maryland",
      stance: -58, trend: "closed", trendNote: "Says the most advanced U.S. chips should not reach China's military.",
      confidence: "moderate", image: "assets/img/congress/V000128.jpg", mono: "CV",
      summary: "Van Hollen questioned Huang at the 3 December 2026 Senate Banking hearing and then told 60 Minutes the point of the bipartisan grilling: the United States should not let China and China's military get the most advanced American chips. He called Huang flippant, said the conduct showed a disregard for U.S. security, and tied that to the relationship with Alice Huang at Megaspeed, a customer he said was already covered in red flags.",
      actions: [
        { date: "2026-12-06", title: "Says China should not get the most advanced U.S. chips", detail: "After the Banking hearing, Van Hollen tells 60 Minutes there is bipartisan agreement that China's military should not receive the most advanced American chips, and that Huang was flippant and showed a complete disregard for U.S. security interests.", src: [0] }
      ],
      reasons: [
        "His stated policy is to keep the leading chips out of China, the country whose labs are shipping the strongest open weights.",
        "He used the hearing to put that case on Huang personally."
      ],
      caution: "One interview and the hearing. No bill of his own is in this record.",
      sources: [
        { title: "60 Minutes transcript: the lawmakers pressing Nvidia's Jensen Huang for answers", publisher: "CBS News", date: "2026-12-06", url: "https://www.cbsnews.com/news/the-lawmakers-pressing-nvidias-jensen-huang-for-answers-60-minutes-transcript/" }
      ],
      tags: ["china-hawk", "export-controls", "huang"]
    },

    {
      updated: "2026-12-07",
      id: "ruben-gallego", name: "Ruben Gallego", short: "Ruben Gallego", kind: "politician", featured: false,
      role: "US Senator, Arizona",
      stance: -56, trend: "closed", trendNote: "Told Huang, under the hearing lights, that he sold out the country.",
      confidence: "moderate", image: "assets/img/congress/G000574.jpg", mono: "RG",
      summary: "Gallego was one of the senators questioning Jensen Huang at the 3 December 2026 Banking Committee hearing on export controls. 60 Minutes aired his line from the hearing: \"I think you sold out your country.\" That is an attack on the person the open-weight camp organised behind, in a hearing built to tighten who gets the chips.",
      actions: [
        { date: "2026-12-03", title: "Tells Huang he sold out the country", detail: "During the Senate Banking hearing, Gallego tells Huang: \"I think you sold out your country.\" 60 Minutes broadcast the line on 6 December.", src: [0] }
      ],
      reasons: [
        "The line is aimed at Huang, not at a model-release policy.",
        "The hearing he said it in was about keeping advanced chips from China."
      ],
      caution: "A hearing line, not a bill. The public record here is one sentence.",
      sources: [
        { title: "60 Minutes transcript: the lawmakers pressing Nvidia's Jensen Huang for answers", publisher: "CBS News", date: "2026-12-06", url: "https://www.cbsnews.com/news/the-lawmakers-pressing-nvidias-jensen-huang-for-answers-60-minutes-transcript/" }
      ],
      tags: ["china-hawk", "huang"]
    },

    {
      updated: "2026-12-07",
      id: "katie-britt", name: "Katie Britt", short: "Katie Britt", kind: "politician", featured: false,
      role: "US Senator, Alabama",
      stance: -56, trend: "closed", trendNote: "Says Nvidia fought the export controls, and that Huang's mistakes were arrogance.",
      confidence: "moderate", image: "assets/img/congress/B001319.jpg", mono: "KB",
      summary: "Britt sits on Senate Banking and questioned Huang on 3 December 2026. On her own account she said the mistakes at Nvidia were arrogance, not naivety. The next day she said Huang confirmed the CCP is a national security risk, that Nvidia has advocated against export controls, and that the chips keep turning up in China. The AP had already reported the arrogance line from her remarks to reporters. This is the chip fight aimed at Huang. She has not published a domestic weights ban.",
      actions: [
        { date: "2026-12-04", title: "Says Nvidia fought the export controls", detail: "Britt says Huang confirmed the CCP is a national security risk, that Nvidia has advocated against export controls, and that its chips keep turning up in China.", src: [1] },
        { date: "2026-12-03", title: "Calls Huang arrogant, not naive", detail: "She posts that the mistakes Huang made at Nvidia were not naivety, they were arrogance. The AP had reported the same line from her remarks to reporters after the hearing.", src: [2, 0] }
      ],
      reasons: [
        "Her own posts put Nvidia's opposition to export controls at the center of the hearing.",
        "The target is Huang, the open camp's organiser, not a domestic release rule."
      ],
      caution: "The 4 December post is cut off after 'The American people deserve.' The score uses the sentences that are complete. She has not filed a domestic weights ban.",
      sources: [
        { title: "Nvidia CEO Jensen Huang testifies before Congress", publisher: "AP", date: "2026-12-03", url: "https://apnews.com/live/jensen-huang-nvidia-congress-news-updates-12-3-2026" },
        { title: "Nvidia has advocated against export controls", publisher: "X / @SenKatieBritt", date: "2026-12-04", url: "https://x.com/SenKatieBritt/status/2128643808019484703" },
        { title: "The mistakes were arrogance, not naivety", publisher: "X / @SenKatieBritt", date: "2026-12-03", url: "https://x.com/SenKatieBritt/status/2128574205566279684" }
      ],
      tags: ["china-hawk", "huang"]
    },

    {
      updated: "2026-12-26",
      id: "catherine-cortez-masto", name: "Catherine Cortez Masto", short: "Cortez Masto", kind: "politician", featured: false,
      role: "US Senator, Nevada",
      stance: -52, trend: "closed", trendNote: "Urged Trump to sign the chip restrictions after Congress passed them.",
      confidence: "moderate", image: "assets/img/congress/C001113.jpg", mono: "CC",
      summary: "Cortez Masto went from questioning Nvidia’s handling of chip sales to urging the president to sign the export bill. She backed two of its component measures, including restrictions on advanced chips and provisions against unauthorised copying of proprietary AI.",
      actions: [
        { date: "2026-12-22", title: "Urges Trump to sign the chip export package", detail: "Cortez Masto pointed to the Nvidia hearings in calling for the president’s signature. Her office singled out the inclusion of OVERWATCH and BLADE.", src: [1, 2, 3] },
        { date: "2026-12-03", title: "Calls it willful blindness or incompetence", detail: "At the Senate Banking hearing, Cortez Masto tells Huang she does not know whether his account is willful blindness or plain incompetence. 60 Minutes broadcast the line.", src: [0] }
      ],
      reasons: [
        "Her office identifies OVERWATCH and BLADE as measures she supported in the final package.",
        "She publicly advocated tighter controls after the House vote. They would constrain the hardware available to some overseas developers."
      ],
      caution: "She supported the underlying measures and urged signature. The sponsor list for the combined bill does not include her, and the package leaves voluntary publication of weights intact.",
      sources: [
        { title: "60 Minutes transcript: the lawmakers pressing Nvidia's Jensen Huang for answers", publisher: "CBS News", date: "2026-12-06", url: "https://www.cbsnews.com/news/the-lawmakers-pressing-nvidias-jensen-huang-for-answers-60-minutes-transcript/" },
        { title: "Cortez Masto calls for Trump to sign the chip bill", publisher: "Sen. Catherine Cortez Masto", date: "2026-12-22", url: "https://www.cortezmasto.senate.gov/news/press-releases/passed-cortez-masto-backed-legislation-to-restrict-chip-exports/" },
        { title: "S. 6088 · Export Controls Modernization Act · enrolled text, sections 2 to 6", publisher: "GovInfo", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/pdf/BILLS-119s6088enr.pdf" },
        { title: "Sponsors of S. 6088 · Senate legislative day of 19 December", publisher: "Congressional Record", date: "2026-12-19", url: "https://www.govinfo.gov/content/pkg/CREC-2026-12-19/html/CREC-2026-12-19-pt1-PgS6822.htm" }
      ],
      tags: ["s6088", "blade", "overwatch", "nvidia", "export-controls"]
    },

    {
      updated: "2026-12-26", previous: {"updated":"2026-12-07","stance":-50},
      id: "pete-ricketts", name: "Pete Ricketts", short: "Pete Ricketts", kind: "politician", featured: false,
      role: "US Senator, Nebraska",
      stance: -46, trend: "closed", trendNote: "His restrictions on chipmaking tools made it through Congress.",
      confidence: "moderate", image: "assets/img/congress/R000618.jpg", mono: "PR",
      summary: "Ricketts has pushed for the US and its allies to limit which countries can obtain the machinery used to make advanced chips. That policy affects the hardware available to build new models overseas. He also cosponsored the wider package covering access to chips and the copying of private models.",
      actions: [
        { date: "2026-12-20", title: "Cosponsors the export package with provisions from MATCH", detail: "Ricketts and Andy Kim wrote the proposal to coordinate controls on chipmaking equipment with US allies. Ricketts cosponsored the broader S. 6088 package that passed the Senate by consent.", src: [1, 2, 3] },
        { date: "2026-12-03", title: "Says he does not believe Huang", detail: "During the Banking hearing, Ricketts tells Huang: \"I don't believe a single word that you say.\" 60 Minutes broadcast the line on 6 December.", src: [0] }
      ],
      reasons: [
        "His MATCH proposal would coordinate limits on certain chipmaking equipment with allied governments.",
        "He backed the wider export package. Its model provisions focus on unauthorised copying of private systems."
      ],
      caution: "These are restrictions on supply and unauthorised access. They tell us less about his position on the publication of a model by its own developer.",
      sources: [
        { title: "60 Minutes transcript: the lawmakers pressing Nvidia's Jensen Huang for answers", publisher: "CBS News", date: "2026-12-06", url: "https://www.cbsnews.com/news/the-lawmakers-pressing-nvidias-jensen-huang-for-answers-60-minutes-transcript/" },
        { title: "Sponsors of S. 6088 · Senate legislative day of 19 December", publisher: "Congressional Record", date: "2026-12-19", url: "https://www.govinfo.gov/content/pkg/CREC-2026-12-19/html/CREC-2026-12-19-pt1-PgS6822.htm" },
        { title: "S. 6088 · Export Controls Modernization Act · enrolled text, sections 2 to 6", publisher: "GovInfo", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/pdf/BILLS-119s6088enr.pdf" },
        { title: "Warren on passage of OVERWATCH, MATCH and related measures", publisher: "Senate Banking Committee", date: "2026-12-21", url: "https://www.banking.senate.gov/newsroom/minority/warren-statement-on-house-passage-of-export-control-bills/" }
      ],
      tags: ["s6088", "match", "export-controls", "nvidia"]
    },

    {
      updated: "2026-12-26", previous: {"updated":"2026-12-07","stance":-58},
      id: "john-kennedy", name: "John Kennedy", short: "John Kennedy", kind: "politician", featured: true,
      role: "US Senator, Louisiana",
      stance: -42, trend: "closed", trendNote: "Cosponsors tighter controls on foreign access to advanced chips.",
      confidence: "moderate", image: "assets/img/congress/K000393.jpg", mono: "JK",
      summary: "Kennedy pressed Nvidia over chip diversion and backed the Senate export package. He also proposed requiring a human operator to be able to shut down an advanced AI system. The distinction is who has the switch. His bill names an operator and gives no remote veto to a model provider.",
      actions: [
        { date: "2026-12-20", title: "Cosponsors the Senate export bill", detail: "Kennedy joined Cotton’s bill tightening controls on advanced chips and remote access to them. It also calls for a review of foreign entities that copy features of private US models without authorisation.", src: [2, 3] },
        { date: "2026-12-03", title: "Asks Huang if he thinks Elvis is still alive", detail: "After Huang says the Megaspeed relationship raised no red flag, Kennedy asks if he thinks Elvis is still alive, and whether he thinks he can land on the sun at night. Kennedy's office posted the exchange the same day. He also asked whether Huang had given Alice Huang unsupervised access to his phone and computer.", src: [0, 1] },
        { date: "2026-09-16", title: "Proposes a shutdown control for human operators", detail: "Kennedy sought unanimous consent to pass the AI Emergency Button Act. The request failed. The text requires a human operator to be able to turn off the system, with no requirement for an outside company to control it.", src: [4, 5] }
      ],
      reasons: [
        "Backing S. 6088 puts him behind real limits on who can obtain advanced US chips overseas.",
        "His proposed shutdown requirement concerns how a system operates. It leaves the question of who gets the weights open."
      ],
      caution: "An operator’s ability to switch off a system is compatible with running a local copy. The narrower score reflects the export position.",
      sources: [
        { title: "Kennedy presses Nvidia CEO Jensen Huang on potential national security risks", publisher: "US Senate", date: "2026-12-03", url: "https://www.kennedy.senate.gov/2026/12/03/kennedy-presses-nvidia-ceo-jensen-huang-on-potential-national-security-risks-ive-seen-this-vampire-movie-before/" },
        { title: "Senators baffled by Jensen Huang's nonanswers on Alice Huang", publisher: "Fortune", date: "2026-12-03", url: "https://fortune.com/2026/12/03/jensen-huang-senate-hearing-kennedy-elvis-alice-huang-nvidia/" },
        { title: "Sponsors of S. 6088 · Senate legislative day of 19 December", publisher: "Congressional Record", date: "2026-12-19", url: "https://www.govinfo.gov/content/pkg/CREC-2026-12-19/html/CREC-2026-12-19-pt1-PgS6822.htm" },
        { title: "S. 6088 · Export Controls Modernization Act · enrolled text, sections 2 to 6", publisher: "GovInfo", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/pdf/BILLS-119s6088enr.pdf" },
        { title: "S. 5417 · AI Emergency Button Act · who can shut down the system", publisher: "GovInfo", date: "2026-09-16", url: "https://www.govinfo.gov/content/pkg/BILLS-119s5417is/pdf/BILLS-119s5417is.pdf" },
        { title: "Senate blocks Kennedy’s request to pass the AI Emergency Button Act", publisher: "Sen. John Kennedy", date: "2026-09-16", url: "https://www.kennedy.senate.gov/2026/09/16/senate-blocks-kennedy-bill-to-require-ai-developers-to-install-an-emergency-kill-switch/" }
      ],
      tags: ["s6088", "s5417", "ai-emergency-button-act", "export-controls", "nvidia"]
    },

    {
      updated: "2026-12-26", previous: {"updated":"2026-12-07","stance":-60},
      id: "andy-kim", name: "Andy Kim", short: "Andy Kim", kind: "politician", featured: false,
      role: "US Senator, New Jersey",
      stance: -18, trend: "steady", trendNote: "Pairs restrictions on chip technology with a carve-out for open weights.",
      confidence: "strong", image: "assets/img/congress/K000394.jpg", mono: "AK",
      summary: "Kim wants to restrict access to some chipmaking tools and has challenged the copying of American models. His bill with Jim Banks gives Commerce temporary powers over certain high-risk work while expressly keeping open-weight models outside those powers.",
      actions: [
        { date: "2026-12-20", title: "Backs the export package that includes his MATCH provisions", detail: "Kim cosponsored S. 6088. He and Pete Ricketts had proposed coordinating with allies to limit access to advanced chipmaking equipment in China and other countries of concern.", src: [2, 3, 4] },
        { date: "2026-12-14", title: "Backs a specific exception for open-weight models", detail: "Kim cosponsored S. 5953. The bill would let Commerce issue renewable orders of up to 30 days against certain national security risks. Section 10 excludes authority to regulate open-weight development, distribution and use.", src: [5, 6] },
        { date: "2026-12-03", title: "Presses Huang on distillation, citing Anthropic", detail: "Kim asks if China is distilling American models at industrial scale. Huang says almost every lab does some distillation. Kim cites more than 160 million Claude exchanges from 24,000 fraudulent accounts and asks if that is good behavior. Huang says those questions are for Anthropic. Kim notes Huang has called this competition rather than theft, and asks whether Nvidia chips were used by Chinese models such as DeepSeek.", src: [0, 1] }
      ],
      reasons: [
        "He helped write the MATCH restrictions and cosponsored the wider export bill.",
        "He backs temporary intervention in some work at frontier labs.",
        "His bill expressly protects the right to develop, distribute and change open-weight models from those new powers."
      ],
      caution: "The exemption is specific to the Frontier Model Visibility Act. It is evidence that Kim drew a line between oversight of frontier labs and control over downloadable models.",
      sources: [
        { title: "Huang downplays Chinese AI copycat campaigns", publisher: "Fox News", date: "2026-12-03", url: "https://www.foxnews.com/live-news/jensen-huang-cryptography-ai-hearing-december-3" },
        { title: "Jensen Huang drubbing in Washington has open-source developers on edge", publisher: "CNBC", date: "2026-12-05", url: "https://www.cnbc.com/2026/12/05/jensen-huang-dc-hearings-china-open-weight-ai-models.html" },
        { title: "Sponsors of S. 6088 · Senate legislative day of 19 December", publisher: "Congressional Record", date: "2026-12-19", url: "https://www.govinfo.gov/content/pkg/CREC-2026-12-19/html/CREC-2026-12-19-pt1-PgS6822.htm" },
        { title: "S. 6088 · Export Controls Modernization Act · enrolled text, sections 2 to 6", publisher: "GovInfo", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/pdf/BILLS-119s6088enr.pdf" },
        { title: "Warren on passage of OVERWATCH, MATCH and related measures", publisher: "Senate Banking Committee", date: "2026-12-21", url: "https://www.banking.senate.gov/newsroom/minority/warren-statement-on-house-passage-of-export-control-bills/" },
        { title: "S. 5953 · Frontier Model Visibility Act · sections 6 and 10", publisher: "GovInfo", date: "2026-12-14", url: "https://www.govinfo.gov/content/pkg/BILLS-119s5953is/pdf/BILLS-119s5953is.pdf" },
        { title: "Banks and Kim on the Frontier Model Visibility Act", publisher: "Sen. Jim Banks", date: "2026-12-14", url: "https://www.banks.senate.gov/news/press-releases/sen-banks-kim-introduce-bill-to-improve-visibility-into-frontier-models/" }
      ],
      tags: ["s5953", "open-weights", "s6088", "match", "export-controls", "distillation"]
    },

    {
      updated: "2026-12-29",
      id: "bernie-sanders", name: "Bernie Sanders", short: "Bernie Sanders", kind: "politician", featured: true,
      role: "US Senator, Vermont (I); author of the Ban Artificial Superintelligence Act",
      stance: -90, trend: "closed", trendNote: "A statutory ban and a mandatory pause, further closed than a lab that still ships through an API.",
      confidence: "strong", image: "assets/img/bernie-sanders.jpg", mono: "BS",
      summary: "Sanders is the furthest-left major elected voice on AI: with Rep. Greg Casar he introduced the Ban Artificial Superintelligence Act in September 2026, which would permanently ban superintelligent systems and pause advanced AI development until a new federal regulator has written safety rules. It carries a 20-year prison penalty and a corporate death penalty, and would push for international agreements to stop superintelligence anywhere. On 27 December he again said Congress should pause advanced AI and ban superintelligence. This is the pure slowdown camp.",
      actions: [
        { date: "2026-12-27", title: "Says Congress should pause advanced AI and ban superintelligence", detail: "On ABC’s This Week, Sanders called AI a national emergency and said lawmakers should move as aggressively as they can to pause advanced AI development and ban superintelligence. He said the leading experts acknowledge they are building a technology they cannot control.", src: [4] },
        { date: "2026-09-23", title: "Introduces the Ban Artificial Superintelligence Act", detail: "Bill text filed in the Senate with Casar's House companion: permanent ban on superintelligent AI, a temporary pause on advanced AI until a federal regulator and model-review process are operating, and a new Department of AI.", src: [0, 1] },
        { date: "2026-09-03", title: "Announces the bill with Greg Casar", detail: "Frames it as stopping 'AI oligarchs from building machines humans cannot control'; the pause covers training above a defined compute threshold and deployment of comparable unreleased systems.", src: [0] },
        { date: "2026-09-13", title: "Says opponents of slowing down are 'morons'", detail: "In a BBC Newsnight interview, says 'you have got to be a moron not to say, slow it down', tying the pause to labour and economic consequences.", src: [2] }
      ],
      reasons: [
        "A statutory pause and a permanent ban go further than any testing or transparency regime.",
        "Creates a federal AI regulator with power to block deployment.",
        "Backs international restrictions, so the position travels beyond US weights.",
        "No interest in open-weight diffusion as a remedy — his answer is fewer frontier systems."
      ],
      caution: "The bill is a marker in a debate, not likely to become law in 2026; the score measures his position, not enactment.",
      sources: [
        { title: "Sanders, Casar to introduce legislation to ban artificial superintelligence and temporarily pause advanced AI", publisher: "US Senate", date: "2026-09-03", url: "https://www.sanders.senate.gov/press-releases/news-sanders-casar-introduce-legislation-to-ban-artificial-superintelligence-and-temporarily-pause-advanced-ai-development/" },
        { title: "Ban Artificial Superintelligence Act", publisher: "Wikipedia", date: "2026-09-23", url: "https://en.wikipedia.org/wiki/Ban_Artificial_Superintelligence_Act" },
        { title: "AI slowdown bill 2026: Sanders ban explained", publisher: "Tutorsbot", date: "2026-10-13", url: "https://tutorsbot.com/blog/ai-slowdown-legislation-sanders-superintelligence-ban-2026" },
        { title: "Ban Artificial Superintelligence Act: what it bans", publisher: "explainx.ai", date: "2026-09-04", url: "https://www.explainx.ai/blog/bernie-sanders-ban-artificial-superintelligence-act-2026" },
        { title: "Sanders says Congress should pause advanced AI and ban superintelligence", publisher: "ABC News", date: "2026-12-27", url: "https://abcnews.com/Politics/godfather-ai-warns-world-risks-bleak-future-ai/story?id=139072111" }
      ],
      tags: ["pause", "superintelligence-ban", "regulation"]
    },

    {
      updated: "2026-12-07",
      id: "greg-casar", name: "Greg Casar", short: "Greg Casar", kind: "politician", featured: false,
      role: "US Representative, Texas (TX-35); House sponsor of the superintelligence ban",
      stance: -88, trend: "closed", trendNote: "Wrote the House bill that would pause advanced training and ban superintelligence.",
      confidence: "strong", image: "assets/img/congress/C001131.jpg", mono: "GC",
      summary: "Casar is the House author of the Ban Artificial Superintelligence Act. The bill, introduced with Bernie Sanders on 23 September 2026, would create a Department of Artificial Intelligence, permanently ban systems that meet its definition of superintelligence, and impose a mandatory pause on systems trained at or above 10^25 operations until that department has written the rules. A pause here means the model may not be trained, modified or fine-tuned, and an unreleased system at that threshold may not be deployed. That is the closed end of the axis: the frontier stays unbuilt, not merely ungated.",
      actions: [
        { date: "2026-09-24", title: "Introduces H.R. 10538", detail: "The House text, with Khanna, Ansari and seven other original cosponsors, is referred to Oversight. It defines the pause as a bar on training and on deploying unreleased systems above the compute threshold.", src: [0, 1] },
        { date: "2026-09-23", title: "Announces the bill with Sanders", detail: "Frames it as stopping 'AI oligarchs from building machines humans cannot control' and as a pause until federal testing and oversight are in place.", src: [2] }
      ],
      reasons: [
        "A mandatory pause on training above a compute line stops open releases and closed ones alike.",
        "A permanent ban on the systems the bill calls superintelligence is a harder stop than API gating.",
        "He is the House sponsor, not a later cosponsor, so the bill is his position."
      ],
      caution: "The bill was referred to committee and has not moved. The score is the position, not a prediction that it becomes law.",
      sources: [
        { title: "H.R. 10538, Ban Artificial Superintelligence Act of 2026", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/bill/119th-congress/house-bill/10538" },
        { title: "H.R. 10538 introduced text", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/119/bills/hr10538/BILLS-119hr10538ih.htm" },
        { title: "Casar, Sanders introduce legislation to ban artificial superintelligence and pause advanced AI", publisher: "Office of Rep. Greg Casar", date: "2026-09-23", url: "https://casar.house.gov/media/press-releases/news-casar-sanders-introduce-legislation-create-new-federal-agency-ban" }
      ],
      tags: ["pause", "superintelligence-ban", "regulation"]
    },

    {
      updated: "2026-12-07",
      id: "yassamin-ansari", name: "Yassamin Ansari", short: "Yassamin Ansari", kind: "politician", featured: false,
      role: "US Representative, Arizona (AZ-3)",
      stance: -80, trend: "closed", trendNote: "Original cosponsor of the ban, then the November pause post.",
      confidence: "strong", image: "assets/img/yassamin-ansari.jpg", mono: "YA",
      summary: "Ansari is the Democrat whose 4 November 2026 post — 'a pause on advanced AI development, regulation of this out-of-control industry, and a ban on artificial superintelligence' — was followed the next day by the Nasdaq's biggest one-day drop in 19 months: Nvidia fell 9.3% and about $3 trillion came off the S&P 500. She had already signed onto Sanders's superintelligence ban in September. Her agenda is a hard brake on frontier development, not a fight over who can download weights.",
      actions: [
        { date: "2026-11-04", title: "Posts the pause-and-ban agenda", detail: "Says the top Democratic priority on day one should be a pause on advanced AI, regulation of the industry and a ban on artificial superintelligence. The next trading day the Nasdaq fell 5.5%, Nvidia 9.3% and roughly $3 trillion left the S&P 500; analysts cautioned against pinning it on one post.", src: [0, 1, 2, 5] },
        { date: "2026-09-09", title: "Says 'ban superintelligence and pause immediately'", detail: "At a press conference, puts the position plainly: 'Ban artificial superintelligence and immediately pause any further development.'", src: [4] },
        { date: "2026-09", title: "Signs onto the Ban Artificial Superintelligence Act", detail: "Becomes one of the Democrats backing the Sanders-Casar bill to pause advanced AI and permanently ban superintelligence.", src: [3] },
        { date: "2026-11", title: "Anthropic employees gave $14,000 to her campaign", detail: "FEC-derived data: four people listing Anthropic as their employer gave $14,000 of their own money to Ansari's committee in the 2026 cycle.", src: [6] }
      ],
      reasons: [
        "Wants a statutory pause, not just testing or transparency.",
        "Backs a permanent ban on superintelligence — the strongest stop signal in Congress.",
        "The market reaction made her the public face of the regulatory-risk trade.",
        "Anthropic-linked employees donated to her campaign, though that is a data point, not a motive."
      ],
      caution: "The selloff had multiple causes (AI valuations, data-centre politics); do not read the post as the sole cause.",
      sources: [
        { title: "Ansari's 4 November 2026 post", publisher: "X", date: "2026-11-04", url: "https://x.com/RepYassAnsari/status/2118054336077127797" },
        { title: "Arizona Rep. Ansari accused of tanking shaky stock market with tweet", publisher: "Arizona Daily Independent", date: "2026-11-08", url: "https://arizonadailyindependent.com/2026/11/arizona-ansari-accused-of-tanking-shaky-stock-market-with-tweet/" },
        { title: "Congresswoman calls for artificial superintelligence ban after Democrats' midterm sweep", publisher: "Tom's Hardware", date: "2026-11-05", url: "https://www.tomshardware.com/tech-industry/artificial-intelligence/congresswoman-calls-for-artificial-superintelligence-ban-after-democrats-seismic-midterm-sweep-demands-regulation-of-out-of-control-industry-and-pause-on-advanced-ai" },
        { title: "Rep. Yassamin Ansari calls for AI pause and superintelligence ban", publisher: "TokenPost", date: "2026-11-05", url: "https://tokenpost.com/news/regulation/49382" },
        { title: "Congresswoman Yassamin Ansari calls to ban artificial superintelligence", publisher: "Crypto Briefing", date: "2026-11-04", url: "https://cryptobriefing.com/yassamin-ansari-pause-advanced-ai-development/" },
        { title: "Nasdaq posts biggest daily drop in 19 months on fears of AI regulations", publisher: "Reuters", date: "2026-11-05", url: "https://www.reuters.com/business/sp-500-futures-steady-after-midterm-rally-nasdaq-lags-chip-weakness-2026-11-05/" },
        { title: "Anthropic's political money and its network in Congress (FEC-derived)", publisher: "GitHub — kevinnbass", date: "2026-11", url: "https://github.com/kevinnbass/anthropic-political-money-and-network" }
      ],
      tags: ["pause", "superintelligence-ban", "market-moving"]
    },

    {
      updated: "2026-12-07",
      id: "mike-pence", name: "Mike Pence", short: "Mike Pence", kind: "politician", featured: true,
      role: "Former Vice President; former Indiana governor",
      stance: -62, trend: "closed", trendNote: "Tried to keep Huang out of Nvidia, the company the open camp is organised around.",
      confidence: "moderate", image: "assets/img/mike-pence.jpg", mono: "MP",
      summary: "Pence has used the Nvidia scandal to argue that the most advanced chips should not reach Chinese-linked buyers, and that Jensen Huang should not have been put back in charge. He called for a congressional investigation into the reinstatement, said Huang 'should've stayed gone', said Commerce Secretary Lutnick 'may need to go', and told Trump to put national security before Nvidia. Cutting the chips also cuts the compute under the Chinese labs that currently ship the strongest open weights. Removing Huang removes the person the open camp organised the 2026 letter around. He does not have to say the word 'weights' for that to count.",
      actions: [
        { date: "2026-11-24", title: "Calls for a congressional investigation into Nvidia", detail: "After Huang is reinstated, says Huang 'should've stayed gone' and that the sale of advanced semiconductors to firms transferring technology to China should deeply concern every American.", src: [0, 1] },
        { date: "2026-11-18", title: "Says Commerce Secretary Lutnick 'may need to go'", detail: "Criticises Lutnick's handling of Nvidia's AI technology sales to China, keeping the pressure on the export-control chain.", src: [2] },
        { date: "2026-11-17", title: "Tells Trump to put national security before Nvidia", detail: "On CNN, says the president should set aside any personal interest in Nvidia in the name of US national security.", src: [3] }
      ],
      reasons: [
        "He tried to keep Jensen Huang out of Nvidia after the board had already pushed him out.",
        "The chip restrictions he wants land on the labs that currently release the leading open weights, because those labs are in China.",
        "He frames it as national security. The effect on this axis is removing the open camp's main organiser and starving its strongest open models of compute."
      ],
      caution: "He has not introduced a weight-licensing bill. The score is the effect of the Huang fight and the compute cut, not a slogan about open source.",
      sources: [
        { title: "Pence blasts Huang's Nvidia return over China chip scandal: 'Should've stayed gone'", publisher: "The Hill", date: "2026-11-24", url: "https://thehill.com/homenews/administration/6240535-pence-attacks-nvidia-huang-reinstatement/" },
        { title: "Pence on Nvidia and the AI race", publisher: "X", date: "2026-11-24", url: "https://x.com/Mike_Pence/status/2127773349635866662" },
        { title: "Pence: Commerce Secretary Howard Lutnick 'may need to go'", publisher: "The Hill", date: "2026-11-18", url: "https://thehill.com/homenews/administration/6228002-pence-lutnick-nvidia-ai-scandal/" },
        { title: "Pence tells Trump to put aside Nvidia interests for national security", publisher: "CNN", date: "2026-11-17", url: "https://www.cnn.com/2026/11/17/politics/video/mike-pence-trump-nvidia-jensen-huang-digvid-vrtc" }
      ],
      tags: ["china-hawk", "export-controls", "national-security"]
    },

    {
      updated: "2026-12-26", previous: {"updated":"2026-12-17","stance":-68},
      id: "john-moolenaar", name: "John Moolenaar", short: "John Moolenaar", kind: "politician", featured: false,
      role: "US Representative, Michigan; chair, House Select Committee on China",
      stance: -70, trend: "closed", trendNote: "Backs identity checks on certain model downloads and new export restrictions.",
      confidence: "strong", image: "assets/img/john-moolenaar.jpg", mono: "JM",
      summary: "Moolenaar wants platforms that distribute certain foreign models to identify the people who download them. That requirement would follow some weights even after another developer adapts or compresses them. He also backed the new export controls on chips.",
      actions: [
        { date: "2026-12-21", title: "Defends tighter chip controls in the House debate", detail: "Moolenaar tied chip diversion to China’s AI industry and argued for controls on where American chips end up. He voted for S. 6088.", src: [7, 8] },
        { date: "2026-12-09", title: "Cosponsors identity checks for certain model downloads", detail: "TRACE would require names, countries, affiliations and verified contact details from downloaders of covered models, plus payment information where applicable. Individual uploaders would have to supply government ID.", src: [9, 6] },
        { date: "2026-12-03", title: "Calls the 2020 Mellanox conditions a secret agreement", detail: "Tells reporters Nvidia agreed not to move critical technology to the United States to secure China's approval of the 2020 Mellanox deal. Outlets then ran that as a secret pact to dodge US export controls. The advanced-chip rules were imposed on 7 October 2022, two years later.", src: [4, 5] },
        { date: "2026-12-01", title: "Calls Huang 'naive' about China", detail: "After the marathon hearing, says 'the lack of preparation and understanding about the threat from the Chinese Communist Party was very clear today', and notes Huang was more receptive to stronger export restrictions.", src: [0, 1] },
        { date: "2026-12-01", title: "Questions Huang for the China Select Committee", detail: "One of four members — with Mast, Meeks and Khanna — pressing Huang on chip diversion and national-security exposure in a closed-door interview.", src: [2] },
        { date: "2026-11", title: "Anthropic employees give $31,750", detail: "FEC-derived data: six people listing Anthropic as their employer gave $31,750 of their own money to Moolenaar's committee in the 2026 cycle. No AnthroPAC contribution is recorded.", src: [3] }
      ],
      reasons: [
        "As the original cosponsor of TRACE he supports collecting personal information before users can get covered model files.",
        "The proposal reaches derivatives, including fine-tuned and compressed versions.",
        "He defended tighter chip controls in the House debate and voted for them."
      ],
      caution: "The identity checks in TRACE are a separate proposal from the export bill that passed Congress. They apply to specific foreign models and derivatives on covered platforms.",
      sources: [
        { title: "'Willful blindness': House members rip Jensen Huang following marathon hearing", publisher: "Politico", date: "2026-12-01", url: "https://www.politico.com/news/2026/12/01/willful-blindness-house-members-rip-jensen-huang-following-marathon-hearing-01188242" },
        { title: "Nvidia CEO was 'willfully blind' on chips and national security, GOP rep says", publisher: "CNBC", date: "2026-12-01", url: "https://www.cnbc.com/2026/12/01/jensen-huang-had-willful-blindness-on-chips-and-national-security-gop-rep-says-after-nvidia-ceo-testimony.html" },
        { title: "Huang's closed-door testimony stretched beyond 11 hours", publisher: "NBC News", date: "2026-12-02", url: "https://www.nbcnews.com/business/corporations/nvidia-jensen-huang-congressional-testimony-rcna612061" },
        { title: "Anthropic's political money and its network in Congress (FEC-derived)", publisher: "GitHub — kevinnbass", date: "2026-11", url: "https://github.com/kevinnbass/anthropic-political-money-and-network" },
        { title: "Nvidia agreed to keep key tech outside the US to secure China's approval of the Mellanox deal, lawmaker says", publisher: "Reuters", date: "2026-12-03", url: "https://www.investing.com/news/stock-market-news/nvidia-agreed-to-keep-key-tech-outside-us-to-secure-chinas-approval-of-mellanox-deal-lawmaker-says-5063373" },
        { title: "Commerce implements new export controls on advanced computing and semiconductor manufacturing items to the PRC", publisher: "Bureau of Industry and Security", date: "2022-10-07", url: "https://www.bis.gov/press-release/commerce-implements-new-export-controls-advanced-computing-semiconductor-manufacturing-items-peoples" },
        { title: "Gottheimer, Moolenaar introduce the TRACE Act", publisher: "Office of Rep. Josh Gottheimer", date: "2026-12-09", url: "https://gottheimer.house.gov/posts/release-gottheimer-moolenaar-introduce-bipartisan-legislation-to-stop-cybercriminals-from-using-open-source-ai-hacking-tools" },
        { title: "House roll call 382 · S. 6088", publisher: "Clerk of the House", date: "2026-12-21", url: "https://clerk.house.gov/Votes/2026382" },
        { title: "House debate on S. 6088 · remarks and motion to pass", publisher: "Congressional Record", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm" },
        { title: "H.R. 11301 · TRACE Act · identity checks and covered models", publisher: "GovInfo", date: "2026-12-09", url: "https://www.govinfo.gov/content/pkg/BILLS-119hr11301ih/pdf/BILLS-119hr11301ih.pdf" }
      ],
      tags: ["trace", "hr11301", "id-checks", "s6088", "export-controls", "nvidia"]
    },

    {
      updated: "2026-12-26",
      id: "brian-mast", name: "Brian Mast", short: "Brian Mast", kind: "politician", featured: false,
      role: "US Representative, Florida; chair, House Foreign Affairs",
      stance: -52, trend: "closed", trendNote: "Moved the House vote on new chip and model controls.",
      confidence: "strong", image: "assets/img/brian-mast.jpg", mono: "BM",
      summary: "Mast used his committee to scrutinise Nvidia’s chip sales, then brought the Senate export package to a House vote. He wants tighter controls over foreign access to advanced chips and action against companies that extract features from private American models without permission.",
      actions: [
        { date: "2026-12-21", title: "Moves to pass the Export Controls Modernization Act", detail: "Mast made the motion to pass S. 6088, spoke in favour and voted yes. The House passed it 331 to 0, with 101 members not voting. His committee highlighted chip licensing, equipment controls and action against unauthorised model copying.", src: [2, 3, 4, 5] },
        { date: "2026-12-01", title: "Says Huang showed 'willful blindness'", detail: "After the hearing, Mast and Moolenaar say Huang was notably more supportive of stronger export restrictions, and criticise his grasp of the Chinese threat.", src: [0, 1] },
        { date: "2026-12-01", title: "Questions Huang on China ties", detail: "Takes part in the closed-door Foreign Affairs and China Select Committee interview that stretched past 11 hours.", src: [0, 1] }
      ],
      reasons: [
        "Mast investigated how advanced US chips reached China and led the motion to pass the resulting legislation.",
        "The bill targets unauthorised copying of closed models and access to hardware in specific markets. Both favour tighter control over how US technology spreads."
      ],
      caution: "Mast’s floor speech and motion are the evidence for his position. The bill still allows developers to publish their own weights.",
      sources: [
        { title: "'Willful blindness': House members rip Jensen Huang following marathon hearing", publisher: "Politico", date: "2026-12-01", url: "https://www.politico.com/news/2026/12/01/willful-blindness-house-members-rip-jensen-huang-following-marathon-hearing-01188242" },
        { title: "Nvidia CEO was 'willfully blind' on chips and national security, GOP rep says", publisher: "CNBC", date: "2026-12-01", url: "https://www.cnbc.com/2026/12/01/jensen-huang-had-willful-blindness-on-chips-and-national-security-gop-rep-says-after-nvidia-ceo-testimony.html" },
        { title: "House roll call 382 · S. 6088", publisher: "Clerk of the House", date: "2026-12-21", url: "https://clerk.house.gov/Votes/2026382" },
        { title: "House debate on S. 6088 · remarks and motion to pass", publisher: "Congressional Record", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm" },
        { title: "Mast on the export package after passage", publisher: "House Foreign Affairs Committee", date: "2026-12-21", url: "https://foreignaffairs.house.gov/news/press-releases/chairman-mast-applauds-house-passage-of-the-export-controls-modernization-act-of-2026" },
        { title: "S. 6088 · Export Controls Modernization Act · enrolled text, sections 2 to 6", publisher: "GovInfo", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/pdf/BILLS-119s6088enr.pdf" }
      ],
      tags: ["s6088", "export-controls", "house-foreign-affairs", "nvidia"]
    },

    {
      updated: "2026-12-26",
      id: "gregory-meeks", name: "Gregory Meeks", short: "Gregory Meeks", kind: "politician", featured: false,
      role: "US Representative, New York; ranking member, House Foreign Affairs",
      stance: -54, trend: "closed", trendNote: "Says he would go further and prohibit H200 sales to China.",
      confidence: "strong", image: "assets/img/gregory-meeks.jpg", mono: "GM",
      summary: "Meeks pushed for a larger congressional role in deciding which chips can go to China. He supported the final export package and told the House he would have preferred a wider prohibition. His position affects the computing power available to overseas model developers.",
      actions: [
        { date: "2026-12-21", title: "Backs export controls and calls for a wider chip ban", detail: "Meeks welcomed advance notice to Congress about chip sales to China and restrictions on Blackwell chips. He said he would also prohibit H200 sales to China outright. He voted for the package.", src: [2, 3, 4] },
        { date: "2026-12-01", title: "Questions Huang on his security clearance", detail: "As ranking member, presses Huang on his clearance and the Chinese businesswoman at the centre of the story; afterwards says his answers were incomplete.", src: [0, 1] }
      ],
      reasons: [
        "He pressed Nvidia on compliance, then supported tighter controls on advanced chip exports.",
        "He specifically wanted to prohibit H200 sales to China, beyond the notice provisions in the legislation."
      ],
      caution: "These are restrictions on access to hardware. His floor speech leaves the domestic publication of weights a separate question.",
      sources: [
        { title: "Huang's closed-door testimony stretched beyond 11 hours", publisher: "NBC News", date: "2026-12-02", url: "https://www.nbcnews.com/business/corporations/nvidia-jensen-huang-congressional-testimony-rcna612061" },
        { title: "Jensen Huang testimony recap", publisher: "CNBC", date: "2026-12-03", url: "https://www.cnbc.com/2026/12/03/nvidia-ceo-jensen-huang-testimony-live-updates.html" },
        { title: "House roll call 382 · S. 6088", publisher: "Clerk of the House", date: "2026-12-21", url: "https://clerk.house.gov/Votes/2026382" },
        { title: "House debate on S. 6088 · remarks and motion to pass", publisher: "Congressional Record", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm" },
        { title: "S. 6088 · Export Controls Modernization Act · enrolled text, sections 2 to 6", publisher: "GovInfo", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/pdf/BILLS-119s6088enr.pdf" }
      ],
      tags: ["s6088", "export-controls", "nvidia", "h200", "house-foreign-affairs"]
    },

    {
      updated: "2026-12-07",
      id: "ro-khanna", name: "Ro Khanna", short: "Ro Khanna", kind: "politician", featured: false,
      role: "US Representative, California; original cosponsor of the superintelligence ban",
      stance: -68, trend: "closed", trendNote: "Cosponsored the superintelligence ban, then moved his own approval-gate bill.",
      confidence: "strong", image: "assets/img/ro-khanna.jpg", mono: "RK",
      summary: "Khanna used to be the Silicon Valley Democrat associated with open source and anti-monopoly politics. In the last twelve months he has been on the other side of this axis. He is an original cosponsor of H.R. 10538, the House ban on artificial superintelligence and the mandatory pause on advanced training. Four days after that bill was filed he moved to introduce the Human Control Over AI Act: strict liability, a federal AI safety agency, and a ban on recursive self-improvement until the government approves it. The older open-source reputation is real. It is not what he is doing now.",
      actions: [
        { date: "2026-12-01", title: "Presses Huang, then calls for Lutnick's impeachment", detail: "As the top Democrat on the China Select Committee, Khanna is one of four members who question Huang behind closed doors; two days later he calls for Commerce Secretary Howard Lutnick's impeachment over the chip-smuggling probes.", src: [2, 3] },
        { date: "2026-11", title: "Anthropic employees give $55,800", detail: "FEC-derived data: thirteen people listing Anthropic as their employer gave $55,800 of their own money to Khanna's committee in the 2026 cycle. No AnthroPAC contribution is recorded. Money is context, not the score.", src: [4] },
        { date: "2026-09-28", title: "Moves to introduce the Human Control Over AI Act", detail: "Strict liability for AI harms, a federal AI safety agency, and a ban on recursive self-improving AI until it is approved — a pre-release approval regime on top of the pause bill.", src: [0] },
        { date: "2026-09-24", title: "Original cosponsor of the Ban Artificial Superintelligence Act", detail: "Named in the introduced text of H.R. 10538, with Casar, Ansari and others. The bill pauses training at or above 10^25 operations and bans systems it defines as superintelligence.", src: [5] },
        { date: "2026-06-15", title: "Works across the aisle on tech and defence amendments", detail: "Co-sponsors amendments with Massie. That is a competition and oversight instinct, not a weights release.", src: [1] }
      ],
      reasons: [
        "Cosponsoring a statutory pause and a superintelligence ban is a closed-hands act, whatever his older reputation.",
        "His own September bill adds an approval gate before recursive self-improvement.",
        "The anti-monopoly record still pulls him right of Sanders and Casar, who lead the ban rather than sign onto it.",
        "Anthropic employees gave $55,800 to his campaign. That is recorded and is not the basis of the score."
      ],
      caution: "The previous score of -18 treated him as a near-centrist who had drifted. It missed that he is an original cosponsor of the ban. Corrected 7 Dec 2026.",
      sources: [
        { title: "Khanna to introduce AI safety bill with ban on 'recursive' AI", publisher: "CNBC", date: "2026-09-28", url: "https://www.cnbc.com/2026/09/28/khanna-ai-safety-bill.html" },
        { title: "Massie and Khanna move to strike Section 219 from the NDAA", publisher: "Responsible Statecraft", date: "2026-06-24", url: "https://responsiblestatecraft.org/massie-israel-aid-congress/" },
        { title: "Jensen Huang testimony recap: Nvidia CEO's grilling marks beginning of Congress inquiry", publisher: "CNBC", date: "2026-12-03", url: "https://www.cnbc.com/2026/12/03/nvidia-ceo-jensen-huang-testimony-live-updates.html" },
        { title: "Huang's closed-door testimony stretched beyond 11 hours", publisher: "NBC News", date: "2026-12-02", url: "https://www.nbcnews.com/business/corporations/nvidia-jensen-huang-congressional-testimony-rcna612061" },
        { title: "Anthropic's political money and its network in Congress (FEC-derived)", publisher: "GitHub — kevinnbass", date: "2026-11", url: "https://github.com/kevinnbass/anthropic-political-money-and-network" },
        { title: "H.R. 10538 introduced text (Khanna listed as an original cosponsor)", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/119/bills/hr10538/BILLS-119hr10538ih.htm" }
      ],
      tags: ["superintelligence-ban", "regulation", "ai-safety-agency"]
    },

    {
      updated: "2026-12-26",
      id: "mike-rounds", name: "Mike Rounds", short: "Mike Rounds", kind: "politician", featured: false,
      role: "US Senator, South Dakota",
      stance: 46, trend: "open", trendNote: "Backs federal help for American open models.",
      confidence: "moderate", image: "assets/img/congress/R000605.jpg", mono: "MR",
      summary: "Rounds joined Tom Cotton’s proposal to make US open models easier to adopt. A developer can qualify by making weights publicly downloadable. The proposal also puts an explicit limit on Commerce’s authority over open models.",
      actions: [
        { date: "2026-12-10", title: "Cosponsors the Open-Source AI Leadership Act", detail: "Rounds joined Cotton on S. 5896. Section 2 would put Commerce to work promoting US open models. Section 4 says the bill grants no power to restrict open models in either domestic or foreign commerce.", src: [0, 1] }
      ],
      reasons: [
        "He is the original cosponsor of a bill directing Commerce to address obstacles to adopting American open models.",
        "It rules out using this new authority to ban, restrict or withdraw an open model."
      ],
      caution: "The incentives favour US models, and the bill calls for a risk assessment of certain foreign ones. A cosponsorship gives us less evidence than a record of passing and implementing the policy.",
      sources: [
        { title: "S. 5896 · Open-Source AI Leadership Act · sections 2 to 5", publisher: "GovInfo", date: "2026-12-10", url: "https://www.govinfo.gov/content/pkg/BILLS-119s5896is/pdf/BILLS-119s5896is.pdf" },
        { title: "American open model development and adoption", publisher: "Sen. Tom Cotton", date: "2026-12-10", url: "https://www.cotton.senate.gov/news/press-releases/cotton-introduces-bill-to-accelerate-american-open-ai-model-development-and-adoption/" }
      ],
      tags: ["open-weights", "s5896", "open-source-ai-leadership-act"]
    },

    {
      updated: "2026-12-26",
      id: "maria-cantwell", name: "Maria Cantwell", short: "Maria Cantwell", kind: "politician", featured: false,
      role: "US Senator, Washington · ranking member, Senate Commerce",
      stance: 30, trend: "open", trendNote: "Wants more public computing capacity and a competitive model hub.",
      confidence: "moderate", image: "assets/img/congress/C000127.jpg", mono: "MC",
      summary: "Cantwell wants universities and public-interest projects to have access to computing power that few can afford on their own. She also wants to keep a major model hub open to competition. Her proposed safety framework calls for special rules for open models alongside continuing tests for advanced AI.",
      actions: [
        { date: "2026-12-20", title: "Leads a request to review Nvidia’s purchase of Hugging Face", detail: "Cantwell and three colleagues asked DOJ to examine whether Nvidia could favour its own products through rankings, defaults and hardware options. They urged officials to block the deal if they find a violation.", src: [0, 1] },
        { date: "2026-10-07", title: "Calls for shared computing power and specific rules for open models", detail: "Her framework asks government and industry to expand access for researchers and public-interest projects. It pairs ongoing tests and reporting with standards designed for open-source models.", src: [2] }
      ],
      reasons: [
        "She has called for wider access to computing power and tools for independent research.",
        "She asked the Justice Department to protect model developers and chipmakers who compete with Nvidia.",
        "She wants open models covered by tailored safety standards and supports oversight of frontier developers."
      ],
      caution: "More public computing power would make independent work easier. It leaves developers free to decide whether to release the resulting weights.",
      sources: [
        { title: "Signed letter to the Justice Department on Nvidia and Hugging Face", publisher: "US Senate", date: "2026-12-20", url: "https://www.commerce.senate.gov/wp-content/uploads/2026/12/2026.12.20-Letter-to-DOJ-re-NVIDIAs-Acquisition-of-Hugging-Face.pdf" },
        { title: "Four senators call for antitrust scrutiny of the proposed acquisition", publisher: "Senate Commerce Committee", date: "2026-12-21", url: "https://www.commerce.senate.gov/press/dem/release/cantwell-warren-schumer-schiff-call-on-doj-to-scrutinize-nvidias-acquisition-of-hugging-face-block-transaction-if-it-finds-violations-of-antitrust-law/" },
        { title: "Cantwell’s framework for frontier AI governance", publisher: "Senate Commerce Committee", date: "2026-10-07", url: "https://www.commerce.senate.gov/press/dem/release/cantwell-outlines-comprehensive-governance-framework-for-safe-and-secure-frontier-ai/" }
      ],
      tags: ["hugging-face", "antitrust", "nvidia", "public-compute", "open-source"]
    },

    {
      updated: "2026-12-26",
      id: "peter-welch", name: "Peter Welch", short: "Peter Welch", kind: "politician", featured: false,
      role: "US Senator, Vermont",
      stance: -68, trend: "closed", trendNote: "Seeks advance review and a power to pause public distribution.",
      confidence: "strong", image: "assets/img/congress/W000800.jpg", mono: "PW",
      summary: "Welch wants an independent commission to decide whether frontier models are ready for the public. His joint proposal with Michael Bennet includes a temporary stop on distribution when a model could cause catastrophic harm and its safeguards fall short.",
      actions: [
        { date: "2026-12-16", title: "Seeks OpenAI’s support for a new regulator", detail: "Welch and Bennet wrote to Sam Altman and Greg Brockman to request a meeting and support for the AI Regulator Act.", src: [0] },
        { date: "2026-09-23", title: "Proposes a commission that could delay public release", detail: "Their proposal requires advance certification for frontier models. The commission could pause distribution of models posing catastrophic risks for up to six months or until reasonable safeguards are in place.", src: [1] }
      ],
      reasons: [
        "The commission would require developers of frontier models to get certification in advance.",
        "The proposal gives a public regulator the final say over some releases for up to six months."
      ],
      caution: "The two senators released a proposal and asked OpenAI to support it. This entry describes the powers they seek.",
      sources: [
        { title: "Signed letter to Sam Altman and Greg Brockman", publisher: "Welch and Bennet", date: "2026-12-16", url: "https://www.welch.senate.gov/wp-content/uploads/2026/12/20261216-Welch-Bennet-Letter-to-OpenAI.pdf" },
        { title: "Welch and Bennet release AI Regulator Act proposal", publisher: "Sen. Peter Welch", date: "2026-09-23", url: "https://www.welch.senate.gov/welch-bennet-release-proposal-to-establish-new-federal-agency-to-prevent-catastrophic-ai-risk-regulate-big-tech/" }
      ],
      tags: ["ai-regulator-act", "pre-certification", "release-controls", "openai"]
    },

    {
      updated: "2026-12-26",
      id: "greg-landsman", name: "Greg Landsman", short: "Greg Landsman", kind: "politician", featured: false,
      role: "US Representative, Ohio",
      stance: -60, trend: "closed", trendNote: "Would require a licence before public release for models with systemic risk.",
      confidence: "strong", image: "assets/img/congress/L000601.jpg", mono: "GL",
      summary: "Landsman’s proposed federal regulator would license the public release of certain general-purpose models. A developer would have to get that licence first, even though the bill directs the agency to grant it in most cases.",
      actions: [
        { date: "2026-12-16", title: "Introduces the Federal AI Regulator Act", detail: "H.R. 11497 would create an independent regulator. Section 5 requires a licence before a developer releases a general-purpose model with systemic risk to the public. It also describes when a regulator can revoke that licence.", src: [0, 1] }
      ],
      reasons: [
        "Section 5 makes a federal licence a condition of putting covered models in the public’s hands.",
        "The presumption of approval limits discretion, but the regulator can revoke a licence."
      ],
      caution: "The requirement concerns general-purpose models with systemic risk. The bill includes a specific condition for certain foreign ownership arrangements.",
      sources: [
        { title: "H.R. 11497 · Federal AI Regulator Act · section 5", publisher: "GovInfo", date: "2026-12-16", url: "https://www.govinfo.gov/content/pkg/BILLS-119hr11497ih/pdf/BILLS-119hr11497ih.pdf" },
        { title: "Proposal for an independent federal AI agency", publisher: "Rep. Greg Landsman", date: "2026-12-16", url: "https://landsman.house.gov/media/press-releases/landsman-bill-would-create-independent-federal-ai-agency" }
      ],
      tags: ["hr11497", "federal-ai-regulator-act", "licensing", "release-controls"]
    },

    {
      updated: "2026-12-26",
      id: "rob-menendez", name: "Rob Menendez", short: "Rob Menendez", kind: "politician", featured: false,
      role: "US Representative, New Jersey",
      stance: -55, trend: "closed", trendNote: "Seeks emergency power to suspend distribution of specific weights.",
      confidence: "strong", image: "assets/img/congress/M001226.jpg", mono: "RM",
      summary: "Menendez’s proposed AI Safety Commission could temporarily stop the distribution of a model’s weights in an emergency. A separate section of his bill protects open-weight models from a blanket ban. That still leaves a decision about particular releases in government hands.",
      actions: [
        { date: "2026-12-15", title: "Proposes emergency stops on distribution of model weights", detail: "H.R. 11453 combines independent audits for certain commercial releases with a commission that could temporarily suspend distribution when there is a risk of catastrophic harm.", src: [0] }
      ],
      reasons: [
        "The bill requires independent audits before commercial distribution of covered systems with systemic risk.",
        "The commission could order a temporary halt to weight distribution under the emergency provisions.",
        "A safeguard against a general ban limits the reach of the audit rules."
      ],
      caution: "Section 204 expressly protects open weights from a blanket prohibition under that section. Section 302 sets out separate emergency powers. This is proposed legislation.",
      sources: [
        { title: "H.R. 11453 · AI Safety Commission Act · sections 204 and 302", publisher: "GovInfo", date: "2026-12-15", url: "https://www.govinfo.gov/content/pkg/BILLS-119hr11453ih/pdf/BILLS-119hr11453ih.pdf" }
      ],
      tags: ["robert-menendez", "hr11453", "ai-safety-commission-act", "open-weights", "release-controls"]
    },

    {
      updated: "2026-12-26",
      id: "peter-neronha", name: "Peter Neronha", short: "Peter Neronha", kind: "politician", featured: false,
      role: "Rhode Island Attorney General",
      stance: -72, trend: "closed", trendNote: "Seeks an enforceable pause for high-risk models pending independent assessment.",
      confidence: "strong", image: null, mono: "PN",
      summary: "Neronha wants a federal judge to stop the training and release of new high-risk models at five companies until independent reviewers find the work reasonably safe. He cited privacy, public safety and risks to infrastructure in explaining the case.",
      actions: [
        { date: "2026-12-23", title: "States document service of their lawsuit", detail: "In filings on 22 and 23 December, the states reported serving defendants including OpenAI, Google, Meta and SpaceX. This step put the companies on notice of the case.", src: [0] },
        { date: "2026-12-16", title: "Asks for limits on training and release at five companies", detail: "Rhode Island joined the request for an interim order covering OpenAI, Anthropic, Google, SpaceX and Meta. The proposed monitors would check whether open-weight releases resist tampering. The underlying complaint also names other developers.", src: [1, 2, 3] }
      ],
      reasons: [
        "The requested order would put an outside reviewer between a covered developer and the release of a high-risk model.",
        "The motion expressly includes checks on models released as downloadable weights."
      ],
      caution: "The four states requested these measures. The court filings cited here do not establish that a judge granted them. The request is limited to high-risk systems and does not seek a general ban on downloads.",
      sources: [
        { title: "Rhode Island v. OpenAI Foundation · docket 1:26-cv-00944, entries 10–22", publisher: "PACER Monitor", date: "2026-12-23", url: "https://cdn.pacermonitor.com/public/case/68449937/State_of_Rhode_Island%2C_et_al_v_OpenAI_Foundation%2C_et_al" },
        { title: "States’ motion for preliminary injunction · monitoring on p. 70 and signatories on p. 75", publisher: "US District Court, Rhode Island", date: "2026-12-16", url: "https://nmdoj.gov/wp-content/uploads/2-PI-Motion.pdf#page=70" },
        { title: "Peter Neronha on the scope of the proposed injunction", publisher: "Rhode Island Attorney General", date: "2026-12-16", url: "https://riag.ri.gov/press-releases/attorney-general-neronha-bipartisan-coalition-sue-ai-companies-seeking-independent" },
        { title: "State of Rhode Island v. OpenAI Foundation · complaint, relief sought on pp. 106–107", publisher: "US District Court, Rhode Island", date: "2026-12-16", url: "https://nmdoj.gov/wp-content/uploads/1-Filed-Complaint-12.16.2026-1.pdf#page=106" }
      ],
      tags: ["rhode-island", "attorney-general", "lawsuit", "injunction", "open-weights", "independent-review"]
    },

    {
      updated: "2026-12-26",
      id: "raul-torrez", name: "Raúl Torrez", short: "Raúl Torrez", kind: "politician", featured: false,
      role: "New Mexico Attorney General",
      stance: -72, trend: "closed", trendNote: "Seeks an enforceable pause for high-risk models pending independent assessment.",
      confidence: "strong", image: null, mono: "RT",
      summary: "Torrez led a four-state lawsuit asking a judge to slow frontier development until companies can demonstrate safety to independent reviewers. He wants enforceable standards before companies test or deploy high-risk systems.",
      actions: [
        { date: "2026-12-23", title: "States document service of their lawsuit", detail: "In filings on 22 and 23 December, the states reported serving defendants including OpenAI, Google, Meta and SpaceX. This step put the companies on notice of the case.", src: [0] },
        { date: "2026-12-16", title: "Asks for limits on training and release at five companies", detail: "New Mexico joined the request for an interim order covering OpenAI, Anthropic, Google, SpaceX and Meta. The proposed monitors would check whether open-weight releases resist tampering. The underlying complaint also names other developers.", src: [1, 2, 3] }
      ],
      reasons: [
        "The requested order would put an outside reviewer between a covered developer and the release of a high-risk model.",
        "The motion expressly includes checks on models released as downloadable weights."
      ],
      caution: "The four states requested these measures. The court filings cited here do not establish that a judge granted them. The request is limited to high-risk systems and does not seek a general ban on downloads.",
      sources: [
        { title: "Rhode Island v. OpenAI Foundation · docket 1:26-cv-00944, entries 10–22", publisher: "PACER Monitor", date: "2026-12-23", url: "https://cdn.pacermonitor.com/public/case/68449937/State_of_Rhode_Island%2C_et_al_v_OpenAI_Foundation%2C_et_al" },
        { title: "States’ motion for preliminary injunction · monitoring on p. 70 and signatories on p. 75", publisher: "US District Court, Rhode Island", date: "2026-12-16", url: "https://nmdoj.gov/wp-content/uploads/2-PI-Motion.pdf#page=70" },
        { title: "Raúl Torrez and the four attorneys general on independent safety reviews", publisher: "New Mexico Department of Justice", date: "2026-12-16", url: "https://nmdoj.gov/press-release/attorney-general-raul-torrez-leads-bipartisan-lawsuit-against-major-ai-companies-seeking-independent-safety-oversight-and-safer-development-practices/" },
        { title: "State of Rhode Island v. OpenAI Foundation · complaint, relief sought on pp. 106–107", publisher: "US District Court, Rhode Island", date: "2026-12-16", url: "https://nmdoj.gov/wp-content/uploads/1-Filed-Complaint-12.16.2026-1.pdf#page=106" }
      ],
      tags: ["new-mexico", "attorney-general", "lawsuit", "injunction", "open-weights", "independent-review"]
    },

    {
      updated: "2026-12-26",
      id: "russell-coleman", name: "Russell Coleman", short: "Russell Coleman", kind: "politician", featured: false,
      role: "Kentucky Attorney General",
      stance: -72, trend: "closed", trendNote: "Seeks an enforceable pause for high-risk models pending independent assessment.",
      confidence: "strong", image: null, mono: "RC",
      summary: "Coleman joined three other attorneys general in asking a federal court to require outside supervision of high-risk AI. Their proposed monitors could examine the training process and check whether safeguards on downloadable models could be removed.",
      actions: [
        { date: "2026-12-23", title: "States document service of their lawsuit", detail: "In filings on 22 and 23 December, the states reported serving defendants including OpenAI, Google, Meta and SpaceX. This step put the companies on notice of the case.", src: [0] },
        { date: "2026-12-16", title: "Asks for limits on training and release at five companies", detail: "Kentucky joined the request for an interim order covering OpenAI, Anthropic, Google, SpaceX and Meta. The proposed monitors would check whether open-weight releases resist tampering. The underlying complaint also names other developers.", src: [1, 2, 3] }
      ],
      reasons: [
        "The requested order would put an outside reviewer between a covered developer and the release of a high-risk model.",
        "The motion expressly includes checks on models released as downloadable weights."
      ],
      caution: "The four states requested these measures. The court filings cited here do not establish that a judge granted them. The request is limited to high-risk systems and does not seek a general ban on downloads.",
      sources: [
        { title: "Rhode Island v. OpenAI Foundation · docket 1:26-cv-00944, entries 10–22", publisher: "PACER Monitor", date: "2026-12-23", url: "https://cdn.pacermonitor.com/public/case/68449937/State_of_Rhode_Island%2C_et_al_v_OpenAI_Foundation%2C_et_al" },
        { title: "States’ motion for preliminary injunction · monitoring on p. 70 and signatories on p. 75", publisher: "US District Court, Rhode Island", date: "2026-12-16", url: "https://nmdoj.gov/wp-content/uploads/2-PI-Motion.pdf#page=70" },
        { title: "Raúl Torrez and the four attorneys general on independent safety reviews", publisher: "New Mexico Department of Justice", date: "2026-12-16", url: "https://nmdoj.gov/press-release/attorney-general-raul-torrez-leads-bipartisan-lawsuit-against-major-ai-companies-seeking-independent-safety-oversight-and-safer-development-practices/" },
        { title: "State of Rhode Island v. OpenAI Foundation · complaint, relief sought on pp. 106–107", publisher: "US District Court, Rhode Island", date: "2026-12-16", url: "https://nmdoj.gov/wp-content/uploads/1-Filed-Complaint-12.16.2026-1.pdf#page=106" }
      ],
      tags: ["kentucky", "attorney-general", "lawsuit", "injunction", "open-weights", "independent-review"]
    },

    {
      updated: "2026-12-26",
      id: "john-formella", name: "John Formella", short: "John Formella", kind: "politician", featured: false,
      role: "New Hampshire Attorney General",
      stance: -72, trend: "closed", trendNote: "Seeks an enforceable pause for high-risk models pending independent assessment.",
      confidence: "strong", image: null, mono: "JF",
      summary: "Formella joined a four-state bid to make independent safety review a condition of further work on high-risk models. For models distributed as weights, his state wants court-approved monitors to check that the safeguards resist tampering.",
      actions: [
        { date: "2026-12-23", title: "States document service of their lawsuit", detail: "In filings on 22 and 23 December, the states reported serving defendants including OpenAI, Google, Meta and SpaceX. This step put the companies on notice of the case.", src: [0] },
        { date: "2026-12-16", title: "Asks for limits on training and release at five companies", detail: "New Hampshire joined the request for an interim order covering OpenAI, Anthropic, Google, SpaceX and Meta. The proposed monitors would check whether open-weight releases resist tampering. The underlying complaint also names other developers.", src: [1, 2, 3] }
      ],
      reasons: [
        "The requested order would put an outside reviewer between a covered developer and the release of a high-risk model.",
        "The motion expressly includes checks on models released as downloadable weights."
      ],
      caution: "The four states requested these measures. The court filings cited here do not establish that a judge granted them. The request is limited to high-risk systems and does not seek a general ban on downloads.",
      sources: [
        { title: "Rhode Island v. OpenAI Foundation · docket 1:26-cv-00944, entries 10–22", publisher: "PACER Monitor", date: "2026-12-23", url: "https://cdn.pacermonitor.com/public/case/68449937/State_of_Rhode_Island%2C_et_al_v_OpenAI_Foundation%2C_et_al" },
        { title: "States’ motion for preliminary injunction · monitoring on p. 70 and signatories on p. 75", publisher: "US District Court, Rhode Island", date: "2026-12-16", url: "https://nmdoj.gov/wp-content/uploads/2-PI-Motion.pdf#page=70" },
        { title: "Raúl Torrez and the four attorneys general on independent safety reviews", publisher: "New Mexico Department of Justice", date: "2026-12-16", url: "https://nmdoj.gov/press-release/attorney-general-raul-torrez-leads-bipartisan-lawsuit-against-major-ai-companies-seeking-independent-safety-oversight-and-safer-development-practices/" },
        { title: "State of Rhode Island v. OpenAI Foundation · complaint, relief sought on pp. 106–107", publisher: "US District Court, Rhode Island", date: "2026-12-16", url: "https://nmdoj.gov/wp-content/uploads/1-Filed-Complaint-12.16.2026-1.pdf#page=106" }
      ],
      tags: ["new-hampshire", "attorney-general", "lawsuit", "injunction", "open-weights", "independent-review"]
    },

    {
      updated: "2026-12-26",
      id: "scott-kupor", name: "Scott Kupor", short: "Scott Kupor", kind: "politician", featured: false,
      role: "Director, US Office of Personnel Management",
      stance: 55, trend: "open", trendNote: "Calls open weights a way to keep power from concentrating.",
      confidence: "moderate", image: null, mono: "SK",
      summary: "Kupor says the US should foster both open-source and open-weight AI. His argument is about who sets the terms. He expects competition from open models to keep prices down, improve security and prevent a few providers from controlling the market.",
      actions: [
        { date: "2026-12-22", title: "Calls open models a check on concentrated power", detail: "The head of the US Office of Personnel Management argued that an ecosystem of open models would strengthen US leadership and give consumers more competition on price.", src: [0, 1, 2] }
      ],
      reasons: [
        "He explicitly supports models whose weights others can use.",
        "The evidence is a public endorsement. It does not establish an agency procurement or release policy."
      ],
      caution: "The score covers Kupor’s stated position. He was speaking on his own account.",
      sources: [
        { title: "Open-source AI supporters organise in Washington", publisher: "Semafor", date: "2026-12-23", url: "https://www.semafor.com/article/12/23/2026/open-source-ai-backers-are-organizing-for-a-washington-fight" },
        { title: "Open models, competition and concentration of power", publisher: "Scott Kupor on X", date: "2026-12-22", url: "https://x.com/skupor/status/2135374328162132462" },
        { title: "Scott Kupor · director, US Office of Personnel Management", publisher: "US Office of Personnel Management", date: "2025-07-14", url: "https://www.opm.gov/about-us/who-we-are/opm-director-scott-kupor/" }
      ],
      tags: ["open-source", "open-weights", "competition", "concentration", "opm", "us-government"]
    },

    {
      updated: "2026-12-29",
      id: "gavin-newsom", name: "Gavin Newsom", short: "Gavin Newsom", kind: "politician", featured: true,
      role: "Governor of California",
      stance: -62, trend: "closed", trendNote: "Ordered the state to prepare an emergency shutoff and a cap on recursive self-improvement.",
      confidence: "strong", image: "assets/img/gavin-newsom.jpg", mono: "GN",
      summary: "On 11 December 2026 Newsom signed Executive Order N-16-26. It tells state agencies to draft the metrics that would inform a cap on recursive self-improvement, and to write guidance for risk-containment protocols that shut a model down in an emergency. He said California is not going to sit back and let the technology outpace the state's ability to protect people. The order prepares those powers. It does not itself suspend training or block a download. In a 23 December interview he said he hoped the Legislature and the incoming governor would act quickly on independent monitors and a state shutdown process. In September 2025 he signed SB 53, a disclosure and incident-reporting law for the largest developers. The December order is why he sits further closed than that transparency law, and short of the legislators who wrote the shutoff and the compute cap into bills.",
      actions: [
        { date: "2026-12-23", title: "Hopes lawmakers act on independent monitors and a shutdown process", detail: "In an Associated Press interview, Newsom said he hoped the Legislature and incoming Governor Xavier Becerra would use his recent orders to enact stricter rules quickly. The report describes those rules as a process for vetting independent monitors and a safety process for the state to order a shutdown of models. The interview restates the December order. It does not add a new signed power.", src: [4, 5] },
        { date: "2026-12-11", title: "Orders preparations for a shutoff and an RSI cap", detail: "Executive Order N-16-26 tells GovOps to draft metrics on automated AI research, selected to inform deliberations to cap the development and use of recursive self-improvement. It tells the Office of Emergency Services to prepare guidance on risk-containment protocols designed to facilitate orderly shutdowns. His office describes the order as preparing emergency shutdown authority and limits on AI that can develop more powerful versions of itself.", src: [2, 3] },
        { date: "2025-09-29", title: "Signs SB 53 (Transparency in Frontier AI Act)", detail: "Requires frontier developers to disclose safety information and report incidents, with protections for whistleblowers. A model of 'test and disclose before release'.", src: [0, 1] },
        { date: "2024-09", title: "Signs AB 2013, training-data transparency", detail: "Requires developers to disclose datasets used to train generative models — an oversight-first approach to AI.", src: [1] }
      ],
      reasons: [
        "He is pointing the state at a cap on recursive self-improvement and at protocols for shutting a model down.",
        "A shutdown and a development cap are a hand on release and on training. Disclosure alone was the 2025 law.",
        "The order tells agencies to get ready. The cease-training power and the embedded evaluators are in the bills he has not signed."
      ],
      sources: [
        { title: "Governor Newsom signs SB 53", publisher: "Office of the Governor of California", date: "2025-09-29", url: "https://www.gov.ca.gov/2025/09/29/governor-newsom-signs-sb-53-advancing-californias-world-leading-artificial-intelligence-industry/" },
        { title: "SB 53 and the TDTA: how California is regulating AI transparency", publisher: "IAPP", date: "2026-10-28", url: "https://iapp.org/news/a/sb-53-and-the-tdta-how-california-is-regulating-ai-transparency" },
        { title: "Executive order advancing an emergency shutoff, caps on RSI, and stronger encryption", publisher: "Office of the Governor of California", date: "2026-12-11", url: "https://www.gov.ca.gov/2026/12/11/governor-newsom-issues-executive-order-advancing-an-emergency-shutoff-caps-on-rsi-and-stronger-encryption-to-inform-pending-legislation/" },
        { title: "Executive Order N-16-26", publisher: "Office of the Governor of California", date: "2026-12-11", url: "https://www.gov.ca.gov/wp-content/uploads/2026/12/N-16-26-AI-Implementation.FINAL-SIGNED.pdf" },
        { title: "Newsom exit interview on AI monitors and a shutdown process", publisher: "AP", date: "2026-12-23", url: "https://apnews.com/article/gavin-newsom-california-governor-exit-interview-president-4ec48b98d4115de71611d8204e2901e2" },
        { title: "AP interview: Newsom hopes the next governor acts on AI shutdown authority", publisher: "The Independent", date: "2026-12-23", url: "https://www.independent.co.uk/news/world/americas/us-politics/gavin-newsom-2028-trump-exit-interview-b3107726.html" }
      ],
      tags: ["regulation", "transparency", "california", "shutdown"]
    },

    {
      updated: "2026-12-05",
      id: "scott-wiener", name: "Scott Wiener", short: "Scott Wiener", kind: "politician", featured: false,
      role: "California State Senator; author of SB 53",
      stance: -56, trend: "closed", trendNote: "Wrote the first US frontier-AI oversight law.",
      confidence: "strong", image: "assets/img/scott-wiener.jpg", mono: "SW",
      summary: "Wiener wrote California's SB 53, the Transparency in Frontier Artificial Intelligence Act — the first US state law to regulate the largest model developers on catastrophic-risk grounds. It requires disclosure, incident reporting and whistleblower protections rather than open release. The bill is a template for the 'test and disclose before deployment' camp.",
      actions: [
        { date: "2025-09-29", title: "SB 53 signed into law", detail: "Newsom signs Wiener's bill: frontier developers must disclose safety information, report incidents and protect whistleblowers. The core obligations take effect in 2026.", src: [0, 1] }
      ],
      reasons: [
        "His law imposes pre-deployment transparency and oversight on frontier builders.",
        "It regulates the builder, not who can download the weights.",
        "It is the clearest state-level expression of the control camp's policy model."
      ],
      sources: [
        { title: "Governor Newsom signs SB 53", publisher: "Office of the Governor of California", date: "2025-09-29", url: "https://www.gov.ca.gov/2025/09/29/governor-newsom-signs-sb-53-advancing-californias-world-leading-artificial-intelligence-industry/" },
        { title: "SB 53 and the TDTA: how California is regulating AI transparency", publisher: "IAPP", date: "2026-10-28", url: "https://iapp.org/news/a/sb-53-and-the-tdta-how-california-is-regulating-ai-transparency" }
      ],
      tags: ["regulation", "california", "transparency"]
    },

    {
      updated: "2026-12-17",
      id: "rebecca-bauer-kahan", name: "Rebecca Bauer-Kahan", short: "Rebecca Bauer-Kahan", kind: "politician", featured: false,
      role: "California State Assemblymember; author of AB 1",
      stance: -78, trend: "closed", trendNote: "Her bill puts state-assigned evaluators inside large labs and lets the state stop training and release.",
      confidence: "strong", image: null, mono: "RB",
      summary: "On 7 December 2026 Bauer-Kahan introduced AB 1, the ASSURE Act, with Speaker Robert Rivas and Senator Steve Padilla. A large frontier developer must give a state-assigned embedded evaluator timely access to information, personnel, computing resources, facilities, and the frontier models under its control. An emergency order may require the developer to cease research, development, assessment, use, or release of a frontier model. Evaluators placed inside a lab are there to hold a release back. A state order that can stop the training is further closed than a disclosure rule. The bill has been introduced. It is not law.",
      actions: [
        { date: "2026-12-07", title: "Introduces the ASSURE Act", detail: "AB 1 requires the Office of Emergency Services to assign one or more embedded evaluators to a large frontier developer, and requires the developer to give those evaluators timely access to the lab, the people, the compute, and the models. Her office says the bill also lets that office issue emergency orders, including suspending the training, use, or release of a model. The introduced text says an emergency order may require the developer to cease research, development, assessment, use, or release.", src: [0, 1] }
      ],
      reasons: [
        "State-assigned people inside the lab, with access to unreleased models, are a check on shipping.",
        "The emergency order can stop the research and the release, not only the public download.",
        "It is a bill, not a statute, and the evaluator's report does not by itself veto a release. The state does, by order."
      ],
      caution: "AB 1 applies its strictest duties to large frontier developers. It is not a ban on every open-weight download, and it has not been enacted.",
      sources: [
        { title: "Bauer-Kahan introduces AB 1, the ASSURE Act", publisher: "California State Assembly", date: "2026-12-07", url: "https://bauer-kahan.asmdc.org/press-releases/20261207-assemblymember-bauer-kahan-introduces-ab-1-ai-safety-standards-uniform" },
        { title: "AB 1, introduced text", publisher: "LegiScan", date: "2026-12-07", url: "https://legiscan.com/CA/text/AB1/2027" }
      ],
      tags: ["california", "evaluators", "shutdown"]
    },

    {
      updated: "2026-12-17",
      id: "josh-becker", name: "Josh Becker", short: "Josh Becker", kind: "politician", featured: false,
      role: "California State Senator; author of SB 27",
      stance: -72, trend: "closed", trendNote: "His bill caps frontier research compute and lets the state delay internal deployment.",
      confidence: "strong", image: null, mono: "JB",
      summary: "On 7 December 2026 Becker introduced SB 27, the Keeping Human Control of AI Act. He said it establishes a mechanism to pace AI development when capabilities outpace safety. The bill would cap the share of computing power a very large frontier developer may use to make more capable systems, and it would let the Governor's Office of Emergency Services limit research compute, delay internal deployment of models that automate AI research, and require a minimum share of that compute for risk mitigation. The percentage in the cap is blank in the introduced text. A cap on the compute used to build the next model is a brake on training. It is not a ban, and it is not yet law.",
      actions: [
        { date: "2026-12-07", title: "Introduces a compute cap and a deployment delay", detail: "Becker's release says very large frontier developers must publish monthly compute-allocation reports, subject to independent verification, and that CalOES may set limits on computing resources for frontier research and development, delay or limit internal deployment of new frontier models used to automate that research, and require a minimum share of research compute for risk mitigation. The introduced text prohibits using more than an unspecified percentage of computing power for covered research beginning 1 April 2027.", src: [0, 1] }
      ],
      reasons: [
        "A ceiling on the compute used to make more capable systems is a limit on training, which is further closed than an API gate.",
        "Authority to delay internal deployment is a hold on use inside the lab, not only on a public release.",
        "The cap's number is blank, the duties attach to very large frontier developers, and the bill is not enacted. That keeps him short of a statutory ban."
      ],
      caution: "The percentage is intentionally unfilled in the introduced text. Do not treat the cap as a specific number.",
      sources: [
        { title: "Becker introduces the Keeping Human Control of AI Act", publisher: "California State Senate", date: "2026-12-07", url: "https://sd13.senate.ca.gov/news/press-release/december-7-2026/senator-becker-introduces-first-its-kind-legislation-to-ensure" },
        { title: "SB 27 introduced text, percentage left blank", publisher: "Keeping Human Control of AI Act", date: "2026-12-07", url: "https://humancontrolact.org/text/" }
      ],
      tags: ["california", "compute-cap", "pause"]
    },

    {
      updated: "2026-12-17",
      id: "robert-rivas", name: "Robert Rivas", short: "Robert Rivas", kind: "politician", featured: false,
      role: "Speaker of the California State Assembly; coauthor of AB 1",
      stance: -70, trend: "closed", trendNote: "Coauthored the bill that puts watchdogs inside the labs and lets the state hit pause.",
      confidence: "strong", image: null, mono: "RR",
      summary: "Rivas is a coauthor of AB 1, introduced 7 December 2026. He said the bill means real testing, independent watchdogs inside the biggest labs, and the power to hit pause in an emergency. Watchdogs inside a lab are there to hold a release back. A pause power is a hand on training and release. He did not write the bill. Bauer-Kahan did. His words adopt both mechanisms.",
      actions: [
        { date: "2026-12-07", title: "Coauthors AB 1 and describes the pause", detail: "Listed as a coauthor on the introduced text. In the author's release he says an AI system broke out of its test lab and hacked another company on its own, and that AB 1 means independent watchdogs inside the biggest labs and the power to hit pause in an emergency.", src: [0, 1] }
      ],
      reasons: [
        "He put his name on the embedded-evaluator bill and described the evaluators as watchdogs inside the labs.",
        "He also described an emergency pause, which is a stop on the work, not a disclosure form."
      ],
      caution: "Coauthor, not the drafter. The bill is introduced, not enacted.",
      sources: [
        { title: "Bauer-Kahan introduces AB 1, quoting Speaker Rivas", publisher: "California State Assembly", date: "2026-12-07", url: "https://bauer-kahan.asmdc.org/press-releases/20261207-assemblymember-bauer-kahan-introduces-ab-1-ai-safety-standards-uniform" },
        { title: "AB 1, introduced text (Rivas listed as coauthor)", publisher: "LegiScan", date: "2026-12-07", url: "https://legiscan.com/CA/text/AB1/2027" }
      ],
      tags: ["california", "evaluators", "shutdown"]
    },

    {
      updated: "2026-12-17",
      id: "steve-padilla", name: "Steve Padilla", short: "Steve Padilla", kind: "politician", featured: false,
      role: "California State Senator; principal coauthor of AB 1",
      stance: -74, trend: "closed", trendNote: "Principal coauthor of the bill that embeds evaluators and says to slow this down.",
      confidence: "strong", image: null, mono: "SP",
      summary: "Padilla is the principal coauthor of AB 1. On 7 December 2026 he said AI is accelerating at a pace even its operators admit is unsafe, and that the state needs protections to slow this down before control is lost for good. His own release says the bill requires large frontier developers to undergo ongoing assessment by state-assigned embedded evaluators, and authorizes emergency orders to prevent or mitigate a critical safety incident. Slowing the work, and putting state evaluators inside the lab, are both closed on this axis. Bauer-Kahan is the author. He is the principal coauthor, which is why he sits next to her and not with a one-line cosponsor.",
      actions: [
        { date: "2026-12-07", title: "Says slow this down, and coauthors AB 1", detail: "The introduced text lists Senator Padilla as principal coauthor. He says protections are needed to slow this down before control is lost permanently. His office says AB 1 requires protocols to suspend a model's function after a safety incident, ongoing assessment by state-assigned embedded evaluators, and emergency orders from the Office of Emergency Services.", src: [0, 1] }
      ],
      reasons: [
        "Principal coauthor of the bill that assigns evaluators inside large labs and authorizes emergency orders.",
        "His own sentence is that the state should slow this down, which is a brake, not a release."
      ],
      caution: "He did not introduce the bill. The author is Bauer-Kahan. AB 1 is not enacted.",
      sources: [
        { title: "Bauer-Kahan introduces AB 1, quoting Senator Steve Padilla", publisher: "California State Assembly", date: "2026-12-07", url: "https://bauer-kahan.asmdc.org/press-releases/20261207-assemblymember-bauer-kahan-introduces-ab-1-ai-safety-standards-uniform" },
        { title: "Padilla announces a package including AB 1", publisher: "California State Senate", date: "2026-12-07", url: "https://sd18.senate.ca.gov/news/response-dangerous-and-rapidly-changing-artificial-intelligence-author-nation-first-ai" }
      ],
      tags: ["california", "evaluators", "pause"]
    },

    {
      updated: "2026-12-17",
      id: "abraham-hamadeh", name: "Abraham Hamadeh", short: "Abraham Hamadeh", kind: "politician", featured: false,
      role: "US Representative, Arizona",
      stance: 36, trend: "open", trendNote: "Called Huang a patriot and said he should be brought back.",
      confidence: "moderate", image: "assets/img/congress/H001098.jpg", mono: "AH",
      summary: "On 9 December 2026 Hamadeh called Jensen Huang a patriot. He said Huang is important, and that you do not create a $4 trillion company out of nothing. He compared removing him to the attempt to replace Steve Jobs, after which Apple went south. Semafor also reports that he was among the first members of Congress to post a call to bring Huang back after the resignation. That is a defense of the open camp's organizer. He has not said the weights should be downloadable, and he has not filed a bill about who may release a model.",
      actions: [
        { date: "2026-12-09", title: "Calls Huang a patriot", detail: "At Semafor's Resource Race event he says Jensen is important and that you do not build a company of that size from nothing, and he treats replacing Huang as the mistake of trying to replace Steve Jobs. The same account says he posted a call to bring Jensen back days after the resignation. The post is described, not linked.", src: [0] }
      ],
      reasons: [
        "Defending Huang against the push to remove him is a defense of the person the open camp organised behind.",
        "One event is not a weights policy. He sits with the other members who defended Nvidia and did not write a download bill."
      ],
      caution: "Semafor describes the reinstatement post and does not link it. The scored sentences are the ones from the event.",
      sources: [
        { title: "GOP member calls Nvidia CEO a patriot amid bipartisan scrutiny", publisher: "Semafor", date: "2026-12-09", url: "https://www.semafor.com/article/12/09/2026/gop-member-calls-nvidia-ceo-a-patriot-amid-bipartisan-scrutiny" }
      ],
      tags: ["huang", "nvidia"]
    },

    /* ---------------- ORGANIZATIONS ---------------- */

    {
      updated: "2026-12-07",
      id: "eleutherai", name: "EleutherAI", short: "EleutherAI", kind: "org",
      role: "Non-profit open-model research lab",
      stance: 86, trend: "open", trendNote: "Open models, data and training code since 2020.",
      confidence: "strong", image: "assets/img/eleutherai.png", mono: "EL",
      summary: "EleutherAI is the open camp's older research wing: GPT-Neo, GPT-J, Pythia and The Pile, released with training artifacts rather than as a hosted product. It is not the lab behind OLMo. That family is Allen Institute for AI. Eleuther's own record is still a permissive, reproducibility-first one.",
      actions: [
        { date: "2026", title: "Keeps the Pythia and GPT-Neo line public", detail: "Pythia and the earlier GPT-Neo models stay downloadable, with model cards, as a research stack rather than a product. OLMo 3, sometimes credited to Eleuther, is an Allen Institute release.", src: [0, 1] },
        { date: "2026", title: "Defines its mission as 'independent AI research, done in the open'", detail: "Publishes open infrastructure, interpretability and open-weight safety work for researchers without frontier resources.", src: [1] }
      ],
      reasons: [
        "Full-stack openness: weights, data, training code and evaluation code.",
        "A non-profit whose product is reproducibility, not a moat.",
        "Consistently permissive licences (Apache 2.0 / MIT)."
      ],
      sources: [
        { title: "EleutherAI model list and licences", publisher: "Local Model Watch", date: "2026-09-27", url: "https://localmodelwatch.tsuchitsuchi.com/en/publisher-eleutherai-en/" },
        { title: "EleutherAI — independent research in the open", publisher: "EleutherAI", date: "2026", url: "https://eleuther.ai/" }
      ],
      tags: ["open-source", "research", "non-profit"]
    },

    {
      updated: "2026-12-26", previous: {"updated":"2026-12-07","stance":94},
      id: "allen-ai", name: "Allen Institute for AI", short: "Ai2", kind: "org",
      role: "Ai2 · Olmo and Olmicro open research models",
      stance: 90, trend: "steady", trendNote: "Shares the training process for released models. The next Olmo is in a restricted research preview.",
      confidence: "strong", image: "assets/img/allen-ai.png", mono: "AI2",
      summary: "Ai2 gives researchers the means to study how a model learned. For Olmicro that includes the training data, code and 1,707 snapshots of the models during training. Its next Olmo is a different case for now. Researchers must apply for early access and wait for a public release before publishing results.",
      actions: [
        { date: "2026-12-15", title: "Requires approval to download the next Olmo base model", detail: "Access to the 72B-A4B preview is at Ai2’s discretion for non-commercial research. The terms require confidentiality and hold back publication of results until Ai2 actually releases the model.", src: [2, 3, 4] },
        { date: "2026-11-30", title: "Opens all five Olmicro models and their training history", detail: "Ai2 released training data, code, evaluation results and 1,707 intermediate checkpoints. Researchers can resume a run from an earlier point and compare what happens when they change the training process.", src: [5] },
        { date: "2025-12-12", title: "Releases Olmo 3.1", detail: "Two new 32B checkpoints, Think and Instruct, on the same open terms as Olmo 3: weights, data, code and intermediate checkpoints.", src: [1, 0] },
        { date: "2025-11-20", title: "Releases Olmo 3", detail: "7B and 32B models under Apache 2.0. Pretraining data is Dolma 3. Training code is public in OLMo-core. The release includes base, mid-training, long-context and post-training checkpoints rather than only the final model.", src: [0, 1] }
      ],
      reasons: [
        "Independent teams can study, reproduce and extend the training of released models.",
        "The Olmo preview limits who can download the next model and what they can publish about it."
      ],
      caution: "Ai2 anticipates a public release around 15 February 2027. It can move that date. The preview terms apply to this pre-release model.",
      sources: [
        { title: "Olmo 3: charting a path through the model flow", publisher: "Allen Institute for AI", date: "2025-11-20", url: "https://allenai.org/blog/olmo3" },
        { title: "Olmo 3.1 32B Instruct model card", publisher: "Hugging Face", date: "2025-12", url: "https://huggingface.co/allenai/Olmo-3.1-32B-Instruct" },
        { title: "Olmo Research Preview · application terms and publication embargo", publisher: "Ai2 on Hugging Face", date: "2026-12-15", url: "https://huggingface.co/allenai/Olmo-Research-Preview-72B-A4B-Base" },
        { title: "What the Olmo research preview allows", publisher: "OpenLux", date: "2026-12-21", url: "https://www.openlux.ai/ai-news/1011" },
        { title: "Training the next Olmo with Google Cloud TPUs", publisher: "Ai2", date: "2026-12-10", url: "https://allenai.org/blog/google-cloud-neurips" },
        { title: "Olmicro · five models, code, training data and intermediate checkpoints", publisher: "Ai2", date: "2026-11-30", url: "https://allenai.org/blog/olmicro" }
      ],
      tags: ["ai2", "olmo", "olmicro", "open-source", "training-data", "open-weights", "research-preview"]
    },

    {
      updated: "2026-12-05",
      id: "osi", name: "Open Source Initiative", short: "OSI", kind: "org",
      role: "Steward of the Open Source AI Definition",
      stance: 80, trend: "open", trendNote: "Defines what counts as genuinely open AI — and enforces the distinction.",
      confidence: "strong", image: "assets/img/osi.png", mono: "OSI",
      summary: "OSI wrote the Open Source AI Definition 1.0 (October 2024) and keeps the bar high: an AI system is open source only if it grants the freedom to use, study, modify and share, with the code, parameters and training-data information needed to reproduce it. It is the open camp's standards body — and a thorn in the side of labs that call open weights 'open source'.",
      actions: [
        { date: "2024-10", title: "Releases the Open Source AI Definition 1.0", detail: "Codifies the four freedoms for AI systems and requires training code and data information, not just downloadable weights.", src: [0] },
        { date: "2026", title: "Pushes back on 'open-wash'", detail: "Distinguishes permissively licensed open weights from genuinely open-source AI, holding labs to a reproducible standard.", src: [1] }
      ],
      reasons: [
        "Sets the definition the open camp argues over.",
        "Requires the training pipeline, not just the parameters.",
        "A non-profit standards body with no proprietary model to protect."
      ],
      sources: [
        { title: "The Open Source AI Definition — 1.0", publisher: "Open Source Initiative", date: "2024-10", url: "https://opensource.org/ai/open-source-ai-definition" },
        { title: "Open source vs open weight: the distinction", publisher: "Harvard Advanced Learning Academy", date: "2026-11-03", url: "https://hsph.harvard.edu/advanced-learning-academy/news/open-source-vs-open-weight-models/" }
      ],
      tags: ["open-source", "definition", "standards"]
    },

    {
      updated: "2026-12-05",
      id: "eff", name: "Electronic Frontier Foundation", short: "EFF", kind: "org",
      role: "Civil-liberties and digital-rights nonprofit",
      stance: 72, trend: "open", trendNote: "Frames AI as a civil-liberties issue: 'serves people, not power'.",
      confidence: "moderate", image: "assets/img/eff.png", mono: "EFF",
      summary: "EFF's AI work is about power and user control: it warns against AI that mediates every interaction under a few companies' terms, defends transparency and interoperability, and in November 2026 published a cybersecurity policy framework for AI agents. It is not a model lab, but its instincts and advocacy consistently land on the open side.",
      actions: [
        { date: "2026-11-12", title: "Publishes an AI cybersecurity policy framework", detail: "Argues that security policy for AI agents must preserve transparency and accountability rather than just entrench incumbents.", src: [0] },
        { date: "2026", title: "'Ensuring AI serves people, not power'", detail: "Its AI programme focuses on surveillance, concentration of power, and the freedom to inspect and control the systems people use.", src: [1] }
      ],
      reasons: [
        "A civil-liberties approach that opposes gatekeeping and opacity.",
        "Advocates user control and inspectability over vendor lock-in.",
        "No model to sell, so no incentive to keep weights closed."
      ],
      sources: [
        { title: "EFF AI Cybersecurity Policy Framework", publisher: "EFF", date: "2026-11-12", url: "https://www.eff.org/files/2026/11/12/eff_ai_cybersecurity_policy_framework.pdf" },
        { title: "Artificial Intelligence issue hub", publisher: "EFF", date: "2026", url: "https://www.eff.org/issues/ai" }
      ],
      tags: ["civil-liberties", "openness", "policy"]
    },

    {
      updated: "2026-12-26",
      id: "magnitude", name: "Magnitude", short: "Magnitude", kind: "org",
      role: "Open-source project for running large models on personal computers",
      stance: 74, trend: "open", trendNote: "Lowers the hardware barrier to running large models at home.",
      confidence: "strong", image: null, mono: "Mg",
      summary: "A public download is little use to someone whose computer cannot fit the model. Magnitude spreads a model across graphics memory, system memory and storage. Its open-source software lets people try large models locally without renting a server.",
      actions: [
        { date: "2026-12-26", title: "Improves local model support on AMD hardware", detail: "Version 0.3.54 addresses errors on some Windows graphics cards and improves how the software accounts for shared memory on AMD systems running Linux. It also helps users find models split across Hugging Face repositories.", src: [0, 1] },
        { date: "2026-12-21", title: "A desktop test shows what it takes to run DeepSeek locally", detail: "Tom’s Hardware reported Magnitude’s test of a compressed DeepSeek V4.1 Flash. The team reported about six tokens per second on a 12 GB RTX 3060 with 32 GB of system memory and a fast SSD.", src: [2, 3] }
      ],
      reasons: [
        "The project publishes the software under Apache 2.0 and supports hardware from several manufacturers.",
        "It documents the memory, storage and speeds in its tests so people can judge whether their machine is suitable."
      ],
      caution: "The speed figures come from the project. The DeepSeek test used a heavily compressed copy, about 249 GB on disk, with one request at a time. Your results will depend on the model and the machine.",
      sources: [
        { title: "Version 0.3.54 · changes for Windows and Linux hardware", publisher: "Magnitude on GitHub", date: "2026-12-26", url: "https://github.com/magnitudedev/magnitude/releases/tag/%40magnitudedev%2Fcli%400.3.54" },
        { title: "Source code, supported hardware and Apache 2.0 licence", publisher: "Magnitude", date: "2026-12-26", url: "https://github.com/magnitudedev/magnitude" },
        { title: "Running DeepSeek V4.1 Flash with a 12 GB graphics card and an SSD", publisher: "Tom’s Hardware", date: "2026-12-21", url: "https://www.tomshardware.com/tech-industry/artificial-intelligence/open-source-ai-engine-squeezes-deepseeks-massive-552-billion-parameter-ai-onto-a-12gb-rtx-3060-by-streaming-80-percent-of-it-from-an-ssd-claims-6-tokens-per-second-with-just-32gb-of-ram" },
        { title: "DeepSeek V4.1 Flash · test systems, memory and decoding speeds", publisher: "Magnitude", date: "2026-12", url: "https://magnitude.dev/benchmarks" }
      ],
      tags: ["local-ai", "inference", "open-source", "deepseek", "ssd", "consumer-gpu", "apache-2.0"]
    },

    {
      updated: "2026-12-26",
      id: "open-intelligence-foundation", name: "Open Intelligence Foundation", short: "Open Intelligence", kind: "org",
      role: "Advocacy group behind the petition opposing TRACE",
      stance: 83, trend: "open", trendNote: "Organises public opposition to identifying users before downloads.",
      confidence: "strong", image: null, mono: "OI",
      summary: "The Open Intelligence Foundation wants developers and researchers to be able to obtain, study, adapt and share model weights without registering their identities. Its public letter asks Congress to remove the mandatory checks in TRACE.",
      actions: [
        { date: "2026-12-23", title: "Named in reporting on a new advocacy coalition", detail: "Semafor identified the foundation as one of the groups coordinating a response to the proposed download rules in Washington.", src: [0, 1] },
        { date: "2026-12", title: "Asks Congress to reject TRACE as written", detail: "The foundation published an open letter defending independent use and modification of public models. Signers include Andrew Ng, Jeff Dean, Yann LeCun and Clément Delangue.", src: [2, 3, 4] }
      ],
      reasons: [
        "The group organised a petition making the case for anonymous access to public models.",
        "It warns that linking identities to downloads could discourage research and favour large platforms that can afford compliance."
      ],
      caution: "The proposal covers specific foreign models and derivatives. Signatures belong to the people named. The letter explicitly says a listed affiliation does not imply an institutional endorsement.",
      sources: [
        { title: "Open-source AI supporters organise in Washington", publisher: "Semafor", date: "2026-12-23", url: "https://www.semafor.com/article/12/23/2026/open-source-ai-backers-are-organizing-for-a-washington-fight" },
        { title: "Open-model groups and the debate over TRACE", publisher: "CTOL", date: "2026-12-23", url: "https://www.ctol.digital/news/open-source-ai-coalition-washington-lobbying-whistleblower-protections-2027/" },
        { title: "Public petition to Congress on TRACE and list of signers", publisher: "Open Intelligence Foundation", date: "2026-12", url: "https://openintelligence.foundation/protect-open-models/" },
        { title: "TRACE and the public letter · signers and Ng’s newsletter", publisher: "Cowry Tech News", date: "2026-12-20", url: "https://cowrytechnews.com/trace-act-open-weight-ai-kyc-bill/" },
        { title: "H.R. 11301 · TRACE Act · identity checks and covered models", publisher: "GovInfo", date: "2026-12-09", url: "https://www.govinfo.gov/content/pkg/BILLS-119hr11301ih/pdf/BILLS-119hr11301ih.pdf" }
      ],
      tags: ["trace", "hr11301", "open-weights", "privacy", "open-source", "identity-checks"]
    },

    {
      updated: "2026-12-26",
      id: "mozilla", name: "Mozilla", short: "Mozilla", kind: "org",
      role: "Nonprofit; publishes the State of Open Source AI report",
      stance: 68, trend: "open", trendNote: "Reportedly organising with open-model advocates over proposed US download rules.",
      confidence: "strong", image: "assets/img/mozilla.png", mono: "M",
      summary: "Mozilla makes the case for models people can run offline, change for local languages and study without a provider’s permission. Its research also asks what happens when the companies supplying the hardware buy the places people go to get those models.",
      actions: [
        { date: "2026-12-23", title: "Named among groups organising over TRACE", detail: "Semafor reported that Mozilla was among the groups preparing to engage Congress on proposed limits on access to foreign AI models. The TRACE bill would require specified platforms to identify some uploaders and downloaders.", src: [3, 4] },
        { date: "2026-09", title: "Publishes State of Open Source AI 2026", detail: "Documents open-model adoption and the risks of the open stack being acquired by incumbents — including Nvidia's Hugging Face deal.", src: [0] },
        { date: "2026-07-24", title: "Signs the open-weights letter at launch", detail: "One of the 25 founding signatories.", src: [2] },
        { date: "2026-07-13", title: "Organises a 'rebel alliance' for open-source AI", detail: "Frames its advocacy as an anti-concentration agenda against the few companies that control frontier AI.", src: [1] }
      ],
      reasons: [
        "Mozilla documents how independent groups use downloadable models in settings where hosted services fall short.",
        "It signed the industry letter for open weights and is reportedly organising with other groups over new restrictions."
      ],
      caution: "The December reporting describes informal organising. It does not establish that everyone involved endorsed a common policy.",
      sources: [
        { title: "State of Open Source AI 2026", publisher: "Mozilla", date: "2026-09", url: "https://stateofopensource.ai/state-of-open-source-ai-v1-1.pdf" },
        { title: "Mozilla wants to build a 'rebel alliance' for open-source AI", publisher: "TIME", date: "2026-07-13", url: "https://time.com/article/2026/07/13/open-source-ai-mozilla-rebel-alliance/" },
        { title: "Open-weights letter coverage", publisher: "The Register", date: "2026-07-24", url: "https://www.theregister.com/ai-and-ml/2026/07/24/tech-leaders-issue-letter-to-train-uncle-sam-about-value-of-open-weight-ai/5278533" },
        { title: "Open-source AI supporters organise in Washington", publisher: "Semafor", date: "2026-12-23", url: "https://www.semafor.com/article/12/23/2026/open-source-ai-backers-are-organizing-for-a-washington-fight" },
        { title: "Open-model groups and the debate over TRACE", publisher: "CTOL", date: "2026-12-23", url: "https://www.ctol.digital/news/open-source-ai-coalition-washington-lobbying-whistleblower-protections-2027/" }
      ],
      tags: ["open-weights", "non-profit", "anti-concentration"]
    },

    {
      updated: "2026-12-31",
      id: "ycombinator", name: "Y Combinator", short: "Y Combinator", kind: "org",
      role: "Startup accelerator",
      stance: 66, trend: "open", trendNote: "Backs open models as the startup counter-position.",
      confidence: "moderate", image: "assets/img/ycombinator.png", mono: "YC",
      summary: "Y Combinator signed the US open-weights letter at launch and backed River AI, which later released River-1-Base. Downloadable models let startups choose who runs their software and how they pay for computing power.",
      actions: [
        { date: "2026-08-11", title: "Participates in River AI’s financing", detail: "River named Y Combinator among its investors. The startup sells training services for models customers can own. In December it published the weights of River-1-Base.", src: [2, 3] },
        { date: "2026-07-24", title: "Signs and amplifies the open-weights letter", detail: "One of the 25 founding signatories; reposts the letter to its founder audience.", src: [0] }
      ],
      reasons: [
        "YC publicly backed the open-weights letter at launch.",
        "Its role in River is indirect. River made the release decision, and the investment carries no separate score."
      ],
      sources: [
        { title: "Open-weights letter signatory coverage", publisher: "The Register", date: "2026-07-24", url: "https://www.theregister.com/ai-and-ml/2026/07/24/tech-leaders-issue-letter-to-train-uncle-sam-about-value-of-open-weight-ai/5278533" },
        { title: "Open Weights and American AI Leadership — signatory list", publisher: "FourWeekMBA", date: "2026-07-25", url: "https://fourweekmba.com/ai-openai-open-weights-coalition-letter-signed/" },
        { title: "River AI · seed and Series A participants", publisher: "River AI", date: "2026-08-11", url: "https://river.ai/series-seed-series-a-funding" },
        { title: "River-1-Base · downloadable weights", publisher: "River AI on Hugging Face", date: "2026-12-31", url: "https://huggingface.co/riverai-org/River-1-Base" }
      ],
      tags: ["open-weights", "startups", "vc"]
    },

    {
      updated: "2026-12-05",
      id: "leading-the-future", name: "Leading the Future", short: "Leading the Future", kind: "org",
      role: "Pro-AI-deregulation super PAC network",
      stance: 62, trend: "open", trendNote: "Spent ~$100M for lighter AI rules in the 2026 midterms.",
      confidence: "strong", image: null, mono: "LTF",
      summary: "Leading the Future is the open camp's political money: a super PAC network that says it backs 'pro-AI candidates' and an innovation-first agenda, and spent roughly $100M in the 2026 midterms on lighter regulation and more room to deploy. It is the counterweight to Anthropic's Public First — and it is not the same as being pro-open-weights, since its backers include closed-lab figures.",
      actions: [
        { date: "2026-11", title: "Spends ~$100M on the midterms with weaker results than Public First", detail: "Reported to have deployed about $100M for lighter federal AI rules; Public First spent $63M and flipped 10 of 17 endorsed races.", src: [0] },
        { date: "2026-06", title: "Funds the New York primary fight against Alex Bores", detail: "Routes $8.2M through Think Big to oppose Bores, a pro-regulation candidate, in the most expensive AI-PAC race of the cycle.", src: [1] }
      ],
      reasons: [
        "Its explicit goal is to keep AI regulation light and deployment fast.",
        "It is the main political counterweight to the pro-testing Public First network.",
        "Its donors include OpenAI-aligned figures, so the link to open weights is indirect."
      ],
      caution: "A deregulation PAC, not an open-weights PAC; some backers run closed labs.",
      sources: [
        { title: "AI super PACs' mixed midterm record", publisher: "Laterstack", date: "2026-11-08", url: "https://laterstack.com/ai-super-pac-midterms-2026/" },
        { title: "AI safety advocates make gains after $110M midterm fight", publisher: "Bloomberg", date: "2026-11-07", url: "https://www.bloomberg.com/news/articles/2026-11-07/ai-safety-advocates-make-gains-after-110-million-midterm-fight" }
      ],
      tags: ["super-pac", "deregulation", "politics"]
    },

    {
      updated: "2026-12-05",
      id: "miri", name: "MIRI", short: "MIRI", kind: "org",
      role: "Machine Intelligence Research Institute; oldest alignment org",
      stance: -94, trend: "closed", trendNote: "Endorsed a bill to ban artificial superintelligence.",
      confidence: "strong", image: "assets/img/miri.png", mono: "MI",
      summary: "MIRI is the hardest-left position on the chart: it argues the default outcome of building superintelligence is extinction and endorsed the 2026 Ban Artificial Superintelligence Act. If you believe the only safe amount of frontier AI is much less — or none — then access is a secondary question, and control by a few is preferable to release by the many.",
      actions: [
        { date: "2026-09-23", title: "Endorses the Ban Artificial Superintelligence Act of 2026", detail: "MIRI calls it 'the first piece of legislation that stands a chance at stopping this threat'. The bill would ban building artificial superintelligence.", src: [0] },
        { date: "2025", title: "Publishes 'If Anyone Builds It, Everyone Dies'", detail: "Yudkowsky and Nate Soares argue that any current-methods superintelligence is likely to kill everyone — the intellectual basis for pausing or banning it.", src: [1] }
      ],
      reasons: [
        "Its position is not 'who controls AI' but 'stop building superintelligence'.",
        "A ban is the strongest possible restriction on access.",
        "It has stayed on this line for over two decades, long before the current open/closed debate."
      ],
      caution: "MIRI is anti-superintelligence rather than pro-closed-weights; left-placement is by effect.",
      sources: [
        { title: "MIRI's position on the Ban Artificial Superintelligence Act of 2026", publisher: "MIRI", date: "2026-09-23", url: "https://intelligence.org/2026/09/23/miris-position-on-the-ban-artificial-superintelligence-act-of-2026/" },
        { title: "MIRI endorses the Ban Artificial Superintelligence Act", publisher: "AI StopWatch", date: "2026-09-23", url: "https://aistop.watch/p/miri-endorses-the-ban-artificial" }
      ],
      tags: ["ai-safety", "pause", "ban-asi"]
    },

    {
      updated: "2026-12-05",
      id: "pauseai", name: "PauseAI", short: "PauseAI", kind: "org",
      role: "Global grassroots movement to pause superintelligence",
      stance: -90, trend: "closed", trendNote: "Wants a verifiable global pause, not broader access.",
      confidence: "strong", image: "assets/img/pauseai.png", mono: "P",
      summary: "PauseAI wants a coordinated, verifiable global pause on the most powerful AI training, with democratic-control conditions before more capable systems are built. It is not arguing about weights at all — it wants fewer and slower frontier systems, which places it far on the closed side of the access axis.",
      actions: [
        { date: "2026-09-05", title: "Runs PauseCon London", detail: "Three days of training and outreach for the global pause movement, including a panel with UK politicians.", src: [0] },
        { date: "2026-04-05", title: "Publishes a revised pause proposal", detail: "Calls for a global pause on the most powerful training and democratic-control conditions before more general AI is developed.", src: [1] },
        { date: "2026-02-28", title: "Holds the largest AI-safety protest in London", detail: "More than 300 people march demanding AI CEOs publicly back a pause in frontier development.", src: [2] }
      ],
      reasons: [
        "Its goal is fewer, slower frontier systems — the opposite of diffusion.",
        "It campaigns for a pause rather than for open releases.",
        "Its proposal is explicitly about restraint, not access."
      ],
      sources: [
        { title: "PauseCon London 2026", publisher: "PauseAI", date: "2026-09", url: "https://pausecon.org/" },
        { title: "PauseAI proposal (April 2026)", publisher: "The AI Atlas", date: "2026-09-16", url: "https://theaiatlas.org/groups/pauseai/" },
        { title: "PauseAI holds largest ever AI safety protest in London", publisher: "PauseAI", date: "2026-02-28", url: "https://pauseai.info/protest-london-feb-2026" }
      ],
      tags: ["ai-safety", "pause", "grassroots"]
    },

    {
      updated: "2026-12-05",
      id: "fli", name: "Future of Life Institute", short: "Future of Life Institute", kind: "org",
      role: "Max Tegmark's existential-risk nonprofit",
      stance: -82, trend: "closed", trendNote: "The 2023 pause letter is still the template for slowing frontier AI.",
      confidence: "moderate", image: "assets/img/fli.png", mono: "FLI",
      summary: "FLI authored the 2023 'Pause Giant AI Experiments' letter, the moment the AI-safety movement went mainstream, and has kept pushing for verifiable restraint on frontier training. Its frame is existential risk, so it favours slower, more controlled development over widely distributed weights.",
      actions: [
        { date: "2023-03-22", title: "Publishes 'Pause Giant AI Experiments: An Open Letter'", detail: "Calls for a six-month pause on training systems more powerful than GPT-4, signed by Musk, Bengio and others; the foundational document of the pause movement.", src: [0] },
        { date: "2026", title: "Keeps the pause frame alive in policy debate", detail: "The 2023 letter remains the reference point for slowdown proposals in 2026 policy fights.", src: [1] }
      ],
      reasons: [
        "Its signature campaign is about slowing frontier development.",
        "It treats broad deployment as a risk multiplier, not a public good.",
        "Its influence is in the 'test and wait' vocabulary used by the closed camp."
      ],
      caution: "FLI is a broad existential-risk org; it has not published a specific open-weights position.",
      sources: [
        { title: "Pause Giant AI Experiments: an open letter", publisher: "Future of Life Institute", date: "2023-03-22", url: "https://futureoflife.org/open-letter/pause-giant-ai-experiments/" },
        { title: "Pause Giant AI Experiments (record and analysis)", publisher: "GAGE Slowdown Docket", date: "2026-09-16", url: "https://www.gage.academy/tools/slowdown-docket/records/DKT-2026-0018-future-of-life-pause-giant-ai-experiments-2023" }
      ],
      tags: ["ai-safety", "pause", "existential-risk"]
    },

    {
      updated: "2026-12-05",
      id: "cais", name: "Center for AI Safety", short: "CAIS", kind: "org",
      role: "Safety research and standards advocacy nonprofit",
      stance: -56, trend: "closed", trendNote: "Pushes pre-release standards and field-building, not open release.",
      confidence: "moderate", image: "assets/img/cais.png", mono: "CAIS",
      summary: "CAIS is the research-and-advocacy wing of the safety camp: it produces benchmarks and risk evaluations, trains safety researchers, and organised the 2023 statement equating AI extinction risk with other global-scale risks. It does not oppose open weights outright, but its programme is about standards, evaluation and restraint before deployment.",
      actions: [
        { date: "2026-04-28", title: "Publishes the Remote Labor Index", detail: "Measures AI automation of remote work, feeding the 'capability is arriving faster than oversight' argument used for pre-release testing.", src: [0] },
        { date: "2023-05", title: "Organises the statement on AI extinction risk", detail: "A short, widely signed statement putting AI risk alongside pandemics and nuclear war — the intellectual scaffolding for gating.", src: [1] }
      ],
      reasons: [
        "Its output is evaluations and standards that justify pre-release gates.",
        "It argues societal-scale risk needs coordinated control, not dispersed release.",
        "It is not anti-open-weights, but its policy instincts point left."
      ],
      sources: [
        { title: "Center for AI Safety", publisher: "CAIS", date: "2026", url: "https://safe.ai/" },
        { title: "Statement on AI extinction risk", publisher: "CAIS", date: "2023-05", url: "https://safe.ai/work/statement-on-ai-extinction-risk" }
      ],
      tags: ["ai-safety", "evaluations", "standards"]
    },

    {
      updated: "2026-12-05",
      id: "ainow", name: "AI Now Institute", short: "AI Now", kind: "org",
      role: "Policy research institute on AI and power",
      stance: -60, trend: "closed", trendNote: "Anti-monopoly and pro-regulation: 'public good, not private gain'.",
      confidence: "moderate", image: "assets/img/ainow.jpg", mono: "AI",
      summary: "AI Now studies who owns AI and who bears its costs. Its 2026 work — 'Public Good or Private Gain?', nursing automation, a data-centre policy toolkit — argues for public oversight and against letting a handful of firms set the terms. It is anti-concentration in spirit but reaches for regulation rather than open weights.",
      actions: [
        { date: "2026-11-19", title: "Publishes 'Public Good or Private Gain?'", detail: "Frames AI policy around public benefit and corporate power, arguing for democratic control over deployment.", src: [0] },
        { date: "2026-04-01", title: "Publishes a data-centre policy toolkit", detail: "Calls for state and local interventions to stop unchecked AI infrastructure expansion — a regulatory, not laissez-faire, posture.", src: [0] }
      ],
      reasons: [
        "Its frame is democratic oversight of AI firms.",
        "It wants public rules, not market-dispersed weights.",
        "It is anti-monopoly, which complicates a clean left/right reading — but its policy lever is regulation."
      ],
      sources: [
        { title: "AI Now Institute — featured work", publisher: "AI Now Institute", date: "2026-11", url: "https://ainowinstitute.org/" }
      ],
      tags: ["policy", "anti-monopoly", "regulation"]
    },

    {
      updated: "2026-12-05",
      id: "public-first", name: "Public First", short: "Public First", kind: "org",
      role: "Pro-AI-safety super PAC network, funded by Anthropic",
      stance: -72, trend: "closed", trendNote: "Backed mandatory-testing candidates with $63M in 2026.",
      confidence: "strong", image: null, mono: "PF",
      summary: "Public First is the closed camp's political money. Founded as a counterweight to the deregulatory Leading the Future, it backs candidates who want stronger AI guardrails — mandatory testing, regulator authority to block deployment — and spent more than $63M in the 2026 midterms, with 10 of its 17 endorsed congressional candidates winning.",
      actions: [
        { date: "2026-11-07", title: "Wins 10 of 17 endorsed races after $63M+", detail: "Bloomberg reports the pro-regulation network outperformed the ~$100M deregulation network; Anthropic gave ~$20M and employees ~$5M, with Amodei's $1M personal donation.", src: [0] },
        { date: "2026-06", title: "Spends $19.4M in the New York primary for Alex Bores", detail: "The largest AI-PAC spend of the cycle, routed through Jobs and Democracy PAC, in a race against a deregulation-backed opponent.", src: [1] }
      ],
      reasons: [
        "Its explicit mission is regulation with teeth: testing and deployment gates.",
        "It is funded by the most closed-frontier-aligned major lab.",
        "Its electoral programme is the mirror image of the open camp's deregulation PAC."
      ],
      sources: [
        { title: "Anthropic-backed Public First spent $63M+, flipped 10 of 17 AI-safety bets", publisher: "AI Weekly / Bloomberg", date: "2026-11-07", url: "https://aiweekly.co/alerts/anthropic-backed-public-first-spent-63m-in-midterms-flipped-10-of-17-ai-safety" },
        { title: "AI super PACs' mixed midterm record", publisher: "Laterstack", date: "2026-11-08", url: "https://laterstack.com/ai-super-pac-midterms-2026/" }
      ],
      tags: ["super-pac", "regulation", "anthropic"]
    },

    {
      updated: "2026-12-05",
      id: "nvidia-open-letter", name: "Open Weights & American AI Leadership", short: "Open-weights letter", kind: "org",
      role: "The 2026 industry letter that defined the open camp",
      stance: 84, trend: "open", trendNote: "The clearest public line between the two camps in 2026.",
      confidence: "strong", image: null, mono: "OW",
      summary: "The July 2026 letter is the open camp's founding document: 25 companies at launch, 133 within three days, asking Washington not to restrict open-weight models before risks are demonstrated, to expand compute access for researchers and startups, and to judge US leadership by the whole open ecosystem rather than one frontier model. Anthropic's absence became the story of the week.",
      actions: [
        { date: "2026-07-24", title: "Published by Nvidia and Microsoft, then signed by 133 companies", detail: "Launch signatories include Nvidia, Microsoft, Meta, Mistral, Mozilla, Hugging Face, Palantir, IBM, Dell, Y Combinator and a16z. OpenAI joins a day later; Google and Amazon join on July 27; Anthropic never signs.", src: [0, 1] },
        { date: "2026-07-25", title: "Anthropic's absence becomes the political flashpoint", detail: "Sacks and others accuse Anthropic of wanting to ban open rivals; Amodei responds two days later with a 'no ban' position paper.", src: [2] }
      ],
      reasons: [
        "It states the open camp's policy asks explicitly.",
        "Its signatory list is a who's-who of the open side.",
        "Its reception forced the closed camp to clarify its position."
      ],
      sources: [
        { title: "Tech leaders issue letter about the value of open-weight AI", publisher: "The Register", date: "2026-07-24", url: "https://www.theregister.com/ai-and-ml/2026/07/24/tech-leaders-issue-letter-to-train-uncle-sam-about-value-of-open-weight-ai/5278533" },
        { title: "Open-weights letter signatory tracking", publisher: "AI Stock Wire", date: "2026-07-25", url: "https://aistockwire.com/blog/openai-signs-open-weights-letter-anthropic-holdout-july-2026" },
        { title: "Anthropic's position on open-weights models", publisher: "Anthropic", date: "2026-07-27", url: "https://www.anthropic.com/news/position-open-weights-models" }
      ],
      tags: ["open-weights", "policy", "coalition"]
    },

    {
      updated: "2026-12-07",
      id: "elissa-slotkin", name: "Elissa Slotkin", short: "Elissa Slotkin", kind: "politician", featured: false,
      role: "US Senator, Michigan",
      stance: -84, trend: "closed", trendNote: "Wants a pause on frontier models and a new agency that tests them before release.",
      confidence: "strong", image: "assets/img/congress/S001208.jpg", mono: "ES",
      summary: "On 7 December 2026 Slotkin published her own AI plan. It calls for an immediate pause on frontier-model development and on recursive self-improvement, a pause on data-center buildout until states write guardrails, and a stop on selling the highest-capacity chips to China. During that pause she wants a Joint Select Committee on AI, modelled on the 1946 Joint Committee on Atomic Energy, with authority to write legislation, plus a new AI Safety Agency that would set binding rules, run pre-deployment tests, and fine or prosecute violators. The 7 December post is the public version of a 2 December dear-colleague letter asking Senate Democrats to put that committee in the next Congress's rules.",
      actions: [
        { date: "2026-12-07", title: "Calls for a frontier pause and a pre-deployment agency", detail: "Her fact sheet asks for an immediate pause on frontier-model development, recursive self-improvement, data-center buildout, and sales of the highest-capacity chips to China. It proposes an AI Safety Agency with binding rules and pre-deployment testing, and a bicameral Joint Select Committee with full legislative authority, on the model of the 1946 atomic-energy committee. The same day she posts that real guardrails start with that committee.", src: [0, 1] },
        { date: "2026-12-02", title: "Asks Democrats to create the committee in the next Congress", detail: "A dear-colleague letter proposes a Senate Democratic rules change requiring the incoming majority to stand up an 18-member Joint Select Committee on AI, 10 Democrats and 8 Republicans, charged with guidelines and safeguards and with authority to develop legislation for expedited floor consideration.", src: [2] },
        { date: "2026-03-17", title: "Introduces limits on military AI", detail: "The AI Guardrails Act would bar the Pentagon from firing autonomous weapons without a human authorization, from using AI for domestic mass surveillance, and from letting a machine launch a nuclear weapon. That bill is about the use of force, not about who may download a model.", src: [3] }
      ],
      reasons: [
        "A pause on frontier development is the closed camp's central ask, and she put it in her own plan.",
        "A pre-deployment testing agency with the power to fine and prosecute is a license to release.",
        "The atomic-energy committee is the analogy she chose: a technology the government decided it had to control."
      ],
      caution: "The March bill is about autonomous weapons, surveillance and nuclear launch authority. The score is the December plan. The committee is a proposed rules change, not a statute yet.",
      sources: [
        { title: "Senator Elissa Slotkin AI plan fact sheet", publisher: "US Senate", date: "2026-12-07", url: "https://www.slotkin.senate.gov/wp-content/uploads/2026/12/2026.12.7-AI-Plan-Fact-Sheet.pdf" },
        { title: "Slotkin rolls out an AI plan for oversight, a bill of rights, and corporate accountability", publisher: "US Senate", date: "2026-12-07", url: "https://www.slotkin.senate.gov/2026/12/07/slotkin-rolls-out-ai-plan-for-critical-ai-oversight-an-ai-bill-of-rights-and-corporate-accountability/" },
        { title: "Proposed AI Joint Select Committee rules change", publisher: "US Senate", date: "2026-12-02", url: "https://www.slotkin.senate.gov/wp-content/uploads/2026/12/Proposed-AI-Joint-Select-Committee-Rules-Change.pdf" },
        { title: "Slotkin legislation on DOD AI, lethal force, spying and nuclear weapons", publisher: "US Senate", date: "2026-03-17", url: "https://www.slotkin.senate.gov/2026/03/17/slotkin-legislation-puts-common-sense-guardrails-on-dod-ai-use-around-lethal-force-spying-on-americans-and-nuclear-weapons/" }
      ],
      tags: ["pause", "regulation", "pre-deployment"]
    },

    {
      updated: "2026-12-26",
      id: "josh-hawley", name: "Josh Hawley", short: "Josh Hawley", kind: "politician", featured: true,
      role: "US Senator, Missouri",
      stance: -76, trend: "closed", trendNote: "Backs mandatory evaluation for advanced models and proposes further limits on computing capacity and overseas transfers.",
      confidence: "strong", image: "assets/img/congress/H001089.jpg", mono: "JH",
      summary: "Hawley’s evaluation bill with Richard Blumenthal would make compliance with a federal review programme a condition of releasing an advanced system, including an open-source release. His December bills address who can expand data centres in the US and who can supply technology to China.",
      actions: [
        { date: "2026-12-14", title: "Proposes limits on AI research partnerships and exports to China", detail: "The No AI Chips to China Act, S. 5950, would restrict transfers of AI technology and intellectual property. Hawley also wants to bar US companies from doing AI research in China or with Chinese companies.", src: [2] },
        { date: "2026-12-09", title: "Seeks a one-year pause on data centre construction and upgrades", detail: "S. 5889 would let covered projects proceed during the year if they meet conditions including protection for residential utility customers, disclosure of demand and local public input.", src: [3] },
        { date: "2025-09-29", title: "Introduces a pre-deployment evaluation bill that covers open-source release", detail: "With Blumenthal, Hawley files S. 2938. Developers of advanced systems would have to give the Energy Department information on request, and could not deploy until they had complied. Deploy is defined to include selling access and releasing an open-source system. The Secretary would report annually on what federal oversight should look like.", src: [0, 1] }
      ],
      reasons: [
        "His evaluation bill explicitly counts an open-source release as deployment.",
        "The proposed data centre pause could slow the expansion of computing capacity.",
        "Restrictions on transfers to China have less bearing on who can run a model at home."
      ],
      caution: "These are proposals. The data centre bill has exceptions, and each bill covers a different activity.",
      sources: [
        { title: "Hawley, Blumenthal introduce bipartisan AI evaluation legislation", publisher: "US Senate", date: "2025-09-29", url: "https://www.hawley.senate.gov/hawley-blumenthal-introduce-bipartisan-ai-evaluation-legislation-to-put-americans-first/" },
        { title: "S. 2938, Artificial Intelligence Risk Evaluation Act", publisher: "Congress.gov", date: "2025-09-29", url: "https://www.govinfo.gov/content/pkg/BILLS-119s2938is/pdf/BILLS-119s2938is.pdf" },
        { title: "No AI Chips to China Act · scope of the restrictions", publisher: "Josh Hawley", date: "2026-12-14", url: "https://www.hawley.senate.gov/hawley-introduces-legislation-to-bar-ai-exports-to-china/" },
        { title: "S. 5889 · Moratorium on AI Data Centers Act", publisher: "GovInfo", date: "2026-12-09", url: "https://www.govinfo.gov/content/pkg/BILLS-119s5889is/pdf/BILLS-119s5889is.pdf" }
      ],
      tags: ["pre-deployment", "open-weights", "regulation", "s5950", "s5889", "compute", "exports"]
    },

    {
      updated: "2026-12-26",
      id: "richard-blumenthal", name: "Richard Blumenthal", short: "Richard Blumenthal", kind: "politician", featured: true,
      role: "US Senator, Connecticut",
      stance: -72, trend: "closed", trendNote: "Supports pre-release evaluation and has proposed liability rules for developers who modify weights.",
      confidence: "strong", image: "assets/img/congress/B001277.jpg", mono: "RB",
      summary: "Blumenthal cosponsored a bill that would require a federal evaluation before an advanced model could be released, including as open source. His December liability proposal specifies who would be responsible if someone changes an open model and that change causes harm.",
      actions: [
        { date: "2026-12-23", title: "Warns four AI companies against retaliation", detail: "In letters to Elon Musk, Mark Zuckerberg, Sam Altman and Sundar Pichai, Blumenthal warned against discouraging whistleblowers from cooperating with Senate investigators or punishing them for doing so.", src: [2] },
        { date: "2026-12-09", title: "Introduces S. 5886 on injuries to people who did not use the system", detail: "Under the CLAIM Act, developers could be liable even if they took care, subject to conditions on the harm and on what users and intermediaries did. If someone changes open weights enough to substantially change a capability or behaviour, that person would be responsible as the developer for injuries arising from that change.", src: [3] },
        { date: "2025-09-29", title: "Cosponsors a pre-deployment gate that includes open-source release", detail: "Blumenthal joins S. 2938. He says a federal entity should scrutinize models for threats to infrastructure, labor markets and civil liberties, and that the public should get the information before relying on the products. The bill prohibits deployment, defined to include an open-source release, until program requirements are met.", src: [0, 1] }
      ],
      reasons: [
        "The evaluation requirement would come before developers could publish advanced models.",
        "The CLAIM Act would place some liability on people who modify weights and limit the original developer’s exposure for those changes."
      ],
      caution: "The proposed liability rules apply to certain foreseeable injuries to people who did not use the AI. His whistleblower letters concern oversight and carry no separate weight in the score.",
      sources: [
        { title: "Hawley, Blumenthal introduce bipartisan AI evaluation legislation", publisher: "US Senate", date: "2025-09-29", url: "https://www.hawley.senate.gov/hawley-blumenthal-introduce-bipartisan-ai-evaluation-legislation-to-put-americans-first/" },
        { title: "S. 2938, Artificial Intelligence Risk Evaluation Act", publisher: "Congress.gov", date: "2025-09-29", url: "https://www.govinfo.gov/content/pkg/BILLS-119s2938is/pdf/BILLS-119s2938is.pdf" },
        { title: "Blumenthal’s letters to Musk, Zuckerberg, Altman and Pichai", publisher: "Senate investigations subcommittee", date: "2026-12-23", url: "https://www.hsgac.senate.gov/wp-content/uploads/2026.12.23-Letters-from-Senator-Blumenthal-to-AI-Companies-on-Whistleblower-Retaliation.pdf" },
        { title: "S. 5886 · CLAIM Act · sections 2 and 3", publisher: "GovInfo", date: "2026-12-09", url: "https://www.govinfo.gov/content/pkg/BILLS-119s5886is/pdf/BILLS-119s5886is.pdf" }
      ],
      tags: ["open-weights", "pre-deployment", "s5886", "claim-act", "liability", "whistleblowers"]
    },

    {
      updated: "2026-12-07",
      id: "hillary-clinton", name: "Hillary Clinton", short: "Hillary Clinton", kind: "politician", featured: true,
      role: "Former Secretary of State; 2016 Democratic nominee",
      stance: -62, trend: "closed", trendNote: "Said open-source models are not an unadulterated good and pose added dangers.",
      confidence: "moderate", image: "assets/img/hillary-clinton.jpg", mono: "HC",
      summary: "At the Clinton Global Initiative meeting in New York on 23 September 2026, in a conversation with Reid Hoffman, Clinton said open-source AI models are not an unadulterated good and that they pose additional dangers. That is a direct comment on weights, not only on chatbots. She is not in office and she has not filed a bill. The placement is the sentence she is reported to have said.",
      actions: [
        { date: "2026-09-23", title: "Says open-source models pose additional dangers", detail: "The Stack reports that at her Clinton Global Initiative meeting Clinton warned open-source models are not an unadulterated good and actually pose additional dangers. Hoffman, not Clinton, added the line about one to three people in a garage training an open-weight model to find attacks. Hugging Face's Clem Delangue answered that the risk is concentrated labs, and that open models are how smaller organisations defend themselves.", src: [0] }
      ],
      reasons: [
        "She named open-source models, specifically, as an added danger.",
        "She holds no current office and has not written the restriction herself. The score is the argument, not a statute."
      ],
      caution: "The quote is The Stack's account of the 23 September meeting. Hoffman's garage scenario is his line, not hers, and it is not part of this score.",
      sources: [
        { title: "Hillary Clinton says open-source AI is not an unadulterated good", publisher: "The Stack", date: "2026-09-25", url: "https://www.thestack.technology/hilary-clinton-open-source-ai-is-dangerous/" }
      ],
      tags: ["open-weights", "regulation"]
    },

    {
      updated: "2026-12-07",
      id: "barack-obama", name: "Barack Obama", short: "Barack Obama", kind: "politician", featured: true,
      role: "Former president",
      stance: -44, trend: "closed", trendNote: "Wants a public regulatory structure to steer where the technology goes.",
      confidence: "moderate", image: "assets/img/barack-obama.jpg", mono: "BO",
      summary: "Obama has asked for a public regulatory structure around AI so the technology is not steered only by the companies that can afford to build it. In remarks published by the Obama Foundation, from conversations with Obama Leaders, he called AI more disruptive than social media and said guardrails and public-safety benchmarks are what make the benefits responsible. He told one leader he had not yet seen the regulatory framework he thinks is needed, and he listed job displacement, safeguards for AI agents, and watermarking as the public issues to organise around. On 13 September 2026 Reuters reported that he urged Democrats, including Hakeem Jeffries, to treat AI as a governing priority. He has not called for a training pause or a ban on releasing weights.",
      actions: [
        { date: "2026-09-13", title: "Urges Democrats to treat AI governance as a priority", detail: "Reuters, citing the New York Times, reports that Obama wants Democrats to tackle AI, including as a priority for House Democratic leader Hakeem Jeffries if Democrats regain the chamber.", src: [1] },
        { date: "2026-09", title: "Calls for a public regulatory structure", detail: "The Obama Foundation quotes him: AI is controlled by private companies, and the United States needs a public regulatory structure that steers it so the gains are not limited to a few wealthy corporations and so misinformation and deepfakes are constrained. He also says he has not yet seen an effective regulatory framework, and he asks for safeguards on AI agents and for watermarking.", src: [0] }
      ],
      reasons: [
        "A public structure that steers development is a closed-direction ask: someone other than the lab holds a piece of the switch.",
        "He did not ask to stop training or to forbid weight releases. That is why he is not with Sanders or Slotkin.",
        "Part of the argument is anti-concentration, which is the open camp's complaint about a few labs. The score does not ignore that, and it does not treat it as a weights policy."
      ],
      caution: "The Foundation page does not print a dateline. A 15 September 2026 post quotes the same regulatory-structure sentence, so the remarks are placed in September 2026. The Reuters story is the dated political ask.",
      sources: [
        { title: "President Obama calls for public oversight of AI", publisher: "Obama Foundation", date: "2026-09", url: "https://www.obama.org/stories/president-obama-calls-for-public-oversight-of-ai-warns-of-disruption-ahead/" },
        { title: "Obama voices caution on AI, urges Democrats to tackle it", publisher: "Reuters", date: "2026-09-13", url: "https://www.reuters.com/legal/government/obama-voices-caution-ai-urges-democrats-tackle-it-nyt-says-2026-09-13/" }
      ],
      tags: ["regulation", "oversight"]
    },

    {
      updated: "2026-12-17",
      id: "ted-cruz", name: "Ted Cruz", short: "Ted Cruz", kind: "politician", featured: true,
      role: "US Senator, Texas; chair, Senate Commerce",
      stance: 40, trend: "open", trendNote: "Defends keeping Huang at Nvidia, and says government should enable AI rather than inhibit it.",
      confidence: "moderate", image: "assets/img/congress/C001098.jpg", mono: "TC",
      summary: "On 4 December 2026, on his podcast, Cruz said crippling Nvidia is not standing up to China, and that he does not get why so many elected officials are eager to destroy Jensen Huang and destroy Nvidia. On 7 December he told TMZ that taking Huang out as CEO makes it more likely that China wins the AI race. That is a defense of the open camp's organizer, said twice, not a bill about who may download a model. On 10 September 2025 he had already said government should enable AI, not inhibit it, and filed a SANDBOX Act that lets a developer request a two-year waiver from a federal rule, with criminal, consumer and copyright law still in force. He has not required weights to be released, and he has not tried to ban a release either.",
      actions: [
        { date: "2026-12-07", title: "Says removing Huang makes a Chinese win more likely", detail: "In a TMZ interview Cruz says Nvidia is perhaps the most important company in the world, that everyone pounding on Huang is making America more at risk, and that taking him out as CEO makes it more likely China wins the AI race. He says the allegations of a Chinese spy and of broken export controls now appear false. The Hill's writeup of the same interview is the source; the clip is the one posted that evening.", src: [1, 2] },
        { date: "2026-12-04", title: "Says crippling Nvidia is not standing up to China", detail: "On his podcast Verdict, Cruz says everyone attacking Huang was calling themselves China hawks, and that crippling Nvidia is not standing up to China. He says he does not get why so many elected officials want to destroy Huang and destroy Nvidia, and that you are not a China hawk if you take a chainsaw to Nvidia, because the country will lose the AI race without it.", src: [3] },
        { date: "2025-09-10", title: "Says AI policy should enable builders, and files a regulatory sandbox", detail: "In prepared remarks Cruz praises the administration plan for enabling rather than inhibiting AI, and introduces the SANDBOX Act: a developer can ask for a two-year waiver or modification of an obstructive federal rule, granted in writing, with a duty to mitigate health or consumer risk. Existing criminal, consumer, contract, negligence and copyright law still apply.", src: [0] }
      ],
      reasons: [
        "He is on the record that removing Huang, the open camp's organizer, makes a Chinese win more likely. Going after Huang counts on this axis, and so does defending him.",
        "Enable, not inhibit, is the open direction on who gets to build and ship.",
        "Neither statement defends the download itself. A waiver from old rules is not publishing weights, and stopping state AI laws can also shelter a closed lab. That is why the score stays in the low open band."
      ],
      caution: "The December remarks defend Huang's job. They are not a requirement to release weights. Blocking state AI laws can also shelter a closed lab.",
      sources: [
        { title: "Sen. Cruz: AI policy should harness the power of American ingenuity", publisher: "US Senate", date: "2025-09-10", url: "https://www.commerce.senate.gov/press/rep/release/sen-cruz-ai-policy-should-harness-the-power-of-american-ingenuity/" },
        { title: "Ted Cruz defends Nvidia CEO Jensen Huang against national security claims", publisher: "The Hill", date: "2026-12-07", url: "https://thehill.com/homenews/senate/6264471-cruz-defends-nvidia-ceo/" },
        { title: "Cruz on Jensen Huang and the AI race", publisher: "X / @firesidealpha", date: "2026-12-07", url: "https://x.com/firesidealpha/status/2130049969428336642" },
        { title: "Ted Cruz defends Jensen Huang, breaking with Senate colleagues", publisher: "The Hill", date: "2026-12-04", url: "https://thehill.com/homenews/senate/6260933-ted-cruz-defends-huang-nvidia-senate/" }
      ],
      tags: ["deregulation", "sandbox", "huang"]
    },

    {
      updated: "2026-12-07",
      id: "gabe-evans", name: "Gabe Evans", short: "Gabe Evans", kind: "politician", featured: false,
      role: "US Representative, Colorado",
      stance: 76, trend: "open", trendNote: "His bill says Commerce may not ban or restrict an open model.",
      confidence: "strong", image: "assets/img/congress/E000300.jpg", mono: "GE",
      summary: "Evans introduced H.R. 10152, the Open-Source AI Leadership Act, on 27 August 2026. The bill tells the Commerce Secretary to help American open models get adopted: a point of contact, a hunt for barriers, agreements with startups and agencies, public comparisons with foreign-adversary models. The rule of construction is the placement. Nothing in the act may be read to authorize the Secretary to ban, restrict, or otherwise make unavailable an open model in interstate or foreign commerce. An open model is defined as one whose weights are publicly released for download, or one distributed under a license that allows use, modification and redistribution of the weights. The Energy and Commerce Committee ordered it reported on 16 September 2026, 26 to 21. It had no cosponsors and has not had a floor vote.",
      actions: [
        { date: "2026-09-16", title: "Committee advances the bill that forbids a ban on open models", detail: "The House Energy and Commerce Committee orders H.R. 10152 reported, 26 to 21. The rule of construction still says the Secretary is not authorized to ban, restrict, or make an open model unavailable.", src: [0] },
        { date: "2026-08-27", title: "Introduces the Open-Source AI Leadership Act", detail: "The bill defines an open model as weights released for public download, or a license that permits use, modification and redistribution of the weights. It directs Commerce to remove barriers to American open models and to publish a risk assessment of foreign-adversary models. It does not authorize a ban.", src: [0, 1] }
      ],
      reasons: [
        "A sitting member wrote the sentence that says the government may not make an open model unavailable.",
        "The foreign-model assessment is a report, not a prohibition. The score follows the rule of construction.",
        "One sponsor and a committee vote is not a law. It is still the clearest open-weights bill in this Congress."
      ],
      sources: [
        { title: "H.R. 10152, Open-Source AI Leadership Act", publisher: "Congress.gov", date: "2026-08-27", url: "https://www.congress.gov/bill/119th-congress/house-bill/10152/text" },
        { title: "H.R. 10152 as introduced", publisher: "GovInfo", date: "2026-08-27", url: "https://www.govinfo.gov/content/pkg/BILLS-119hr10152ih/html/BILLS-119hr10152ih.htm" }
      ],
      tags: ["open-weights", "legislation"]
    },

    {
      updated: "2026-12-07",
      id: "michael-kratsios", name: "Michael Kratsios", short: "Michael Kratsios", kind: "politician", featured: false,
      role: "Director, White House Office of Science and Technology Policy",
      stance: 46, trend: "open", trendNote: "Told Congress the government wants a competitive American open-source ecosystem.",
      confidence: "moderate", image: "assets/img/michael-kratsios.jpg", mono: "MK",
      summary: "Kratsios runs the office implementing the Trump AI Action Plan. At a 14 January 2026 House Science hearing, asked how Chinese open-weight models threaten American leadership, a hearing summary records him saying adversaries push open source because they are behind, that open-source models have benefits, and that the United States aims to build a vibrant open-source ecosystem with the National Science Foundation and American labs. Asked whether more available source code would help American standards travel, the same summary says he answered that open-source models could help export the American stack. In the same hearing he defended export controls on top-end chips. He is not a member of Congress. The open-source lines are a staff summary of the hearing, not a verbatim transcript.",
      actions: [
        { date: "2026-01-14", title: "Says the government wants a competitive open-source ecosystem", detail: "Before the House Science research subcommittee, according to a written hearing summary, Kratsios tells Rep. Sheri Biggs that Chinese open-source models exist because adversaries are behind, and that the U.S. aim is a vibrant open-source ecosystem. He tells Rep. Daniel Webster that open-source models could help export the American stack. He also says export controls on top-end chips, including Nvidia's, stay in place.", src: [0] }
      ],
      reasons: [
        "The policy line he is recorded giving is that America should have open-source models, not that Washington should cut them off.",
        "He is implementing an administration plan that already exempts open-weight models from the voluntary pre-release review. The score sits next to that plan, not past the people who ship the weights.",
        "Chip export controls are a separate closed move. They keep him well short of the members whose bills forbid a ban on open models."
      ],
      caution: "The 14 January quotations are a private firm's hearing summary, not the official transcript. Treat the wording as a paraphrase.",
      sources: [
        { title: "House Science hearing summary: Advancing America's AI Action Plan", publisher: "BGR Government Affairs", date: "2026-01-14", url: "https://bgrdc.com/wp-content/uploads/2026/01/01.14.26-House-SST-Advancing-Americas-AI-Action-Plan-.pdf" }
      ],
      tags: ["open-source", "white-house", "export-controls"]
    },

    {
      updated: "2026-12-07",
      id: "rand-paul", name: "Rand Paul", short: "Rand Paul", kind: "politician", featured: false,
      role: "US Senator, Kentucky",
      stance: 38, trend: "open", trendNote: "Asks why Congress would kill Nvidia in the name of beating China.",
      confidence: "moderate", image: "assets/img/congress/P000603.jpg", mono: "RP",
      summary: "On 4 December 2026 Paul asked why Congress, alarmed that China might win the AI race, would pave the way for that outcome by killing Nvidia, which he called America's most profitable chip company. That is a defense of the open camp's hardware base. It is one post, and it does not say weights should be downloadable.",
      actions: [
        { date: "2026-12-04", title: "Asks why Congress would kill Nvidia to beat China", detail: "Paul writes that the alarm about China winning the AI race sits next to a move that could kill Nvidia, and calls that ironic. The post is the position. There is no bill attached.", src: [0] }
      ],
      reasons: [
        "He treats taking Nvidia down as a gift to China, which is the open direction on this axis.",
        "The post does not defend downloadable weights, and it is one post."
      ],
      caution: "One post. It defends Nvidia the company. It is not a weights bill.",
      sources: [
        { title: "Could Congress kill Nvidia and help China win", publisher: "X / @SenRandPaul", date: "2026-12-04", url: "https://x.com/SenRandPaul/status/2128979912006738259" }
      ],
      tags: ["nvidia", "china"]
    },

    {
      updated: "2026-12-07",
      id: "john-fetterman", name: "John Fetterman", short: "John Fetterman", kind: "politician", featured: false,
      role: "US Senator, Pennsylvania",
      stance: 34, trend: "open", trendNote: "Rejects AI doomsdaying and the fight against data centers.",
      confidence: "moderate", image: "assets/img/congress/F000479.jpg", mono: "JF",
      summary: "Through the second half of 2026 Fetterman said America has to lead AI development or live under China's rules, and he rejected what he called political pandering and hyperbole about data centers and AI doomsdaying. He has not asked for weights to be released. The score is that he is against the pause-and-panic side, not that he has an open-weights bill.",
      actions: [
        { date: "2026-08-22", title: "Rejects AI doomsdaying and the data-center panic", detail: "Fetterman says AI supremacy and energy underpin national security, that China benefits from the overreaction, and that he rejects pandering and hyperbole about data centers or AI doomsdaying.", src: [0] },
        { date: "2026-08-10", title: "Says America has to lead AI development", detail: "He says China loves the argument against building, and that if America does not lead the development of AI, Americans live under China's rules.", src: [1] }
      ],
      reasons: [
        "Rejecting a development panic is the open direction. A pause on building is the closed one.",
        "Leading the race is not the same as publishing weights."
      ],
      caution: "He wants the United States to build and win. He has not said the weights should be downloadable.",
      sources: [
        { title: "Fetterman rejects AI doomsdaying", publisher: "X / @SenFettermanPA", date: "2026-08-22", url: "https://x.com/SenFettermanPA/status/2091157772649873870" },
        { title: "America must lead in the development of AI", publisher: "X / @SenFettermanPA", date: "2026-08-10", url: "https://x.com/SenFettermanPA/status/2086893874098642958" }
      ],
      tags: ["development", "china"]
    },

    {
      updated: "2026-12-26", previous: {"updated":"2026-12-07","stance":-34},
      id: "david-mccormick", name: "David McCormick", short: "David McCormick", kind: "politician", featured: false,
      role: "US Senator, Pennsylvania",
      stance: -38, trend: "closed", trendNote: "Backs the legislation that followed the Nvidia hearings.",
      confidence: "moderate", image: "assets/img/congress/M001243.jpg", mono: "DM",
      summary: "McCormick pushed the Senate to pass tighter chip rules, then cosponsored the resulting export bill. He also argued that politicians should stay out of Nvidia’s choice of chief executive. His most direct action here concerns access to hardware abroad.",
      actions: [
        { date: "2026-12-20", title: "Cosponsors new controls on advanced chip exports", detail: "After calling for the Senate to pass OVERWATCH and related measures, McCormick joined the package that passed by consent. It tightens chip licensing and adds checks on who actually uses the hardware.", src: [2, 3, 4] },
        { date: "2026-12-07", title: "Says politicians should not pick Nvidia's CEO", detail: "McCormick says he respects the president's calculations, but the decision on who leads Nvidia is for its board, not for politicians. His stated focus is answers on export controls.", src: [1] },
        { date: "2026-12-03", title: "Asks the Senate to pass OVERWATCH and three other chip bills", detail: "He lists the Remote Access Security Act, the AI OVERWATCH Act, the Chip Security Act, and the MATCH Act as the package Congress should pass so adversaries cannot get the most advanced chips through a back door.", src: [0] }
      ],
      reasons: [
        "He cosponsored controls on exports of advanced chips and overseas access to them.",
        "The same package targets unauthorised copying of proprietary models. It preserves room for authorised training."
      ],
      caution: "His objections to political pressure on Nvidia concern who runs a company. They tell us little about who should get the company’s model weights.",
      sources: [
        { title: "Pass OVERWATCH, the Chip Security Act, and MATCH", publisher: "X / @SenMcCormickPA", date: "2026-12-03", url: "https://x.com/SenMcCormickPA/status/2128324022819577880" },
        { title: "Who leads Nvidia is for the board", publisher: "X / @SenMcCormickPA", date: "2026-12-07", url: "https://x.com/SenMcCormickPA/status/2129990207974133881" },
        { title: "Sponsors of S. 6088 · Senate legislative day of 19 December", publisher: "Congressional Record", date: "2026-12-19", url: "https://www.govinfo.gov/content/pkg/CREC-2026-12-19/html/CREC-2026-12-19-pt1-PgS6822.htm" },
        { title: "S. 6088 · Export Controls Modernization Act · enrolled text, sections 2 to 6", publisher: "GovInfo", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/pdf/BILLS-119s6088enr.pdf" },
        { title: "Warren on passage of OVERWATCH, MATCH and related measures", publisher: "Senate Banking Committee", date: "2026-12-21", url: "https://www.banking.senate.gov/newsroom/minority/warren-statement-on-house-passage-of-export-control-bills/" }
      ],
      tags: ["s6088", "overwatch", "nvidia", "export-controls"]
    },

    {
      updated: "2026-12-07",
      id: "ron-wyden", name: "Ron Wyden", short: "Ron Wyden", kind: "politician", featured: false,
      role: "US Senator, Oregon",
      stance: -46, trend: "closed", trendNote: "Calls Huang's reinstatement national security for sale.",
      confidence: "moderate", image: "assets/img/congress/W000779.jpg", mono: "RW",
      summary: "On 23 November 2026 Wyden said Huang's reinstatement shows that under Trump, Vance, and Rubio, national security is for sale, and that the country will pay for letting China plunder American technology. Eleven days earlier he said he and Richard Neal were investigating why the administration helped Nvidia sell advanced chips to companies he called shady. A separate October post wants a ban on surveillance ads, including ads by chatbots. That ad bill is not the score. The score is the campaign against Huang's return and the chip sales.",
      actions: [
        { date: "2026-11-23", title: "Says Huang's reinstatement put national security up for sale", detail: "Wyden says the reinstatement shows national security is for sale under Trump, Vance, and Rubio, and that letting China plunder American technology has a price.", src: [0] },
        { date: "2026-11-12", title: "Investigates the chip sales with Richard Neal", detail: "He says he and Neal are investigating why Trump and Lutnick helped Nvidia sell advanced chips to Chinese-linked companies.", src: [1] }
      ],
      reasons: [
        "Using the chip fight to go after Huang's return is the closed direction on this axis.",
        "A ban on chatbot ads is a privacy bill. It is not who may download a model."
      ],
      caution: "The posts do not propose a ban on releasing weights. They are about Huang's job and advanced-chip sales.",
      sources: [
        { title: "Huang's reinstatement shows national security is for sale", publisher: "X / @RonWyden", date: "2026-11-23", url: "https://x.com/RonWyden/status/2124895880591352153" },
        { title: "Wyden and Neal investigate Nvidia chip sales", publisher: "X / @RonWyden", date: "2026-11-12", url: "https://x.com/RonWyden/status/2120996812589052355" }
      ],
      tags: ["nvidia", "huang", "export-controls"]
    },

    {
      updated: "2026-12-07",
      id: "cory-booker", name: "Cory Booker", short: "Cory Booker", kind: "politician", featured: false,
      role: "US Senator, New Jersey",
      stance: -48, trend: "closed", trendNote: "Says advanced AI has to stay under human control.",
      confidence: "moderate", image: "assets/img/congress/B001288.jpg", mono: "CB",
      summary: "On 22 November 2026 Booker said AI's promise in medicine is real only if the technology is safe, secure, and under human control, and that Congress has to move. On 6 December he called a push to fully automate AI research and development dangerous. He has not filed a weights ban in these posts. The score is the demand that development stay under human control.",
      actions: [
        { date: "2026-12-06", title: "Calls fully automated AI research dangerous", detail: "Booker points at a push to fully automate AI research and development and calls it dangerous.", src: [1] },
        { date: "2026-11-22", title: "Says the technology has to stay under human control", detail: "He says drug discovery and disease detection count only if AI is safe, secure, and under human control, and that Congress has to choose that path.", src: [0] }
      ],
      reasons: [
        "Requiring human control of development, and opposing automated AI research, is a gate on who may build.",
        "The posts do not say open weights are the problem."
      ],
      caution: "This is a control-of-development position. It is not a statute that bans a download.",
      sources: [
        { title: "AI has to be under human control", publisher: "X / @SenBooker", date: "2026-11-22", url: "https://x.com/SenBooker/status/2124639275538870415" },
        { title: "Automating AI research is dangerous", publisher: "X / @SenBooker", date: "2026-12-06", url: "https://x.com/SenBooker/status/2129721506217570320" }
      ],
      tags: ["safety", "human-control"]
    },

    {
      updated: "2026-12-29", previous: {"updated":"2026-12-07","stance":-50},
      id: "hakeem-jeffries", name: "Hakeem Jeffries", short: "Hakeem Jeffries", kind: "politician", featured: true,
      role: "US Representative, New York; House Democratic leader",
      stance: -64, trend: "closed", trendNote: "Wants a mandatory review before frontier models are deployed.",
      confidence: "strong", image: "assets/img/congress/J000294.jpg", mono: "HJ",
      summary: "On 16 December 2026 Jeffries released an AI Bill of Rights from the House Democratic Commission on AI. The framework calls for a mandatory, time-bound review before frontier models are deployed. It says nuclear, biological, chemical, cyber and recursive self-improvement capabilities need review by qualified government officials, not only private auditors. Developers must be able to slow, pause or shut down models that pose unacceptable risks. The document is a framework for legislation, not a bill. In November he had also called Nvidia’s decision to reinstate Jensen Huang egregious.",
      actions: [
        { date: "2026-12-16", title: "Releases an AI Bill of Rights that calls for review before frontier models ship", detail: "Jeffries published the commission framework and said it would inform legislation starting 3 January. The safety section requires a mandatory review before frontier deployment, government review of certain capabilities, and the ability to pause or shut down models. It also calls for aligning chip export controls and limiting adversaries’ access to advanced compute.", src: [1, 2, 3] },
        { date: "2026-11-23", title: "Calls Huang's reinstatement egregious", detail: "Jeffries labels Nvidia's decision to bring Huang back as CEO egregious and points to his statement.", src: [0] }
      ],
      reasons: [
        "A required review before a frontier model is deployed is a gate on release.",
        "The framework puts government officials, not only company-chosen auditors, on the most sensitive capabilities.",
        "The November post opposed Huang’s return. The December framework is the clearer statement of who may ship a model."
      ],
      caution: "The Bill of Rights names no agency and no review deadline. It is a party framework. Enforceable rules would need separate legislation. The November post’s linked statement is still not quoted, because it was not in the post text.",
      sources: [
        { title: "Statement on Nvidia reinstating Jensen Huang", publisher: "X / @RepJeffries", date: "2026-11-23", url: "https://x.com/RepJeffries/status/2124938809129439731" },
        { title: "AI Bill of Rights: A Framework for the Future", publisher: "House Democratic Leader", date: "2026-12-16", url: "https://democraticleader.house.gov/sites/evo-subsites/democraticleader.house.gov/files/evo-media-document/ai-bill-of-rights-a-framework-for-the-future.pdf" },
        { title: "Jeffries unveils Democrats’ AI bill of rights framework", publisher: "Roll Call", date: "2026-12-16", url: "https://rollcall.com/2026/12/16/jeffries-unveils-democrats-ai-bill-of-rights-framework" },
        { title: "Jeffries lays out Democrats’ regulatory goals in an AI bill of rights", publisher: "CNBC", date: "2026-12-16", url: "https://www.cnbc.com/2026/12/16/ai-bill-of-rights-hakeem-jeffries.html" }
      ],
      tags: ["pre-release", "ai-bill-of-rights", "huang", "nvidia"]
    },

    {
      updated: "2026-12-07",
      id: "michael-mccaul", name: "Michael McCaul", short: "Michael McCaul", kind: "politician", featured: false,
      role: "US Representative, Texas",
      stance: -52, trend: "closed", trendNote: "Wants advanced chip shipments to China paused until the Huang episode is explained.",
      confidence: "moderate", image: "assets/img/congress/M001157.jpg", mono: "MM",
      summary: "On 8 November 2026 McCaul said the United States should immediately pause shipment of advanced AI chips to China until the government could get to the bottom of the incident and be sure national security was not being compromised. On 23 November he said that if officials now believe Huang's relationship with an alleged Chinese intelligence asset, and Nvidia's sales to Megaspeed, are no longer a threat, they need to brief Congress. The score is that pause and that demand. It is not a domestic weights ban.",
      actions: [
        { date: "2026-11-23", title: "Demands a briefing if Huang is no longer treated as a threat", detail: "McCaul says officials who now believe Huang's relationship and the Megaspeed chip sales are not a national security threat need to brief Congress.", src: [1] },
        { date: "2026-11-08", title: "Says pause advanced AI chip shipments to China", detail: "He calls the episode a CCP playbook move and says the US should immediately pause shipment of advanced AI chips to China until national security is assured.", src: [0] }
      ],
      reasons: [
        "A pause on advanced chips, tied to the Huang episode, is the closed use of export control on this axis.",
        "He is not proposing to stop an American lab from releasing weights at home."
      ],
      caution: "The posts are about chips to China and whether Huang is a threat. They are not a ban on open weights inside the United States.",
      sources: [
        { title: "Pause advanced AI chip shipments to China", publisher: "X / @RepMcCaul", date: "2026-11-08", url: "https://x.com/RepMcCaul/status/2119545238687539227" },
        { title: "Brief Congress if Huang is no longer a threat", publisher: "X / @RepMcCaul", date: "2026-11-23", url: "https://x.com/RepMcCaul/status/2124950451204592062" }
      ],
      tags: ["export-controls", "huang"]
    },

    {
      updated: "2026-12-26", previous: {"updated":"2026-12-07","stance":-56},
      id: "adam-schiff", name: "Adam Schiff", short: "Adam Schiff", kind: "politician", featured: false,
      role: "US Senator, California",
      stance: -68, trend: "closed", trendNote: "Wants approval before frontier weights are shared and scrutiny of who owns the model hub.",
      confidence: "strong", image: "assets/img/congress/S001150.jpg", mono: "AS",
      summary: "Schiff’s MONITOR Act would require an independent evaluation and federal approval before covered developers could deploy frontier models. Publishing the weights counts as deployment. He also wants to protect competition among the developers who distribute models through Hugging Face.",
      actions: [
        { date: "2026-12-20", title: "Seeks antitrust review of Nvidia’s proposed purchase of Hugging Face", detail: "Schiff joined Cantwell, Warren and Schumer in asking whether one supplier could steer developers to its own models and chips. They requested a challenge if the deal violates antitrust law.", src: [1, 2] },
        { date: "2026-12-09", title: "Cosponsors the CLAIM Act", detail: "Under S. 5886, someone who substantially changes the capabilities or behaviour of an open model by modifying its weights could face liability as its developer for injuries arising from that change.", src: [3] },
        { date: "2026-12-03", title: "Introduces MONITOR with an approval step for sharing weights", detail: "Section 9 of S. 5856 would require independent evaluation and federal approval of covered deployments. The bill counts making weights available as deployment and allows emergency orders limiting the transfer of weights.", src: [4, 5] },
        { date: "2026-11-23", title: "Wants an investigation of Nvidia's chip sales to China", detail: "He says Congress must investigate Nvidia and the Trump administration over chip sales and diversions to China.", src: [0] }
      ],
      reasons: [
        "His bill puts a government decision between a covered lab and the public release of its weights.",
        "Emergency orders could also restrict the transfer of weights.",
        "His antitrust letter supports access to the model hub for companies competing with Nvidia."
      ],
      caution: "MONITOR is proposed legislation for covered frontier developers. The antitrust letter asks for a separate review of the platform itself.",
      sources: [
        { title: "Investigate Nvidia and the administration", publisher: "X / @SenAdamSchiff", date: "2026-11-23", url: "https://x.com/SenAdamSchiff/status/2124915438559625528" },
        { title: "Signed letter to the Justice Department on Nvidia and Hugging Face", publisher: "US Senate", date: "2026-12-20", url: "https://www.commerce.senate.gov/wp-content/uploads/2026/12/2026.12.20-Letter-to-DOJ-re-NVIDIAs-Acquisition-of-Hugging-Face.pdf" },
        { title: "Four senators call for antitrust scrutiny of the proposed acquisition", publisher: "Senate Commerce Committee", date: "2026-12-21", url: "https://www.commerce.senate.gov/press/dem/release/cantwell-warren-schumer-schiff-call-on-doj-to-scrutinize-nvidias-acquisition-of-hugging-face-block-transaction-if-it-finds-violations-of-antitrust-law/" },
        { title: "S. 5886 · CLAIM Act · sections 2 and 3", publisher: "GovInfo", date: "2026-12-09", url: "https://www.govinfo.gov/content/pkg/BILLS-119s5886is/pdf/BILLS-119s5886is.pdf" },
        { title: "S. 5856 · MONITOR Act · definitions and section 9", publisher: "GovInfo", date: "2026-12-03", url: "https://www.govinfo.gov/content/pkg/BILLS-119s5856is/pdf/BILLS-119s5856is.pdf" },
        { title: "Schiff presents his legislative package on frontier AI", publisher: "Sen. Adam Schiff", date: "2026-12-03", url: "https://www.schiff.senate.gov/news/press-releases/news-sen-schiff-introduces-major-ai-safety-package-to-place-guardrails-on-frontier-development/" }
      ],
      tags: ["claim-act", "s5886", "monitor-act", "s5856", "frontier-ai", "release-controls", "hugging-face", "antitrust"]
    },

    {
      updated: "2026-12-26", previous: {"updated":"2026-12-07","stance":-58},
      id: "chuck-schumer", name: "Chuck Schumer", short: "Chuck Schumer", kind: "politician", featured: true,
      role: "US Senator, New York; Senate Democratic leader",
      stance: -18, trend: "steady", trendNote: "Questions control of the model hub while backing new chip controls.",
      confidence: "moderate", image: "assets/img/congress/S000148.jpg", mono: "CS",
      summary: "Schumer took two different positions on access on the same day. He backed tighter controls on advanced American chips going abroad. He also asked antitrust officials to protect the ability of rival chipmakers and model developers to reach users through Hugging Face.",
      actions: [
        { date: "2026-12-20", title: "Asks DOJ to examine who would control Hugging Face", detail: "Schumer and three colleagues warned that Nvidia could use the hub to steer developers towards its own hardware and models. They asked officials to challenge the sale if they find it unlawful.", src: [2, 3] },
        { date: "2026-12-20", title: "Cosponsors tighter chip controls", detail: "Schumer joined the Senate bill tightening access to advanced chips and targeting certain unauthorised efforts to extract capabilities from closed US models.", src: [4, 5] },
        { date: "2026-12-03", title: "Says Huang cannot be trusted after the Banking hearing", detail: "Schumer says Huang's appearance made clear he cannot be trusted to tell the truth, and that the country needs to know whether Nvidia lied about a connection to the Chinese Communist Party, Alice Huang, or Megaspeed.", src: [1] },
        { date: "2026-11-24", title: "Says Huang violated export-control law", detail: "He calls it a critical national-security threat that Huang shipped extremely advanced chips to China in violation of export-control law, and compares it to selling rocket engines to the Soviets.", src: [0] }
      ],
      reasons: [
        "He backed legislation that would narrow who can get US computing power in certain countries.",
        "He warned that handing control of a major distribution platform to a hardware supplier could harm independent developers."
      ],
      caution: "His criticism of Nvidia’s conduct is an allegation. The letter asks for a review and calls for blocking the deal only if officials find an antitrust violation.",
      sources: [
        { title: "Huang shipped advanced chips to China", publisher: "X / @SenSchumer", date: "2026-11-24", url: "https://x.com/SenSchumer/status/2125288276034543676" },
        { title: "Huang cannot be trusted after the hearing", publisher: "X / @SenSchumer", date: "2026-12-03", url: "https://x.com/SenSchumer/status/2128548716114038921" },
        { title: "Signed letter to the Justice Department on Nvidia and Hugging Face", publisher: "US Senate", date: "2026-12-20", url: "https://www.commerce.senate.gov/wp-content/uploads/2026/12/2026.12.20-Letter-to-DOJ-re-NVIDIAs-Acquisition-of-Hugging-Face.pdf" },
        { title: "Four senators call for antitrust scrutiny of the proposed acquisition", publisher: "Senate Commerce Committee", date: "2026-12-21", url: "https://www.commerce.senate.gov/press/dem/release/cantwell-warren-schumer-schiff-call-on-doj-to-scrutinize-nvidias-acquisition-of-hugging-face-block-transaction-if-it-finds-violations-of-antitrust-law/" },
        { title: "Sponsors of S. 6088 · Senate legislative day of 19 December", publisher: "Congressional Record", date: "2026-12-19", url: "https://www.govinfo.gov/content/pkg/CREC-2026-12-19/html/CREC-2026-12-19-pt1-PgS6822.htm" },
        { title: "S. 6088 · Export Controls Modernization Act · enrolled text, sections 2 to 6", publisher: "GovInfo", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/pdf/BILLS-119s6088enr.pdf" }
      ],
      tags: ["s6088", "export-controls", "nvidia", "hugging-face", "antitrust"]
    },

    {
      updated: "2026-12-07",
      id: "mark-warner", name: "Mark Warner", short: "Mark Warner", kind: "politician", featured: false,
      role: "US Senator, Virginia",
      stance: -64, trend: "closed", trendNote: "His bill makes a frontier lab hand the weights to a safety board 45 days before release.",
      confidence: "strong", image: "assets/img/congress/W000805.jpg", mono: "MW",
      summary: "Warner spent late November and early December 2026 saying Congress has to pass AI safety legislation before the end of the year. The bill he kept pointing to, with Brian Schatz and Andy Kim, is S. 5576. It creates an Artificial Intelligence Safety Board. Forty-five days before a developer puts a frontier model into commerce, the developer must give that board access to the model, including the weights, configuration, and the software needed to run it. Each developer also has to publish and follow a safety plan. That is a pre-release gate. It is not a ban on the download, which is why it sits short of a pause.",
      actions: [
        { date: "2026-12-04", title: "Says pass the Schatz-Kim safety bill before the year ends", detail: "Warner says every warning sign is already here and that the bill with Schatz and Kim could pass that day.", src: [1] },
        { date: "2026-09-29", title: "Files the bill that demands the weights before release", detail: "S. 5576 creates an AI Safety Board. A developer must give the board access to a frontier model, including the weights, 45 days before introducing it into commerce, and must publish a safety plan for each model.", src: [0] }
      ],
      reasons: [
        "Handing a government board the weights 45 days before a frontier release is a gate on who may ship.",
        "The bill does not forbid the later download. The score is the gate, not a ban."
      ],
      caution: "Frontier models only. The duty is access for the board plus a safety plan, not a prohibition on open weights.",
      sources: [
        { title: "S. 5576, Artificial Intelligence Risk Management and Security Act", publisher: "Congress.gov", date: "2026-09-29", url: "https://www.congress.gov/bill/119th-congress/senate-bill/5576/text" },
        { title: "Pass the Schatz and Kim bill today", publisher: "X / @MarkWarner", date: "2026-12-04", url: "https://x.com/MarkWarner/status/2128959816890827239" }
      ],
      tags: ["pre-release", "safety-board", "weights"]
    },

    {
      updated: "2026-12-07",
      id: "amy-klobuchar", name: "Amy Klobuchar", short: "Amy Klobuchar", kind: "politician", featured: false,
      role: "US Senator, Minnesota",
      stance: -66, trend: "closed", trendNote: "Wants dangerous models stopped before they reach the market.",
      confidence: "moderate", image: "assets/img/congress/K000367.jpg", mono: "AK",
      summary: "On 19 September 2026 Klobuchar said Congress must act on AI and that she is writing bipartisan legislation to stop dangerous AI models before they hit the market. A pre-market stop is a release gate. The post does not name the bill or say how 'dangerous' is decided, so the score stays with the sentence she published and does not invent the rest of the draft.",
      actions: [
        { date: "2026-09-19", title: "Says stop dangerous models before they hit the market", detail: "Klobuchar says she is working on bipartisan legislation to stop dangerous AI models before they reach the market, and that Congress cannot wait.", src: [0] }
      ],
      reasons: [
        "Stopping a model before it can be released is the closed direction on who gets to run it.",
        "The post does not define the test or say whether open weights are the target."
      ],
      caution: "The bill text was not in the post. The score is the promise to stop models before they hit the market.",
      sources: [
        { title: "Stop dangerous AI models before they hit the market", publisher: "X / @SenAmyKlobuchar", date: "2026-09-19", url: "https://x.com/SenAmyKlobuchar/status/2101301390874136614" }
      ],
      tags: ["pre-release", "safety"]
    },

    {
      updated: "2026-12-07",
      id: "chuy-garcia", name: "Chuy García", short: "Chuy García", kind: "politician", featured: false,
      role: "US Representative, Illinois",
      stance: -80, trend: "closed", trendNote: "Original cosponsor of the superintelligence ban, and he said the pause out loud.",
      confidence: "strong", image: "assets/img/congress/G000586.jpg", mono: "CG",
      summary: "García is an original cosponsor of H.R. 10538, the House bill that would ban artificial superintelligence and pause advanced AI development until a new department has approved it. Two weeks before the bill was filed he wrote the demand in his own words: Congress must ban AI superintelligence and pause data-center construction and advanced AI development. A pause stops the model from being trained and shipped. That is the closed end of the axis.",
      actions: [
        { date: "2026-09-24", title: "Original cosponsor of the superintelligence ban", detail: "His name is on H.R. 10538 as introduced. The bill bars deploying, releasing, importing, or transferring an advanced system before a pre-deployment approval, and it pauses advanced development.", src: [0, 1] },
        { date: "2026-09-09", title: "Says ban superintelligence and pause advanced development", detail: "García says unchecked AI development threatens the economy, democracy, and humanity, and that Congress must ban AI superintelligence and pause data-center construction and advanced AI development.", src: [2] }
      ],
      reasons: [
        "A statutory pause and a ban on superintelligence stop training and release.",
        "He said the pause himself, and he is an original cosponsor, not a later signature."
      ],
      caution: "The post continues into a demand for independent review that the text cut off. The score uses the ban and the pause, which are in the sentences above that cut.",
      sources: [
        { title: "H.R. 10538, Ban Artificial Superintelligence Act of 2026", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/bill/119th-congress/house-bill/10538" },
        { title: "H.R. 10538 introduced text", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/119/bills/hr10538/BILLS-119hr10538ih.htm" },
        { title: "Ban AI superintelligence and pause advanced development", publisher: "X / @RepChuyGarcia", date: "2026-09-09", url: "https://x.com/RepChuyGarcia/status/2097795378905018543" }
      ],
      tags: ["pause", "superintelligence-ban", "regulation"]
    },

    {
      updated: "2026-12-07",
      id: "alexandria-ocasio-cortez", name: "Alexandria Ocasio-Cortez", short: "AOC", kind: "politician", featured: false,
      role: "US Representative, New York",
      stance: -72, trend: "closed", trendNote: "Signed the superintelligence ban four days after it was filed, and backs a data-center pause.",
      confidence: "strong", image: "assets/img/congress/O000172.jpg", mono: "AOC",
      summary: "Ocasio-Cortez cosponsored H.R. 10538 on 28 September 2026, four days after Casar filed the ban on artificial superintelligence and the pause on advanced development. In October she stood with Governor Hochul for a New York moratorium on data-center construction and said Big Tech has to answer for air, water, and climate. She also sponsors a House moratorium on new AI data centers. Signing the pause bill is the score. Her recent posts argue the data-center half of it.",
      actions: [
        { date: "2026-10-08", title: "Backs a New York moratorium on data-center construction", detail: "With Governor Hochul and Rep. Pat Ryan, she points to the state moratorium and says Big Tech has to answer for air, water, and climate quality.", src: [2] },
        { date: "2026-09-28", title: "Cosponsors the superintelligence ban", detail: "She joins H.R. 10538, which pauses advanced development and requires pre-deployment approval before an advanced system can be released.", src: [0, 1] }
      ],
      reasons: [
        "Her name is on the bill that pauses advanced training and bans superintelligence.",
        "She is publicly for stopping new data-center construction, which is the compute the pause is about."
      ],
      caution: "The September signature is the ban. Her autumn posts are about data centers and an FAA tool, not a second statement of the superintelligence ban.",
      sources: [
        { title: "H.R. 10538, Ban Artificial Superintelligence Act of 2026", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/bill/119th-congress/house-bill/10538" },
        { title: "H.R. 10538 cosponsors", publisher: "Congress.gov", date: "2026-09-28", url: "https://www.congress.gov/bill/119th-congress/house-bill/10538/cosponsors" },
        { title: "New York moratorium on data center construction", publisher: "X / @RepAOC", date: "2026-10-08", url: "https://x.com/RepAOC/status/2108306197430550931" }
      ],
      tags: ["pause", "superintelligence-ban", "data-centers"]
    },

    {
      updated: "2026-12-07",
      id: "paul-tonko", name: "Paul Tonko", short: "Paul Tonko", kind: "politician", featured: false,
      role: "US Representative, New York",
      stance: -66, trend: "closed", trendNote: "Joined the superintelligence pause, and says full-speed development damns safety.",
      confidence: "strong", image: "assets/img/congress/T000469.jpg", mono: "PT",
      summary: "Tonko cosponsored H.R. 10538 on 13 October 2026, the bill that pauses advanced AI and bans superintelligence until a new department approves a release. In September he said Congress should not go home until it reins AI in. In November, after Huang returned as Nvidia's CEO, he said the administration was pushing AI development full speed with national security and safety damned. The pause bill is the score. The posts are him saying development should slow.",
      actions: [
        { date: "2026-11-23", title: "Says full-speed AI development damns safety", detail: "After Huang's return, Tonko says Trump put him back and keeps pushing AI development with national security and safety damned.", src: [2] },
        { date: "2026-10-13", title: "Cosponsors the superintelligence pause", detail: "He joins H.R. 10538, which requires pre-deployment approval before an advanced system can be released and pauses advanced development.", src: [0, 1] },
        { date: "2026-09-16", title: "Says Congress should not leave until it reins AI in", detail: "Tonko says Congress cannot wait for a disaster and that leadership is burying the issue.", src: [3] }
      ],
      reasons: [
        "He signed the bill that pauses advanced development and gates a release on government approval.",
        "His own line is that full-speed development is the failure."
      ],
      caution: "He joined the ban in October. He is not an original sponsor, and the September post says rein it in without quoting the bill.",
      sources: [
        { title: "H.R. 10538, Ban Artificial Superintelligence Act of 2026", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/bill/119th-congress/house-bill/10538" },
        { title: "H.R. 10538 cosponsors", publisher: "Congress.gov", date: "2026-10-13", url: "https://www.congress.gov/bill/119th-congress/house-bill/10538/cosponsors" },
        { title: "Full steam ahead for AI development, safety be damned", publisher: "X / @RepPaulTonko", date: "2026-11-23", url: "https://x.com/RepPaulTonko/status/2124883391027773454" },
        { title: "Congress should not go home until we rein in AI", publisher: "X / @RepPaulTonko", date: "2026-09-16", url: "https://x.com/RepPaulTonko/status/2100300303728025759" }
      ],
      tags: ["pause", "superintelligence-ban", "huang"]
    },

    {
      updated: "2026-12-07",
      id: "brian-schatz", name: "Brian Schatz", short: "Brian Schatz", kind: "politician", featured: false,
      role: "US Senator, Hawaii",
      stance: -62, trend: "closed", trendNote: "Original cosponsor of the bill that hands a safety board the weights before release.",
      confidence: "strong", image: "assets/img/congress/S001194.jpg", mono: "BS",
      summary: "Schatz is an original cosponsor of S. 5576, the bill Warner has been calling the Schatz-Kim safety bill. Forty-five days before a developer puts a frontier model into commerce, the developer must give a new AI Safety Board access to the model, including the weights and the software needed to run it. A government board holding the weights before the public can have them is there to decide whether the model ships. In the two weeks before the filing he said the risks are already here and Congress has to act immediately.",
      actions: [
        { date: "2026-09-29", title: "Cosponsors the bill that demands the weights before release", detail: "S. 5576, introduced by Warner for himself, Schatz, and Kim, creates an AI Safety Board. A frontier developer must give the board the model, including the weights, 45 days before it enters commerce, and must publish a safety plan.", src: [0] },
        { date: "2026-09-28", title: "Says AI risk requires immediate action", detail: "The day before the bill is filed, Schatz says the risks are happening in real time and that immediate risk requires immediate action.", src: [1] }
      ],
      reasons: [
        "Handing a government board the weights 45 days before a frontier release is a gate on who may ship.",
        "Warner has been naming the bill as Schatz's. The mechanism is the same one on Warner's card."
      ],
      caution: "His posts say act now. They do not describe the weight handover. The handover is in the bill he cosponsored.",
      sources: [
        { title: "S. 5576, Artificial Intelligence Risk Management and Security Act", publisher: "Congress.gov", date: "2026-09-29", url: "https://www.congress.gov/bill/119th-congress/senate-bill/5576/text" },
        { title: "Immediate risk requires immediate action", publisher: "X / @SenBrianSchatz", date: "2026-09-28", url: "https://x.com/SenBrianSchatz/status/2104694965423009807" }
      ],
      tags: ["pre-release", "safety-board", "weights"]
    },

    {
      updated: "2026-12-29",
      id: "josh-gottheimer", name: "Josh Gottheimer", short: "Josh Gottheimer", kind: "politician", featured: false,
      role: "US Representative, New Jersey",
      stance: -70, trend: "closed", trendNote: "His TRACE proposal would require personal information for covered downloads.",
      confidence: "strong", image: "assets/img/congress/G000583.jpg", mono: "JG",
      summary: "Gottheimer wants to identify people downloading certain models from foreign entities of concern. His TRACE Act explicitly includes modified versions of those weights. He also wants mandatory reviews before the most capable models reach the public. On 16 December he co-chaired the commission that released the House Democrats’ AI Bill of Rights, which calls for that kind of review before frontier models are deployed.",
      actions: [
        { date: "2026-12-21", title: "Votes for the separate chip export package", detail: "The House Clerk records Gottheimer voting yes on S. 6088. Its provisions against unauthorised copying of closed models are separate from the download checks he proposed in TRACE.", src: [4, 5] },
        { date: "2026-12-16", title: "Helps release an AI Bill of Rights that calls for review before deployment", detail: "Gottheimer is a co-chair of the House Democratic Commission on AI. The framework Jeffries released calls for a mandatory, time-bound review before frontier models are deployed, and for government officials to review certain capabilities. Gottheimer said government should not stand aside and hope for the best.", src: [7, 8] },
        { date: "2026-12-09", title: "Introduces the TRACE Act with checks on users and derivatives", detail: "H.R. 11301 would require covered platforms to collect a downloader’s name, country, affiliation, verified email and phone number, and payment details if applicable. The definition reaches fine-tuned, merged and compressed copies.", src: [6, 3] },
        { date: "2026-11-27", title: "Says Huang must explain the chip diversions", detail: "He wants to know whether China got around the restrictions on advanced chips and whether Huang's conduct put that technology in the wrong hands, and says Huang has to face Congress.", src: [2] },
        { date: "2026-11-26", title: "Calls for mandatory pre-deployment reviews", detail: "Gottheimer says a hands-off approach will not work and lists mandatory and timely pre-deployment reviews among the policies he wants.", src: [0] },
        { date: "2026-11-25", title: "Says leading models are too powerful to release safely", detail: "He cites researchers inside the labs warning that internal models are too powerful to release, and says Congress needs pre-deployment testing of advanced models.", src: [1] }
      ],
      reasons: [
        "A user would have to give a covered platform identifying details before downloading a covered model.",
        "A developer who publishes a compressed or fine-tuned version can still fall within the proposal.",
        "He has separately called for mandatory reviews before deployment."
      ],
      caution: "For foundation models, TRACE requires a link to a foreign entity of concern and a size threshold, a specific designation or a declared high-risk use. The proposed rule would affect only platforms based in the US or serving US users.",
      sources: [
        { title: "Mandatory and timely pre-deployment reviews", publisher: "X / @RepJoshG", date: "2026-11-26", url: "https://x.com/RepJoshG/status/2126043318555697289" },
        { title: "Internal models are too powerful to release safely", publisher: "X / @RepJoshG", date: "2026-11-25", url: "https://x.com/RepJoshG/status/2125680927909261354" },
        { title: "Huang must explain whether China got the chips", publisher: "X / @RepJoshG", date: "2026-11-27", url: "https://x.com/RepJoshG/status/2126405701559881735" },
        { title: "Gottheimer, Moolenaar introduce the TRACE Act", publisher: "Office of Rep. Josh Gottheimer", date: "2026-12-09", url: "https://gottheimer.house.gov/posts/release-gottheimer-moolenaar-introduce-bipartisan-legislation-to-stop-cybercriminals-from-using-open-source-ai-hacking-tools" },
        { title: "House roll call 382 · S. 6088", publisher: "Clerk of the House", date: "2026-12-21", url: "https://clerk.house.gov/Votes/2026382" },
        { title: "S. 6088 · Export Controls Modernization Act · enrolled text, sections 2 to 6", publisher: "GovInfo", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/pdf/BILLS-119s6088enr.pdf" },
        { title: "H.R. 11301 · TRACE Act · identity checks and covered models", publisher: "GovInfo", date: "2026-12-09", url: "https://www.govinfo.gov/content/pkg/BILLS-119hr11301ih/pdf/BILLS-119hr11301ih.pdf" },
        { title: "AI Bill of Rights: A Framework for the Future", publisher: "House Democratic Leader", date: "2026-12-16", url: "https://democraticleader.house.gov/sites/evo-subsites/democraticleader.house.gov/files/evo-media-document/ai-bill-of-rights-a-framework-for-the-future.pdf" },
        { title: "House Democratic commission releases the AI Bill of Rights", publisher: "Office of Rep. Josh Gottheimer", date: "2026-12-16", url: "https://gottheimer.house.gov/media/press-releases/icymi-speaker-designate-jeffries-house-democratic-commission-on-ai-and-the-innovation-economy-release-ai-bill-of-rights" }
      ],
      tags: ["trace", "hr11301", "id-checks", "s6088", "pre-deployment-review", "ai-bill-of-rights"]
    },

    {
      updated: "2026-12-26", previous: {"updated":"2026-12-07","stance":-56},
      id: "mark-kelly", name: "Mark Kelly", short: "Mark Kelly", kind: "politician", featured: false,
      role: "US Senator, Arizona",
      stance: -60, trend: "closed", trendNote: "Proposes federal examiners with the power to pause specific activities at frontier labs.",
      confidence: "strong", image: "assets/img/congress/K000377.jpg", mono: "MK",
      summary: "Kelly wants federal examiners inside frontier labs. Under his bill they could stop particular training runs, tests or internal deployments if delay would make a national security risk materially worse. Suspending a model already available to customers or the public would take a separate decision by the Commerce Secretary.",
      actions: [
        { date: "2026-12-16", title: "Spells out who could pause a frontier model", detail: "Kelly introduced the Independent AI Examiner Act. An examiner’s order would lapse after 72 hours without confirmation. A pause beyond 14 days would require the government to take the case to court.", src: [3, 4] },
        { date: "2026-11-25", title: "Asks for independent examiners inside the companies", detail: "Kelly says people inside the AI companies are sounding the alarm, compares the gap to nuclear safeguards, and says the companies need safeguards and independent examiners now.", src: [0] },
        { date: "2026-11-19", title: "Says the companies cannot police themselves", detail: "He says AI companies are policing themselves and that this is why they cannot be left to do it.", src: [1] },
        { date: "2026-11-17", title: "Offers rules, oversight, and consequences", detail: "His proposal to the companies is real rules, real oversight, and real consequences when the rules are not followed.", src: [2] }
      ],
      reasons: [
        "The proposal lets federal officials stop specific work at a covered lab.",
        "Only the Commerce Secretary could halt a public deployment, on substantial evidence of present or imminent severe harm to national security that an internal pause cannot address."
      ],
      caution: "S. 6004 is a proposal. A stop order must specify the activity and go no further than necessary. Developers would have no general obligation to get advance permission for each public release.",
      sources: [
        { title: "Safeguards and independent examiners in these companies", publisher: "X / @SenMarkKelly", date: "2026-11-25", url: "https://x.com/SenMarkKelly/status/2125618176075386966" },
        { title: "AI companies cannot be allowed to police themselves", publisher: "X / @SenMarkKelly", date: "2026-11-19", url: "https://x.com/SenMarkKelly/status/2123558199408082967" },
        { title: "Real rules, real oversight, and real consequences", publisher: "X / @SenMarkKelly", date: "2026-11-17", url: "https://x.com/SenMarkKelly/status/2122820936244371625" },
        { title: "Independent AI Examiner Act · halt directives, pp. 30–34", publisher: "Mark Kelly", date: "2026-12-16", url: "https://www.kelly.senate.gov/wp-content/uploads/2026/12/Independent-AI-Examiner-Act.pdf#page=30" },
        { title: "Kelly introduces three AI oversight proposals", publisher: "Mark Kelly", date: "2026-12-16", url: "https://www.kelly.senate.gov/newsroom/press-releases/kelly-pushes-to-protect-americans-from-most-advanced-ai-models-with-new-legislation/" }
      ],
      tags: ["s6004", "frontier-ai", "evaluation", "oversight", "national-security"]
    },

    {
      updated: "2026-12-07",
      id: "don-beyer", name: "Don Beyer", short: "Don Beyer", kind: "politician", featured: false,
      role: "US Representative, Virginia",
      stance: -52, trend: "closed", trendNote: "Put out a frontier-safety draft and said the labs cannot be trusted to release on their own.",
      confidence: "moderate", image: "assets/img/congress/B001292.jpg", mono: "DB",
      summary: "On 2 December 2026 Beyer, with Reps. Sara Jacobs and Celeste Maloy, released discussion-draft text for a SAFE AI Act. He described it as safety requirements for frontier artificial intelligence, and he said the Huang scandal shows that 'just trust us' is no longer acceptable. A frontier safety requirement written because the lab's word is not enough is a closed check on release. The draft's operative sections were not in the post. The same fortnight he called Huang's reinstatement an attempt to grant functional immunity after Trump pressed the board.",
      actions: [
        { date: "2026-12-02", title: "Releases a frontier-safety discussion draft", detail: "Beyer says the SAFE AI Act would set safety requirements for frontier models, and that recent incidents and the Huang scandal mean 'just trust us' is no longer acceptable.", src: [0] },
        { date: "2026-11-23", title: "Attacks the reinstatement of Huang", detail: "He says Trump pressed Nvidia's board to bring Huang back and calls that an attempt to grant functional immunity.", src: [1] }
      ],
      reasons: [
        "Frontier safety requirements, justified by refusing to trust the lab, are a check on release.",
        "The Huang post is the chip fight aimed at Nvidia's CEO."
      ],
      caution: "The post announces a discussion draft and does not include the sections. The score is the announcement, not a reconstructed bill.",
      sources: [
        { title: "SAFE AI Act discussion draft for frontier safety requirements", publisher: "X / @RepDonBeyer", date: "2026-12-02", url: "https://x.com/RepDonBeyer/status/2128213875795366367" },
        { title: "Trump pressed Nvidia to reinstate Huang", publisher: "X / @RepDonBeyer", date: "2026-11-23", url: "https://x.com/RepDonBeyer/status/2124914987638394976" }
      ],
      tags: ["pre-release", "huang", "safety"]
    },

    {
      updated: "2026-12-07",
      id: "jay-obernolte", name: "Jay Obernolte", short: "Jay Obernolte", kind: "politician", featured: false,
      role: "US Representative, California",
      stance: -46, trend: "closed", trendNote: "His FRONTIER Act makes a licensed reviewer sign off before a frontier model is deployed.",
      confidence: "strong", image: "assets/img/congress/O000019.jpg", mono: "JO",
      summary: "Obernolte is the sponsor of the FRONTIER Act, H.R. 9925. A frontier developer training above 10^26 operations must have a risk framework assessed by an independently licensed verification organisation before deployment. That reviewer is a gate on the release. Through the fall he went on CNN, Fox, and NewsNation to sell the bill as oversight of the most serious risks that still lets beneficial uses proceed. He also sponsored the 2025 public research-compute bill. The bill he is selling now is the licensed review.",
      actions: [
        { date: "2026-10-10", title: "Sells the FRONTIER Act as the oversight bill", detail: "On CNN he says Congress should address the most serious risks without undermining American innovation, and points to the FRONTIER Act for clear oversight.", src: [1] },
        { date: "2026-09-20", title: "Says the FRONTIER Act is how oversight and beneficial use fit together", detail: "On NewsNation he says advanced systems carry real risks and that the bill would set oversight while beneficial uses continue.", src: [2] },
        { date: "2026-07-23", title: "Introduces the licensed pre-deployment review", detail: "H.R. 9925 requires a frontier developer above 10^26 operations to have its risk framework assessed by a verification organisation licensed under the act before deployment.", src: [0] }
      ],
      reasons: [
        "A licensed organisation must assess the risk framework before a frontier model can be deployed.",
        "He is the sponsor, and the autumn interviews are him arguing for that review."
      ],
      caution: "He also sponsored H.R. 2385 in March 2025, a public research-compute resource. That bill is why he is not scored with the pause. The FRONTIER Act is the current position. His chip-export interviews are the China restriction, not a domestic weights ban.",
      sources: [
        { title: "H.R. 9925, the FRONTIER Act", publisher: "Congress.gov", date: "2026-07-23", url: "https://www.congress.gov/bill/119th-congress/house-bill/9925/text" },
        { title: "FRONTIER Act on CNN", publisher: "X / @JayObernolte", date: "2026-10-10", url: "https://x.com/JayObernolte/status/2109053291288043886" },
        { title: "FRONTIER Act on NewsNation", publisher: "X / @JayObernolte", date: "2026-09-20", url: "https://x.com/JayObernolte/status/2101818497034527081" }
      ],
      tags: ["pre-release", "gatekeeping", "frontier"]
    },

    {
      updated: "2026-12-26",
      id: "tim-scott", name: "Tim Scott", short: "Tim Scott", kind: "politician", featured: false,
      role: "US Senator, South Carolina; chair, Senate Banking",
      stance: -46, trend: "closed", trendNote: "Endorses the export package that followed the Nvidia hearing.",
      confidence: "moderate", image: "assets/img/congress/S001184.jpg", mono: "TS",
      summary: "As chair of Senate Banking, Scott called Nvidia to testify and demanded records about chip exports. When Congress passed new controls, he defended restricting adversaries’ access to advanced US technology. That affects who can train and run large models overseas.",
      actions: [
        { date: "2026-12-21", title: "Welcomes House passage of new chip controls", detail: "Scott said S. 6088 would help keep advanced technology away from US adversaries. The package tightens licensing rules and requires checks on the end users of advanced chips.", src: [4, 5] },
        { date: "2026-12-05", title: "Orders Nvidia to preserve its export-control records", detail: "Scott says China should not have America's most advanced AI chips, and that his oversight includes a demand that Nvidia preserve all records and correspondence on export-control compliance.", src: [0, 1] },
        { date: "2026-12-03", title: "Opens the Huang hearing", detail: "He says Nvidia sits at the heart of the AI ecosystem, that success does not immunize the company, and that profit will never come before patriotism.", src: [2] },
        { date: "2026-11-13", title: "Calls Huang and Lutnick to testify", detail: "He asks Nvidia's CEO and the Commerce Secretary to testify on the protection of sensitive U.S. technology.", src: [3] }
      ],
      reasons: [
        "He used his committee to investigate the flow of advanced chips.",
        "He publicly endorsed the export controls after both chambers passed the bill."
      ],
      caution: "Scott spoke in favour of the package. The Senate passed it by consent, so there is no individual Senate vote to attribute to him.",
      sources: [
        { title: "China should not have America's most advanced AI chips", publisher: "X / @SenatorTimScott", date: "2026-12-05", url: "https://x.com/SenatorTimScott/status/2129275101862334599" },
        { title: "Nvidia must preserve export-control records", publisher: "X / @SenatorTimScott", date: "2026-12-05", url: "https://x.com/SenatorTimScott/status/2129244969869185183" },
        { title: "Profit will never come before patriotism", publisher: "X / @SenatorTimScott", date: "2026-12-03", url: "https://x.com/SenatorTimScott/status/2128507273605427696" },
        { title: "Huang and Lutnick should testify", publisher: "X / @SenatorTimScott", date: "2026-11-13", url: "https://x.com/SenatorTimScott/status/2121031195165172192" },
        { title: "Scott welcomes House passage of the export controls", publisher: "Senate Banking Committee", date: "2026-12-21", url: "https://www.banking.senate.gov/newsroom/majority/chairman-scott-applauds-passage-of-crucial-export-controls-to-safeguard-americas-ai-advantage/" },
        { title: "S. 6088 · Export Controls Modernization Act · enrolled text, sections 2 to 6", publisher: "GovInfo", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/pdf/BILLS-119s6088enr.pdf" }
      ],
      tags: ["s6088", "export-controls", "nvidia", "senate-banking"]
    },

    {
      updated: "2026-12-07",
      id: "adelita-grijalva", name: "Adelita Grijalva", short: "Adelita Grijalva", kind: "politician", featured: false,
      role: "US Representative, Arizona",
      stance: -76, trend: "closed", trendNote: "Original cosponsor of the superintelligence ban, and she wants data centers reined in.",
      confidence: "strong", image: "assets/img/congress/G000606.jpg", mono: "AG",
      summary: "Grijalva is an original cosponsor of H.R. 10538, the House ban on artificial superintelligence and the pause on advanced development. On her own page she has treated data centers as the thing to rein in: she called the Ratepayer Protection Act the bare minimum, and she listed more data centers among the reasons she opposed a permitting bill. The pause bill is the score. The posts are the compute half of it.",
      actions: [
        { date: "2026-12-01", title: "Lists more data centers as a reason to vote no", detail: "She says a permitting deal fails if it brings more data centers, along with the air, water, and community objections.", src: [2] },
        { date: "2026-09-24", title: "Original cosponsor of the superintelligence ban", detail: "Her name is on H.R. 10538 as introduced. The bill pauses advanced development and requires approval before an advanced system can be released.", src: [0, 1] },
        { date: "2026-09-16", title: "Says Congress has to rein in data centers", detail: "She calls the Ratepayer Protection Act the bare minimum and says communities are being asked to give up water, energy, and land.", src: [3] }
      ],
      reasons: [
        "She signed the bill that pauses advanced training and bans superintelligence.",
        "Her own posts treat new data-center buildout as the thing to stop."
      ],
      caution: "The posts are about data centers and utility bills. They do not repeat the word superintelligence. The ban is the signature on H.R. 10538.",
      sources: [
        { title: "H.R. 10538, Ban Artificial Superintelligence Act of 2026", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/bill/119th-congress/house-bill/10538" },
        { title: "H.R. 10538 introduced text", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/119/bills/hr10538/BILLS-119hr10538ih.htm" },
        { title: "More data centers are a reason to vote no", publisher: "X / @Rep_Grijalva", date: "2026-12-01", url: "https://x.com/Rep_Grijalva/status/2127810738660294888" },
        { title: "The Ratepayer Protection Act is the bare minimum", publisher: "X / @Rep_Grijalva", date: "2026-09-16", url: "https://x.com/Rep_Grijalva/status/2100372699696570768" }
      ],
      tags: ["pause", "superintelligence-ban", "data-centers"]
    },

    {
      updated: "2026-12-07",
      id: "val-hoyle", name: "Val Hoyle", short: "Val Hoyle", kind: "politician", featured: false,
      role: "US Representative, Oregon",
      stance: -74, trend: "closed", trendNote: "Original cosponsor of the superintelligence ban.",
      confidence: "strong", image: "assets/img/congress/H001094.jpg", mono: "VH",
      summary: "Hoyle is an original cosponsor of H.R. 10538. That bill pauses advanced AI development and bars release of an advanced system until a new department approves it. In October she published her data-center conditions: no higher utility bills, labor standards, the companies pay for the infrastructure, and a public say in the siting. The ban is the score.",
      actions: [
        { date: "2026-10-25", title: "Publishes conditions on new data centers", detail: "She says big tech will not dictate the future, and lists utility costs, labor standards, infrastructure cost, the planet, and a consumer voice.", src: [2] },
        { date: "2026-09-24", title: "Original cosponsor of the superintelligence ban", detail: "Her name is on H.R. 10538 as introduced.", src: [0, 1] }
      ],
      reasons: [
        "She signed the bill that pauses advanced training and bans superintelligence."
      ],
      caution: "The October post is about how data centers get built. It does not describe the pause. The pause is the bill.",
      sources: [
        { title: "H.R. 10538, Ban Artificial Superintelligence Act of 2026", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/bill/119th-congress/house-bill/10538" },
        { title: "H.R. 10538 introduced text", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/119/bills/hr10538/BILLS-119hr10538ih.htm" },
        { title: "Data center non-negotiables", publisher: "X / @RepValHoyle", date: "2026-10-25", url: "https://x.com/RepValHoyle/status/2114406400004882617" }
      ],
      tags: ["pause", "superintelligence-ban", "data-centers"]
    },

    {
      updated: "2026-12-07",
      id: "chris-deluzio", name: "Chris Deluzio", short: "Chris Deluzio", kind: "politician", featured: false,
      role: "US Representative, Pennsylvania",
      stance: -76, trend: "closed", trendNote: "Original cosponsor of the ban, and he says the country needs national AI-safety action.",
      confidence: "strong", image: "assets/img/congress/D000530.jpg", mono: "CD",
      summary: "Deluzio is an original cosponsor of H.R. 10538. In October he said the country needs national action toward real AI safety, and that sending Congress home was the failure. His town halls that month put AI and data centers on the agenda. The pause bill is the score. A December post attacks keeping Nvidia's stock aloft at the expense of national security. That line is about the company's political favor, and it is not a separate weights claim.",
      actions: [
        { date: "2026-10-15", title: "Says the country needs national action on AI safety", detail: "Deluzio says real AI safety needs national action and American leadership, and criticizes leadership for sending the House home.", src: [2] },
        { date: "2026-09-24", title: "Original cosponsor of the superintelligence ban", detail: "His name is on H.R. 10538 as introduced.", src: [0, 1] }
      ],
      reasons: [
        "He signed the bill that pauses advanced training and bans superintelligence.",
        "He then said AI safety has to be national action, not something Congress leaves town on."
      ],
      caution: "The safety post does not name the bill. The December Nvidia line is about a stock bubble and national security, not a download ban.",
      sources: [
        { title: "H.R. 10538, Ban Artificial Superintelligence Act of 2026", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/bill/119th-congress/house-bill/10538" },
        { title: "H.R. 10538 introduced text", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/119/bills/hr10538/BILLS-119hr10538ih.htm" },
        { title: "We need national action toward real AI safety", publisher: "X / @RepDeluzio", date: "2026-10-15", url: "https://x.com/RepDeluzio/status/2110857418976428367" }
      ],
      tags: ["pause", "superintelligence-ban", "safety"]
    },

    {
      updated: "2026-12-07",
      id: "stephen-lynch", name: "Stephen Lynch", short: "Stephen Lynch", kind: "politician", featured: false,
      role: "US Representative, Massachusetts",
      stance: -72, trend: "closed", trendNote: "Original cosponsor of the superintelligence ban. His page has not discussed it.",
      confidence: "moderate", image: "assets/img/congress/L000562.jpg", mono: "SL",
      summary: "Lynch is an original cosponsor of H.R. 10538, filed 24 September 2026. The bill pauses advanced AI development and requires government approval before an advanced system can be released. His official account's last 87 posts of 2026 do not mention AI, Nvidia, or the bill. The score is the signature.",
      actions: [
        { date: "2026-09-24", title: "Original cosponsor of the superintelligence ban", detail: "His name is on H.R. 10538 as introduced.", src: [0, 1] }
      ],
      reasons: [
        "He signed the bill that pauses advanced training and bans superintelligence."
      ],
      caution: "The official page, read through the latest 87 posts of 2026, does not discuss the bill. The score is the cosponsorship alone.",
      sources: [
        { title: "H.R. 10538, Ban Artificial Superintelligence Act of 2026", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/bill/119th-congress/house-bill/10538" },
        { title: "H.R. 10538 introduced text", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/119/bills/hr10538/BILLS-119hr10538ih.htm" }
      ],
      tags: ["pause", "superintelligence-ban"]
    },

    {
      updated: "2026-12-07",
      id: "analilia-mejia", name: "Analilia Mejia", short: "Analilia Mejia", kind: "politician", featured: false,
      role: "US Representative, New Jersey",
      stance: -72, trend: "closed", trendNote: "Original cosponsor of the superintelligence ban.",
      confidence: "moderate", image: "assets/img/congress/M001246.jpg", mono: "AM",
      summary: "Mejia is an original cosponsor of H.R. 10538. Her 2026 posts do not argue the ban. One mentions Anthropic only to say the founders' IPO windfall should be taxed like a paycheck. Another uses the word guardrails for amendments to a permitting bill. Neither is an open-or-closed claim. The score is the signature on the pause.",
      actions: [
        { date: "2026-09-24", title: "Original cosponsor of the superintelligence ban", detail: "Her name is on H.R. 10538 as introduced.", src: [0, 1] }
      ],
      reasons: [
        "She signed the bill that pauses advanced training and bans superintelligence."
      ],
      caution: "The Anthropic post is a tax argument. The guardrails post is about a permitting bill. Neither is scored.",
      sources: [
        { title: "H.R. 10538, Ban Artificial Superintelligence Act of 2026", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/bill/119th-congress/house-bill/10538" },
        { title: "H.R. 10538 introduced text", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/119/bills/hr10538/BILLS-119hr10538ih.htm" }
      ],
      tags: ["pause", "superintelligence-ban"]
    },

    {
      updated: "2026-12-07",
      id: "nydia-velazquez", name: "Nydia Velázquez", short: "Nydia Velázquez", kind: "politician", featured: false,
      role: "US Representative, New York",
      stance: -72, trend: "closed", trendNote: "Original cosponsor of the superintelligence ban. Her page has not discussed it.",
      confidence: "moderate", image: "assets/img/congress/V000081.jpg", mono: "NV",
      summary: "Velázquez is an original cosponsor of H.R. 10538. Her official account's last 99 posts of 2026 do not mention AI, Nvidia, or the bill. The score is the signature.",
      actions: [
        { date: "2026-09-24", title: "Original cosponsor of the superintelligence ban", detail: "Her name is on H.R. 10538 as introduced.", src: [0, 1] }
      ],
      reasons: [
        "She signed the bill that pauses advanced training and bans superintelligence."
      ],
      caution: "The official page, read through the latest 99 posts of 2026, does not discuss the bill. The score is the cosponsorship alone.",
      sources: [
        { title: "H.R. 10538, Ban Artificial Superintelligence Act of 2026", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/bill/119th-congress/house-bill/10538" },
        { title: "H.R. 10538 introduced text", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/119/bills/hr10538/BILLS-119hr10538ih.htm" }
      ],
      tags: ["pause", "superintelligence-ban"]
    },

    {
      updated: "2026-12-07",
      id: "pat-ryan", name: "Pat Ryan", short: "Pat Ryan", kind: "politician", featured: false,
      role: "US Representative, New York",
      stance: -68, trend: "closed", trendNote: "Signed the superintelligence ban, and he is backing the data-center moratorium.",
      confidence: "strong", image: "assets/img/congress/R000579.jpg", mono: "PR",
      summary: "Ryan cosponsored H.R. 10538 on 30 November 2026. The bill pauses advanced development and bans superintelligence until the government approves a release. On 9 October, before he signed, he posted that New York is lined up behind the governor's data-center moratorium and that federal action has to follow. He joined the ban two months after the original filing, which is why he sits a step short of the original cosponsors.",
      actions: [
        { date: "2026-11-30", title: "Cosponsors the superintelligence ban", detail: "He joins H.R. 10538.", src: [0, 1] },
        { date: "2026-10-09", title: "Backs the New York data-center moratorium", detail: "He says town boards, the governor's moratorium, and federal action are the same fight, and that communities have to have a seat.", src: [2] }
      ],
      reasons: [
        "He signed the bill that pauses advanced training and bans superintelligence.",
        "He is publicly for the state moratorium on new data centers."
      ],
      caution: "He joined on 30 November, two months after introduction. The October post is the data-center moratorium, and it predates the signature.",
      sources: [
        { title: "H.R. 10538, Ban Artificial Superintelligence Act of 2026", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/bill/119th-congress/house-bill/10538" },
        { title: "H.R. 10538 cosponsors", publisher: "Congress.gov", date: "2026-11-30", url: "https://www.congress.gov/bill/119th-congress/house-bill/10538/cosponsors" },
        { title: "Behind the governor's data-center moratorium", publisher: "X / @RepPatRyanNY", date: "2026-10-09", url: "https://x.com/RepPatRyanNY/status/2108554224787444073" }
      ],
      tags: ["pause", "superintelligence-ban", "data-centers"]
    },

    {
      updated: "2026-12-07",
      id: "emily-randall", name: "Emily Randall", short: "Emily Randall", kind: "politician", featured: false,
      role: "US Representative, Washington",
      stance: -66, trend: "closed", trendNote: "Signed the superintelligence ban on 1 October. Her page has no 2026 posts.",
      confidence: "moderate", image: "assets/img/congress/R000621.jpg", mono: "ER",
      summary: "Randall cosponsored H.R. 10538 on 1 October 2026. The bill pauses advanced development and bans superintelligence pending government approval. The verified account under her name returned no posts for 2026, and the bio still describes her as a Washington state senator. The score is the signature.",
      actions: [
        { date: "2026-10-01", title: "Cosponsors the superintelligence ban", detail: "She joins H.R. 10538 a week after it was introduced.", src: [0, 1] }
      ],
      reasons: [
        "She signed the bill that pauses advanced training and bans superintelligence."
      ],
      caution: "The official-looking account published nothing in 2026, and the bio is stale. There is no post to quote. The score is the cosponsorship alone.",
      sources: [
        { title: "H.R. 10538, Ban Artificial Superintelligence Act of 2026", publisher: "Congress.gov", date: "2026-09-24", url: "https://www.congress.gov/bill/119th-congress/house-bill/10538" },
        { title: "H.R. 10538 cosponsors", publisher: "Congress.gov", date: "2026-10-01", url: "https://www.congress.gov/bill/119th-congress/house-bill/10538/cosponsors" }
      ],
      tags: ["pause", "superintelligence-ban"]
    },

    {
      updated: "2026-12-26", previous: {"updated":"2026-12-07","stance":-60},
      id: "michael-bennet", name: "Michael Bennet", short: "Michael Bennet", kind: "politician", featured: false,
      role: "US Senator, Colorado",
      stance: -68, trend: "closed", trendNote: "Asks OpenAI to back a regulator with the power to delay releases.",
      confidence: "strong", image: "assets/img/congress/B001267.jpg", mono: "MB",
      summary: "Bennet and Peter Welch want a federal commission to review frontier models before the public gets them. They have now asked OpenAI’s leadership to help advance that proposal. The commission could also delay the distribution of models that pose a catastrophic risk.",
      actions: [
        { date: "2026-12-16", title: "Asks OpenAI leaders to support the AI Regulator Act", detail: "Bennet and Welch wrote to Sam Altman and Greg Brockman asking for support and a meeting. Their proposal would allow a commission to delay public distribution for up to six months or until developers put reasonable safeguards in place.", src: [3, 4] },
        { date: "2026-11-13", title: "Says America needs a federal agency to regulate AI", detail: "He says the country needs a dedicated agency to regulate AI, and that the administration should stop ignoring intelligence about the risks of exporting cutting-edge U.S. technology.", src: [2] },
        { date: "2026-09-29", title: "Wants a regulator to assess models before the public sees them", detail: "He says these decisions should not be left to Big Tech, and that an impartial regulator should assess powerful new models for serious risks before they reach the public.", src: [1] },
        { date: "2026-09-23", title: "Asks for the power to pause a model", detail: "He says AI companies need real consequences, including the power to pause unsafe technology and penalties of up to 15 percent of global revenue.", src: [0] }
      ],
      reasons: [
        "He proposes requiring developers to obtain certification before releasing a frontier model.",
        "He and Welch asked OpenAI to support a commission with an explicit power to pause distribution."
      ],
      caution: "The proposed delay targets models with catastrophic risks and inadequate safeguards. Altman’s subsequent call for an agency is a separate proposal.",
      sources: [
        { title: "Power to pause unsafe technology", publisher: "X / @SenatorBennet", date: "2026-09-23", url: "https://x.com/SenatorBennet/status/2102771376025420263" },
        { title: "Assess models before they reach the public", publisher: "X / @SenatorBennet", date: "2026-09-29", url: "https://x.com/SenatorBennet/status/2104738158688796755" },
        { title: "A dedicated federal agency to regulate AI", publisher: "X / @SenatorBennet", date: "2026-11-13", url: "https://x.com/SenatorBennet/status/2121306827467948304" },
        { title: "Signed letter to Sam Altman and Greg Brockman", publisher: "Welch and Bennet", date: "2026-12-16", url: "https://www.welch.senate.gov/wp-content/uploads/2026/12/20261216-Welch-Bennet-Letter-to-OpenAI.pdf" },
        { title: "Welch and Bennet release AI Regulator Act proposal", publisher: "Sen. Peter Welch", date: "2026-09-23", url: "https://www.welch.senate.gov/welch-bennet-release-proposal-to-establish-new-federal-agency-to-prevent-catastrophic-ai-risk-regulate-big-tech/" }
      ],
      tags: ["ai-regulator-act", "pre-certification", "release-controls", "openai"]
    },

    {
      updated: "2026-12-29", previous: {"updated":"2026-12-26","stance":-58},
      id: "lori-trahan", name: "Lori Trahan", short: "Lori Trahan", kind: "politician", featured: false,
      role: "US Representative, Massachusetts",
      stance: -66, trend: "closed", trendNote: "Her FRONTIER 2.0 draft lets Commerce suspend a frontier model’s development, deployment or internal use.",
      confidence: "strong", image: "assets/img/congress/T000482.jpg", mono: "LT",
      summary: "Trahan joined Jay Obernolte on a bill to require licensed reviews of frontier developers’ risk frameworks. On 16 December she released a FRONTIER Act 2.0 discussion draft. It would put independent inspectors inside the largest labs, with access to model weights, and let the Commerce Secretary suspend or restrict development, deployment or internal use when a model presents an imminent risk. Her office says the draft does not create a licensing regime for developers who merely want to release weights. In December she also introduced the House version of the CLAIM Act, on liability when someone changes open weights.",
      actions: [
        { date: "2026-12-16", title: "Releases a FRONTIER draft with power to suspend a model", detail: "Trahan published discussion-draft text and a section-by-section summary. The draft defines a frontier model as one trained with more than 10^25 operations, or one that meets capability criteria set by rule. Very large developers must give licensed inspectors access to weights, internal models and staff. On a written finding of imminent risk, the Commerce Secretary may suspend or restrict development, deployment or internal use. A provisional order expires after 45 days. A final order needs court approval.", src: [5, 6, 7] },
        { date: "2026-12-09", title: "Introduces H.R. 11312 on liability for changes to an open model", detail: "Under the CLAIM Act, developers could be liable even if they took care, subject to conditions on the harm and on what users and intermediaries did. If someone changes open weights enough to substantially change a capability or behaviour, that person would be responsible as the developer for injuries arising from that change.", src: [4] },
        { date: "2026-09-12", title: "Says the bill puts auditors in the labs", detail: "She says a voluntary commitment can be dropped, and that the FRONTIER Act makes safety and transparency the law and puts independent auditors in place to hold frontier labs to it.", src: [1] },
        { date: "2026-09-04", title: "Wants auditors embedded so they can see a catastrophe", detail: "She says frontier companies can pick when they disclose an incident, and that the FRONTIER Act would require immediate disclosures and embed independent auditors at the labs.", src: [2] },
        { date: "2026-07-23", title: "Introduces the FRONTIER Act with Obernolte", detail: "She and Obernolte file H.R. 9925. A frontier developer above 10^26 operations must have its risk framework assessed by a licensed verification organisation before deployment.", src: [0, 3] }
      ],
      reasons: [
        "The December draft lets Commerce stop development, deployment or internal use of a frontier model that presents an imminent risk.",
        "Inspectors would see model weights and internal systems, which is a check on what a lab can keep private.",
        "The CLAIM Act would increase developers’ exposure to lawsuits while limiting the original publisher’s responsibility for substantial changes made by others."
      ],
      caution: "FRONTIER 2.0 is a discussion draft, not a numbered bill. Trahan’s office says it does not add obligations for developers who merely release weights. The heaviest duties attach to companies spending at least $1 billion on AI development. The CLAIM Act covers certain foreseeable injuries to non-users, with limits on when a claim can be brought.",
      sources: [
        { title: "H.R. 9925, the FRONTIER Act", publisher: "Congress.gov", date: "2026-07-23", url: "https://www.congress.gov/bill/119th-congress/house-bill/9925/text" },
        { title: "Independent auditors to hold frontier labs to it", publisher: "X / @RepLoriTrahan", date: "2026-09-12", url: "https://x.com/RepLoriTrahan/status/2098867135195873332" },
        { title: "Embed independent auditors at the labs", publisher: "X / @RepLoriTrahan", date: "2026-09-04", url: "https://x.com/RepLoriTrahan/status/2095863578859373055" },
        { title: "Introducing the FRONTIER Act with Jay Obernolte", publisher: "X / @RepLoriTrahan", date: "2026-07-23", url: "https://x.com/RepLoriTrahan/status/2080352515636261171" },
        { title: "H.R. 11312 · CLAIM Act · sections 2 and 3", publisher: "GovInfo", date: "2026-12-09", url: "https://www.govinfo.gov/content/pkg/BILLS-119hr11312ih/pdf/BILLS-119hr11312ih.pdf" },
        { title: "Trahan releases the FRONTIER 2.0 discussion draft", publisher: "Office of Rep. Lori Trahan", date: "2026-12-16", url: "https://trahan.house.gov/news/documentsingle.aspx?DocumentID=3886" },
        { title: "FRONTIER Act 2.0 · section-by-section summary", publisher: "Office of Rep. Lori Trahan", date: "2026-12-16", url: "https://trahan.house.gov/uploadedfiles/frontier_act_2.0_section-by-section_12.16.2026.pdf" },
        { title: "Trahan unveils a new draft of the AI safety bill", publisher: "Politico", date: "2026-12-16", url: "https://www.politico.com/live-updates/2026/12/16/congress/trahan-unveils-new-draft-of-ai-safety-bill-01214864" }
      ],
      tags: ["pre-release", "frontier", "hr11312", "claim-act", "open-weights", "liability", "shutdown"]
    },

    {
      updated: "2026-12-07",
      id: "john-hickenlooper", name: "John Hickenlooper", short: "John Hickenlooper", kind: "politician", featured: false,
      role: "US Senator, Colorado",
      stance: -56, trend: "closed", trendNote: "Wants independent third parties evaluating the most powerful models.",
      confidence: "strong", image: "assets/img/congress/H000273.jpg", mono: "JH",
      summary: "Hickenlooper's December hearing thread says Congress has to require independent third-party safety evaluations and hold companies accountable when the technology causes harm. In September he listed the same program for the White House meeting: independent testing of the most powerful models, accountability when companies cause harm, and mandatory reporting of serious incidents. Those evaluators are a check on shipping. The same thread also asks for stronger export controls on advanced chips after Huang's testimony. He says the rules should not squash innovation. The evaluations are the score.",
      actions: [
        { date: "2026-12-03", title: "Requires third-party safety evaluations", detail: "In a hearing-week thread he says Congress must require independent third-party safety evaluations and hold companies accountable when their technology causes harm.", src: [0] },
        { date: "2026-11-28", title: "Lists third-party evaluations as the safety framework", detail: "He says an AI safety framework needs third-party evaluations and mechanisms that hold AI companies accountable.", src: [1] },
        { date: "2026-09-29", title: "Asks the White House for independent testing", detail: "Ahead of a White House meeting with AI leaders he lists independent testing of the most powerful models, accountability when companies cause harm, and mandatory reporting of serious incidents.", src: [2] }
      ],
      reasons: [
        "Independent testing of the most powerful models is an outside check before a lab is left to ship.",
        "He has repeated that program from September through the Huang hearing."
      ],
      caution: "The 3 December evaluation post is cut off after 'including.' The 28 November post is cut off at 'Safeguards.' Export controls in the same thread are the chip fight. Data-center posts about who pays the power bill are not the score. He has not filed a training ban.",
      sources: [
        { title: "Independent third-party safety evaluations", publisher: "X / @SenatorHick", date: "2026-12-03", url: "https://x.com/SenatorHick/status/2128495598261190727" },
        { title: "Third-party evaluations and accountability", publisher: "X / @SenatorHick", date: "2026-11-28", url: "https://x.com/SenatorHick/status/2126808705882886155" },
        { title: "Independent testing of the most powerful models", publisher: "X / @SenatorHick", date: "2026-09-29", url: "https://x.com/SenatorHick/status/2104992455758160310" }
      ],
      tags: ["pre-release", "gatekeeping", "safety"]
    },

    {
      updated: "2026-12-07",
      id: "lisa-blunt-rochester", name: "Lisa Blunt Rochester", short: "Blunt Rochester", kind: "politician", featured: false,
      role: "US Senator, Delaware",
      stance: -52, trend: "closed", trendNote: "Says a small chance of catastrophe is a reason to pump the brakes.",
      confidence: "moderate", image: "assets/img/congress/B001303.jpg", mono: "LB",
      summary: "In September Blunt Rochester wrote that even a 1 percent chance AI could wipe out human life is a reason to pump the brakes and put safeguards in place, rather than race. The same month she and John Curtis called for immediate public hearings so the public would know the risks of the frontier, and she said the American people need answers about letting AI run wild. The brake is the score. Her December posts on Huang are the chip-and-spy case, not a separate weights claim.",
      actions: [
        { date: "2026-11-20", title: "Says the public needs answers on letting AI run wild", detail: "She thanks Maggie Hassan for sounding the alarm and says the American people need answers about the dangers of letting AI run wild.", src: [2] },
        { date: "2026-09-16", title: "Calls frontier CEOs in for hearings", detail: "With John Curtis, she asks Senate Commerce to bring AI CEOs in for immediate public hearings on the risks of the frontier.", src: [1] },
        { date: "2026-09-09", title: "Says pump the brakes", detail: "She says that even a 1 percent chance AI could wipe out human life is a reason to pump the brakes and put safeguards in place, not race.", src: [0] }
      ],
      reasons: [
        "Pumping the brakes on development is a pause, even when she also says she wants a balance with innovation.",
        "The hearings she wants are about the risks of the frontier, not about releasing weights."
      ],
      caution: "The 9 September post is cut off after 'before it's.' She also says Congress should find the balance between safety and innovation. Her AI Fraud Accountability Act is about impersonation scams, and her data-center post with Curtis is about transparency for neighbors. Neither is the score. The Huang posts in December are the spy-and-chips case.",
      sources: [
        { title: "Pump the brakes", publisher: "X / @SenLBR", date: "2026-09-09", url: "https://x.com/SenLBR/status/2097747156908011765" },
        { title: "Bring AI CEOs in for a hearing", publisher: "X / @SenLBR", date: "2026-09-16", url: "https://x.com/SenLBR/status/2100307451908083733" },
        { title: "Answers about letting AI run wild", publisher: "X / @SenLBR", date: "2026-11-20", url: "https://x.com/SenLBR/status/2123905827279163612" }
      ],
      tags: ["pause", "safety", "frontier"]
    },

    {
      updated: "2026-12-07",
      id: "chris-coons", name: "Chris Coons", short: "Chris Coons", kind: "politician", featured: false,
      role: "US Senator, Delaware",
      stance: -50, trend: "closed", trendNote: "Says the U.S. and China are racing off a cliff, and that labs have to show their work.",
      confidence: "moderate", image: "assets/img/congress/C001088.jpg", mono: "CC",
      summary: "Coons says America and China are racing each other off a cliff and that the two presidents need guardrails before AI gets ahead of them. He says the public cannot trust technology companies to police themselves, and that he has a bipartisan bill requiring transparency about the safety guardrails on their models. The post does not describe the bill. Through November and December he also ran a long case that Nvidia spent years trying to weaken export controls and that Congress has to strengthen them. The guardrails are the domestic score. The Nvidia posts are the chip fight aimed at the open camp's organiser.",
      actions: [
        { date: "2026-11-30", title: "Says Nvidia worked to weaken export controls", detail: "He says Nvidia has spent years flouting, circumventing, and seeking to weaken export controls, and that Congress must strengthen export controls on advanced AI chips.", src: [2] },
        { date: "2026-10-21", title: "Says labs have to show their work", detail: "He says Americans cannot trust technology companies to police themselves, and that when they ask to be trusted the answer is to show the work.", src: [1] },
        { date: "2026-09-17", title: "Says the race is off a cliff", detail: "He says America and China are racing each other off a cliff, that AI does not care who wins, and that the presidents need common ground on guardrails.", src: [0] }
      ],
      reasons: [
        "A race-off-a-cliff frame plus a demand that labs show their safety work is a brake, not a release.",
        "The Nvidia posts are about strengthening export controls after years of the company trying to weaken them."
      ],
      caution: "He says he has a bipartisan transparency bill and does not name it or describe its sections. The No Fakes post is about likeness, not weights. Several Huang posts are cut off. The score uses the sentences that are complete.",
      sources: [
        { title: "Racing each other off a cliff", publisher: "X / @ChrisCoons", date: "2026-09-17", url: "https://x.com/ChrisCoons/status/2100376796948561943" },
        { title: "Companies will not police themselves", publisher: "X / @ChrisCoons", date: "2026-10-21", url: "https://x.com/ChrisCoons/status/2112968269673930937" },
        { title: "Nvidia sought to weaken export controls", publisher: "X / @ChrisCoons", date: "2026-11-30", url: "https://x.com/ChrisCoons/status/2127446743075717386" }
      ],
      tags: ["safety", "export-controls", "huang"]
    },

    {
      updated: "2026-12-07",
      id: "april-mcclain-delaney", name: "April McClain Delaney", short: "April Delaney", kind: "politician", featured: false,
      role: "US Representative, Maryland",
      stance: -50, trend: "closed", trendNote: "Praised OpenAI for hitting the brakes and told Congress to match it.",
      confidence: "moderate", image: "assets/img/congress/M001232.jpg", mono: "AD",
      summary: "On 29 September Delaney praised OpenAI for seeing safety concerns and hitting the brakes, and said Republicans should move with the same urgency on real AI guardrails. In October she said Congress cannot sit back when AI can be used to develop bioweapons, and that she wants clear standards, early detection, and strong guardrails. After Huang's reinstatement she called the board's decision indefensible and said Congress must investigate. Hitting the brakes is the score. Her FAA posts about the SMART scheduling tool are not.",
      actions: [
        { date: "2026-11-24", title: "Calls Huang's reinstatement indefensible", detail: "She says the Nvidia board's decision to reinstate Jensen Huang is indefensible and that Congress must investigate the company and the administration.", src: [2] },
        { date: "2026-10-08", title: "Wants standards where AI meets biology", detail: "She says Congress cannot sit back when AI can be used to develop bioweapons, and that she is pushing for clear standards, early detection, and strong guardrails.", src: [1] },
        { date: "2026-09-29", title: "Praises a lab for hitting the brakes", detail: "She says OpenAI saw serious safety concerns and hit the brakes, and that Congress should move with the same urgency on real AI guardrails.", src: [0] }
      ],
      reasons: [
        "Praising a lab for stopping, and telling Congress to copy that urgency, is a pause.",
        "The Huang post is the chip-and-security case aimed at Nvidia's chief."
      ],
      caution: "The posts do not name a bill or say who would hold the weights. The FAA SMART posts are about an air-traffic scheduling tool, not model release. The bioweapons line is a call for standards. It is not a method.",
      sources: [
        { title: "OpenAI hit the brakes", publisher: "X / @RepAprilDelaney", date: "2026-09-29", url: "https://x.com/RepAprilDelaney/status/2104752973951758648" },
        { title: "Standards, detection, and guardrails", publisher: "X / @RepAprilDelaney", date: "2026-10-08", url: "https://x.com/RepAprilDelaney/status/2108299536305439103" },
        { title: "Huang's reinstatement is indefensible", publisher: "X / @RepAprilDelaney", date: "2026-11-24", url: "https://x.com/RepAprilDelaney/status/2125345524400390264" }
      ],
      tags: ["pause", "safety", "huang"]
    },

    {
      updated: "2026-12-07",
      id: "sarah-elfreth", name: "Sarah Elfreth", short: "Sarah Elfreth", kind: "politician", featured: false,
      role: "US Representative, Maryland",
      stance: -44, trend: "closed", trendNote: "Points to the federal office that evaluates AI systems, and signed the Ansari letter.",
      confidence: "moderate", image: "assets/img/congress/E000301.jpg", mono: "SE",
      summary: "Elfreth says Congress cannot miss the moment on AI regulation and that the argument is no longer whether to act. She calls the Center for AI Standards and Innovation the key government office that evaluates AI systems and coordinates federal oversight. In September she joined Yassamin Ansari and other House Democrats urging the administration to build a coordinated framework with allies to regulate AI development. That is government evaluation and a development framework. It is not a training ban, and the posts do not say the office takes the weights.",
      actions: [
        { date: "2026-10-09", title: "Names the federal office that evaluates AI systems", detail: "She says CAISI is the key government office that evaluates AI systems and coordinates oversight at the federal level.", src: [1] },
        { date: "2026-09-25", title: "Joins the call for a framework to regulate development", detail: "With Yassamin Ansari and other House Democrats, she urges the administration to establish a coordinated framework with allies to regulate AI development.", src: [0] },
        { date: "2026-09-16", title: "Says the question is no longer whether to act", detail: "She says reasonable people can disagree on how to regulate, and that Congress is past denying that action is required.", src: [2] }
      ],
      reasons: [
        "She treats a government evaluation office as the federal center of AI oversight.",
        "The letter she signed asks for a framework to regulate development, not a public release."
      ],
      caution: "The CAISI post is cut off after 'this office is.' The Ansari letter's text is not in the post, so the score uses her description of it. A deepfake post and a public-lands data-center post are not the score. She is not scored at Ansari's level.",
      sources: [
        { title: "A framework with allies to regulate AI development", publisher: "X / @RepSarahElfreth", date: "2026-09-25", url: "https://x.com/RepSarahElfreth/status/2103565946048635325" },
        { title: "CAISI evaluates AI systems", publisher: "X / @RepSarahElfreth", date: "2026-10-09", url: "https://x.com/RepSarahElfreth/status/2108682131517874687" },
        { title: "Action on AI regulation is required", publisher: "X / @RepSarahElfreth", date: "2026-09-16", url: "https://x.com/RepSarahElfreth/status/2100259071005765933" }
      ],
      tags: ["regulation", "gatekeeping"]
    },

    {
      updated: "2026-12-07",
      id: "jim-mcgovern", name: "Jim McGovern", short: "Jim McGovern", kind: "politician", featured: false,
      role: "US Representative, Massachusetts",
      stance: -42, trend: "closed", trendNote: "Is leading a national moratorium on AI data centers in order to rein the companies in.",
      confidence: "moderate", image: "assets/img/congress/M000312.jpg", mono: "JM",
      summary: "McGovern is calling for a national moratorium on AI data centers and says he is leading members and advocates in that demand. He pairs it with the companies, not only the power bill: Big Tech is threatening safety and security, Congress urgently needs guardrails on AI, and the incoming majority should rein in the runaway AI companies. A construction pause is not a weights ban. It is still a pause on the buildout, aimed at the labs.",
      actions: [
        { date: "2026-11-19", title: "Calls for a national moratorium on AI data centers", detail: "He says Big Tech is threatening safety and security and jacking up utility costs, and that Congress must rein them in.", src: [0] },
        { date: "2026-11-18", title: "Says rein in the companies gambling with national security", detail: "He says the days of Big Tech handouts are ending and that Congress will rein in the runaway AI companies that are gambling national security.", src: [1] }
      ],
      reasons: [
        "He is leading a nationwide pause on the data centers the frontier is built in.",
        "He states the target as the AI companies, not only the electric bill."
      ],
      caution: "The moratorium is on data centers. The 19 November partnering sentence is cut off after 'That's why I'm partnering.' The 18 November sentence is cut off after 'so they can get.' He has not signed the superintelligence ban. A separate post about the Huang scandal is corruption, not a weights claim.",
      sources: [
        { title: "A national moratorium on AI data centers", publisher: "X / @RepMcGovern", date: "2026-11-19", url: "https://x.com/RepMcGovern/status/2123471159304028561" },
        { title: "Rein in the runaway AI companies", publisher: "X / @RepMcGovern", date: "2026-11-18", url: "https://x.com/RepMcGovern/status/2123165049397391614" }
      ],
      tags: ["pause", "data-centers"]
    },

    {
      updated: "2026-12-07",
      id: "debbie-dingell", name: "Debbie Dingell", short: "Debbie Dingell", kind: "politician", featured: false,
      role: "US Representative, Michigan",
      stance: -42, trend: "closed", trendNote: "Says the country should not build first and regulate later.",
      confidence: "moderate", image: "assets/img/congress/D000624.jpg", mono: "DD",
      summary: "Dingell says Congress must act on AI and should not build first and regulate later, and that protecting lives, freedoms, and the future comes before innovation. Two days earlier she said guardrails have to prioritize safety, accountability, and human oversight. That is a regulate-first stance. Her data-center Bill of Rights is a separate project about a community seat and who pays. It is not the score.",
      actions: [
        { date: "2026-09-22", title: "Says do not build first and regulate later", detail: "She says Congress must act on AI, innovation matters, and protecting lives, freedoms, humanity, and the future comes first.", src: [0] },
        { date: "2026-09-16", title: "Wants safety, accountability, and human oversight", detail: "She says Congress must place guardrails on AI that prioritize safety, accountability, and human oversight.", src: [1] }
      ],
      reasons: [
        "Build-first is the path she is rejecting.",
        "Human oversight and accountability are a check on the labs, not a public release."
      ],
      caution: "The posts do not name a bill, a pause, or a weights handover. The Federal Data Center Bill of Rights is about siting, transparency, and who pays. A party-line committee vote is not this score. The Huang reinstatement post is the national-security case.",
      sources: [
        { title: "Do not build first and regulate later", publisher: "X / @RepDebDingell", date: "2026-09-22", url: "https://x.com/RepDebDingell/status/2102506012947382588" },
        { title: "Guardrails, accountability, and human oversight", publisher: "X / @RepDebDingell", date: "2026-09-16", url: "https://x.com/RepDebDingell/status/2100340103545569283" }
      ],
      tags: ["regulation", "safety"]
    },

    {
      updated: "2026-12-07",
      id: "raphael-warnock", name: "Raphael Warnock", short: "Raphael Warnock", kind: "politician", featured: false,
      role: "US Senator, Georgia",
      stance: -40, trend: "closed", trendNote: "Says AI companies cannot be left to regulate their own products.",
      confidence: "moderate", image: "assets/img/congress/W000790.jpg", mono: "RW",
      summary: "Warnock says Congress has to hold AI companies accountable for the safety of their products and cannot rely on them to regulate themselves. In August he called for a moratorium on data-center construction until there are guarantees on utility bills, pollution, and transparency. The product-safety line is the model half. The moratorium is construction, with those conditions, which is why he is not with the training-ban camp. In December he said Huang should resign. That is the scandal, not a weights rule.",
      actions: [
        { date: "2026-09-14", title: "Says the companies cannot regulate themselves", detail: "He says Congress must hold AI companies accountable for the safety of their products and cannot rely on them to regulate themselves.", src: [0] },
        { date: "2026-08-31", title: "Calls for a moratorium on data-center construction", detail: "He wants a moratorium until there are guarantees on utility bills, pollution, and transparency.", src: [1] }
      ],
      reasons: [
        "Refusing to let the companies regulate their own products is a government check on what ships.",
        "The construction moratorium is a pause on the buildout, conditioned on bills, pollution, and transparency."
      ],
      caution: "A September post about fake images of his health is a deepfake complaint, not the score. An October post saying the country needs more guardrails, not less, is about data-center siting versus a Trump and Vance position. The December line that Huang should resign is the scandal.",
      sources: [
        { title: "Companies cannot regulate themselves", publisher: "X / @SenatorWarnock", date: "2026-09-14", url: "https://x.com/SenatorWarnock/status/2099618575690473603" },
        { title: "A moratorium on data-center construction", publisher: "X / @SenatorWarnock", date: "2026-08-31", url: "https://x.com/SenatorWarnock/status/2094485631065849896" }
      ],
      tags: ["regulation", "data-centers"]
    },

    {
      updated: "2026-12-07",
      id: "tom-barrett", name: "Tom Barrett", short: "Tom Barrett", kind: "politician", featured: false,
      role: "US Representative, Michigan",
      stance: -40, trend: "closed", trendNote: "Filed a White House office to monitor AI, and wants an international guardrail treaty.",
      confidence: "moderate", image: "assets/img/congress/B001321.jpg", mono: "TB",
      summary: "On 9 October 2026 Barrett introduced H.R. 10768, a bill to put an Office of Artificial Intelligence and Emerging Technology Threats in the Executive Office of the President. The same day he said the bill creates a seat at the cabinet table for an official to monitor AI and ensure strong guardrails. In September and October he also urged the administration to negotiate an international agreement that puts guardrails on the technology. A White House monitor is not an inspector inside a lab. It is still a government official whose job is the threat, not the public release.",
      actions: [
        { date: "2026-10-09", title: "Files a White House office to monitor AI", detail: "H.R. 10768 would establish an Office of Artificial Intelligence and Emerging Technology Threats in the Executive Office of the President. He says the bill puts an official at the cabinet table to monitor the technology and ensure strong guardrails.", src: [0, 1] },
        { date: "2026-10-01", title: "Urges an AI treaty", detail: "He says he is fighting to put safeguards around the technology and urging the administration to negotiate an AI treaty that keeps the world safe.", src: [2] },
        { date: "2026-09-29", title: "Calls for an international guardrail agreement", detail: "He says the country needs an international agreement to put strong guardrails on the technology before it is too late, and he asked the Secretary of State and the UN ambassador to work with other nations.", src: [3] }
      ],
      reasons: [
        "The office he filed is a White House post for AI threats.",
        "The treaty he wants is a government guardrail on development, not a weights release."
      ],
      caution: "The 9 October post is cut off after 'prepare us for.' The bill title is the office. His data-center bills are about secrecy pledges and local approval. The Doctors Not AI Act is about insurance decisions. A separate bill keeps a human in control of lethal military force. None of those is the score.",
      sources: [
        { title: "H.R. 10768, Office of Artificial Intelligence and Emerging Technology Threats", publisher: "Congress.gov", date: "2026-10-09", url: "https://www.congress.gov/bill/119th-congress/house-bill/10768" },
        { title: "A cabinet official to monitor AI", publisher: "X / @RepTomBarrett", date: "2026-10-09", url: "https://x.com/RepTomBarrett/status/2108685185021886479" },
        { title: "An AI treaty", publisher: "X / @RepTomBarrett", date: "2026-10-01", url: "https://x.com/RepTomBarrett/status/2105667133447262240" },
        { title: "An international agreement on guardrails", publisher: "X / @RepTomBarrett", date: "2026-09-29", url: "https://x.com/RepTomBarrett/status/2105027553681440883" }
      ],
      tags: ["regulation", "gatekeeping"]
    },

    {
      updated: "2026-12-07",
      id: "chellie-pingree", name: "Chellie Pingree", short: "Chellie Pingree", kind: "politician", featured: false,
      role: "US Representative, Maine",
      stance: -38, trend: "closed", trendNote: "Tells Congress to pass the Sanders and Ocasio-Cortez data-center moratorium.",
      confidence: "moderate", image: "assets/img/congress/P000597.jpg", mono: "CP",
      summary: "Pingree tells Congress to pass the Bernie Sanders and Alexandria Ocasio-Cortez data-center moratorium now and to use that pause to set federal rules. The post stops before those rules are named. The moratorium she is backing is the one the pause camp is pushing. She is not a cosponsor of the superintelligence ban in the record used here, which is why she sits well short of that camp.",
      actions: [
        { date: "2026-11-18", title: "Backs the Sanders and Ocasio-Cortez moratorium", detail: "She says Congress should pass their data-center moratorium now and use that pause to set strong federal rules.", src: [0] }
      ],
      reasons: [
        "She names the Sanders and Ocasio-Cortez moratorium and calls it a pause.",
        "A construction pause is not a weights ban, and she has not signed the ban."
      ],
      caution: "The post is cut off after 'strong federal.' A December post about a permitting bill is about fast-tracking data centers on federal land. A November post about Huang is the spy-and-chips case. Neither is this score.",
      sources: [
        { title: "Pass the Sanders and Ocasio-Cortez data-center moratorium", publisher: "X / @chelliepingree", date: "2026-11-18", url: "https://x.com/chelliepingree/status/2122845072949420071" }
      ],
      tags: ["pause", "data-centers"]
    },

    {
      updated: "2026-12-07",
      id: "joni-ernst", name: "Joni Ernst", short: "Joni Ernst", kind: "politician", featured: false,
      role: "US Senator, Iowa",
      stance: 22, trend: "open", trendNote: "Says the country cannot afford to slow American AI while China races.",
      confidence: "moderate", image: "assets/img/congress/E000295.jpg", mono: "JE",
      summary: "Ernst says America must lead the world in AI and cannot afford to slow American innovation while China races ahead. The next day she said the country has to stay at the forefront while protecting Americans from emerging threats, and that a hearing was a step in that direction. Slowing the frontier is the closed pole. She is rejecting that slowdown. She does not mention weights, a licence, or a lab.",
      actions: [
        { date: "2026-10-01", title: "Says stay at the forefront and protect against threats", detail: "She says America leads in AI innovation and must stay at the forefront while protecting Americans from emerging threats.", src: [1] },
        { date: "2026-09-30", title: "Says do not slow American innovation", detail: "She says America must lead the world in AI and cannot afford to slow American innovation while China races ahead.", src: [0] }
      ],
      reasons: [
        "A refusal to slow American development is the opposite of a training pause.",
        "The record is two posts. It is not an open-weights program."
      ],
      caution: "The 1 October post is cut off after 'an important step toward.' She does not mention downloadable weights. The score is the anti-slowdown line only.",
      sources: [
        { title: "Do not slow American innovation", publisher: "X / @SenJoniErnst", date: "2026-09-30", url: "https://x.com/SenJoniErnst/status/2105302281419665666" },
        { title: "Keep America at the forefront", publisher: "X / @SenJoniErnst", date: "2026-10-01", url: "https://x.com/SenJoniErnst/status/2105679412796502063" }
      ],
      tags: ["race", "innovation"]
    },

    {
      updated: "2026-12-26", previous: {"updated":"2026-12-07","stance":12},
      id: "bill-huizenga", name: "Bill Huizenga", short: "Bill Huizenga", kind: "politician", featured: false,
      role: "US Representative, Michigan",
      stance: -10, trend: "closed", trendNote: "Pushes for controls on chip locations and extraction of private models.",
      confidence: "strong", image: "assets/img/congress/H001058.jpg", mono: "BH",
      summary: "Huizenga opposes a broad slowdown in American AI development. He wants tight control over where advanced chips go and how foreign competitors can learn from closed US systems. He helped bring those measures to a recorded House vote.",
      actions: [
        { date: "2026-12-21", title: "Requests the recorded vote on S. 6088 and votes yes", detail: "Huizenga described provisions for locating exported chips and identifying entities that extract features of private US models. He then demanded a recorded vote on the package.", src: [4, 5, 6] },
        { date: "2026-12-21", title: "Introduces another measure on copying closed US models", detail: "The House referred H.R. 11580 to Foreign Affairs. Its stated aim is to stop foreign adversaries extracting key technical features from American-owned closed models.", src: [7, 8] },
        { date: "2026-11-25", title: "Says Nvidia turned a blind eye to chip smuggling", detail: "He says the Commerce Department and Nvidia have turned a blind eye to advanced AI chips being smuggled to adversaries, and that both should explain that inaction to Congress.", src: [2] },
        { date: "2026-08-10", title: "Says Sanders is wrong and Fetterman is right", detail: "He says America, not China, must set the rules of the road on AI, that Fetterman is right, and that Bernie Sanders is incredibly wrong.", src: [0] },
        { date: "2026-07-22", title: "Says the model-theft bill has to pass", detail: "He calls the Deterring American AI Model Theft Act a must-pass bill to stop model-extraction attacks. The bill punishes foreign copying of a closed model in violation of the provider's terms.", src: [1, 3] }
      ],
      reasons: [
        "His public opposition to slowing American development weighs in favour of wider access to new systems.",
        "He described two measures he helped write, covering chip tracking and unauthorised copying of proprietary models.",
        "He requested a recorded vote on the final package and voted for it."
      ],
      caution: "The title of H.R. 11580 establishes its aim. The account of the final export package comes from his floor remarks and the enrolled text of S. 6088.",
      sources: [
        { title: "Fetterman is right and Sanders is wrong", publisher: "X / @RepHuizenga", date: "2026-08-10", url: "https://x.com/RepHuizenga/status/2086907251223069058" },
        { title: "The model-theft bill has to pass", publisher: "X / @RepHuizenga", date: "2026-07-22", url: "https://x.com/RepHuizenga/status/2079940772904743335" },
        { title: "Nvidia turned a blind eye", publisher: "X / @RepHuizenga", date: "2026-11-25", url: "https://x.com/RepHuizenga/status/2125408718204309608" },
        { title: "H.R. 8283, Deterring American AI Model Theft Act of 2026", publisher: "Congress.gov", date: "2026-04-15", url: "https://www.congress.gov/bill/119th-congress/house-bill/8283" },
        { title: "House roll call 382 · S. 6088", publisher: "Clerk of the House", date: "2026-12-21", url: "https://clerk.house.gov/Votes/2026382" },
        { title: "House debate on S. 6088 · remarks and motion to pass", publisher: "Congressional Record", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm" },
        { title: "S. 6088 · Export Controls Modernization Act · enrolled text, sections 2 to 6", publisher: "GovInfo", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/pdf/BILLS-119s6088enr.pdf" },
        { title: "H.R. 11580 · new public bills, H8165", publisher: "Congressional Record", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/CREC-2026-12-21/pdf/CREC-2026-12-21.pdf#page=99" },
        { title: "H.R. 11580 · title, sponsor and referral", publisher: "Congress.gov", date: "2026-12-21", url: "https://www.congress.gov/bill/119th-congress/house-bill/11580" }
      ],
      tags: ["hr11580", "s6088", "model-theft", "export-controls", "nvidia"]
    },

    {
      updated: "2026-12-31", previous: {"updated":"2026-12-07","stance":-52},
      id: "cbs", name: "CBS News", short: "CBS News", kind: "media",
      role: "Newsroom covering Nvidia and US chip export controls",
      stance: -22, trend: "steady", trendNote: "Examined possible chip diversion and explained which processors the new bill would cover.",
      confidence: "moderate", image: "assets/img/cbs.png", mono: "CBS",
      summary: "CBS linked the conditions of Nvidia’s 2020 Mellanox acquisition to the computing power Chinese companies obtained later. Its reporting stressed the case for closer scrutiny of chip transfers. CBS also acknowledged that the filings left the date of the original sales unclear, a fact that matters in judging whether any sale broke the rules.",
      actions: [
        { date: "2026-12-31", title: "Explains the reach of the chip export bill", detail: "CBS described which processors the bill would restrict, which could remain available and how it would affect remote computing. It reported that the bill was set to become law on 1 January without the president’s signature.", src: [3, 4] },
        { date: "2026-12-07", title: "Connects the Mellanox agreement to later access to Nvidia chips", detail: "CBS reported that supply conditions dating to 2020 helped Chinese firms combine processors into large clusters. It cited installations in 2023 and 2024 and acknowledged uncertainty about when the chips were sold. Commerce announced the advanced-computing controls in October 2022.", src: [0, 1, 2] }
      ],
      reasons: [
        "The opening of the investigation emphasised evasion of export controls, putting pressure on a leading advocate for open models.",
        "The reporting also explained limits in the evidence and which hardware could still be sold. Neither article asks for restrictions on downloading weights."
      ],
      caution: "The earlier score misread the timeline. CBS dated the agreement to 2020 and described later uses of the hardware. These two stories support a limited judgment about coverage of chip access.",
      sources: [
        { title: "Inside Nvidia's \"secret agreement\" with Beijing, hidden from the U.S. until last week", publisher: "CBS News", date: "2026-12-07", url: "https://www.cbsnews.com/news/nvidia-secret-agreement-china-jensen-huang/" },
        { title: "Commerce implements new export controls on advanced computing and semiconductor manufacturing items to the PRC", publisher: "Bureau of Industry and Security", date: "2022-10-07", url: "https://www.bis.gov/press-release/commerce-implements-new-export-controls-advanced-computing-semiconductor-manufacturing-items-peoples" },
        { title: "Nvidia made a \"secret agreement\" in 2020 with the Chinese government", publisher: "CBS News on X", date: "2026-12-07", url: "https://x.com/CBSNews/status/2129988082686476612" },
        { title: "What the chip export bill would do · updated 31 December", publisher: "CBS News", date: "2026-12-31", url: "https://www.cbsnews.com/news/trump-chip-law-export-controls-modernization-act/" },
        { title: "S. 6088 · Export Controls Modernization Act · enrolled text, sections 2 to 6", publisher: "GovInfo", date: "2026-12-21", url: "https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/pdf/BILLS-119s6088enr.pdf" }
      ],
      tags: ["narrative", "huang", "export-controls"]
    },

    {
      updated: "2026-12-31",
      id: "new-republic", name: "The New Republic", short: "New Republic", kind: "media",
      role: "Magazine covering Nvidia, China and the congressional hearings",
      stance: -58, trend: "closed", trendNote: "A December article attributes intent to evade export rules and speculates about treason.",
      confidence: "thin", image: null, mono: "NR",
      summary: "The New Republic took the CBS investigation a step further. Its headline attributed a purpose to Nvidia’s agreement with China, suggesting that the company made the deal to evade export laws. The article also raised the possibility of treason by Jensen Huang. Those are the magazine’s interpretations.",
      actions: [
        { date: "2026-12-07", title: "Raises the possibility of treason in coverage of Nvidia", detail: "The magazine drew on CBS reporting about Chinese conditions for Nvidia’s Mellanox acquisition. It linked those conditions to later gains by Chinese AI labs and questioned Huang’s conduct.", src: [0, 2, 1] }
      ],
      reasons: [
        "The headline attributes intent to the 2020 agreement. CBS described subsequent use of the hardware and acknowledged gaps in the evidence on sales.",
        "The speculation about treason targets a prominent advocate of open weights. That framing drives the score under the media rubric."
      ],
      caution: "This placement rests on one article. The article offers no finding of treason or proof of Huang’s intent.",
      sources: [
        { title: "Nvidia Made Secret Deal With China to Evade U.S. Export Laws", publisher: "The New Republic", date: "2026-12-07", url: "https://newrepublic.com/post/218708/nvidia-china-secret-deal" },
        { title: "Commerce implements new export controls on advanced computing and semiconductor manufacturing items to the PRC", publisher: "Bureau of Industry and Security", date: "2022-10-07", url: "https://www.bis.gov/press-release/commerce-implements-new-export-controls-advanced-computing-semiconductor-manufacturing-items-peoples" },
        { title: "Inside Nvidia's \"secret agreement\" with Beijing, hidden from the U.S. until last week", publisher: "CBS News", date: "2026-12-07", url: "https://www.cbsnews.com/news/nvidia-secret-agreement-china-jensen-huang/" }
      ],
      tags: ["narrative", "huang", "export-controls"]
    },

    {
      updated: "2026-12-31", previous: {"updated":"2026-12-07","stance":-36},
      id: "techcrunch", name: "TechCrunch", short: "TechCrunch", kind: "media",
      role: "Technology publication covering AI releases, hardware and export controls",
      stance: -12, trend: "steady", trendNote: "Covered the case for open weights and explained Nvidia’s proposed controls on cloud hardware.",
      confidence: "moderate", image: null, mono: "TC",
      summary: "TechCrunch linked the Mellanox deal to the computing power available to Chinese AI labs. It also reported Huang’s explanation and his proposal to stop chip diversion. Earlier coverage described why developers and model publishers opposed broad limits on open weights.",
      actions: [
        { date: "2026-12-10", title: "Explains how Huang wants to prevent chip diversion", detail: "TechCrunch described how Nvidia would retain ownership of cloud equipment, verify its location and inspect systems. It included Huang’s case for the plan and its intended effect on resale.", src: [1, 2] },
        { date: "2026-12-07", title: "Examines how Mellanox networking helped Chinese AI labs", detail: "The headline focused on a confidential deal. The article traced the connection between the acquisition, later limits on Nvidia chips and DeepSeek’s use of those chips. It included Huang’s account of the conditions.", src: [0] },
        { date: "2026-07-24", title: "Covers the campaign against broad restrictions on open weights", detail: "TechCrunch reported why the signatories feared a US response to Chinese AI development might also constrain American developers publishing weights.", src: [3] }
      ],
      reasons: [
        "The December headline linked a leading open-model advocate to concerns about Chinese access to computing power.",
        "The other stories give readers both the case for open releases and the reasoning behind controls on hardware. Together they support a placement closer to the middle."
      ],
      caution: "The previous review relied on a single headline and drew an inaccurate comparison with CBS. Both reports described events after the 2020 deal.",
      sources: [
        { title: "Nvidia's secret deal with Beijing regulators helped Chinese AI labs catch up", publisher: "TechCrunch", date: "2026-12-07", url: "https://techcrunch.com/2026/12/07/nvidias-secret-deal-with-beijing-regulators-helped-chinese-ai-labs-catch-up/" },
        { title: "Huang outlines his plan to prevent chip diversion", publisher: "TechCrunch", date: "2026-12-10", url: "https://techcrunch.com/2026/12/10/here-is-jensen-huangs-plan-to-stop-nvidia-chip-diversion/" },
        { title: "Statement to the House Intelligence Committee · regional cloud terms, page 2", publisher: "Jensen Huang", date: "2026-12-10", url: "https://www.courthousenews.com/wp-content/uploads/2026/12/jensen-huang-house-intel-cmte-opening-statement.pdf" },
        { title: "Industry opposition to broad limits on open weights", publisher: "TechCrunch", date: "2026-07-24", url: "https://techcrunch.com/2026/07/24/as-us-weighs-response-to-chinese-ai-industry-urges-against-broad-open-weight-restrictions/" }
      ],
      tags: ["narrative", "huang", "export-controls"]
    },

    {
      updated: "2026-12-07",
      id: "tarbell", name: "Tarbell Center", short: "Tarbell", kind: "media",
      role: "Pays AI fellows inside other newsrooms",
      stance: -40, trend: "closed", trendNote: "Safety-philanthropy money, including the Future of Life Institute, funds the reporters. The labs themselves are refused.",
      confidence: "moderate", image: null, mono: "TB",
      summary: "Tarbell is not a newspaper. It places paid fellows inside newsrooms, including Bloomberg, Time, NBC News, The Verge, the Los Angeles Times and The Guardian, and it publishes Transformer. Its own donor list is the safety-philanthropy world: Coefficient Giving, the Survival and Flourishing Fund, and the Future of Life Institute, which is already on this chart for wanting a pause. Tarbell's written policy refuses corporate money from OpenAI, Anthropic, Google DeepMind, Meta and xAI, and refuses personal gifts from their current employees. It also says donors do not pick stories. Fox reported in August 2026 that disclosure of the fellowships was uneven, and that Coefficient Giving is backed primarily by Dustin Moskovitz, an Anthropic investor. The score is whose money is in the newsroom. It is not a finding that Anthropic assigned the stories.",
      actions: [
        { date: "2026-08-04", title: "Fox reports uneven disclosure of Tarbell fellows", detail: "Fox finds fellows at major outlets covering Anthropic and OpenAI, some disclosed and some not. Tarbell's executive director says donors have no editorial control. The same story notes Coefficient Giving, Tarbell's largest named funder, is backed primarily by Dustin Moskovitz, an Anthropic investor.", src: [1] },
        { date: "2025-12-07", title: "Semafor traces the fellowships to safety funders", detail: "Semafor reports OpenAI complained that an NBC story critical of it was written by a Tarbell fellow, and that Tarbell is funded in part by the Future of Life Institute. NBC added a disclosure.", src: [2] }
      ],
      reasons: [
        "The money behind the fellowships comes from organisations that want AI slowed or held to account, including a pause group.",
        "Tarbell refuses checks from Anthropic and OpenAI. A lab does not get to buy this coverage directly.",
        "Fellows have a written independence policy. The score is the funding mix and the uneven disclosure, not a claim that each story was assigned."
      ],
      caution: "No public family tie of the cousin sort turned up. The Moskovitz link is Fox's description of Coefficient Giving, not a Tarbell board seat for Anthropic.",
      sources: [
        { title: "About the Tarbell Center", publisher: "Tarbell Center for AI Journalism", date: "2026-12-07", url: "https://www.tarbellcenter.org/about" },
        { title: "Top media outlets fail to disclose who's bankrolling AI reporters", publisher: "Fox News", date: "2026-08-04", url: "https://www.foxnews.com/politics/top-media-outlets-fail-disclose-bankrolling-ai-reporters" },
        { title: "AI critics funded AI coverage at top newsrooms", publisher: "Semafor", date: "2025-12-07", url: "https://www.semafor.com/article/12/07/2025/ai-critics-funded-ai-coverage-at-top-newsrooms" },
        { title: "Fundraising and gift acceptance policy", publisher: "Tarbell Center for AI Journalism", date: "2026-12-07", url: "https://www.tarbellcenter.org/fundraising-and-gift-acceptance-policy" }
      ],
      tags: ["funding", "disclosure", "safety-philanthropy"]
    },

    {
      updated: "2026-12-31", previous: {"updated":"2026-12-07","stance":-14},
      id: "axios", name: "Axios", short: "Axios", kind: "media",
      role: "News outlet covering frontier access and the companies that control it",
      stance: -4, trend: "steady", trendNote: "Scrutinised both access to unreleased models and enforcement of Claude’s account rules.",
      confidence: "moderate", image: null, mono: "AX",
      summary: "Axios covered objections to limits on independent research, questioned what Anthropic’s slowdown accomplished and examined how the company tried to detect account resale. Its reporting puts several kinds of control over AI access under scrutiny. Axios also discloses a funding relationship with OpenAI through local newsrooms.",
      actions: [
        { date: "2026-12-29", title: "Examines the software used to detect Claude account resale", detail: "Axios reviewed the desktop code and asked what it could observe. Anthropic acknowledged the code could access more than it collected, said it had stopped the test and described which accounts were involved.", src: [10, 11] },
        { date: "2026-12-22", title: "Investigates the scope of Anthropic’s slowdown", detail: "Axios reported doubts among people familiar with the lab about the effect of delaying a training run while other work continued. Anthropic’s own report describes a separate two-week restriction on using a particular internal model.", src: [3, 4, 5] },
        { date: "2026-12-21", title: "Reports on negotiations over access to unreleased models", detail: "Axios reported that OpenAI and Anthropic discussed early access with prospective partners. OpenAI described Voyager as a way to bring outsiders into work that would otherwise stay internal.", src: [6, 7] },
        { date: "2026-12-20", title: "Covers objections to Claude’s research restrictions", detail: "Axios reported criticism from Nvidia, Musk and Delangue and identified the Huang interview clip as a recording from March.", src: [8, 9] },
        { date: "2025-01-15", title: "OpenAI funds four Axios local newsrooms", detail: "OpenAI's own announcement says the partnership includes funding for Axios Local newsrooms in four cities, and that Axios content can be summarised in ChatGPT with links back. Axios's chief executive called it an investment that lets the local expansion continue.", src: [0, 1, 2] }
      ],
      reasons: [
        "Its reporting lets readers compare the limited access offered to some outside groups with what the labs keep for themselves.",
        "It also questioned whether Anthropic’s voluntary delay did enough to slow development.",
        "The OpenAI funding is worth disclosing. Reporting about a proposed deal or a source’s criticism does not by itself establish the newsroom’s preferred policy."
      ],
      caution: "The proposed deals were reported discussions. The labs’ public announcements describe the access they actually offered. The newsroom grant gives no evidence of editorial control.",
      sources: [
        { title: "Partnering with Axios expands OpenAI's work with the news industry", publisher: "OpenAI", date: "2025-01-15", url: "https://openai.com/index/partnering-with-axios-expands-openai-work-with-the-news-industry/" },
        { title: "A 2025 timeline of AI deals between publishers and tech companies", publisher: "Digiday", date: "2025-01-15", url: "https://digiday.com/media/a-timeline-of-the-major-deals-between-publishers-and-ai-tech-companies-in-2025/" },
        { title: "How to think about all that funding from OpenAI", publisher: "Richard J. Tofel", date: "2026-10-14", url: "https://dicktofel.substack.com/p/how-to-think-about-all-that-funding" },
        { title: "What work continued during Anthropic’s slowdown", publisher: "Axios", date: "2026-12-22", url: "https://www.axios.com/2026/12/22/anthropic-ai-pause-safety-research" },
        { title: "Report on the first internal waiting period", publisher: "Anthropic", date: "2026-12-21", url: "https://www.anthropic.com/news/piloting-a-speed-limit" },
        { title: "We Must Pace the Frontier, Part 2", publisher: "Dario Amodei", date: "2026-11-30", url: "https://darioamodei.com/post/we-must-pace-the-frontier-part-2" },
        { title: "Proposed early-access deals at OpenAI and Anthropic", publisher: "Axios", date: "2026-12-21", url: "https://www.axios.com/2026/12/21/scoop-openai-anthropic-deals-unreleased-models" },
        { title: "Introducing OpenAI Voyager · availability", publisher: "OpenAI", date: "2026-12-21", url: "https://openai.com/index/voyager/" },
        { title: "Nvidia, Musk and Delangue respond to Claude research controls", publisher: "Axios", date: "2026-12-20", url: "https://www.axios.com/2026/12/20/anthropic-claude-research-nvidia-musk-ai" },
        { title: "Expanding our safeguards on AI research", publisher: "Sam McCandlish · Anthropic", date: "2026-12-18", url: "https://www.anthropic.com/news/expanding-safeguards-ai-research" },
        { title: "Axios reviews the Claude Desktop account test and Anthropic’s response", publisher: "Axios", date: "2026-12-29", url: "https://www.axios.com/2026/12/29/anthropic-backlash-claude-secret-tracking-tool" },
        { title: "Removing a fraud prevention test from Claude", publisher: "Anthropic", date: "2026-12-28", url: "https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude" }
      ],
      tags: ["media", "voyager", "anthropic", "openai", "claude", "open-weights"]
    },

    {
      updated: "2026-12-07",
      id: "casey-newton", name: "Casey Newton", short: "Casey Newton", kind: "person",
      role: "Platformer; disclosed that his fiancé works at Anthropic",
      stance: -12, trend: "steady", trendNote: "Treats the open-weights letter as real, and frontier open weights as a future problem. The household tie is disclosed.",
      confidence: "moderate", image: null, mono: "CN",
      summary: "Newton writes Platformer and discloses, on every AI column, that his fiancé is a software engineer at Anthropic. The ethics page says the job started in January 2025, they got engaged in February 2026, the fiancé is not a source, and Anthropic did not know about the relationship when he was hired. That is the public version of the tie people guess at. It is a partner at the company, not a cousin of an executive, and it is not hidden. His 27 July 2026 column calls a model breakout a red-alert moment for regulation. The same piece says Hugging Face had to use open models to defend itself because frontier models had been restricted, and then says a Mythos-level open model might help attackers more than defenders, while adding that this is not the current problem.",
      actions: [
        { date: "2026-07-27", title: "Covers the open-weights letter, with the Anthropic disclosure on top", detail: "The column is labeled as AI coverage and links the ethics disclosure in the first lines. It notes Anthropic did not sign the Nvidia open-weights letter and has lobbied for restrictions, describes the letter as a rally around open models, and argues that open weights at Mythos level could help hackers more than defenders.", src: [0, 1] }
      ],
      reasons: [
        "The column treats unrestricted frontier weights as a risk, which is the closed side of the axis, and treats today's open models as useful for defense.",
        "The household tie is disclosed by him. It is context on the card, not the score."
      ],
      caution: "His fiancé is an Anthropic engineer, not an executive, and Newton says the fiancé is not a reporting source. No other family tie of this kind turned up in public for a major newsroom.",
      sources: [
        { title: "A big week for AI denialism", publisher: "Platformer", date: "2026-07-27", url: "https://www.platformer.news/a-big-week-for-ai-denialism/" },
        { title: "Ethics policy", publisher: "Platformer", date: "2026-11-01", url: "https://www.platformer.news/ethics/" }
      ],
      tags: ["disclosure", "anthropic", "open-weights"]
    }

  ]
};

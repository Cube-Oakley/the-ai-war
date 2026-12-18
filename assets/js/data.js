/* ============================================================
   THE AI WAR — dataset
   One object per entry. Edit freely; the UI reads this at load.
   stance: -100 (closed / concentrated) … +100 (open / distributed)
   actions are newest-first; `src` indexes into the entity's sources.
   Each entry's `updated` is the day that score and writeup were last judged.
   The dataset `updated` is the newest of those dates. Do not refresh a card
   you did not reopen. Action dates are when the thing happened.
   Politicians: `featured: true` stays on the front page. `featured: false`
   is on the full politician chart (index.html?view=politicians) and still
   turns up in front-page search. Use featured for household names only.
   ============================================================ */
window.AI_WAR = {
  updated: "2026-12-17",
  entities: [

    /* ---------------- COMPANIES ---------------- */

    {
      updated: "2026-12-07",
      id: "nvidia", name: "Nvidia", short: "Nvidia", kind: "company",
      role: "AI chipmaker; the compute layer under every camp",
      stance: 92, trend: "open", trendNote: "Loudest corporate voice for open weights in 2026.",
      confidence: "strong", image: "assets/img/nvidia.jpg", mono: "NV",
      summary: "Nvidia sells the shovels, so it wins when AI runs everywhere, not just inside three closed labs. In 2026 it became the organising force of the open-weight camp: it bankrolled the July industry letter, ships its own open Nemotron line, and its CEO publicly defends Chinese open models that Washington wants to restrict.",
      actions: [
        { date: "2026-12-01", title: "Ships Nemotron 4 as an open family", detail: "At GTC Washington, Nvidia announces Nemotron 4 (including a Super flagship for early 2027) plus open models for finance, robotics, driving and biology — weights, data and recipes on Hugging Face.", src: [0, 1] },
        { date: "2026-09-03", title: "Agrees to buy Hugging Face for $12.93B", detail: "The pending acquisition puts the biggest open-model hub inside a chip company — a bet on distribution, but also a concentration risk for the open ecosystem.", src: [2] },
        { date: "2026-07-24", title: "Launches the 'Open Weights and American AI Leadership' letter", detail: "Jensen Huang's first-ever X post is a coalition letter telling Washington not to restrict open-weight models before risks are demonstrated. It grows from 25 to 133 signatories in three days.", src: [3] },
        { date: "2026-07-17", title: "Huang defends Chinese open models", detail: "Says American firms should 'absolutely' be free to run Chinese models: 'These Chinese models are excellent. Open-source models that are excellent should be used.'", src: [4] }
      ],
      reasons: [
        "Its own model line (Nemotron) is released with weights, data and training recipes, not just a demo.",
        "It put its CEO's name and first X post behind the 2026 open-weights letter.",
        "It defends the right to run Chinese open models even while US policy debates banning them.",
        "Open, self-hosted inference increases demand for its chips — its commercial interest and its stated position point the same way.",
        "CUDA is a closed software stack. That is not this axis. Nvidia is scored on the open models it ships, the coalition it organised, and the fact that its GPUs are what people use to run those weights on their own machines."
      ],
      caution: "CUDA and the driver stack are proprietary. The score does not treat that as closed hands: the axis is who can obtain, inspect and run models, and Nvidia's hardware is what makes local open-weight inference possible.",
      sources: [
        { title: "NVIDIA Open Models Advance Frontier for Enterprises and Industries", publisher: "NVIDIA Newsroom", date: "2026-12-01", url: "https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries" },
        { title: "Nvidia announces Nemotron 4 open models with Huang back as CEO", publisher: "CNBC", date: "2026-12-01", url: "https://www.cnbc.com/2026/12/01/nvidia-nemotron-4-open-models.html" },
        { title: "State of Open Source AI 2026 (Nvidia–Hugging Face deal)", publisher: "Mozilla", date: "2026-09", url: "https://stateofopensource.ai/state-of-open-source-ai-v1-1.pdf" },
        { title: "Tech leaders issue letter to train Uncle Sam about value of open-weight AI", publisher: "The Register", date: "2026-07-24", url: "https://www.theregister.com/ai-and-ml/2026/07/24/tech-leaders-issue-letter-to-train-uncle-sam-about-value-of-open-weight-ai/5278533" },
        { title: "Jensen Huang defends Chinese AI: 'Open-source models that are excellent should be used'", publisher: "TechSpot", date: "2026-07", url: "https://www.techspot.com/news/113210-nvidia-jensen-huang-defends-chinese-ai-open-source.html" }
      ],
      tags: ["open-weights", "nemotron", "policy", "hardware"]
    },

    {
      updated: "2026-12-07",
      id: "meta", name: "Meta", short: "Meta", kind: "company",
      role: "Muse Spark Open and Llama; the US hyperscaler that ships weights",
      stance: 86, trend: "open", trendNote: "Closed the new frontier for a stretch in 2026, then released Muse Spark Open on 15 Oct.",
      confidence: "strong", image: "assets/img/meta.png", mono: "M",
      summary: "Meta made downloadable weights a mainstream American strategy with Llama, then spent part of 2026 with its new frontier line, Muse Spark, closed. On 10 August Zuckerberg published a manifesto against concentrating AI and shipped Muse Glimmer, a laptop-sized Apache-2.0 model, while promising Spark weights later. On 15 October the company released Muse Spark Open: 816 billion parameters, 42 billion active, multimodal, downloadable, able to run locally. The weights are real and frontier-scale. The licence is not Apache. It is the Muse Model License, with limited commercial terms.",
      actions: [
        { date: "2026-10-15", title: "Releases Muse Spark Open weights", detail: "An 816B / 42B-active multimodal model with a 1M-token context, sharing the base of closed Muse Spark 1.3. Weights are downloadable and Meta says the model runs locally, including on two Apple M5 Ultra Mac Studios. The licence is the Muse Model License with limited commercial terms, not Apache 2.0.", src: [0, 1] },
        { date: "2026-08-10", title: "Manifesto against concentration, plus Muse Glimmer", detail: "Zuckerberg argues the main risk is one entity with too much control. Meta opens Muse Glimmer under Apache 2.0 and says weights for a Muse Spark version are coming. Muse Spark 1.2 itself stays closed that day.", src: [2, 3] },
        { date: "2026-07-24", title: "Signs the open-weights letter on day one", detail: "Meta is one of the 25 founding signatories, alongside Nvidia, Microsoft, Mistral, Mozilla and Hugging Face.", src: [4] },
        { date: "2024-07-23", title: "Publishes 'Open Source AI is the Path Forward'", detail: "Zuckerberg argues open weights let more people build, inspect and localise AI — the founding text of the American open camp.", src: [5] }
      ],
      reasons: [
        "Shipped a frontier-scale downloadable model in October 2026, after a stretch in which the new flagship was API-only.",
        "Its CEO has made anti-concentration an explicit public position, repeatedly.",
        "A founding signatory of the 2026 open-weights letter.",
        "The Muse Model Licence limits some commercial resale. It does not stop a person from downloading the weights, inspecting them, testing them, or running them. That release is the score. The licence is a note."
      ],
      caution: "Muse Spark Open is open weights, not open source: training data and code are not released, and a hosted Muse Spark line stayed closed beside it. The custom licence does not block individual use.",
      sources: [
        { title: "Introducing Muse Spark Open", publisher: "Meta AI Research", date: "2026-10-15", url: "https://research.meta.ai/blog/muse-spark-open" },
        { title: "Muse Spark is now an open-weights model", publisher: "PyTorch", date: "2026-10-15", url: "https://pytorch.org/blog/muse-spark-open/" },
        { title: "Zuckerberg: AI's biggest risk is one entity with too much control", publisher: "Axios", date: "2026-08-10", url: "https://www.axios.com/2026/08/10/zuckerberg-ai-manifesto-meta" },
        { title: "Meta just picked a side in a big debate over the future of AI", publisher: "CNN", date: "2026-08-10", url: "https://www.cnn.com/2026/08/10/tech/meta-glimmer-mark-zuckerberg-future-of-ai" },
        { title: "Open-weights letter signatory coverage", publisher: "The Register", date: "2026-07-24", url: "https://www.theregister.com/ai-and-ml/2026/07/24/tech-leaders-issue-letter-to-train-uncle-sam-about-value-of-open-weight-ai/5278533" },
        { title: "Zuckerberg: Open Source AI Is the Path Forward", publisher: "LWN.net", date: "2024-07-23", url: "https://lwn.net/Articles/982954/" }
      ],
      tags: ["open-weights", "muse", "llama", "manifesto"]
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
      updated: "2026-12-05",
      id: "google-deepmind", name: "Google DeepMind", short: "Google", kind: "company",
      role: "Gemini (closed) + Gemma (open)",
      stance: 54, trend: "open", trendNote: "Gemma line keeps expanding; Gemini remains proprietary.",
      confidence: "strong", image: "assets/img/google-deepmind.jpg", mono: "G",
      summary: "Google is the archetypal mixed case: its frontier Gemini models are closed and API-only, but it has kept a steady, genuinely useful open-weight line — Gemma 3, Gemma 4, MedGemma 2 and CellGemma — and it publicly joined the 2026 open-weights letter. It sits right of centre, not in the open camp's front row.",
      actions: [
        { date: "2026-12-01", title: "Releases CellGemma under Apache 2.0", detail: "An 8B (4.5B effective) open biological foundation model that predicts how cells respond to drugs, cytokines and CRISPR edits. Runs in ~18 GB VRAM.", src: [0, 1] },
        { date: "2026-12", title: "Releases MedGemma 2 for health AI", detail: "The next generation of its open medical model, built on Gemma 4, with native medical tool-calling and grounding.", src: [2] },
        { date: "2026-07-25", title: "Pichai backs the open-weights letter", detail: "Google's CEO publicly supports the letter, citing Gemma, and Google is added to the signatory list.", src: [3] },
        { date: "2025-03-12", title: "Launches Gemma 3", detail: "Open weights in 1B/4B/12B/27B sizes, 140+ languages, 128k context — the most capable single-GPU open model from a major US lab at release.", src: [4] }
      ],
      reasons: [
        "Consistent multi-year open-weight programme across general, medical and biological models.",
        "Joined the 2026 pro-open-weights letter publicly.",
        "But the flagship Gemini family remains closed, so its most capable models do not ship."
      ],
      caution: "Gemma releases use the Gemma terms of use or Apache 2.0 depending on the model; the frontier Gemini line stays closed.",
      sources: [
        { title: "CellGemma: predicting cell responses…", publisher: "Google", date: "2026-12-01", url: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/" },
        { title: "Google DeepMind releases CellGemma, an open model", publisher: "MarkTechPost", date: "2026-12-02", url: "https://www.marktechpost.com/2026/12/01/google-deepmind-cellgemma-open-model-cell-response/" },
        { title: "Introducing MedGemma 2", publisher: "Google Research", date: "2026-12", url: "https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/" },
        { title: "Sundar Pichai on supporting the open-weights letter", publisher: "X", date: "2026-07-25", url: "https://x.com/sundarpichai/status/2081026488158040181" },
        { title: "Gemma 3: Google's new open model based on Gemini 2.0", publisher: "Google", date: "2025-03-12", url: "https://blog.google/innovation-and-ai/technology/developers-tools/gemma-3/" }
      ],
      tags: ["open-weights", "gemma", "mixed"]
    },

    {
      updated: "2026-12-05",
      id: "mistral", name: "Mistral AI", short: "Mistral", kind: "company",
      role: "European open-weight lab",
      stance: 80, trend: "open", trendNote: "Still shipping permissively licensed open models at scale.",
      confidence: "strong", image: "assets/img/mistral.png", mono: "M",
      summary: "Mistral built its identity on downloadable weights and permissive licences, and it was one of the 25 founding signatories of the 2026 open-weights letter. In October 2026 it released Mistral Large 4 (1.05T parameters) as an open-weight model — a frontier-scale release by a European challenger.",
      actions: [
        { date: "2026-10-06", title: "Releases Mistral Large 4 as open weights", detail: "A 1.05-trillion-parameter model released with downloadable weights, keeping Mistral's flagship line open.", src: [0] },
        { date: "2026-07-24", title: "Founding signatory of the open-weights letter", detail: "Signs at launch alongside Nvidia, Meta, Microsoft, Mozilla, Hugging Face and Y Combinator.", src: [1] }
      ],
      reasons: [
        "Flagship models are released with weights, not just hosted.",
        "Public, on-the-record support for open weights in Washington.",
        "Its business model depends on enterprises being able to self-host."
      ],
      sources: [
        { title: "Mistral Large 4 — specs and release", publisher: "AI Release Tracker", date: "2026-10-06", url: "https://aireleasetracker.com/model/mistral/mistral-large-4" },
        { title: "Open-weights letter coverage", publisher: "The Register", date: "2026-07-24", url: "https://www.theregister.com/ai-and-ml/2026/07/24/tech-leaders-issue-letter-to-train-uncle-sam-about-value-of-open-weight-ai/5278533" }
      ],
      tags: ["open-weights", "europe"]
    },

    {
      updated: "2026-12-05",
      id: "deepseek", name: "DeepSeek", short: "DeepSeek", kind: "company",
      role: "Chinese open-weight lab",
      stance: 90, trend: "open", trendNote: "MIT-licensed frontier releases through 2026.",
      confidence: "strong", image: "assets/img/deepseek.png", mono: "DS",
      summary: "DeepSeek is the purest expression of the open camp's economics: frontier-adjacent models released under MIT, at prices that undercut the closed labs. Its V4 line (April 2026) and V4.1-Flash (October 2026) shipped downloadable weights, and the releases are a large part of why Washington started debating restrictions on open models at all.",
      actions: [
        { date: "2026-10-17", title: "Releases V4.1-Flash, an open multimodal MoE", detail: "An MIT-licensed vision-and-reasoning model in the V4 Flash line.", src: [0] },
        { date: "2026-08-13", title: "Releases V4-Pro-0813 with MIT weights", detail: "One of the most permissive frontier open-weight releases of the year — commercial use, self-hosting and redistribution allowed.", src: [1] },
        { date: "2026-04-24", title: "Launches V4-Pro and V4-Flash", detail: "V4-Pro at ~1.6T total / 49B active, V4-Flash at 284B / 13B active, both MIT-licensed with a 1M-token context.", src: [2] }
      ],
      reasons: [
        "Flagship models are downloadable under a fully permissive licence (MIT).",
        "Releases are frequent and frontier-adjacent, not token open models.",
        "Its cost advantage directly pressures the closed-lab business model."
      ],
      sources: [
        { title: "DeepSeek releases V4.1-Flash, an open multimodal MoE", publisher: "The Open Weights", date: "2026-10-17", url: "https://theopenweights.com/news/deepseek-v4-pro-0813-7o26" },
        { title: "DeepSeek V4 open weights: MIT licence", publisher: "andrew.ooo", date: "2026-08", url: "https://andrew.ooo/answers/deepseek-v4-open-weights-mit-license-august-2026/" },
        { title: "DeepSeek V4 ships 1M context, open weights", publisher: "WinBuzzer", date: "2026-04-27", url: "https://winbuzzer.com/2026/04/27/deepseek-v4-open-weights-launch-xcxwbn/" }
      ],
      tags: ["open-weights", "china", "mit"]
    },

    {
      updated: "2026-12-05",
      id: "alibaba", name: "Alibaba / Qwen", short: "Alibaba · Qwen", kind: "company",
      role: "Qwen model family; the most-downloaded open weights",
      stance: 86, trend: "open", trendNote: "Open at the top again with Qwen 3.8 and Qwen 4.",
      confidence: "strong", image: "assets/img/alibaba.jpg", mono: "Q",
      summary: "Alibaba's Qwen team is the most prolific open-weight publisher in the world: 27 open models in one 2026 count, including the 2.4T-parameter Qwen 3.8 Max released with weights in August 2026. It is also the defendant in Anthropic's loudest distillation complaint — which says something about how much closed labs fear open Chinese models.",
      actions: [
        { date: "2026-08-14", title: "Releases Qwen3.8-27B under Apache 2.0", detail: "A dense, native vision-language model that fits on a single consumer GPU and trades blows with much larger closed models.", src: [0] },
        { date: "2026-08-12", title: "Open-weights the Qwen 3.8 Max flagship", detail: "The 2.4T-parameter / 95B-active MoE is released under a custom Qwen licence — the first open Qwen-Max-class model.", src: [0, 1] },
        { date: "2026-06", title: "Accused of large-scale Claude distillation", detail: "Anthropic tells Congress that Alibaba's Qwen lab used ~25,000 fake accounts for 29 million Claude exchanges between April and June 2026. Alibaba disputes the framing.", src: [2] }
      ],
      reasons: [
        "Ships a full family of open weights across sizes and licence types.",
        "Releases flagship-class capability, not just small models.",
        "Its open models are the main competitive threat cited by closed US labs."
      ],
      caution: "Flagship Qwen releases use a custom licence rather than Apache 2.0, and the distillation accusation is contested.",
      sources: [
        { title: "Qwen 3.8: a 27B open model rivals closed flagships", publisher: "Intelligent Living", date: "2026-08-19", url: "https://www.intelligentliving.co/qwen-3-8-27b-open-model-rivals-gpt-5-6/" },
        { title: "Qwen 3.8 open weights released", publisher: "Techgenyz", date: "2026-08-14", url: "https://techgenyz.com/qwen-3-8-open-weights-release/" },
        { title: "Anthropic accuses Alibaba's Qwen of largest Claude distillation", publisher: "AI Weekly", date: "2026-06-24", url: "https://aiweekly.co/alerts/anthropic-accuses-alibabas-qwen-of-largest-claude-distillation" }
      ],
      tags: ["open-weights", "china", "qwen", "distillation"]
    },

    {
      updated: "2026-12-05",
      id: "moonshot", name: "Moonshot AI", short: "Moonshot · Kimi", kind: "company",
      role: "Kimi K3 — the largest open-weight release so far",
      stance: 90, trend: "open", trendNote: "Kimi K3 weights landed on schedule, July 2026.",
      confidence: "strong", image: "assets/img/moonshot.png", mono: "K",
      summary: "Moonshot promised Kimi K3 weights by 27 July 2026 and delivered: 2.8 trillion parameters, 1M context, a modified-MIT licence and Day-0 inference support. It is the single biggest open-weight release to date and the reason 'open models are behind' stopped being a safe assumption.",
      actions: [
        { date: "2026-07-27", title: "Publishes Kimi K3 weights", detail: "2.8T total / ~104B active parameters, native vision, 1M context, on Hugging Face under a Kimi licence that permits commercial use with attribution.", src: [0, 1] },
        { date: "2026-07-16", title: "Announces K3 at WAIC with an open-weights promise", detail: "API access first, full weights two weeks later — and the deadline was met.", src: [1] }
      ],
      reasons: [
        "Released the largest open-weight model ever shipped.",
        "Kept a public deadline for weights rather than quietly staying API-only.",
        "Its release triggered the US policy panic over Chinese open models."
      ],
      sources: [
        { title: "Kimi K3: specs, benchmarks, open weights", publisher: "Yotta Labs", date: "2026-07-23", url: "https://www.yottalabs.ai/post/kimi-k3-specs-benchmarks-how-to-access-2026" },
        { title: "Kimi K3 launches with 2.8T parameters, open weights July 27", publisher: "Crypto Briefing", date: "2026-07-16", url: "https://cryptobriefing.com/kimi-k3-open-weights-july-27/" }
      ],
      tags: ["open-weights", "china", "kimi"]
    },

    {
      updated: "2026-12-05",
      id: "zhipu", name: "Z.ai (Zhipu AI)", short: "Z.ai · GLM", kind: "company",
      role: "GLM family; coding-focused open weights",
      stance: 82, trend: "open", trendNote: "GLM 5.2 and 5.3 shipped MIT weights in 2026.",
      confidence: "strong", image: "assets/img/zhipu.png", mono: "GLM",
      summary: "Z.ai (the international brand of Zhipu AI) has made open weights its route into the coding market: GLM-5.2 shipped MIT-licensed in June 2026 and landed within about a point of a frontier flagship on agentic coding at a fraction of the price. It is one of the three Chinese families (with Qwen and Kimi) that define the open camp's capability ceiling.",
      actions: [
        { date: "2026-08-14", title: "Releases GLM-5.3", detail: "Continues the open-weight GLM line; 5.2 had already topped an open-weights leaderboard.", src: [0] },
        { date: "2026-06-16", title: "Ships GLM-5.2 weights under MIT", detail: "A 753B / 40B-active MoE with 1M context; the weights landed on 17 June, with strong agentic-coding benchmarks.", src: [1] }
      ],
      reasons: [
        "Releases flagship coding models under the permissive MIT licence.",
        "Competes on price and self-hosting against closed frontier APIs.",
        "Keeps a hosted API too, but the weights are the product."
      ],
      sources: [
        { title: "GLM-5.2 — benchmarks, specs, release", publisher: "AI Release Tracker", date: "2026-06-16", url: "https://aireleasetracker.com/model/zai/glm-5.2" },
        { title: "GLM-5.2: open weights, confirmed benchmarks", publisher: "AI Beat", date: "2026-06-18", url: "https://ai-beat.github.io/news/2026/06/glm-5-2-weights-delivered/" }
      ],
      tags: ["open-weights", "china", "glm", "mit"]
    },

    {
      updated: "2026-12-05",
      id: "hugging-face", name: "Hugging Face", short: "Hugging Face", kind: "company",
      role: "The open-model hub — now being acquired by Nvidia",
      stance: 60, trend: "open", trendNote: "Still the distribution layer; ownership adds a concentration question.",
      confidence: "strong", image: "assets/img/hugging-face.png", mono: "HF",
      summary: "Hugging Face is the place open weights actually live: model cards, datasets, inference tooling and the community that makes releases usable. It signed the 2026 open-weights letter. Its pending $12.93B acquisition by Nvidia makes it the open camp's most important piece of infrastructure — and raises the obvious question of what happens when the hub belongs to a chip vendor.",
      actions: [
        { date: "2026-09-03", title: "Nvidia agrees to acquire Hugging Face for $12.93B", detail: "The deal puts the open-model hub inside the company that sells the hardware for running open models.", src: [0] },
        { date: "2026-07-24", title: "Signs the open-weights letter at launch", detail: "One of 25 founding signatories, alongside Nvidia, Meta, Microsoft, Mozilla, Mistral and Y Combinator.", src: [1] }
      ],
      reasons: [
        "It is the neutral distribution layer for open weights.",
        "Publicly backed the 2026 pro-open-weights letter.",
        "Its business depends on open models being widely available — though its new owner has its own incentives."
      ],
      caution: "Acquisition pending at the time of writing; 'open hub owned by a hardware giant' is a live conflict-of-interest question.",
      sources: [
        { title: "State of Open Source AI 2026 (Nvidia–Hugging Face deal)", publisher: "Mozilla", date: "2026-09", url: "https://stateofopensource.ai/state-of-open-source-ai-v1-1.pdf" },
        { title: "Open-weights letter signatory coverage", publisher: "AI Stock Wire", date: "2026-07-25", url: "https://aistockwire.com/blog/openai-signs-open-weights-letter-anthropic-holdout-july-2026" }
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
      updated: "2026-12-05",
      id: "xai", name: "xAI / SpaceXAI", short: "xAI", kind: "company",
      role: "Grok; formerly open, now mostly closed",
      stance: 26, trend: "steady", trendNote: "Open-sourced older models, but the frontier stays closed.",
      confidence: "moderate", image: "assets/img/xai.png", mono: "xAI",
      summary: "xAI has the rhetoric of an open lab and the shipping record of a closed one. It published Grok-1 weights (Apache 2.0, 2024) and Grok 2.5 (a more restrictive licence, 2025), then kept Grok 4.x closed. Notably, it did not sign the July 2026 open-weights letter — while rival labs did.",
      actions: [
        { date: "2026-07-24", title: "Absent from the open-weights letter", detail: "xAI is not among the 25 founding signatories or the later additions, unlike Nvidia, Meta, Microsoft, OpenAI, Google and Amazon.", src: [0] },
        { date: "2026-07", title: "Open-sources its Grok Build coding agent", detail: "A tool release, not model weights; the Grok frontier models remain closed.", src: [1] },
        { date: "2025-08-23", title: "Releases Grok 2.5 weights", detail: "The 2024-era checkpoint is published under the Grok 2 Community Licence — open weights, but not a permissive open-source release.", src: [2] },
        { date: "2024-03-17", title: "Releases Grok-1 weights under Apache 2.0", detail: "A genuine permissive release that established xAI's open reputation.", src: [3] }
      ],
      reasons: [
        "Has released real weights before, including a permissive Apache 2.0 release.",
        "But the current flagship is closed and it stayed off the 2026 open-weights letter.",
        "Musk's open-source rhetoric outruns the product line's actual openness."
      ],
      caution: "Company renamed/restructured twice in 2026 (SpaceXAI, then SpaceXSI branding); model line naming is unsettled.",
      sources: [
        { title: "OpenAI signs open-weights letter; Anthropic and xAI hold out", publisher: "AI Stock Wire", date: "2026-07-25", url: "https://aistockwire.com/blog/openai-signs-open-weights-letter-anthropic-holdout-july-2026" },
        { title: "xAI and Grok history, 2023–2026", publisher: "Taskade", date: "2026-10-10", url: "https://www.taskade.com/blog/xai-grok-history" },
        { title: "Grok 2.5 open weights", publisher: "AI Release Tracker", date: "2025-08-23", url: "https://aireleasetracker.com/model/xai/grok-2.5" },
        { title: "Why Elon Musk's 'open-sourcing' Grok matters — and why it doesn't", publisher: "TechCrunch", date: "2024-03-18", url: "https://techcrunch.com/2024/03/18/why-elon-musks-ai-company-open-sourcing-grok-matters-and-why-it-doesnt/" }
      ],
      tags: ["mixed", "grok", "open-weights"]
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
      updated: "2026-12-07",
      id: "openai", name: "OpenAI", short: "OpenAI", kind: "company",
      role: "GPT frontier; 'Open' in name only",
      stance: -58, trend: "closed", trendNote: "Frontier stays gated; consumer access is tiered ever more tightly.",
      confidence: "strong", image: "assets/img/openai.jpg", mono: "OA",
      summary: "OpenAI's current position is defined less by its one open-weight release than by how it meters the frontier. GPT-5.x-era models are API- and subscription-only; free accounts are limited to a single smaller model; and OpenAI signed the 2026 open-weights letter only after being called out — while the White House AI czar accused it and Anthropic of lobbying to keep open rivals out. The 2025 gpt-oss release is real, but it is not the product that pays the bills.",
      actions: [
        { date: "2026-10-20", title: "In-house lobbying names safety frameworks, not open weights", detail: "OpenAI OpCo's third-quarter LD-2 lists federal AI safety and oversight frameworks, the Thune-Klobuchar discussion draft, the Secure Frontier AI Act, and frontier-model cybersecurity evaluations. It does not name open weights, distillation, or export controls. The second-quarter filing was broader: artificial intelligence, cloud, cybersecurity, copyright. An LD-2 names the subject. It does not record the ask, so the July allegation of a ban on open rivals stays an allegation.", src: [4] },
        { date: "2026-08-10", title: "Free ChatGPT tier limited to one model", detail: "As of August 2026, free accounts can use only GPT-5.6 Luna; Terra and Sol require a subscription or API payment. Access is tiered by model, not just by message count.", src: [0] },
        { date: "2026-07-25", title: "Signs the open-weights letter — a day late", detail: "OpenAI joins after the launch, following Altman's 'both open source and proprietary models' post; critics noted it was absent from the founding list.", src: [1] },
        { date: "2026-07-21", title: "Accused of lobbying against open rivals", detail: "White House AI czar David Sacks accuses OpenAI and Anthropic of pushing Washington to ban open-weight competitors like Meta's Llama — an allegation, not a confirmed policy.", src: [2] },
        { date: "2025-08-05", title: "Releases gpt-oss-120b and gpt-oss-20b", detail: "Its first open-weight LLMs since GPT-2, Apache 2.0 — but positioned as a complement to the closed hosted frontier, and there has been no newer open line since.", src: [3] }
      ],
      reasons: [
        "The current frontier (GPT-5/6 family) is closed, hosted and metered by token or subscription.",
        "Free/individual access is deliberately restricted to lower tiers while the powerful models sit behind paid plans.",
        "The one open-weight release is a 2025 side product, not a maintained frontier line.",
        "Its open-weights letter signature came under pressure, not as a founding commitment."
      ],
      caution: "OpenAI did release Apache-2.0 gpt-oss weights; the score reflects the current gated frontier, not the absence of any open model.",
      sources: [
        { title: "ChatGPT: what's free in 2026 and what isn't", publisher: "Engadget", date: "2026-08-12", url: "https://www.engadget.com/2234173/chatgpt-free-features-2026/" },
        { title: "OpenAI signs open-weights letter; Anthropic and xAI hold out", publisher: "AI Stock Wire", date: "2026-07-25", url: "https://aistockwire.com/blog/openai-signs-open-weights-letter-anthropic-holdout-july-2026" },
        { title: "Sacks accuses top AI labs of lobbying to ban open-source rivals", publisher: "Startup Fortune", date: "2026-07-21", url: "https://startupfortune.com/david-sacks-accuses-top-ai-labs-of-lobbying-to-ban-open-source-rivals/" },
        { title: "Introducing gpt-oss", publisher: "OpenAI", date: "2025-08-05", url: "https://openai.com/index/introducing-gpt-oss/" },
        { title: "LD-2, OpenAI OpCo, third quarter 2026", publisher: "LDA / US Senate", date: "2026-10-20", url: "https://lda.gov/filings/public/filing/81e83fa3-9a11-4cbd-be37-3032cb4696f4/print/" }
      ],
      tags: ["closed-frontier", "gpt-oss", "access-gating"]
    },

    {
      updated: "2026-12-08",
      id: "anthropic", name: "Anthropic", short: "Anthropic", kind: "company",
      role: "Claude; the intellectual home of 'test before release'",
      stance: -84, trend: "closed", trendNote: "Bars Claude from the math under widely used cryptography. Still no open-weight line.",
      confidence: "strong", image: "assets/img/anthropic.jpg", mono: "A",
      summary: "Anthropic is the closed camp's most coherent voice: no open-weight line, mandatory safety testing for every sufficiently capable model (open or closed), chip export controls, a crackdown on distillation, and more than $20M of corporate money behind a pro-regulation super PAC. On 8 December 2026 it prohibited using Claude to develop new ways to break widely used cryptography, or to solve the mathematical problems that security depends on. The safeguard may also block overlapping work in number theory and computational complexity, and it applies even to vetted cyber customers. It says it does not want to ban open weights — but the programme keeps deciding what people may do with the model.",
      actions: [
        { date: "2026-12-08", title: "Prohibits using Claude to break widely used cryptography, or to solve the math under it", detail: "The usage policy's new section, 'Do Not Develop Cryptographic Attacks,' forbids novel or improved methods to break widely used cryptography, including legacy schemes, and novel techniques for solving the mathematical problems that cryptography relies on. The written policy still allows teaching published work, implementing cryptography, designing new schemes, and unrelated math research. The safeguard Anthropic switched on the same day may block some of that anyway, including new cryptography design and overlapping number theory and computational complexity, and it applies to every customer, including the Cyber Verification Program.", src: [6, 7] },
        { date: "2026-10-20", title: "In-house lobbying names export controls, distillation and OVERWATCH", detail: "Anthropic's own third-quarter LD-2, and the second-quarter filing posted 20 July, list the AI OVERWATCH Act, the MATCH Act and the Chip Security Act under export controls and distillation, plus the BIS AI diffusion rule. An LD-2 names the subject. It does not say whether the ask was to tighten or loosen. The public position is still no ban on open weights, with chip controls and anti-distillation rules.", src: [4, 5] },
        { date: "2026-07-27", title: "Publishes its open-weights position: no ban, but testing for all", detail: "Amodei says open-weight models without dangerous capabilities are a public good, but calls for mandatory pre-release safety testing of every capable model, tighter chip controls and action against distillation.", src: [0] },
        { date: "2026-07-24", title: "The conspicuous holdout on the open-weights letter", detail: "Anthropic does not sign the Nvidia/Microsoft letter and declines to comment — the only major US frontier lab absent at launch.", src: [1] },
        { date: "2026-06", title: "Pushes a crackdown on Chinese distillation", detail: "Tells Congress that Alibaba's Qwen used ~25,000 fake accounts for 29 million Claude exchanges — part of its case for policy intervention against open rivals.", src: [2] },
        { date: "2026-02", title: "Anthropic puts $20M into the pro-regulation Public First network", detail: "Plus $1M personally from Amodei; the PAC backs candidates who want stronger AI guardrails and mandatory testing.", src: [3] }
      ],
      reasons: [
        "No current open-weight flagship; Claude is API/consumer-product only.",
        "Advocates mandatory testing and export controls that raise the cost of releasing models openly.",
        "Funds the pro-regulation political network and stayed off the 2026 open-weights letter.",
        "Its own safety alarms — including the 2026 'Mythos' cyber-capability disclosure — are used to justify pre-release review.",
        "December 2026: Claude may not be used to break widely used cryptography or to solve the math that security depends on. The live safeguard can also catch overlapping number theory and complexity research."
      ],
      caution: "Anthropic explicitly denies supporting an open-weights ban. The lobbying reports name OVERWATCH, distillation and export controls; they do not record whether the ask was to tighten or loosen. The 8 December policy is not a ban on all mathematics: the text still allows unrelated math research, teaching published work, and designing new cryptographic schemes. Anthropic says the safeguard may block some of that work by mistake. The score was already deep closed, and this action is recorded rather than used to push it further.",
      sources: [
        { title: "Our position on open-weights models", publisher: "Anthropic / Dario Amodei", date: "2026-07-27", url: "https://www.anthropic.com/news/position-open-weights-models" },
        { title: "OpenAI signs open-weights letter; Anthropic hasn't", publisher: "AI Stock Wire", date: "2026-07-25", url: "https://aistockwire.com/blog/openai-signs-open-weights-letter-anthropic-holdout-july-2026" },
        { title: "Anthropic accuses Alibaba's Qwen of largest Claude distillation", publisher: "AI Weekly", date: "2026-06-24", url: "https://aiweekly.co/alerts/anthropic-accuses-alibabas-qwen-of-largest-claude-distillation" },
        { title: "Anthropic gives $20 million to group pushing for AI regulations", publisher: "CNBC", date: "2026-02-12", url: "https://www.cnbc.com/2026/02/12/anthropic-gives-20-million-to-group-pushing-for-ai-regulations-.html" },
        { title: "LD-2, Anthropic in-house, third quarter 2026", publisher: "LDA / US Senate", date: "2026-10-20", url: "https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/" },
        { title: "LD-2, Anthropic in-house, second quarter 2026", publisher: "LDA / US Senate", date: "2026-07-20", url: "https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/" },
        { title: "Updates to our Usage Policy and cyber safeguards for cryptanalysis", publisher: "Anthropic", date: "2026-12-08", url: "https://claude.com/changelog/cyber-safeguards-cryptanalysis" },
        { title: "Usage Policy: Do Not Develop Cryptographic Attacks", publisher: "Anthropic", date: "2026-12-08", url: "https://www.anthropic.com/legal/aup" }
      ],
      tags: ["closed-frontier", "policy", "super-pac", "safety-testing"]
    },

    /* ---------------- PEOPLE ---------------- */

    {
      updated: "2026-12-05",
      id: "jensen-huang", name: "Jensen Huang", short: "Jensen Huang", kind: "person",
      role: "CEO, Nvidia",
      stance: 94, trend: "open", trendNote: "Made himself the open camp's most effective political operator in 2026.",
      confidence: "strong", image: "assets/img/jensen-huang.jpg", mono: "JH",
      summary: "Huang turned a hardware business into a political position: open weights mean more inference everywhere, which means more Nvidia chips. In 2026 he launched the open-weights letter with his first-ever X post, publicly defended Chinese open models, then was reinstated as CEO after Trump intervened on his behalf — an extraordinary concentration of the open camp's fortunes in one person.",
      actions: [
        { date: "2026-11-23", title: "Reinstated as CEO after Trump intervenes", detail: "Nvidia's board reverses his resignation after Trump says he 'convinced' the board; Huang says he is 'honored to return'. The episode ties the open camp's leading CEO directly to presidential power.", src: [0, 1] },
        { date: "2026-07-27", title: "'Attackers have frontier AI. Defenders need a frontier AI ecosystem'", detail: "Frames open weights as a security argument, not just a business one, on the Hugging Face incident and the Open Secure AI Alliance.", src: [2] },
        { date: "2026-07-24", title: "Uses his first X post to launch the open-weights letter", detail: "A 25-company letter grows to 133 signatories in three days; the ask is that Washington not restrict open weights before demonstrating risk.", src: [3] },
        { date: "2026-07-17", title: "Defends the right to run Chinese open models", detail: "'These Chinese models are excellent. Open-source models that are excellent should be used.'", src: [4] }
      ],
      reasons: [
        "Personally fronted the 2026 open-weights coalition rather than delegating it.",
        "Defends open Chinese models even when US policy is moving the other way.",
        "His company ships open Nemotron models and is buying the open-model hub.",
        "Trump's intervention on his behalf makes him a direct ally of the open camp in the White House."
      ],
      sources: [
        { title: "Jensen Huang reinstated as Nvidia CEO after Trump intervenes", publisher: "The Guardian", date: "2026-11-23", url: "https://www.theguardian.com/technology/2026/nov/23/jensen-huang-reinstated-as-nvidia-chief-executive" },
        { title: "Why Trump is defending former Nvidia CEO Jensen Huang", publisher: "CNN", date: "2026-11-17", url: "https://www.cnn.com/2026/11/17/politics/trump-nvidia-jensen-huang-china" },
        { title: "50 signed Nvidia's open-weights letter; Anthropic didn't", publisher: "Native First", date: "2026-08-13", url: "https://nativefirst.ai/blog/nvidia-open-weights-letter/" },
        { title: "Open-weights letter launch coverage", publisher: "The Register", date: "2026-07-24", url: "https://www.theregister.com/ai-and-ml/2026/07/24/tech-leaders-issue-letter-to-train-uncle-sam-about-value-of-open-weight-ai/5278533" },
        { title: "Huang defends Chinese AI", publisher: "TechSpot", date: "2026-07", url: "https://www.techspot.com/news/113210-nvidia-jensen-huang-defends-chinese-ai-open-source.html" }
      ],
      tags: ["open-weights", "nvidia", "policy", "trump"]
    },

    {
      updated: "2026-12-07",
      id: "mark-zuckerberg", name: "Mark Zuckerberg", short: "Mark Zuckerberg", kind: "person",
      role: "CEO, Meta",
      stance: 86, trend: "open", trendNote: "August manifesto, then Muse Spark Open in October. The custom licence does not block a person from running it.",
      confidence: "strong", image: "assets/img/mark-zuckerberg.jpg", mono: "MZ",
      summary: "Zuckerberg is the open camp's most explicit ideologue among the platform CEOs: his 2024 essay made open weights a strategy, and his August 2026 manifesto made concentrating AI in a few companies or governments the thing to fear. The company then shipped Muse Spark Open in October. He still runs a closed hosted line beside it, and the open flagship carries Meta's own licence rather than a permissive one.",
      actions: [
        { date: "2026-10-15", title: "Meta releases Muse Spark Open under his open-weights line", detail: "The 816B-parameter model he promised in August lands as downloadable weights, including a path to run it locally. The licence is Meta's, with limited commercial terms.", src: [3] },
        { date: "2026-08-10", title: "Warns that AI's biggest risk is one entity with too much control", detail: "Publishes the manifesto and opens Muse Glimmer under Apache 2.0, framing distributed access as the defence against concentrated AI power. The frontier Spark weights are promised, not shipped, that day.", src: [0, 4] },
        { date: "2024-07-23", title: "'Open Source AI is the Path Forward'", detail: "Argues open weights expand who can build and inspect AI, and that closed approaches make the ecosystem less safe over time.", src: [2] }
      ],
      reasons: [
        "Has made open weights a public doctrine, repeatedly, over years.",
        "The company shipped Muse Spark Open, a frontier-scale downloadable model, after he promised it.",
        "Explicitly names concentration of AI power as the risk to avoid.",
        "The open flagship carries Meta's own licence. Individuals can still download, inspect and run it, which is the part that counts."
      ],
      sources: [
        { title: "Zuckerberg outlines Meta's ambitions for AI", publisher: "AP", date: "2026-08-10", url: "https://apnews.com/article/meta-ai-mark-zuckerberg-artificial-intelligence-df8a4e7d7825470d09e8090367457c2c" },
        { title: "Zuckerberg manifesto pushes an open-source approach", publisher: "TechXplore", date: "2026-08-10", url: "https://techxplore.com/news/2026-08-zuckerberg-manifesto-source-approach-ai.html" },
        { title: "Open Source AI Is the Path Forward", publisher: "LWN.net", date: "2024-07-23", url: "https://lwn.net/Articles/982954/" },
        { title: "Introducing Muse Spark Open", publisher: "Meta AI Research", date: "2026-10-15", url: "https://research.meta.ai/blog/muse-spark-open" },
        { title: "Zuckerberg: AI's biggest risk is one entity with too much control", publisher: "Axios", date: "2026-08-10", url: "https://www.axios.com/2026/08/10/zuckerberg-ai-manifesto-meta" }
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
      updated: "2026-12-05",
      id: "yann-lecun", name: "Yann LeCun", short: "Yann LeCun", kind: "person",
      role: "Turing laureate; co-founder, AMI Labs",
      stance: 84, trend: "open", trendNote: "Left Meta but kept the open-source argument; now building a new lab.",
      confidence: "strong", image: "assets/img/yann-lecun.jpg", mono: "YL",
      summary: "LeCun has spent years arguing that open, distributed AI is both safer and more pluralistic than a handful of closed assistants. He left Meta in 2025 to co-found AMI Labs in Paris, raised over $1B, and continues to argue that restricting open research mainly slows the restrictor down.",
      actions: [
        { date: "2026-03-10", title: "Launches AMI Labs with ~$1.03B", detail: "A Paris-based lab for world models, co-founded with Pascale Fung, after leaving Meta — a bet on a different architecture and an open research culture.", src: [0] },
        { date: "2025-07-08", title: "Defends open-source AI against restriction", detail: "At AI for Good in Geneva: restricting open research to slow rivals is 'a bit like shooting yourself in the foot'. Open systems let users choose their own biases, like reading different news sources.", src: [1] },
        { date: "2025-05-31", title: "Calls for a shared, distributed open model", detail: "At the Paris AI Action Summit, describes training open platforms across distributed data centres so many countries contribute to a common model.", src: [2] }
      ],
      reasons: [
        "A consistent, decades-long public argument for open research and distributed AI.",
        "Frames concentration — not 'bad behaviour' — as the biggest danger of AI.",
        "Put his career where the argument is: left Meta to build a new lab."
      ],
      sources: [
        { title: "Yann LeCun's AMI Labs raises $1.03B to build world models", publisher: "TechCrunch", date: "2026-03-09", url: "https://techcrunch.com/2026/03/09/yann-lecuns-ami-labs-raises-1-03-billion-to-build-world-models/" },
        { title: "Meta's Yann LeCun defends open-source AI amid geopolitical tension", publisher: "Observer", date: "2025-07-08", url: "https://observer.com/2025/07/metas-yann-lecun-defends-open-source-a-i-amid-geopolitical-tension/" },
        { title: "LeCun: nations should contribute to a shared open-source AI model", publisher: "Business Insider", date: "2025-05-31", url: "https://www.businessinsider.com/meta-yann-lecun-shared-open-source-ai-model-2025-5" }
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
      updated: "2026-12-05",
      id: "elon-musk", name: "Elon Musk", short: "Elon Musk", kind: "person",
      role: "CEO, SpaceXAI (xAI); owner of X",
      stance: 30, trend: "steady", trendNote: "Open-source rhetoric, closed frontier product.",
      confidence: "moderate", image: "assets/img/elon-musk.jpg", mono: "EM",
      summary: "Musk is loud about open AI and even open-sourced Grok-1 under Apache 2.0 — but his current flagship Grok models are closed, and xAI did not sign the 2026 open-weights letter. He is an open-camp sympathiser whose shipping record has drifted the other way.",
      actions: [
        { date: "2026-07-24", title: "xAI stays off the open-weights letter", detail: "While Nvidia, Meta, Microsoft, OpenAI, Google and Amazon sign, xAI is absent.", src: [0] },
        { date: "2024-03-17", title: "Open-sources Grok-1", detail: "Releases the weights under Apache 2.0, positioning xAI against 'ClosedAI' — the moment that built his open-source reputation.", src: [1] }
      ],
      reasons: [
        "Has a real permissive open-weight release in Grok-1.",
        "Still uses 'open' as a brand argument against OpenAI.",
        "But the live flagship is closed and his company stayed off the 2026 letter."
      ],
      caution: "Personal statements are frequent and inconsistent; score follows xAI's releases.",
      sources: [
        { title: "OpenAI signs letter; Anthropic and xAI hold out", publisher: "AI Stock Wire", date: "2026-07-25", url: "https://aistockwire.com/blog/openai-signs-open-weights-letter-anthropic-holdout-july-2026" },
        { title: "Why Elon Musk's 'open-sourcing' Grok matters — and why it doesn't", publisher: "TechCrunch", date: "2024-03-18", url: "https://techcrunch.com/2024/03/18/why-elon-musks-ai-company-open-sourcing-grok-matters-and-why-it-doesnt/" }
      ],
      tags: ["mixed", "grok", "open-weights"]
    },

    {
      updated: "2026-12-05",
      id: "sam-altman", name: "Sam Altman", short: "Sam Altman", kind: "person",
      role: "CEO, OpenAI",
      stance: -55, trend: "closed", trendNote: "Pushes tiered access while keeping the frontier proprietary.",
      confidence: "strong", image: "assets/img/sam-altman.jpg", mono: "SA",
      summary: "Altman presents OpenAI as 'both open source and proprietary', but the company's actual policy is to keep the powerful models behind paid access tiers while releasing a single older open-weight line. His 2026 signature on the open-weights letter came after pressure, and the current product direction points the other way.",
      actions: [
        { date: "2026-08", title: "Oversees narrower free-tier model access", detail: "Under the August 2026 limits, free accounts only get GPT-5.6 Luna while the stronger models require payment — a clear 'gate the good model' posture.", src: [0] },
        { date: "2026-07-24", title: "'Both open source and proprietary models'", detail: "Posts support for the open-weights letter before OpenAI signs a day later; the phrasing keeps the closed frontier as the priority.", src: [1] },
        { date: "2025-08-05", title: "Presides over the gpt-oss release", detail: "OpenAI's first open-weight LLMs since GPT-2 ship under Apache 2.0 — a side channel, not the flagship.", src: [2] }
      ],
      reasons: [
        "The frontier he sells is closed and metered by subscription or token.",
        "Access tiers are the core product strategy, and they are getting tighter for individuals.",
        "His open-weights support is rhetorical and reactive rather than a maintained line."
      ],
      sources: [
        { title: "ChatGPT: what's free in 2026 and what isn't", publisher: "Engadget", date: "2026-08-12", url: "https://www.engadget.com/2234173/chatgpt-free-features-2026/" },
        { title: "OpenAI signs the open-weights letter a day late", publisher: "AI Stock Wire", date: "2026-07-25", url: "https://aistockwire.com/blog/openai-signs-open-weights-letter-anthropic-holdout-july-2026" },
        { title: "Introducing gpt-oss", publisher: "OpenAI", date: "2025-08-05", url: "https://openai.com/index/introducing-gpt-oss/" }
      ],
      tags: ["closed-frontier", "access-gating", "gpt-oss"]
    },

    {
      updated: "2026-12-05",
      id: "dario-amodei", name: "Dario Amodei", short: "Dario Amodei", kind: "person",
      role: "CEO, Anthropic",
      stance: -86, trend: "closed", trendNote: "Mandatory testing for all capable models; chip controls; no open flagship.",
      confidence: "strong", image: "assets/img/dario-amodei.jpg", mono: "DA",
      summary: "Amodei is the most articulate advocate of 'pace the frontier': keep the strongest models closed, test every capable model before release, control the chips, and stop rivals distilling your work. He insists he is not against open weights — but the policies he wants would make open releases slower, costlier and more conditional.",
      actions: [
        { date: "2026-07-27", title: "Publishes Anthropic's open-weights position", detail: "No ban on open weights, but mandatory safety testing for all sufficiently capable models, stronger chip controls and a crackdown on industrial-scale distillation.", src: [0] },
        { date: "2026-07", title: "Explains his fear of open models", detail: "Argues open weights are harder to monitor and cannot be withdrawn once released, and warns about biology's attacker-defender asymmetry.", src: [1] },
        { date: "2026-02", title: "Backs the pro-regulation Public First network", detail: "Anthropic pledges $20M and Amodei gives $1M personally to a PAC backing candidates who want stronger AI guardrails.", src: [2] }
      ],
      reasons: [
        "Anthropic's product line has no open-weight flagship.",
        "His policy programme (testing, chip controls, anti-distillation) raises barriers to open release.",
        "He funds the pro-regulation political network.",
        "He explicitly frames concentrated, carefully tested frontier development as the safer path."
      ],
      caution: "He has publicly denied wanting to ban open weights; the placement reflects the effect of his policy asks, not that claim.",
      sources: [
        { title: "Our position on open-weights models", publisher: "Anthropic", date: "2026-07-27", url: "https://www.anthropic.com/news/position-open-weights-models" },
        { title: "Anthropic's Amodei responds: doesn't oppose open-weight models, but fears Chinese AI", publisher: "TechCrunch", date: "2026-07-27", url: "https://techcrunch.com/2026/07/27/anthropics-dario-amodei-responds-doesnt-oppose-open-weight-models-but-fears-chinese-ai/" },
        { title: "Anthropic CEO gave $1M to AI safety super PAC", publisher: "The Hill", date: "2026-07-16", url: "https://thehill.com/policy/technology/5972753-anthropic-ceo-gave-1m-to-ai-safety-super-pac/" }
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
      updated: "2026-12-07",
      id: "geoffrey-hinton", name: "Geoffrey Hinton", short: "Geoffrey Hinton", kind: "person",
      role: "Turing laureate; 'godfather of AI'",
      stance: -54, trend: "closed", trendNote: "Wants outside inspectors inside frontier labs, looking at systems that have not shipped.",
      confidence: "strong", image: "assets/img/geoffrey-hinton.jpg", mono: "GH",
      summary: "Hinton left Google in 2023 to warn publicly about AI risk. In September 2026 he signed the AI Evaluator Forum letter asking frontier labs to embed independent evaluators, with access comparable to a senior employee, editorial control, and protection from retaliation, including on systems the lab has not released. Those inspectors watch what the lab ships, including systems the public does not have. That is a closed move. He has no statute and no training ban, so he sits short of the pause camp.",
      actions: [
        { date: "2026-09-18", title: "Signs the call for embedded independent evaluators", detail: "With Stuart Russell and more than 100 others, asks frontier companies to give outside evaluators access comparable to senior employees, and to let them publish. The letter says this complements public transparency. It does not ask the government to license or ban releases.", src: [0, 1] },
        { date: "2023-05-01", title: "Leaves Google to warn about AI risk", detail: "The most decorated living neural-network pioneer becomes a public voice for taking AI risk seriously, which later gets cited by people who want development slowed.", src: [2] }
      ],
      reasons: [
        "Since 2023 his public role has been warning that capability is getting ahead of control.",
        "The 2026 letter he signed puts outside inspectors inside frontier labs, with access to systems that have not been released.",
        "An inspector with that access is a check on shipping. The letter stops at access for the inspectors."
      ],
      caution: "An earlier pass on 7 Dec 2026 moved this from -62 to -40 by treating the letter as neutral inspection. The letter still does not create a government licence. The score treats the inspectors as a check on release.",
      sources: [
        { title: "Minimum Conditions for Embedding Evaluators", publisher: "AI Evaluator Forum", date: "2026-09-18", url: "https://aievaluatorforum.org/initiatives/embedded-evaluation-letter" },
        { title: "Anthropic and OpenAI need independent safety evaluators, experts say", publisher: "CNBC", date: "2026-09-18", url: "https://www.cnbc.com/2026/09/18/ai-safety-evaluators-anthropic-openai-models-security.html" },
        { title: "Geoffrey Hinton quits Google and warns over dangers of machine learning", publisher: "The Guardian", date: "2023-05-02", url: "https://www.theguardian.com/technology/2023/may/02/geoffrey-hinton-godfather-of-ai-quits-google-warns-dangers-of-machine-learning" }
      ],
      tags: ["ai-safety", "evaluation", "regulation"]
    },

    {
      updated: "2026-12-07",
      id: "stuart-russell", name: "Stuart Russell", short: "Stuart Russell", kind: "person",
      role: "UC Berkeley AI professor; author of 'Human Compatible'",
      stance: -50, trend: "closed", trendNote: "Signed the letter that puts outside inspectors inside frontier labs.",
      confidence: "moderate", image: "assets/img/stuart-russell.jpg", mono: "SR",
      summary: "Russell has spent years arguing that AI systems should be built to defer to humans. In September 2026 he signed the same letter as Hinton: independent evaluators inside frontier labs, with access like a senior employee and the power to publish, including on unreleased systems. Publishing an evaluation leaves the weights in the lab. The inspectors are a check on what the lab ships. He has no statute of his own, so he sits just short of Hinton.",
      actions: [
        { date: "2026-09-18", title: "Co-signs the embedded-evaluator letter", detail: "Joins Hinton and more than 100 others in setting minimum conditions for independent evaluators: independence, publication, and access comparable to senior employees. The letter does not propose a government licence for training or release.", src: [0, 1] }
      ],
      reasons: [
        "His research centres on provable human control over AI systems.",
        "The letter he signed in 2026 puts independent inspectors inside frontier labs, on systems the public does not have.",
        "That access is a check on release. The letter stops at access for the inspectors."
      ],
      caution: "An earlier pass treated this letter as neutral inspection and scored him -36. The letter still does not create a government licence. The score treats the inspectors as a check on release.",
      sources: [
        { title: "Minimum Conditions for Embedding Evaluators", publisher: "AI Evaluator Forum", date: "2026-09-18", url: "https://aievaluatorforum.org/initiatives/embedded-evaluation-letter" },
        { title: "Geoffrey Hinton, AI watchdogs press OpenAI and Anthropic on safety plan", publisher: "Business Insider", date: "2026-09-18", url: "https://www.businessinsider.com/geoffrey-hinton-ai-watchdogs-openai-anthropic-safety-2026-9" },
        { title: "Stuart J. Russell — biography and positions", publisher: "Wikipedia", date: "2026", url: "https://en.wikipedia.org/wiki/Stuart_J._Russell" }
      ],
      tags: ["ai-safety", "evaluation", "control"]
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
      updated: "2026-12-07",
      id: "donald-trump", name: "Donald Trump", short: "Donald Trump", kind: "politician", featured: true,
      role: "President of the United States",
      stance: 46, trend: "open", trendNote: "Exempted open weights from the voluntary review, then had Commerce pull a frontier model offline.",
      confidence: "strong", image: "assets/img/donald-trump.jpg", mono: "DT",
      summary: "Trump's standing AI policy leans open: the August 2026 framework leaves open-weight models out of the new federal review, and in November he intervened to put Jensen Huang back at Nvidia. That is not the whole record. On 12 June his Commerce Department ordered Anthropic to cut off Fable 5 and Mythos 5 for any foreign person, which took both models offline for everyone. Access to Fable 5 was restored at the end of June after Anthropic accepted ongoing government review. He is on the open side of the axis, and he has also used the state as the switch.",
      actions: [
        { date: "2026-11-23", title: "Intervenes to reinstate Jensen Huang", detail: "After Huang resigns, Trump says he 'convinced' Nvidia's board to bring him back: 'The country needs Jensen's leadership.' The open camp's leading CEO returns with presidential backing.", src: [0] },
        { date: "2026-09-29", title: "Hosts AI executives, including Huang and Brockman, at the White House", detail: "A public show of alignment between the administration and the AI industry.", src: [1] },
        { date: "2026-08-04", title: "Excludes open models from the federal AI review framework", detail: "The voluntary framework defines a 'covered frontier model' as closed-source with state-of-the-art capability and national-security risk — so open-weight models avoid the review.", src: [2] },
        { date: "2026-06-30", title: "Commerce lifts the Fable 5 cutoff", detail: "Secretary Lutnick tells Anthropic the export-control restriction on Fable 5 is lifted after the company agrees to keep working with the government on release protocols. Mythos 5 stays with a smaller set of organisations.", src: [4] },
        { date: "2026-06-12", title: "Commerce orders Fable 5 and Mythos 5 cut off", detail: "A Bureau of Industry and Security letter requires a licence before either model can go to any foreign person, anywhere, including inside the United States. Anthropic takes both models offline for every customer. Axios reported that the administration had first asked Anthropic to pause the release.", src: [5, 6] },
        { date: "2025-07", title: "Launches the 'America's AI Action Plan'", detail: "A light-touch, innovation-first agenda: boost adoption, build infrastructure, export American AI, and avoid precautionary regulation.", src: [3] }
      ],
      reasons: [
        "His 2026 framework gives open-weight models a lighter regulatory path than closed ones.",
        "He personally backed the return of the open camp's most prominent CEO.",
        "His Commerce Department also ordered a deployed frontier model taken offline, which is the state deciding who may use a model.",
        "Chip export controls remain administration policy. They are noted here and are not the whole score."
      ],
      sources: [
        { title: "Jensen Huang reinstated as Nvidia CEO after Trump intervenes", publisher: "The Guardian", date: "2026-11-23", url: "https://www.theguardian.com/technology/2026/nov/23/jensen-huang-reinstated-as-nvidia-chief-executive" },
        { title: "Trump and Huang at the White House AI meeting (photo/caption)", publisher: "AP", date: "2026-09-29", url: "https://apnews.com/article/trump-huang-nvidia-china-spies-affairs-e5ab261b27bf80d1562a345923bf6a59" },
        { title: "Trump AI framework excludes open models", publisher: "Axios", date: "2026-08-04", url: "https://www.axios.com/2026/08/04/trump-ai-framework-open-models" },
        { title: "America's AI Action Plan", publisher: "The White House", date: "2025-07", url: "https://www.whitehouse.gov/wp-content/uploads/2025/07/Americas-AI-Action-Plan.pdf" },
        { title: "U.S. lifts ban on Anthropic's Fable 5 AI model", publisher: "NBC News", date: "2026-06-30", url: "https://www.nbcnews.com/business/business-news/commerce-department-gives-green-light-anthropic-bring-back-fable-5-rcna352501" },
        { title: "Statement on the US government directive to suspend access to Fable 5 and Mythos 5", publisher: "Anthropic", date: "2026-06-12", url: "https://www.anthropic.com/news/fable-mythos-access" },
        { title: "Trump admin blocks foreign access to Anthropic's most powerful AI", publisher: "Axios", date: "2026-06-12", url: "https://www.axios.com/2026/06/12/anthropic-trump-mythos-fable-national-security" }
      ],
      tags: ["open-weights", "policy", "nvidia", "model-cutoff"]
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
      updated: "2026-12-07",
      id: "elizabeth-warren", name: "Elizabeth Warren", short: "Elizabeth Warren", kind: "politician", featured: true,
      role: "US Senator, Massachusetts; ranking member, Senate Banking",
      stance: -74, trend: "closed", trendNote: "Backs a pause, and weighed a criminal referral against Huang.",
      confidence: "strong", image: "assets/img/elizabeth-warren.jpg", mono: "EW",
      summary: "Warren has become the Senate's most explicit frontier-AI sceptic. She publicly backed a pause on advanced AI in September 2026, pressed the White House over its industry-designed voluntary oversight, co-wrote the AI OVERWATCH Act to cut China's access to advanced chips, and on 3 December 2026 accused Jensen Huang of lying to Congress. Her programme is brakes, disclosure and export control — not open weights.",
      actions: [
        { date: "2026-12-03", title: "Accuses Huang of lying to Congress", detail: "As ranking member of the Banking Committee, Warren aggressively questions Huang and says she is weighing a criminal referral after his testimony on chip diversion and his relationship with a Chinese businesswoman.", src: [0] },
        { date: "2026-11-09", title: "Pushes the AI OVERWATCH Act with Jim Banks", detail: "After Huang confirms the relationship, Warren and Banks call for the bill — included in the FY2027 NDAA — to cut off pathways for China to obtain advanced AI chips and close export-control loopholes.", src: [1] },
        { date: "2026-10-06", title: "Presses the White House on industry-shaped AI oversight", detail: "With Richard Blumenthal, demands communications between AI companies and the administration, calling the voluntary evaluation process inadequate and industry-designed.", src: [2] },
        { date: "2026-09-17", title: "Backs a pause on advanced AI", detail: "Publicly supports calls to pause frontier AI development, aligning with the safety camp's slowdown position.", src: [3] }
      ],
      reasons: [
        "Wants brakes on frontier development, the opposite of the open camp's 'ship and release' argument.",
        "Treats AI as a national-security asset whose chips must be kept from China.",
        "Her oversight agenda is disclosure and testing, not access to weights."
      ],
      caution: "The pause support is reported by a secondary outlet; her primary record is transparency and export-control legislation.",
      sources: [
        { title: "Jensen Huang testimony recap: Nvidia CEO's grilling marks beginning of Congress inquiry", publisher: "CNBC", date: "2026-12-03", url: "https://www.cnbc.com/2026/12/03/nvidia-ceo-jensen-huang-testimony-live-updates.html" },
        { title: "Sens. Banks, Warren statement on national security concerns surrounding NVIDIA", publisher: "US Senate", date: "2026-11-09", url: "https://www.banks.senate.gov/news/press-releases/sens-banks-warren-statement-on-national-security-concerns-surrounding-nvidia/" },
        { title: "Warren, Blumenthal push White House on AI industry influence on Trump policies", publisher: "US Senate", date: "2026-10-06", url: "https://www.warren.senate.gov/newsroom/press-releases/warren-blumenthal-push-white-house-on-ai-industry-influence-on-trump-policies/" },
        { title: "Elizabeth Warren backs advanced AI pause", publisher: "explainx.ai", date: "2026-09-17", url: "https://www.explainx.ai/blog/elizabeth-warren-backs-advanced-ai-pause-2026" }
      ],
      tags: ["regulation", "china-hawk", "pause"]
    },

    {
      updated: "2026-12-07",
      id: "jim-banks", name: "Jim Banks", short: "Jim Banks", kind: "politician", featured: false,
      role: "US Senator, Indiana; co-author of the AI OVERWATCH Act",
      stance: -60, trend: "closed", trendNote: "Asked for American open weights in August, then a chip cut aimed at China.",
      confidence: "strong", image: "assets/img/congress/B001299.jpg", mono: "JB",
      summary: "Banks is on both sides of the weights question and the later move is the closed one. On 14 August 2026 he asked the White House for incentives so American companies would ship open-weight models, and in the same letter asked to limit dependence on Chinese open-weight models and the American chips that train them. In April he and Warren introduced the AI OVERWATCH Act, now in the Senate's fiscal 2027 defense bill, to stop those chips from reaching China's military. On 9 November, after Jensen Huang confirmed the relationship at the centre of the Nvidia scandal, Banks said Congress should pass that bill. He has not sponsored a training pause.",
      actions: [
        { date: "2026-11-09", title: "With Warren, says Huang's relationship makes the chip cut urgent", detail: "Their joint statement says Huang's confirmation of a relationship with a suspected Chinese intelligence asset raises questions Nvidia must answer, and that Congress should pass the AI OVERWATCH Act in the defense bill to cut off pathways for China to obtain advanced chips.", src: [0] },
        { date: "2026-08-14", title: "Asks the White House to back American open-weight models", detail: "Reuters reports a Banks letter asking for incentives so U.S. companies develop open-weight models, and also to limit dependence on Chinese open-weight models and make it harder for those firms to use American semiconductors. He writes that America cannot afford to see Chinese open models proliferate and then be weaponized.", src: [1] },
        { date: "2026-04", title: "Introduces the AI OVERWATCH Act with Warren", detail: "The bill codifies restrictions on exports of the most advanced AI chips to foreign adversaries. It was included in the Senate's fiscal 2027 National Defense Authorization Act.", src: [0] }
      ],
      reasons: [
        "The August letter is a real ask for American open weights. That keeps him off the pause wing.",
        "The bill that followed is a compute cut aimed at China, which is where the leading open-weight models are currently trained.",
        "He tied that cut to Huang, the person the open camp organised behind."
      ],
      caution: "OVERWATCH is an export-control bill. The score is the later chip cut, pulled back because the August letter asks for U.S. open weights in the same breath as it tries to choke the Chinese ones.",
      sources: [
        { title: "Sens. Banks, Warren statement on national security concerns surrounding NVIDIA", publisher: "US Senate", date: "2026-11-09", url: "https://www.banks.senate.gov/news/press-releases/sens-banks-warren-statement-on-national-security-concerns-surrounding-nvidia/" },
        { title: "Republican senator urges Trump to back US open-weight AI models", publisher: "Reuters", date: "2026-08-14", url: "https://www.reuters.com/business/republican-senator-urges-trump-back-us-open-weight-ai-models-amid-industry-2026-08-14/" }
      ],
      tags: ["china-hawk", "export-controls", "huang"]
    },

    {
      updated: "2026-12-07",
      id: "tom-cotton", name: "Tom Cotton", short: "Tom Cotton", kind: "politician", featured: true,
      stance: -64, trend: "closed", trendNote: "Wants chip-tracking law, and calls Megaspeed a Chinese front.",
      confidence: "moderate", image: "assets/img/congress/C001095.jpg", mono: "TC",
      role: "US Senator, Arkansas; chair, Senate Intelligence",
      summary: "Cotton has treated Nvidia's most advanced chips like stealth fighters: not a commercial product China gets to buy. He told 60 Minutes that Megaspeed was a vehicle for Chinese military-linked companies to reach those chips, that Huang's affair was with the CEO of what he called a Chinese communist front company, and that he wrote a chip-tracking bill Nvidia has lobbied against. He also said Commerce's investigation under Howard Lutnick took too long and that the hearings are the opening of the matter, not the end.",
      actions: [
        { date: "2026-12-06", title: "Says Huang's affair was with the CEO of a Chinese front company", detail: "On 60 Minutes, Cotton says Huang did not have an affair with a neighbour. He had an affair with the CEO of a company Cotton calls a Chinese communist front, used to get Pentagon-designated Chinese military companies access to Nvidia's chips. He says Nvidia put Megaspeed on an internal do-not-sell list in summer 2025, and that his chip-tracking bill still has not passed because Nvidia lobbied against it.", src: [0] }
      ],
      reasons: [
        "He wants a legal tracking regime on the chips, which is a tighter gate on who can run the hardware.",
        "He aimed the argument at Huang personally, during the week the open camp's organiser was in front of Congress.",
        "A tracking bill is not a ban on releasing weights. The score stays short of the statutory-pause camp."
      ],
      caution: "The chip-tracking bill number is not in the 60 Minutes transcript. The score uses Cotton's own description of the bill and of Huang.",
      sources: [
        { title: "60 Minutes transcript: the lawmakers pressing Nvidia's Jensen Huang for answers", publisher: "CBS News", date: "2026-12-06", url: "https://www.cbsnews.com/news/the-lawmakers-pressing-nvidias-jensen-huang-for-answers-60-minutes-transcript/" }
      ],
      tags: ["china-hawk", "export-controls", "huang"]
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
      updated: "2026-12-07",
      id: "catherine-cortez-masto", name: "Catherine Cortez Masto", short: "Cortez Masto", kind: "politician", featured: false,
      role: "US Senator, Nevada",
      stance: -52, trend: "closed", trendNote: "Told the hearing she could not tell blindness from incompetence.",
      confidence: "moderate", image: "assets/img/congress/C001113.jpg", mono: "CC",
      summary: "Cortez Masto questioned Huang at the 3 December Banking hearing. 60 Minutes aired her line: \"I don't know honestly whether it is willful blindness or just plain incompetence.\" It is the same attack the House chairs made after the closed-door session, aimed at Huang's grasp of where the chips went.",
      actions: [
        { date: "2026-12-03", title: "Calls it willful blindness or incompetence", detail: "At the Senate Banking hearing, Cortez Masto tells Huang she does not know whether his account is willful blindness or plain incompetence. 60 Minutes broadcast the line.", src: [0] }
      ],
      reasons: [
        "The line rejects Huang's account of chip diversion.",
        "It is one sentence from the hearing, not a legislative program."
      ],
      caution: "A hearing line. No separate bill is cited here.",
      sources: [
        { title: "60 Minutes transcript: the lawmakers pressing Nvidia's Jensen Huang for answers", publisher: "CBS News", date: "2026-12-06", url: "https://www.cbsnews.com/news/the-lawmakers-pressing-nvidias-jensen-huang-for-answers-60-minutes-transcript/" }
      ],
      tags: ["china-hawk", "huang"]
    },

    {
      updated: "2026-12-07",
      id: "pete-ricketts", name: "Pete Ricketts", short: "Pete Ricketts", kind: "politician", featured: false,
      role: "US Senator, Nebraska",
      stance: -50, trend: "closed", trendNote: "Told Huang, in the hearing, that he did not believe him.",
      confidence: "moderate", image: "assets/img/congress/R000618.jpg", mono: "PR",
      summary: "Ricketts questioned Huang at the 3 December 2026 Senate Banking hearing. 60 Minutes aired the line: \"I don't believe a single word that you say.\" The placement is that sentence. It is an attack on Huang's credibility in the hearing about where the chips went, and it is not a bill.",
      actions: [
        { date: "2026-12-03", title: "Says he does not believe Huang", detail: "During the Banking hearing, Ricketts tells Huang: \"I don't believe a single word that you say.\" 60 Minutes broadcast the line on 6 December.", src: [0] }
      ],
      reasons: [
        "He used the export-control hearing to say Huang's testimony was not credible.",
        "There is no bill or pause proposal in the record used here."
      ],
      caution: "One broadcast line. Enough to place him. Not enough to put him with the members who wrote a bill.",
      sources: [
        { title: "60 Minutes transcript: the lawmakers pressing Nvidia's Jensen Huang for answers", publisher: "CBS News", date: "2026-12-06", url: "https://www.cbsnews.com/news/the-lawmakers-pressing-nvidias-jensen-huang-for-answers-60-minutes-transcript/" }
      ],
      tags: ["china-hawk", "huang"]
    },

    {
      updated: "2026-12-07",
      id: "john-kennedy", name: "John Kennedy", short: "John Kennedy", kind: "politician", featured: true,
      role: "US Senator, Louisiana",
      stance: -58, trend: "closed", trendNote: "Told Huang the Megaspeed relationship should have been a red flag, then asked if Elvis was alive.",
      confidence: "strong", image: "assets/img/congress/K000393.jpg", mono: "JK",
      summary: "Kennedy questioned Huang at the 3 December 2026 Banking hearing and did not buy the account. He laid out Alice Huang buying billions in Nvidia chips for data centers whose main customers were Chinese companies on the Pentagon's military list, asked why that raised no red flag, and when Huang said it did not, asked whether he thought Elvis was still alive. Fortune reports that a year earlier Kennedy skipped a closed-door Banking meeting with Huang because he did not consider him a credible source on selling chips to China. The target is Huang's judgment, and the stakes he named are those chips.",
      actions: [
        { date: "2026-12-03", title: "Asks Huang if he thinks Elvis is still alive", detail: "After Huang says the Megaspeed relationship raised no red flag, Kennedy asks if he thinks Elvis is still alive, and whether he thinks he can land on the sun at night. Kennedy's office posted the exchange the same day. He also asked whether Huang had given Alice Huang unsupervised access to his phone and computer.", src: [0, 1] }
      ],
      reasons: [
        "He has treated Huang as the wrong person to trust on which chips reach China.",
        "The hearing line is about chips ending up with Pentagon-listed Chinese military companies, which is the compute under the current open-weight labs.",
        "He has not filed a weight-licensing bill. The score is the hearing."
      ],
      caution: "The Elvis line is a jab. The placement is the chip argument underneath it.",
      sources: [
        { title: "Kennedy presses Nvidia CEO Jensen Huang on potential national security risks", publisher: "US Senate", date: "2026-12-03", url: "https://www.kennedy.senate.gov/2026/12/03/kennedy-presses-nvidia-ceo-jensen-huang-on-potential-national-security-risks-ive-seen-this-vampire-movie-before/" },
        { title: "Senators baffled by Jensen Huang's nonanswers on Alice Huang", publisher: "Fortune", date: "2026-12-03", url: "https://fortune.com/2026/12/03/jensen-huang-senate-hearing-kennedy-elvis-alice-huang-nvidia/" }
      ],
      tags: ["china-hawk", "huang", "export-controls"]
    },

    {
      updated: "2026-12-07",
      id: "andy-kim", name: "Andy Kim", short: "Andy Kim", kind: "politician", featured: false,
      role: "US Senator, New Jersey",
      stance: -60, trend: "closed", trendNote: "Pressed Huang on Chinese distillation of American models, using Anthropic's numbers.",
      confidence: "strong", image: "assets/img/congress/K000394.jpg", mono: "AK",
      summary: "Kim used his Banking hearing time on the open-weights fight itself. He asked Huang whether China is running industrial-scale distillation of American models, cited Anthropic's figure of 160 million Claude exchanges from 24,000 fraudulent accounts, and asked whether Nvidia chips were used by labs such as DeepSeek to do it. Huang said almost every model company distills, that he was not intimate with Anthropic's report, and that studying a competitor's product is not how he would frame it. Kim treated that as theft. CNBC reported two days later that the Washington drubbing has open-weight developers on edge, because the leading downloadable models are the Chinese ones trained on Nvidia chips.",
      actions: [
        { date: "2026-12-03", title: "Presses Huang on distillation, citing Anthropic", detail: "Kim asks if China is distilling American models at industrial scale. Huang says almost every lab does some distillation. Kim cites more than 160 million Claude exchanges from 24,000 fraudulent accounts and asks if that is good behavior. Huang says those questions are for Anthropic. Kim notes Huang has called this competition rather than theft, and asks whether Nvidia chips were used by Chinese models such as DeepSeek.", src: [0, 1] }
      ],
      reasons: [
        "Distillation is how several leading open-weight models got capable. Treating it as theft is a move against those releases.",
        "He brought Anthropic's account into the hearing and aimed it at the chips Huang sells.",
        "The coverage that followed described open-weight developers as the people now on edge."
      ],
      caution: "One hearing exchange. He is not a sponsor of the superintelligence ban.",
      sources: [
        { title: "Huang downplays Chinese AI copycat campaigns", publisher: "Fox News", date: "2026-12-03", url: "https://www.foxnews.com/live-news/jensen-huang-cryptography-ai-hearing-december-3" },
        { title: "Jensen Huang drubbing in Washington has open-source developers on edge", publisher: "CNBC", date: "2026-12-05", url: "https://www.cnbc.com/2026/12/05/jensen-huang-dc-hearings-china-open-weight-ai-models.html" }
      ],
      tags: ["distillation", "open-weights", "huang"]
    },

    {
      updated: "2026-12-07",
      id: "bernie-sanders", name: "Bernie Sanders", short: "Bernie Sanders", kind: "politician", featured: true,
      role: "US Senator, Vermont (I); author of the Ban Artificial Superintelligence Act",
      stance: -90, trend: "closed", trendNote: "A statutory ban and a mandatory pause, further closed than a lab that still ships through an API.",
      confidence: "strong", image: "assets/img/bernie-sanders.jpg", mono: "BS",
      summary: "Sanders is the furthest-left major elected voice on AI: with Rep. Greg Casar he introduced the Ban Artificial Superintelligence Act in September 2026, which would permanently ban superintelligent systems and pause advanced AI development until a new federal regulator has written safety rules. It carries a 20-year prison penalty and a corporate death penalty, and would push for international agreements to stop superintelligence anywhere. This is the pure slowdown camp.",
      actions: [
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
        { title: "Ban Artificial Superintelligence Act: what it bans", publisher: "explainx.ai", date: "2026-09-04", url: "https://www.explainx.ai/blog/bernie-sanders-ban-artificial-superintelligence-act-2026" }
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
      updated: "2026-12-17",
      id: "john-moolenaar", name: "John Moolenaar", short: "John Moolenaar", kind: "politician", featured: false,
      role: "US Representative, Michigan; chair, House Select Committee on China",
      stance: -68, trend: "closed", trendNote: "Original cosponsor of a bill that IDs you before you can download a covered model.",
      confidence: "strong", image: "assets/img/john-moolenaar.jpg", mono: "JM",
      summary: "On 9 December 2026 Moolenaar was the original cosponsor of H.R. 11301, the TRACE Act, with Josh Gottheimer. The bill requires a covered platform to collect a downloader's name, country, affiliation, and a verified email and phone number before that person may download a covered model. He said American platforms that distribute AI models have to know their customers, and that if they host a Chinese model they need to know who is using it. Congress.gov listed no other cosponsor. He also chaired the closed-door questioning of Jensen Huang on 1 December and afterwards called him naive about China, and he described Nvidia's 2020 Mellanox conditions as a secret agreement. Those chip rules were not imposed until October 2022. Anthropic employees gave his campaign $31,750. That is context, not the score.",
      actions: [
        { date: "2026-12-09", title: "Cosponsors the TRACE Act", detail: "H.R. 11301, introduced by Gottheimer with Moolenaar, tells Commerce to require a covered platform to collect identity information before a user may upload or download a covered model. A downloader must give a name, country, affiliation, and a verified email and phone number. Moolenaar says the platforms have to know their customers if they host a Chinese model. The bill names the problem as tools built by foreign adversaries. It is not a ban on American open weights, and it is not a training pause.", src: [6, 7] },
        { date: "2026-11", title: "Anthropic employees give $31,750", detail: "FEC-derived data: six people listing Anthropic as their employer gave $31,750 of their own money to Moolenaar's committee in the 2026 cycle. No AnthroPAC contribution is recorded.", src: [3] },
        { date: "2026-12-01", title: "Calls Huang 'naive' about China", detail: "After the marathon hearing, says 'the lack of preparation and understanding about the threat from the Chinese Communist Party was very clear today', and notes Huang was more receptive to stronger export restrictions.", src: [0, 1] },
        { date: "2026-12-03", title: "Calls the 2020 Mellanox conditions a secret agreement", detail: "Tells reporters Nvidia agreed not to move critical technology to the United States to secure China's approval of the 2020 Mellanox deal. Outlets then ran that as a secret pact to dodge US export controls. The advanced-chip rules were imposed on 7 October 2022, two years later.", src: [4, 5] },
        { date: "2026-12-01", title: "Questions Huang for the China Select Committee", detail: "One of four members — with Mast, Meeks and Khanna — pressing Huang on chip diversion and national-security exposure in a closed-door interview.", src: [2] }
      ],
      reasons: [
        "He led the closed-door questioning of Huang, the open camp's main public organiser.",
        "He supplied the 'secret agreement' framing that coverage then stretched into an export-control evasion story. The advanced-chip rules date from October 2022.",
        "Keeping those chips out of China is a cut to the compute behind the strongest current open-weight labs.",
        "Anthropic employees gave his campaign $31,750. Recorded, and not the basis of the score.",
        "The TRACE Act is a registration wall in front of a download of a covered model. That is who can obtain the weights, which is this axis."
      ],
      caution: "TRACE does not ban American open weights and does not pause training. Commerce sets the size line, and the sponsors describe the target as models built by foreign adversaries, China included. One original cosponsor is not a crowd.",
      sources: [
        { title: "'Willful blindness': House members rip Jensen Huang following marathon hearing", publisher: "Politico", date: "2026-12-01", url: "https://www.politico.com/news/2026/12/01/willful-blindness-house-members-rip-jensen-huang-following-marathon-hearing-01188242" },
        { title: "Nvidia CEO was 'willfully blind' on chips and national security, GOP rep says", publisher: "CNBC", date: "2026-12-01", url: "https://www.cnbc.com/2026/12/01/jensen-huang-had-willful-blindness-on-chips-and-national-security-gop-rep-says-after-nvidia-ceo-testimony.html" },
        { title: "Huang's closed-door testimony stretched beyond 11 hours", publisher: "NBC News", date: "2026-12-02", url: "https://www.nbcnews.com/business/corporations/nvidia-jensen-huang-congressional-testimony-rcna612061" },
        { title: "Anthropic's political money and its network in Congress (FEC-derived)", publisher: "GitHub — kevinnbass", date: "2026-11", url: "https://github.com/kevinnbass/anthropic-political-money-and-network" },
        { title: "Nvidia agreed to keep key tech outside the US to secure China's approval of the Mellanox deal, lawmaker says", publisher: "Reuters", date: "2026-12-03", url: "https://www.investing.com/news/stock-market-news/nvidia-agreed-to-keep-key-tech-outside-us-to-secure-chinas-approval-of-mellanox-deal-lawmaker-says-5063373" },
        { title: "Commerce implements new export controls on advanced computing and semiconductor manufacturing items to the PRC", publisher: "Bureau of Industry and Security", date: "2022-10-07", url: "https://www.bis.gov/press-release/commerce-implements-new-export-controls-advanced-computing-semiconductor-manufacturing-items-peoples" },
        { title: "H.R. 11301, TRACE Act, as introduced", publisher: "Congress.gov", date: "2026-12-09", url: "https://www.congress.gov/bill/119th-congress/house-bill/11301/text" },
        { title: "Gottheimer, Moolenaar introduce the TRACE Act", publisher: "Office of Rep. Josh Gottheimer", date: "2026-12-09", url: "https://gottheimer.house.gov/posts/release-gottheimer-moolenaar-introduce-bipartisan-legislation-to-stop-cybercriminals-from-using-open-source-ai-hacking-tools" }
      ],
      tags: ["china-hawk", "export-controls", "huang", "trace-act"]
    },

    {
      updated: "2026-12-07",
      id: "brian-mast", name: "Brian Mast", short: "Brian Mast", kind: "politician", featured: false,
      role: "US Representative, Florida; chair, House Foreign Affairs",
      stance: -52, trend: "closed", trendNote: "Used the China hearing to go after Huang. His small-government record still pulls the other way.",
      confidence: "moderate", image: "assets/img/brian-mast.jpg", mono: "BM",
      summary: "Mast chairs Foreign Affairs and co-led the 1 December 2026 interrogation of Jensen Huang, afterwards saying Nvidia had shown 'willful blindness' about Chinese penetration. That hearing is an attempt to take down the executive the open-weight camp organised behind, and the export tightening he wants would cut compute to the Chinese labs shipping the strongest open models. He is otherwise a small-government conservative with no bill to licence weights. His campaign collected $54,000 from Anthropic employees and $2,500 from Anthropic's PAC. The money is context.",
      actions: [
        { date: "2026-11", title: "Anthropic's network gives $56,500", detail: "FEC-derived data: seven people listing Anthropic as their employer gave $54,000 of their own money, and AnthroPAC contributed $2,500 to Mast's committee in the 2026 cycle.", src: [3] },
        { date: "2026-12-01", title: "Says Huang showed 'willful blindness'", detail: "After the hearing, Mast and Moolenaar say Huang was notably more supportive of stronger export restrictions, and criticise his grasp of the Chinese threat.", src: [0, 1] },
        { date: "2026-12-01", title: "Questions Huang on China ties", detail: "Takes part in the closed-door Foreign Affairs and China Select Committee interview that stretched past 11 hours.", src: [2] }
      ],
      reasons: [
        "He helped run the hearing aimed at Huang, the open camp's main public organiser.",
        "Tighter chip controls would land on the labs that currently release the leading open weights.",
        "His small-government record pulls the other way, which is why he is not with the statutory-pause camp.",
        "Anthropic-linked money reached his committee. It is recorded and is not the score."
      ],
      caution: "No weight-licensing bill. The score is the hearing and the compute cut.",
      sources: [
        { title: "'Willful blindness': House members rip Jensen Huang following marathon hearing", publisher: "Politico", date: "2026-12-01", url: "https://www.politico.com/news/2026/12/01/willful-blindness-house-members-rip-jensen-huang-following-marathon-hearing-01188242" },
        { title: "Nvidia CEO was 'willfully blind' on chips and national security, GOP rep says", publisher: "CNBC", date: "2026-12-01", url: "https://www.cnbc.com/2026/12/01/jensen-huang-had-willful-blindness-on-chips-and-national-security-gop-rep-says-after-nvidia-ceo-testimony.html" },
        { title: "AnthroPAC — contributions to candidates (FEC records)", publisher: "Transformer", date: "2026-12-05", url: "https://elections.transformernews.ai/pacs/C00946111" },
        { title: "Anthropic's political money and its network in Congress (FEC-derived)", publisher: "GitHub — kevinnbass", date: "2026-11", url: "https://github.com/kevinnbass/anthropic-political-money-and-network" }
      ],
      tags: ["china-hawk", "export-controls", "anthro-pac"]
    },

    {
      updated: "2026-12-07",
      id: "gregory-meeks", name: "Gregory Meeks", short: "Gregory Meeks", kind: "politician", featured: false,
      role: "US Representative, New York; ranking member, House Foreign Affairs",
      stance: -54, trend: "closed", trendNote: "Questioned Huang in the hearing aimed at the open camp's organiser.",
      confidence: "moderate", image: "assets/img/gregory-meeks.jpg", mono: "GM",
      summary: "Meeks is the senior Democrat on Foreign Affairs and one of the four members who questioned Jensen Huang on 1 December 2026. He raised Huang's security clearance and said the answers were incomplete. Sitting on that side of the table is a direct move against the person the open-weight camp is rallying behind, and the chip tightening that hearing was built to justify would cut compute to the labs shipping the strongest open models. He also collected $53,000 from Anthropic employees and $2,500 from AnthroPAC. The money is context, not the verdict.",
      actions: [
        { date: "2026-12-01", title: "Questions Huang on his security clearance", detail: "As ranking member, presses Huang on his clearance and the Chinese businesswoman at the centre of the story; afterwards says his answers were incomplete.", src: [0, 1] },
        { date: "2026", title: "Takes $55,500 from Anthropic's network", detail: "FEC-derived data: seven people listing Anthropic as their employer gave $53,000 of their own money, and AnthroPAC contributed $2,500 to Meeks's committee in the 2026 cycle.", src: [2, 3] }
      ],
      reasons: [
        "He took part in the hearing aimed at Huang.",
        "The chip policy that hearing pressed for would starve the current leading open-weight labs of compute.",
        "Anthropic employees gave $53,000 and its PAC $2,500. Recorded, and not the basis of the score."
      ],
      caution: "No weight-licensing bill of his own. The score is the hearing and the compute cut, not the donation.",
      sources: [
        { title: "Huang's closed-door testimony stretched beyond 11 hours", publisher: "NBC News", date: "2026-12-02", url: "https://www.nbcnews.com/business/corporations/nvidia-jensen-huang-congressional-testimony-rcna612061" },
        { title: "Jensen Huang testimony recap", publisher: "CNBC", date: "2026-12-03", url: "https://www.cnbc.com/2026/12/03/nvidia-ceo-jensen-huang-testimony-live-updates.html" },
        { title: "AnthroPAC — contributions to candidates (FEC records)", publisher: "Transformer", date: "2026-12-05", url: "https://elections.transformernews.ai/pacs/C00946111" },
        { title: "Anthropic's political money and its network in Congress (FEC-derived)", publisher: "GitHub — kevinnbass", date: "2026-11", url: "https://github.com/kevinnbass/anthropic-political-money-and-network" },
        { title: "'Willful blindness': House members rip Jensen Huang", publisher: "Politico", date: "2026-12-01", url: "https://www.politico.com/news/2026/12/01/willful-blindness-house-members-rip-jensen-huang-following-marathon-hearing-01188242" }
      ],
      tags: ["china-hawk", "export-controls", "anthro-pac"]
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
      updated: "2026-12-17",
      id: "gavin-newsom", name: "Gavin Newsom", short: "Gavin Newsom", kind: "politician", featured: true,
      role: "Governor of California",
      stance: -62, trend: "closed", trendNote: "Ordered the state to prepare an emergency shutoff and a cap on recursive self-improvement.",
      confidence: "strong", image: "assets/img/gavin-newsom.jpg", mono: "GN",
      summary: "On 11 December 2026 Newsom signed Executive Order N-16-26. It tells state agencies to draft the metrics that would inform a cap on recursive self-improvement, and to write guidance for risk-containment protocols that shut a model down in an emergency. He said California is not going to sit back and let the technology outpace the state's ability to protect people. The order prepares those powers. It does not itself suspend training or block a download. In September 2025 he signed SB 53, a disclosure and incident-reporting law for the largest developers. The December order is why he sits further closed than that transparency law, and short of the legislators who wrote the shutoff and the compute cap into bills.",
      actions: [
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
        { title: "Executive Order N-16-26", publisher: "Office of the Governor of California", date: "2026-12-11", url: "https://www.gov.ca.gov/wp-content/uploads/2026/12/N-16-26-AI-Implementation.FINAL-SIGNED.pdf" }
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
      updated: "2026-12-07",
      id: "allen-ai", name: "Allen Institute for AI", short: "Ai2", kind: "org",
      role: "Olmo; weights, data, code and checkpoints",
      stance: 94, trend: "open", trendNote: "Olmo 3 ships the whole pipeline, not just the final weights.",
      confidence: "strong", image: "assets/img/allen-ai.png", mono: "AI2",
      summary: "Ai2 is the clearest full-stack open lab on the chart. Olmo 3, released in November 2025 and updated as Olmo 3.1, ships Apache-2.0 weights plus the training data, the training code, and checkpoints from each stage of the run. Anyone can see what the model was trained on, reproduce the run, and fork it in the middle. That is a stricter kind of openness than a flagship weight dump under a custom licence. The models are 7B and 32B, not frontier-scale. On this axis, scale is not the question. Inspectability is.",
      actions: [
        { date: "2025-12-12", title: "Releases Olmo 3.1", detail: "Two new 32B checkpoints, Think and Instruct, on the same open terms as Olmo 3: weights, data, code and intermediate checkpoints.", src: [0] },
        { date: "2025-11-20", title: "Releases Olmo 3", detail: "7B and 32B models under Apache 2.0. Pretraining data is Dolma 3. Training code is public in OLMo-core. The release includes base, mid-training, long-context and post-training checkpoints rather than only the final model.", src: [0, 1] }
      ],
      reasons: [
        "Weights, data, code and stage checkpoints are all public. That is the open-source standard, not only open weights.",
        "The licence is Apache 2.0, with a responsible-use guideline rather than a revenue gate.",
        "The models are far smaller than Kimi K3 or Muse Spark Open. The score is for what they let the public inspect, not for benchmark rank."
      ],
      caution: "An earlier EleutherAI entry on this chart credited Eleuther with OLMo 3. Olmo is Ai2's model family. Eleuther's line is GPT-Neo, GPT-J and Pythia.",
      sources: [
        { title: "Olmo 3: charting a path through the model flow", publisher: "Allen Institute for AI", date: "2025-11-20", url: "https://allenai.org/blog/olmo3" },
        { title: "Olmo 3.1 32B Instruct model card", publisher: "Hugging Face", date: "2025-12", url: "https://huggingface.co/allenai/Olmo-3.1-32B-Instruct" }
      ],
      tags: ["open-source", "olmo", "apache", "reproducible"]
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
      updated: "2026-12-05",
      id: "mozilla", name: "Mozilla", short: "Mozilla", kind: "org",
      role: "Nonprofit; publishes the State of Open Source AI report",
      stance: 68, trend: "open", trendNote: "Building an anti-concentration 'rebel alliance' for open AI.",
      confidence: "strong", image: "assets/img/mozilla.png", mono: "M",
      summary: "Mozilla's 2026 State of Open Source AI report is an explicit anti-concentration manifesto: local models for minority languages, offline models for farmers, publicly trained national models. It signed the open-weights letter and is organising an industry coalition against the incumbent labs' control of the stack.",
      actions: [
        { date: "2026-09", title: "Publishes State of Open Source AI 2026", detail: "Documents open-model adoption and the risks of the open stack being acquired by incumbents — including Nvidia's Hugging Face deal.", src: [0] },
        { date: "2026-07-13", title: "Organises a 'rebel alliance' for open-source AI", detail: "Frames its advocacy as an anti-concentration agenda against the few companies that control frontier AI.", src: [1] },
        { date: "2026-07-24", title: "Signs the open-weights letter at launch", detail: "One of the 25 founding signatories.", src: [2] }
      ],
      reasons: [
        "A nonprofit with a long record of defending open standards.",
        "Its 2026 work explicitly targets AI power concentration.",
        "Publicly committed to the open-weights coalition."
      ],
      sources: [
        { title: "State of Open Source AI 2026", publisher: "Mozilla", date: "2026-09", url: "https://stateofopensource.ai/state-of-open-source-ai-v1-1.pdf" },
        { title: "Mozilla wants to build a 'rebel alliance' for open-source AI", publisher: "TIME", date: "2026-07-13", url: "https://time.com/article/2026/07/13/open-source-ai-mozilla-rebel-alliance/" },
        { title: "Open-weights letter coverage", publisher: "The Register", date: "2026-07-24", url: "https://www.theregister.com/ai-and-ml/2026/07/24/tech-leaders-issue-letter-to-train-uncle-sam-about-value-of-open-weight-ai/5278533" }
      ],
      tags: ["open-weights", "non-profit", "anti-concentration"]
    },

    {
      updated: "2026-12-05",
      id: "ycombinator", name: "Y Combinator", short: "Y Combinator", kind: "org",
      role: "Startup accelerator",
      stance: 66, trend: "open", trendNote: "Backs open models as the startup counter-position.",
      confidence: "moderate", image: "assets/img/ycombinator.png", mono: "YC",
      summary: "YC signed the 2026 open-weights letter at launch and amplified it across its founder network. Its interest is structural: startups build on downloadable models to avoid paying a closed lab's margin, so open weights are the venture ecosystem's route around the incumbents.",
      actions: [
        { date: "2026-07-24", title: "Signs and amplifies the open-weights letter", detail: "One of the 25 founding signatories; reposts the letter to its founder audience.", src: [0] }
      ],
      reasons: [
        "Open weights lower the cost of building startups on top of AI.",
        "A founding signatory of the 2026 letter.",
        "No proprietary model to defend — but also no model of its own, so the position is indirect."
      ],
      sources: [
        { title: "Open-weights letter signatory coverage", publisher: "The Register", date: "2026-07-24", url: "https://www.theregister.com/ai-and-ml/2026/07/24/tech-leaders-issue-letter-to-train-uncle-sam-about-value-of-open-weight-ai/5278533" },
        { title: "Open Weights and American AI Leadership — signatory list", publisher: "FourWeekMBA", date: "2026-07-25", url: "https://fourweekmba.com/ai-openai-open-weights-coalition-letter-signed/" }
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
      updated: "2026-12-07",
      id: "josh-hawley", name: "Josh Hawley", short: "Josh Hawley", kind: "politician", featured: true,
      role: "US Senator, Missouri",
      stance: -76, trend: "closed", trendNote: "His bill blocks deployment, including an open-source release, until a federal evaluation.",
      confidence: "strong", image: "assets/img/congress/H001089.jpg", mono: "JH",
      summary: "On 29 September 2025 Hawley and Richard Blumenthal introduced the Artificial Intelligence Risk Evaluation Act. It would stand up an evaluation program at the Department of Energy and prohibit deployment of an advanced system until the developer had complied. The bill's own definition of deploy includes releasing an open-source system outside the developer's custody. That is a pre-release gate aimed at weights, not only at a hosted chatbot.",
      actions: [
        { date: "2025-09-29", title: "Introduces a pre-deployment evaluation bill that covers open-source release", detail: "With Blumenthal, Hawley files S. 2938. Developers of advanced systems would have to give the Energy Department information on request, and could not deploy until they had complied. Deploy is defined to include selling access and releasing an open-source system. The Secretary would report annually on what federal oversight should look like.", src: [0, 1] }
      ],
      reasons: [
        "The gate is mandatory and it attaches before release.",
        "Open-source publication is named in the definition of deployment, so the bill is about weights, not only APIs.",
        "He has not written a training-pause statute. The score stays short of a ban on building the model at all."
      ],
      sources: [
        { title: "Hawley, Blumenthal introduce bipartisan AI evaluation legislation", publisher: "US Senate", date: "2025-09-29", url: "https://www.hawley.senate.gov/hawley-blumenthal-introduce-bipartisan-ai-evaluation-legislation-to-put-americans-first/" },
        { title: "S. 2938, Artificial Intelligence Risk Evaluation Act", publisher: "Congress.gov", date: "2025-09-29", url: "https://www.govinfo.gov/content/pkg/BILLS-119s2938is/pdf/BILLS-119s2938is.pdf" }
      ],
      tags: ["pre-deployment", "open-weights", "regulation"]
    },

    {
      updated: "2026-12-07",
      id: "richard-blumenthal", name: "Richard Blumenthal", short: "Richard Blumenthal", kind: "politician", featured: true,
      role: "US Senator, Connecticut",
      stance: -72, trend: "closed", trendNote: "Cosponsored the bill that withholds deployment until a federal evaluation.",
      confidence: "strong", image: "assets/img/congress/B001277.jpg", mono: "RB",
      summary: "Blumenthal is the Democratic cosponsor of Hawley's 29 September 2025 evaluation bill. His own statement says companies have rushed unsafe products to market and that a federal entity should scrutinize advanced models before the public has to live with them. The bill text he signed treats an open-source release as deployment and blocks that deployment until the developer has complied with the Energy Department program.",
      actions: [
        { date: "2025-09-29", title: "Cosponsors a pre-deployment gate that includes open-source release", detail: "Blumenthal joins S. 2938. He says a federal entity should scrutinize models for threats to infrastructure, labor markets and civil liberties, and that the public should get the information before relying on the products. The bill prohibits deployment, defined to include an open-source release, until program requirements are met.", src: [0, 1] }
      ],
      reasons: [
        "He put his name on a bill that withholds release, including open-source release, until a federal office is satisfied.",
        "Hawley is the lead sponsor. Blumenthal's score sits just beside his, not past it."
      ],
      sources: [
        { title: "Hawley, Blumenthal introduce bipartisan AI evaluation legislation", publisher: "US Senate", date: "2025-09-29", url: "https://www.hawley.senate.gov/hawley-blumenthal-introduce-bipartisan-ai-evaluation-legislation-to-put-americans-first/" },
        { title: "S. 2938, Artificial Intelligence Risk Evaluation Act", publisher: "Congress.gov", date: "2025-09-29", url: "https://www.govinfo.gov/content/pkg/BILLS-119s2938is/pdf/BILLS-119s2938is.pdf" }
      ],
      tags: ["pre-deployment", "open-weights", "regulation"]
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
      updated: "2026-12-07",
      id: "david-mccormick", name: "David McCormick", short: "David McCormick", kind: "politician", featured: false,
      role: "US Senator, Pennsylvania",
      stance: -34, trend: "closed", trendNote: "Wants OVERWATCH and the chip-security bills. Says politicians should not pick Nvidia's CEO.",
      confidence: "moderate", image: "assets/img/congress/M001243.jpg", mono: "DM",
      summary: "On 3 December 2026 McCormick told colleagues to pass his Remote Access Security Act, Jim Banks's AI OVERWATCH Act, Tom Cotton's Chip Security Act, and Pete Ricketts's MATCH Act, so adversaries cannot reach the most advanced chips through a back door. Four days later he said the choice of who leads Nvidia belongs to the board, not to politicians, and that his focus is whether export rules were broken. The score follows the bills he is trying to pass. The CEO line keeps him well short of the members who want Huang removed.",
      actions: [
        { date: "2026-12-07", title: "Says politicians should not pick Nvidia's CEO", detail: "McCormick says he respects the president's calculations, but the decision on who leads Nvidia is for its board, not for politicians. His stated focus is answers on export controls.", src: [1] },
        { date: "2026-12-03", title: "Asks the Senate to pass OVERWATCH and three other chip bills", detail: "He lists the Remote Access Security Act, the AI OVERWATCH Act, the Chip Security Act, and the MATCH Act as the package Congress should pass so adversaries cannot get the most advanced chips through a back door.", src: [0] }
      ],
      reasons: [
        "Publicly urging the AI OVERWATCH Act is a closed move. That bill is already the operative closed step for its sponsor.",
        "He is not asking politicians to remove Huang. That keeps the score in the mild closed band."
      ],
      caution: "The posts are about chips and who may be CEO. They are not a ban on American open weights.",
      sources: [
        { title: "Pass OVERWATCH, the Chip Security Act, and MATCH", publisher: "X / @SenMcCormickPA", date: "2026-12-03", url: "https://x.com/SenMcCormickPA/status/2128324022819577880" },
        { title: "Who leads Nvidia is for the board", publisher: "X / @SenMcCormickPA", date: "2026-12-07", url: "https://x.com/SenMcCormickPA/status/2129990207974133881" }
      ],
      tags: ["export-controls", "overwatch", "nvidia"]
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
      updated: "2026-12-07",
      id: "hakeem-jeffries", name: "Hakeem Jeffries", short: "Hakeem Jeffries", kind: "politician", featured: true,
      role: "US Representative, New York; House Democratic leader",
      stance: -50, trend: "closed", trendNote: "Calls Nvidia's decision to bring Huang back egregious.",
      confidence: "moderate", image: "assets/img/congress/J000294.jpg", mono: "HJ",
      summary: "On 23 November 2026 Jeffries posted that Nvidia's decision to reinstate Jensen Huang as CEO was egregious, and linked a longer statement. The post itself is the part scored: the House Democratic leader opposed Huang's return. The linked statement is not quoted here because the post does not contain it.",
      actions: [
        { date: "2026-11-23", title: "Calls Huang's reinstatement egregious", detail: "Jeffries labels Nvidia's decision to bring Huang back as CEO egregious and points to his statement.", src: [0] }
      ],
      reasons: [
        "Opposing Huang's return is a move against the open camp's organizer.",
        "The post does not set out a weights rule. The score stays at the job, not at a ban."
      ],
      caution: "The card is the post. The attached statement was not in the post text, so it is not quoted.",
      sources: [
        { title: "Statement on Nvidia reinstating Jensen Huang", publisher: "X / @RepJeffries", date: "2026-11-23", url: "https://x.com/RepJeffries/status/2124938809129439731" }
      ],
      tags: ["huang", "nvidia"]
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
      updated: "2026-12-07",
      id: "adam-schiff", name: "Adam Schiff", short: "Adam Schiff", kind: "politician", featured: false,
      role: "US Senator, California",
      stance: -56, trend: "closed", trendNote: "Announced a safety package of monitors on advanced AI development.",
      confidence: "moderate", image: "assets/img/congress/S001150.jpg", mono: "AS",
      summary: "On 3 December 2026 Schiff said frontier models may pose serious threats and announced a safety package to put guardrails on advanced AI development, requiring monitors. The post cuts off at what those monitors are. The same week he said Congress must investigate Nvidia and the administration over chip sales and diversions to China. The score is the development guardrail. The chip investigation is the same closed direction and is not a separate weights ban.",
      actions: [
        { date: "2026-12-03", title: "Announces guardrails and monitors for advanced AI development", detail: "Schiff says frontier models are advancing fast and may threaten society, and that his safety package places guardrails on advanced development by requiring monitors. The post does not finish the sentence on what the monitors do.", src: [0] },
        { date: "2026-11-23", title: "Wants an investigation of Nvidia's chip sales to China", detail: "He says Congress must investigate Nvidia and the Trump administration over chip sales and diversions to China.", src: [1] }
      ],
      reasons: [
        "A required monitor on advanced development is a gate on who may build and ship.",
        "The Nvidia investigation is the chip fight used against the open camp's supplier."
      ],
      caution: "The monitor sentence is cut off in the post. The score does not invent powers the text does not state.",
      sources: [
        { title: "Safety package for advanced AI development", publisher: "X / @SenAdamSchiff", date: "2026-12-03", url: "https://x.com/SenAdamSchiff/status/2128620524670476352" },
        { title: "Investigate Nvidia and the administration", publisher: "X / @SenAdamSchiff", date: "2026-11-23", url: "https://x.com/SenAdamSchiff/status/2124915438559625528" }
      ],
      tags: ["safety", "nvidia", "development"]
    },

    {
      updated: "2026-12-07",
      id: "chuck-schumer", name: "Chuck Schumer", short: "Chuck Schumer", kind: "politician", featured: true,
      role: "US Senator, New York; Senate Democratic leader",
      stance: -58, trend: "closed", trendNote: "Says Huang shipped advanced chips to China in violation of export law.",
      confidence: "strong", image: "assets/img/congress/S000148.jpg", mono: "CS",
      summary: "From 10 November through 3 December 2026 Schumer ran a series of posts treating Huang's return as a national-security failure. The sharpest line, on 24 November, says Huang shipped extremely advanced chips to China in violation of US export-control law, and compares it to selling rocket engines to the Soviets. He also said Huang lied to the Banking Committee and that Congress must get Nvidia's records on Megaspeed. The score is that campaign against Huang and the chip sales. These posts do not ban a domestic open-weight release.",
      actions: [
        { date: "2026-12-03", title: "Says Huang cannot be trusted after the Banking hearing", detail: "Schumer says Huang's appearance made clear he cannot be trusted to tell the truth, and that the country needs to know whether Nvidia lied about a connection to the Chinese Communist Party, Alice Huang, or Megaspeed.", src: [1] },
        { date: "2026-11-24", title: "Says Huang violated export-control law", detail: "He calls it a critical national-security threat that Huang shipped extremely advanced chips to China in violation of export-control law, and compares it to selling rocket engines to the Soviets.", src: [0] }
      ],
      reasons: [
        "The Democratic leader spent weeks arguing Huang broke export law and should not have been brought back.",
        "That is the closed use of the chip fight. It is not, in these posts, a bill against American open weights."
      ],
      caution: "The posts state the export-law violation as fact. This card uses them as his position, not as a court finding.",
      sources: [
        { title: "Huang shipped advanced chips to China", publisher: "X / @SenSchumer", date: "2026-11-24", url: "https://x.com/SenSchumer/status/2125288276034543676" },
        { title: "Huang cannot be trusted after the hearing", publisher: "X / @SenSchumer", date: "2026-12-03", url: "https://x.com/SenSchumer/status/2128548716114038921" }
      ],
      tags: ["huang", "export-controls", "nvidia"]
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
      updated: "2026-12-17",
      id: "josh-gottheimer", name: "Josh Gottheimer", short: "Josh Gottheimer", kind: "politician", featured: false,
      role: "US Representative, New Jersey",
      stance: -70, trend: "closed", trendNote: "His TRACE Act makes a platform take your name before you can download a covered model.",
      confidence: "strong", image: "assets/img/congress/G000583.jpg", mono: "JG",
      summary: "On 9 December 2026 Gottheimer introduced H.R. 11301, the TRACE Act, with John Moolenaar as the only cosponsor. The bill requires a covered platform to collect, before a user may download a covered model, that person's name, country, affiliation, and a verified email and phone number. An individual uploader must provide a government ID. He said that if you are uploading or downloading powerful AI tools built by China and other foreign adversaries, the platform should know who you are. His office named Hugging Face and GitHub. In late November he had already asked for mandatory pre-deployment reviews, on the ground that researchers inside the labs say their models are too powerful to release safely. The bill is a registration wall on a download. It is not a ban on training, and it is not a ban on American open weights.",
      actions: [
        { date: "2026-12-09", title: "Introduces the TRACE Act", detail: "H.R. 11301 tells the Commerce Department, through the Office of Information and Communications Technology and Services, to require a covered platform to collect registration information before a user may upload or download a covered model. A downloader gives a name, country, affiliation, and a verified email and phone number, plus payment information if there is any. Gottheimer says the platform should know who is uploading or downloading powerful AI tools built by China and other foreign adversaries. Commerce has a year to write the rule, including the size line.", src: [3, 4] },
        { date: "2026-11-26", title: "Calls for mandatory pre-deployment reviews", detail: "Gottheimer says a hands-off approach will not work and lists mandatory and timely pre-deployment reviews among the policies he wants.", src: [0] },
        { date: "2026-11-25", title: "Says leading models are too powerful to release safely", detail: "He cites researchers inside the labs warning that internal models are too powerful to release, and says Congress needs pre-deployment testing of advanced models.", src: [1] },
        { date: "2026-11-27", title: "Says Huang must explain the chip diversions", detail: "He wants to know whether China got around the restrictions on advanced chips and whether Huang's conduct put that technology in the wrong hands, and says Huang has to face Congress.", src: [2] }
      ],
      reasons: [
        "A mandatory review before release, justified because the model is too powerful to ship, is there to stop the release.",
        "The TRACE Act puts a name, a country, and a verified phone number in front of downloading a covered model. That is who can obtain it.",
        "The Huang posts use the chip fight against Nvidia. They are the same closed direction, and they are not the whole score."
      ],
      caution: "The bill is aimed at covered models the sponsors describe as tools built by foreign adversaries. It does not ban a domestic open-weight release, and it does not pause training. Congress.gov showed one cosponsor, Moolenaar, on the day this card was judged. Two November posts are cut off before a bill title. The score uses the sentences that are complete.",
      sources: [
        { title: "Mandatory and timely pre-deployment reviews", publisher: "X / @RepJoshG", date: "2026-11-26", url: "https://x.com/RepJoshG/status/2126043318555697289" },
        { title: "Internal models are too powerful to release safely", publisher: "X / @RepJoshG", date: "2026-11-25", url: "https://x.com/RepJoshG/status/2125680927909261354" },
        { title: "Huang must explain whether China got the chips", publisher: "X / @RepJoshG", date: "2026-11-27", url: "https://x.com/RepJoshG/status/2126405701559881735" },
        { title: "H.R. 11301, TRACE Act, as introduced", publisher: "Congress.gov", date: "2026-12-09", url: "https://www.congress.gov/bill/119th-congress/house-bill/11301/text" },
        { title: "Gottheimer, Moolenaar introduce the TRACE Act", publisher: "Office of Rep. Josh Gottheimer", date: "2026-12-09", url: "https://gottheimer.house.gov/posts/release-gottheimer-moolenaar-introduce-bipartisan-legislation-to-stop-cybercriminals-from-using-open-source-ai-hacking-tools" }
      ],
      tags: ["pre-release", "huang", "trace-act"]
    },

    {
      updated: "2026-12-07",
      id: "mark-kelly", name: "Mark Kelly", short: "Mark Kelly", kind: "politician", featured: false,
      role: "US Senator, Arizona",
      stance: -56, trend: "closed", trendNote: "Wants independent examiners inside the AI companies, with rules and consequences.",
      confidence: "moderate", image: "assets/img/congress/K000377.jpg", mono: "MK",
      summary: "In November 2026 Kelly said AI companies cannot be allowed to police themselves. He compared the moment to nuclear weapons and asked for safeguards and independent examiners inside the companies, now, plus real rules, real oversight, and real consequences. Examiners placed inside a lab are there to watch what gets released, not to make the lab give the model to the public. The same week he said Huang's reinstatement, after conversations with senior government officials, is not how this is supposed to work. His Make AI Work for Americans Act is a jobs and training bill. It is not this score.",
      actions: [
        { date: "2026-11-25", title: "Asks for independent examiners inside the companies", detail: "Kelly says people inside the AI companies are sounding the alarm, compares the gap to nuclear safeguards, and says the companies need safeguards and independent examiners now.", src: [0] },
        { date: "2026-11-19", title: "Says the companies cannot police themselves", detail: "He says AI companies are policing themselves and that this is why they cannot be left to do it.", src: [1] },
        { date: "2026-11-17", title: "Offers rules, oversight, and consequences", detail: "His proposal to the companies is real rules, real oversight, and real consequences when the rules are not followed.", src: [2] }
      ],
      reasons: [
        "Independent examiners inside the lab are a check on release.",
        "He pairs them with binding rules and consequences, which is a gate even without a bill number."
      ],
      caution: "The posts do not include the examiner proposal's text. The jobs bill is a different subject and is not scored.",
      sources: [
        { title: "Safeguards and independent examiners in these companies", publisher: "X / @SenMarkKelly", date: "2026-11-25", url: "https://x.com/SenMarkKelly/status/2125618176075386966" },
        { title: "AI companies cannot be allowed to police themselves", publisher: "X / @SenMarkKelly", date: "2026-11-19", url: "https://x.com/SenMarkKelly/status/2123558199408082967" },
        { title: "Real rules, real oversight, and real consequences", publisher: "X / @SenMarkKelly", date: "2026-11-17", url: "https://x.com/SenMarkKelly/status/2122820936244371625" }
      ],
      tags: ["pre-release", "evaluation", "oversight"]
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
      updated: "2026-12-07",
      id: "tim-scott", name: "Tim Scott", short: "Tim Scott", kind: "politician", featured: false,
      role: "US Senator, South Carolina; chair, Senate Banking",
      stance: -46, trend: "closed", trendNote: "Hauled Huang in and told Nvidia to preserve every export-control record.",
      confidence: "moderate", image: "assets/img/congress/S001184.jpg", mono: "TS",
      summary: "Scott chairs the Banking Committee that put Jensen Huang under oath on 3 December 2026. He demanded that Nvidia preserve all records and correspondence on export-control compliance, said China should not have America's most advanced AI chips, and said profit will never come before patriotism and that following the law is not optional. This is the chip fight aimed at Nvidia and Huang. He has not published a domestic weights ban.",
      actions: [
        { date: "2026-12-05", title: "Orders Nvidia to preserve its export-control records", detail: "Scott says China should not have America's most advanced AI chips, and that his oversight includes a demand that Nvidia preserve all records and correspondence on export-control compliance.", src: [0, 1] },
        { date: "2026-12-03", title: "Opens the Huang hearing", detail: "He says Nvidia sits at the heart of the AI ecosystem, that success does not immunize the company, and that profit will never come before patriotism.", src: [2] },
        { date: "2026-11-13", title: "Calls Huang and Lutnick to testify", detail: "He asks Nvidia's CEO and the Commerce Secretary to testify on the protection of sensitive U.S. technology.", src: [3] }
      ],
      reasons: [
        "The oversight is aimed at Nvidia and Huang, the open camp's organiser, over who got the chips.",
        "Denying China the leading chips is the export half of keeping capable models in approved hands."
      ],
      caution: "One hearing-week campaign. The 3 December post is cut off after 'It is.' The score uses the sentences that are complete. He has not filed a domestic release ban.",
      sources: [
        { title: "China should not have America's most advanced AI chips", publisher: "X / @SenatorTimScott", date: "2026-12-05", url: "https://x.com/SenatorTimScott/status/2129275101862334599" },
        { title: "Nvidia must preserve export-control records", publisher: "X / @SenatorTimScott", date: "2026-12-05", url: "https://x.com/SenatorTimScott/status/2129244969869185183" },
        { title: "Profit will never come before patriotism", publisher: "X / @SenatorTimScott", date: "2026-12-03", url: "https://x.com/SenatorTimScott/status/2128507273605427696" },
        { title: "Huang and Lutnick should testify", publisher: "X / @SenatorTimScott", date: "2026-11-13", url: "https://x.com/SenatorTimScott/status/2121031195165172192" }
      ],
      tags: ["huang", "export-controls", "nvidia"]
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
      updated: "2026-12-07",
      id: "michael-bennet", name: "Michael Bennet", short: "Michael Bennet", kind: "politician", featured: false,
      role: "US Senator, Colorado",
      stance: -60, trend: "closed", trendNote: "Wants a federal agency that can pause a model before the public gets it.",
      confidence: "strong", image: "assets/img/congress/B001267.jpg", mono: "MB",
      summary: "Through the fall of 2026 Bennet's page is a campaign for an independent federal agency over AI. He says the agency should assess powerful new models for serious risks before they reach the public, and that companies should face a power to pause unsafe technology plus penalties of up to 15 percent of global revenue. That is a government veto on a release. He does not say the agency takes the weights. He also wants Congress to see intelligence on export risks, which is the chip fight, not the domestic gate.",
      actions: [
        { date: "2026-11-13", title: "Says America needs a federal agency to regulate AI", detail: "He says the country needs a dedicated agency to regulate AI, and that the administration should stop ignoring intelligence about the risks of exporting cutting-edge U.S. technology.", src: [2] },
        { date: "2026-09-29", title: "Wants a regulator to assess models before the public sees them", detail: "He says these decisions should not be left to Big Tech, and that an impartial regulator should assess powerful new models for serious risks before they reach the public.", src: [1] },
        { date: "2026-09-23", title: "Asks for the power to pause a model", detail: "He says AI companies need real consequences, including the power to pause unsafe technology and penalties of up to 15 percent of global revenue.", src: [0] }
      ],
      reasons: [
        "A federal agency that must clear a model before the public sees it is a release licence.",
        "The pause power is a government hold on shipping, short of a training ban and short of taking the weights."
      ],
      caution: "The posts name the agency and the pause power. They do not name the bill. The export-intelligence lines are the China chip fight, not a domestic weights ban. One September sentence is cut off after 'keep pace.'",
      sources: [
        { title: "Power to pause unsafe technology", publisher: "X / @SenatorBennet", date: "2026-09-23", url: "https://x.com/SenatorBennet/status/2102771376025420263" },
        { title: "Assess models before they reach the public", publisher: "X / @SenatorBennet", date: "2026-09-29", url: "https://x.com/SenatorBennet/status/2104738158688796755" },
        { title: "A dedicated federal agency to regulate AI", publisher: "X / @SenatorBennet", date: "2026-11-13", url: "https://x.com/SenatorBennet/status/2121306827467948304" }
      ],
      tags: ["pre-release", "gatekeeping", "regulation"]
    },

    {
      updated: "2026-12-07",
      id: "lori-trahan", name: "Lori Trahan", short: "Lori Trahan", kind: "politician", featured: false,
      role: "US Representative, Massachusetts",
      stance: -58, trend: "closed", trendNote: "Wrote the FRONTIER Act to put independent auditors inside frontier labs.",
      confidence: "strong", image: "assets/img/congress/T000482.jpg", mono: "LT",
      summary: "Trahan introduced the FRONTIER Act with Jay Obernolte on 23 July 2026. H.R. 9925 makes a licensed reviewer assess a frontier developer's risk framework before deployment. On her own page she sells it further: independent auditors inside the labs, and a hand on the switch. She calls voluntary evaluation something a lab can drop when it gets inconvenient. Obernolte sits higher because he also sponsored a public-compute bill. Trahan's record is the auditor gate.",
      actions: [
        { date: "2026-09-12", title: "Says the bill puts auditors in the labs", detail: "She says a voluntary commitment can be dropped, and that the FRONTIER Act makes safety and transparency the law and puts independent auditors in place to hold frontier labs to it.", src: [1] },
        { date: "2026-09-04", title: "Wants auditors embedded so they can see a catastrophe", detail: "She says frontier companies can pick when they disclose an incident, and that the FRONTIER Act would require immediate disclosures and embed independent auditors at the labs.", src: [2] },
        { date: "2026-07-23", title: "Introduces the FRONTIER Act with Obernolte", detail: "She and Obernolte file H.R. 9925. A frontier developer above 10^26 operations must have its risk framework assessed by a licensed verification organisation before deployment.", src: [0, 3] }
      ],
      reasons: [
        "She is an original cosponsor of the bill that requires a licensed review before a frontier model is deployed.",
        "Her posts put the auditors inside the labs, which is a check on release, not a public weights handover."
      ],
      caution: "The 4 September post is cut off after 'and the government.' The 30 July post mentions a hand on the switch and stops at 'if something goes.' The score uses the sentences that are complete, plus the bill text. She also joined a September letter with Yassamin Ansari on frontier risk. That letter's text is not in the post.",
      sources: [
        { title: "H.R. 9925, the FRONTIER Act", publisher: "Congress.gov", date: "2026-07-23", url: "https://www.congress.gov/bill/119th-congress/house-bill/9925/text" },
        { title: "Independent auditors to hold frontier labs to it", publisher: "X / @RepLoriTrahan", date: "2026-09-12", url: "https://x.com/RepLoriTrahan/status/2098867135195873332" },
        { title: "Embed independent auditors at the labs", publisher: "X / @RepLoriTrahan", date: "2026-09-04", url: "https://x.com/RepLoriTrahan/status/2095863578859373055" },
        { title: "Introducing the FRONTIER Act with Jay Obernolte", publisher: "X / @RepLoriTrahan", date: "2026-07-23", url: "https://x.com/RepLoriTrahan/status/2080352515636261171" }
      ],
      tags: ["pre-release", "gatekeeping", "frontier"]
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
      updated: "2026-12-07",
      id: "bill-huizenga", name: "Bill Huizenga", short: "Bill Huizenga", kind: "politician", featured: false,
      role: "US Representative, Michigan",
      stance: 12, trend: "closed", trendNote: "Says Sanders is wrong to slow the race. His newer posts go after Nvidia's chips.",
      confidence: "moderate", image: "assets/img/congress/H001058.jpg", mono: "BH",
      summary: "In August Huizenga said America, not China, must set the rules, that John Fetterman is right, and that Bernie Sanders is incredibly wrong. That rejects the pause. He is also the sponsor of the Deterring American AI Model Theft Act, which punishes foreign copying of a closed model against the provider's terms, and in November he said Nvidia and the Commerce Department have turned a blind eye to advanced chips reaching adversaries and told Congress to pass his Chip Security Act. The pause rejection is why he is on the open side of zero. The theft bill and the Nvidia posts are why he is barely there.",
      actions: [
        { date: "2026-11-25", title: "Says Nvidia turned a blind eye to chip smuggling", detail: "He says the Commerce Department and Nvidia have turned a blind eye to advanced AI chips being smuggled to adversaries, and that both should explain that inaction to Congress.", src: [2] },
        { date: "2026-08-10", title: "Says Sanders is wrong and Fetterman is right", detail: "He says America, not China, must set the rules of the road on AI, that Fetterman is right, and that Bernie Sanders is incredibly wrong.", src: [0] },
        { date: "2026-07-22", title: "Says the model-theft bill has to pass", detail: "He calls the Deterring American AI Model Theft Act a must-pass bill to stop model-extraction attacks. The bill punishes foreign copying of a closed model in violation of the provider's terms.", src: [1, 3] }
      ],
      reasons: [
        "Calling Sanders incredibly wrong is a rejection of the training pause.",
        "The model-theft bill defends the closed model's control of its weights, and the November posts go after Nvidia's chip flow."
      ],
      caution: "The August post is cut off after 'prioritizes American.' The Chip Security Act post is an export bill aimed at China and at Nvidia's compliance. It is not a domestic weights release. The theft bill does not stop a lab from publishing open weights. It punishes copying a closed one.",
      sources: [
        { title: "Fetterman is right and Sanders is wrong", publisher: "X / @RepHuizenga", date: "2026-08-10", url: "https://x.com/RepHuizenga/status/2086907251223069058" },
        { title: "The model-theft bill has to pass", publisher: "X / @RepHuizenga", date: "2026-07-22", url: "https://x.com/RepHuizenga/status/2079940772904743335" },
        { title: "Nvidia turned a blind eye", publisher: "X / @RepHuizenga", date: "2026-11-25", url: "https://x.com/RepHuizenga/status/2125408718204309608" },
        { title: "H.R. 8283, Deterring American AI Model Theft Act of 2026", publisher: "Congress.gov", date: "2026-04-15", url: "https://www.congress.gov/bill/119th-congress/house-bill/8283" }
      ],
      tags: ["race", "export-controls", "huang"]
    },

    {
      updated: "2026-12-07",
      id: "cbs", name: "CBS News", short: "CBS News", kind: "media",
      role: "Reported the 2020 Nvidia–China pact as an export-control dodge",
      stance: -52, trend: "closed", trendNote: "The 7 Dec 2026 lede treats a 2020 deal as a way around rules that started in 2022.",
      confidence: "moderate", image: "assets/img/cbs.png", mono: "CBS",
      summary: "On 7 December 2026 CBS News led with a claim that Nvidia's 2020 agreement with Beijing helped state-controlled companies circumvent U.S. export controls and buy thousands of chips. The advanced-computing rules that story is about were imposed on 7 October 2022. The same article later says the pact did not deliver the banned chips, dates the relevant restrictions to 'since 2022', and describes a later workaround: less powerful H800s sped up with Mellanox networking. The effect of the lede, in the week Congress was grilling Jensen Huang, is to put the open camp's main organiser under a false chronology. One story is not a whole editorial line. It is enough to place the outlet.",
      actions: [
        { date: "2026-12-07", title: "Posts the 2020 export-control claim", detail: "The CBS News account posts the article's opening sentence: Nvidia made a \"secret agreement\" in 2020 with the Chinese government that helped state-controlled companies circumvent U.S. export controls and buy thousands of its chips. The advanced-chip rules were imposed on 7 October 2022. Further down, the same article says Shenzhen filings show the pact did not get those firms the banned chips, and that 'since 2022' the rules only allowed lower-powered servers. A community note on the post says the 2020 terms were antitrust conditions on the Mellanox deal, and that no broad U.S. export controls restricted Nvidia chip sales to China until 2022.", src: [2, 0, 1] }
      ],
      reasons: [
        "The lede dates an export-control evasion to 2020. The advanced-chip rules were announced on 7 October 2022.",
        "The target is Nvidia and Huang, the person the open-weight camp organised behind, during the week of the congressional grilling.",
        "The body walks the banned-chip claim back. That keeps this out of the bottom band. The lede is still what travels."
      ],
      caution: "This is one post and the article it links, published 7 December 2026. It is not a claim about every CBS segment. The community note is on the post. It is not CBS retracting the lede.",
      sources: [
        { title: "Inside Nvidia's \"secret agreement\" with Beijing, hidden from the U.S. until last week", publisher: "CBS News", date: "2026-12-07", url: "https://www.cbsnews.com/news/nvidia-secret-agreement-china-jensen-huang/" },
        { title: "Commerce implements new export controls on advanced computing and semiconductor manufacturing items to the PRC", publisher: "Bureau of Industry and Security", date: "2022-10-07", url: "https://www.bis.gov/press-release/commerce-implements-new-export-controls-advanced-computing-semiconductor-manufacturing-items-peoples" },
        { title: "Nvidia made a \"secret agreement\" in 2020 with the Chinese government", publisher: "CBS News on X", date: "2026-12-07", url: "https://x.com/CBSNews/status/2129988082686476612" }
      ],
      tags: ["narrative", "huang", "export-controls"]
    },

    {
      updated: "2026-12-07",
      id: "new-republic", name: "The New Republic", short: "New Republic", kind: "media",
      role: "Rewrote the CBS lede as treason",
      stance: -58, trend: "closed", trendNote: "The 7 Dec post says a 2020 deal helped evade export laws, then asks if Huang committed treason.",
      confidence: "moderate", image: null, mono: "NR",
      summary: "On 7 December 2026 The New Republic ran the CBS lede one step further. The headline is \"Nvidia Made Secret Deal With China to Evade U.S. Export Laws.\" The opening says a 2020 agreement helped state-tied companies evade U.S. export laws and buy thousands of chips. The advanced-chip rules date from October 2022. The post then says the man Trump vouched for might have been committing treason. It cites CBS and misspells Moolenaar. This is aggregation with the charge turned up, aimed at Huang in the week of the hearings.",
      actions: [
        { date: "2026-12-07", title: "Says the 2020 deal evaded export laws, and raises treason", detail: "The post opens by saying Nvidia's secret agreement helped state-tied companies evade U.S. export laws and buy thousands of chips, then says Huang might have been committing treason to help China. It attributes the details to CBS and to Moolenaar's account of Tim Teter's testimony.", src: [0, 1] }
      ],
      reasons: [
        "The headline dates an export-law evasion to a 2020 deal. Those rules were imposed in October 2022.",
        "Treason is a harder charge than the CBS lede, and it is aimed at Huang.",
        "The post is a rewrite of CBS, not a separate investigation. That is why it sits near CBS and not at the bottom of the chart."
      ],
      caution: "One post. It is not a claim about the whole magazine.",
      sources: [
        { title: "Nvidia Made Secret Deal With China to Evade U.S. Export Laws", publisher: "The New Republic", date: "2026-12-07", url: "https://newrepublic.com/post/218708/nvidia-china-secret-deal" },
        { title: "Commerce implements new export controls on advanced computing and semiconductor manufacturing items to the PRC", publisher: "Bureau of Industry and Security", date: "2022-10-07", url: "https://www.bis.gov/press-release/commerce-implements-new-export-controls-advanced-computing-semiconductor-manufacturing-items-peoples" }
      ],
      tags: ["narrative", "huang", "export-controls"]
    },

    {
      updated: "2026-12-07",
      id: "techcrunch", name: "TechCrunch", short: "TechCrunch", kind: "media",
      role: "Headline says the secret deal helped Chinese labs catch up",
      stance: -36, trend: "closed", trendNote: "The headline is the attack. The body quotes Huang's correction and locates the workaround in 2023-era H800s.",
      confidence: "moderate", image: null, mono: "TC",
      summary: "TechCrunch's 7 December 2026 headline says Nvidia's secret deal with Beijing helped Chinese AI labs catch up. The body is more careful than CBS. It quotes Huang saying the deal was non-public, not secret. It describes 2019–2020 Mellanox conditions, including not moving the technology to the United States, and then a later fact: DeepSeek trained V3 on H800s, which were restricted in 2023, networked with Mellanox InfiniBand. That is a real workaround story. The headline still frames the 2020 conditions as the thing that let Chinese labs catch up, in the week Huang was in front of Congress.",
      actions: [
        { date: "2026-12-07", title: "Headline ties the Mellanox deal to Chinese labs catching up", detail: "Tim Fernholz's piece quotes Huang's line that the agreement was non-public, not secret, then argues the unrestricted Mellanox networking let DeepSeek compensate for H800 bandwidth limits. It credits CBS with first reporting the connection. H800s were restricted for China in 2023, not in 2020.", src: [0] }
      ],
      reasons: [
        "The headline is what travels, and it aims the 2020 deal at the labs shipping open weights.",
        "The body does not repeat CBS's claim that the pact delivered chips banned in 2020. That is why this is milder than CBS."
      ],
      caution: "One story. The body is usable. The headline is the problem.",
      sources: [
        { title: "Nvidia's secret deal with Beijing regulators helped Chinese AI labs catch up", publisher: "TechCrunch", date: "2026-12-07", url: "https://techcrunch.com/2026/12/07/nvidias-secret-deal-with-beijing-regulators-helped-chinese-ai-labs-catch-up/" }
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
      updated: "2026-12-07",
      id: "axios", name: "Axios", short: "Axios", kind: "media",
      role: "Took OpenAI money to open four local newsrooms",
      stance: -14, trend: "steady", trendNote: "A disclosed OpenAI grant, not a Huang story and not Anthropic money.",
      confidence: "moderate", image: null, mono: "AX",
      summary: "On 15 January 2025 OpenAI announced a content deal with Axios and funding to open Axios Local newsrooms in Pittsburgh, Kansas City, Boulder and Huntsville. Digiday described it as the first time OpenAI funded a newsroom as part of a publisher deal. That is OpenAI money inside a news organisation. It is not a story attacking Huang, and it is not Anthropic. No public Anthropic newsroom grant turned up. A journalism funder, Richard Tofel, wrote in October 2026 that OpenAI had become the leading corporate supporter of American newsrooms and that Anthropic had not joined that spending.",
      actions: [
        { date: "2025-01-15", title: "OpenAI funds four Axios local newsrooms", detail: "OpenAI's own announcement says the partnership includes funding for Axios Local newsrooms in four cities, and that Axios content can be summarised in ChatGPT with links back. Axios's chief executive called it an investment that lets the local expansion continue.", src: [0, 1] }
      ],
      reasons: [
        "A closed lab is paying to expand a newsroom. Readers should be able to see that.",
        "The grant is for local news, and it was disclosed by both sides. It is not evidence that Axios's AI copy is assigned by OpenAI."
      ],
      caution: "The score is the funding relationship. It is not a review of Axios's Huang coverage, which is not graded here.",
      sources: [
        { title: "Partnering with Axios expands OpenAI's work with the news industry", publisher: "OpenAI", date: "2025-01-15", url: "https://openai.com/index/partnering-with-axios-expands-openai-work-with-the-news-industry/" },
        { title: "A 2025 timeline of AI deals between publishers and tech companies", publisher: "Digiday", date: "2025-01-15", url: "https://digiday.com/media/a-timeline-of-the-major-deals-between-publishers-and-ai-tech-companies-in-2025/" },
        { title: "How to think about all that funding from OpenAI", publisher: "Richard J. Tofel", date: "2026-10-14", url: "https://dicktofel.substack.com/p/how-to-think-about-all-that-funding" }
      ],
      tags: ["funding", "openai"]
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

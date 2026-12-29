export type ArticleImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

type PortfolioPost = {
  slug: string;
  title: string;
  date: string;
  dateLabel: string;
  displayDate: string;
  description: string;
  cover?: ArticleImage;
  sections: { heading?: string; paragraphs: string[]; images?: ArticleImage[] }[];
};

export const portfolioPosts: PortfolioPost[] = [
  {
    "slug": "evolve-the-harness",
    "title": "Don’t Train the Model, Evolve the Harness",
    "date": "2026-12-29",
    "dateLabel": "Lethabo Scofield · 29 December 2026",
    "displayDate": "29 December 2026",
    "description": "How a fixed AI model can improve through better context, tools, and evaluation.",
    "sections": [
      {
        "paragraphs": [
          "Recently, I’ve been experimenting with how AI systems could get better at understanding a business without repeatedly retraining their underlying models. Imagine deploying an agent today and finding that six months later it knows which source your team trusts, which exceptions require approval, and how decisions in one department affect another. Where would that improvement come from if the model weights stayed fixed?"
        ]
      },
      {
        "heading": "What the harness does",
        "paragraphs": [
          "The harness is the software around the model that determines how it works through a task. It supplies context, makes tools available, and checks what the agent produces before that output reaches a person or another system.",
          "Take a customer asking when a shipment will arrive. The agent could retrieve an estimated date from the original quote or check the latest carrier event and discover that the arrival date is still unconfirmed. Those two answers can come from the same model. Which answer the customer gets depends on what the harness retrieves, how it ranks the evidence, and what it does when sources disagree."
        ]
      },
      {
        "heading": "The experiment that caught my attention",
        "paragraphs": [
          "Joel Niklaus at Hugging Face tested how far an automated harness optimisation loop could improve a frozen model on Harvey’s Legal Agent Benchmark. With DeepSeek-V4-Pro kept fixed, the **criterion pass rate rose from 63.4% to 80.1%** on a held-out test set. Whole-task success, which required meeting every criterion for a task, rose from **0% to 5%**. The two metrics tell different stories. The harness helped the model satisfy more individual requirements, while completing entire tasks remained difficult. [Joel Niklaus’s experiment](https://joelniklaus-harness-optimization.hf.space/llms.txt) · [Hugging Face walkthrough](https://www.youtube.com/watch?v=yZS9o1nhwBw)"
        ]
      },
      {
        "heading": "What a business could teach the harness",
        "paragraphs": [
          "Businesses generate knowledge through their daily work. A dispatch team learns which carrier feed it can rely on during delays. A finance team changes who can approve an exception. A support team discovers that an outdated handoff caused customers to receive conflicting updates.",
          "Consider a team correcting an agent that quoted a date from an old booking. That correction could become a test case. The team could update the harness to check the latest carrier event before drafting a status message, then see whether the change helps on other shipments. Some of those cases should include missing data or contradictory events so the harness also learns when to ask for help.",
          "There’s a distinction worth measuring here. A new carrier event gives the agent fresher information. A workflow that consistently checks for new carrier events before answering is an improvement to the harness. Both can produce a better answer, and they require different changes."
        ]
      },
      {
        "heading": "How I’d test it",
        "paragraphs": [
          "I’d start with one recurring task, keep the model fixed, and record where the current workflow fails. I’d change one part of the harness at a time and compare it against that baseline using cases it hasn’t seen.",
          "For shipment updates, I’d measure whether the agent found the current status, cited the right source, and escalated when the evidence was unclear. I’d also count unnecessary escalations. A system that constantly asks a manager to check routine work can create a bottleneck even as its answers become more accurate.",
          "What I want to find out is whether the same model can become more useful to an organisation through better access to its knowledge and better ways to act on it. Six months after deployment, I’d look for tasks the system now handles correctly, decisions it can trace to evidence, and exceptions it knows to leave with the right person."
        ]
      }
    ]
  },
  {
    "slug": "south-african-ai-awards-2026",
    "title": "Best AI Research and Innovation at the 2026 South African AI Awards",
    "date": "2026-11-14",
    "dateLabel": "Lethabo Scofield · 14 November 2026",
    "displayDate": "14 November 2026",
    "description": "What the South African AI Awards recognition meant for Olyxee, and what I learned about corporate strategy, AWS, and building customer relationships.",
    "sections": [
      {
        "paragraphs": [
          "On 13 November 2026, Olyxee was named a winner in **Best AI Research and Innovation** at the South African AI Awards in Sandton. As Olyxee’s founder, I’m proud of what the team put into the research and engineering behind that recognition. [Official winners list](https://southafricanaiawards.co.za/winners/) · [Olyxee announcement](https://www.olyxee.com/research/news/olyxee-wins-best-ai-research-and-innovation-2026)"
        ],
        "images": [
          {
            "src": "/images/south-african-ai-awards-2026/award-presentation.png",
            "alt": "Lethabo Scofield receiving Olyxee’s award onstage",
            "width": 1536,
            "height": 1024,
            "caption": "Accepting the award on behalf of Olyxee."
          }
        ]
      },
      {
        "heading": "The question behind our research",
        "paragraphs": [
          "A model can read a financial instruction and explain what it means. Executing that instruction inside an organisation also means knowing which data is authoritative, which rules apply, and who has the authority to act. Those decisions become consequential when a system can change a forecast, prepare a financial record, or take action on behalf of a team.",
          "At Olyxee, we’re exploring how to combine the flexibility of language models with explicit rules, structured data, and computations people can inspect. The aim is to make it possible to follow an AI-assisted workflow from the request through to the result."
        ]
      },
      {
        "heading": "How that work takes shape",
        "paragraphs": [
          "**FinIR** is one example. We built an open-source runtime that represents financial calculations as a dependency graph. When an assumption changes, FinIR can recalculate the affected values and reuse the rest. An analyst can follow the relationship between the changed assumption and the resulting figures. [FinIR research release](https://www.olyxee.com/research/finir)",
          "**Orgni** explores a related problem from the perspective of business operations. An agent answering a question about how a company works needs access to documents and tools, and it needs a way to decide when an action requires human approval. The project gives us a place to apply those ideas to operational workflows. [Orgni](https://github.com/Olyxee/Orgni)"
        ]
      },
      {
        "heading": "What I learned from the people I met",
        "paragraphs": [
          "Some of the most useful conversations I had that evening were with the women pictured below. I got to learn more about corporate strategy, how the AWS cloud business works, and what account executives do to build relationships with customers.",
          "I usually approach these questions from the engineering side. The conversations gave me a different set of questions to take back to Olyxee. How does a customer decide which problem is worth solving first? Who needs to be involved in a cloud decision? What does an account executive need to understand about the customer’s business before bringing in a technical team?",
          "That was the value of networking for me that night. I got to hear how people in different roles think through decisions that eventually land on an engineering team’s desk."
        ],
        "images": [
          {
            "src": "/images/south-african-ai-awards-2026/awards-attendees.png",
            "alt": "Five attendees together in front of the South African AI Awards backdrop",
            "width": 1320,
            "height": 914,
            "caption": "Some of the people I met at the awards."
          },
          {
            "src": "/images/south-african-ai-awards-2026/awards-dinner.png",
            "alt": "Lethabo Scofield and fellow guests seated at dinner with the trophy",
            "width": 1152,
            "height": 1536,
            "caption": "With fellow guests at the awards dinner."
          }
        ]
      },
      {
        "heading": "What the milestone means to me",
        "paragraphs": [
          "The award belongs to the Olyxee team. The work spans research, software engineering, infrastructure, and evaluation. A result that looks promising in an experiment still has to survive the kinds of incomplete data, changing rules, and conflicting records that businesses deal with every day.",
          "The question I’m taking forward is how to make these systems useful enough to operate inside a business and transparent enough that the people responsible for the outcome can understand what happened."
        ],
        "images": [
          {
            "src": "/images/south-african-ai-awards-2026/trophy-detail.png",
            "alt": "Lethabo Scofield looking down at Olyxee’s trophy",
            "width": 1024,
            "height": 1536
          },
          {
            "src": "/images/south-african-ai-awards-2026/trophy-portrait.png",
            "alt": "Lethabo Scofield posing with the Best AI Research and Innovation trophy",
            "width": 1024,
            "height": 1536
          }
        ]
      }
    ],
    "cover": {
      "src": "/images/south-african-ai-awards-2026/winner-banner.png",
      "alt": "Olyxee’s 2026 Best AI Research and Innovation winner graphic",
      "width": 1774,
      "height": 887
    }
  },
  {
    "slug": "finir-financial-execution-runtime",
    "cover": {
      "src": "/images/finir-v0-1-0.png",
      "alt": "Trading comparables spreadsheet with financial metrics and highlighted formula errors",
      "width": 1672,
      "height": 941
    },
    "title": "FinIR v0.1.0: An Execution Runtime for Financial AI",
    "date": "2026-09-05",
    "dateLabel": "Lethabo Scofield · 5 September 2026",
    "displayDate": "5 September 2026",
    "description": "How FinIR uses a dependency graph to recalculate financial models when assumptions change.",
    "sections": [
      {
        "paragraphs": [
          "If a financial analyst changes a revenue assumption, several figures can move with it. Gross profit, operating margin, cash flow, and other outputs may depend on that assumption. Calculations elsewhere in the model may be completely unaffected.",
          "We built **FinIR**, short for Financial Intermediate Representation, to make those dependencies explicit. FinIR v0.1.0 was published on PyPI on 1 September, and I announced the research release on 5 September. [PyPI release](https://pypi.org/project/finir/0.1.0/) · [LinkedIn announcement](https://www.linkedin.com/posts/lethabo-scofield-17b37a257_artificialintelligence-fintech-opensource-activity-7501923108304580608-pvcL)"
        ]
      },
      {
        "heading": "Representing the financial model",
        "paragraphs": [
          "FinIR turns a financial model into a typed dependency graph. Inputs represent assumptions such as revenue, costs, or rates. Calculations reference those inputs or the results of other calculations. The graph makes it possible to see which outputs depend on a value before changing it.",
          "For example, changing a sales assumption can update revenue, gross profit, and downstream margin calculations. A separate branch of the model can reuse its previous results if its inputs are still valid."
        ]
      },
      {
        "heading": "Recomputing only what changed",
        "paragraphs": [
          "The runtime follows the dependency graph to identify which values need recalculating. This makes a difference when analysts test multiple scenarios against a large model, especially when each scenario changes only a small part of it.",
          "In the synthetic benchmarks reported for v0.1.0, FinIR ran **14.7×–20.1× faster than full recomputation** across the graph sizes tested. On the 100,000-node graph with a single input change, it reused about **85.7% of the prior state**. Those figures describe the tested workloads. In practice, the benefit depends on how much of the graph a change affects. [Benchmark and release details](https://www.olyxee.com/research/finir)"
        ]
      },
      {
        "heading": "Where AI fits",
        "paragraphs": [
          "A language model can help interpret a request such as “Reduce revenue by 8%.” FinIR handles the calculation once that request has been represented as a structured change against an existing model.",
          "This makes it possible to inspect what the request changed and why particular outputs moved. It also makes the workflow useful for scenario analysis. An analyst can compare several assumptions and trace the results back to the changes that produced them.",
          "FinIR is an early open-source release. The runtime, architecture, and benchmarks are available for anyone who wants to inspect the approach or try it on a financial model. [GitHub](https://github.com/Olyxee/finir) · [Research release](https://www.olyxee.com/research/finir)"
        ]
      }
    ]
  },
  {
    "slug": "finir-intent-and-intentbench",
    "title": "FinIR-Intent and IntentBench: From Financial Language to Structured Instructions",
    "date": "2026-09-03",
    "dateLabel": "Lethabo Scofield · 3 September 2026",
    "displayDate": "3 September 2026",
    "description": "Turning financial requests into structured instructions and evaluating their interpretation.",
    "sections": [
      {
        "paragraphs": [
          "“Reduce revenue by 8%” sounds like a complete instruction until you try to execute it. Which revenue line? Which period? Which scenario? Should the change apply to every business unit or to the one under discussion?",
          "**FinIR-Intent** grew out of work Alisha Fatima and I did on turning requests like this into structured financial intent. We also released **FinIR-IntentBench** to evaluate how reliably that interpretation works. [FinIR-Intent model](https://huggingface.co/Olyxee/FinIR-Intent) · [FinIR-IntentBench dataset](https://huggingface.co/datasets/Olyxee/FinIR-IntentBench)"
        ]
      },
      {
        "heading": "From a sentence to an instruction",
        "paragraphs": [
          "A structured instruction needs to capture enough detail for a system to validate it. In the revenue example, that may include the target metric, the type and size of the change, and the relevant period or scenario.",
          "Two requests that look similar can have different effects. Reducing a margin **by 5%** is different from reducing it **by 5 percentage points**. If the margin starts at 20%, the first change takes it to 19%, while the second takes it to 15%. The interpretation matters before any downstream calculation runs.",
          "Some requests also need clarification. If the user says “reduce revenue next quarter” and two forecasts are open, the system needs enough context to select the intended forecast or ask which one to use."
        ]
      },
      {
        "heading": "Why we built IntentBench",
        "paragraphs": [
          "An output can be well formed and still misread the request. A model might select the right metric and the wrong period, or interpret a relative adjustment as a replacement value. A benchmark gives us a way to check whether the output reflects what was asked.",
          "IntentBench includes core and stress examples. The core cases establish whether the system can handle ordinary financial instructions. The harder cases help reveal where wording, context, or a change in scope creates mistakes. That gives us something more useful to inspect than whether the generated output looks plausible. [Release announcement](https://www.linkedin.com/posts/lethabo-scofield-17b37a257_artificialintelligence-fintech-opensource-activity-7501923108304580608-pvcL)"
        ]
      },
      {
        "heading": "Connecting interpretation to execution",
        "paragraphs": [
          "Once there’s a structured instruction, FinIR can apply it to the relevant model and calculate the downstream effects. The workflow gives an analyst a chance to inspect both the interpretation and the result.",
          "What interests me is how much can go wrong between those two steps. A calculation can be internally correct while answering the wrong question. By evaluating the interpretation separately, we can find that error at the point where it enters the workflow. [FinIR research release](https://www.olyxee.com/research/finir)",
          "The diagrams below show what happens after a structured instruction reaches FinIR. The chart measures the runtime’s execution time. IntentBench evaluates how well the model interprets the original request."
        ],
        "images": [
          {
            "src": "/images/finir-intent/financial-model-graph.png",
            "alt": "Three panels showing model inputs and formulas, a typed financial graph, and the nodes affected by a cost change",
            "caption": "FinIR builds a typed dependency graph from financial inputs and formulas.",
            "width": 1615,
            "height": 745
          },
          {
            "src": "/images/finir-intent/recomputation-example.png",
            "alt": "A 4% COGS increase triggers recalculation of gross profit, gross margin, and EBITDA while unrelated nodes are reused",
            "caption": "After an instruction is applied, FinIR recomputes the values that depend on the changed input.",
            "width": 1600,
            "height": 752
          },
          {
            "src": "/images/finir-intent/execution-time-benchmark.png",
            "alt": "Log-scale chart comparing full and incremental execution times at graph sizes from 98 to 100,000 nodes",
            "caption": "FinIR runtime benchmark comparing full and incremental recomputation. At 100,000 nodes, the median times were 3,796.9 ms and 188.9 ms, respectively.",
            "width": 1088,
            "height": 603
          }
        ]
      }
    ]
  },
  {
    "slug": "fin-icb-financial-data-integrity",
    "title": "FIN-ICB: Detecting Silent Errors in Financial AI",
    "date": "2026-05-09",
    "dateLabel": "Lethabo Scofield · Working paper · 9 May 2026",
    "displayDate": "9 May 2026",
    "description": "A working paper on finding plausible-looking errors in AI-assisted financial extraction.",
    "sections": [
      {
        "paragraphs": [
          "An invoice can be easy for a model to read and still be wrong in the system that receives it. A credit appears as a debit. A payment is assigned to the wrong invoice. An amount is extracted correctly, but the currency is lost. Each value looks reasonable on its own, so the record moves through the pipeline and the mistake surfaces later during reconciliation.",
          "That failure mode is the focus of **FIN-ICB**, my research into accounting integrity and AI-assisted financial extraction."
        ]
      },
      {
        "heading": "When every field looks plausible",
        "paragraphs": [
          "Consider an invoice with a subtotal of R10,000 and VAT of R1,500. The total is R11,500. If an extraction system swaps the subtotal and total, both amounts still appear on the original document. A system that checks only whether the required fields are present and numeric could accept the record.",
          "An arithmetic check catches the mismatch. The expected relationship between subtotal, tax, and total no longer holds. That gives the reviewer a specific reason to check the invoice.",
          "Other errors need different evidence. An invoice can balance and still name the wrong supplier. A bank payment can match an invoice amount while belonging to a different transaction. One valid relationship tells us something about the record, and other checks can catch errors it misses."
        ]
      },
      {
        "heading": "Checking the data at three points",
        "paragraphs": [
          "**Extraction.** Capture the values needed downstream, including amounts, currency, dates, and references. Keep enough source information for a reviewer to find the original value again.",
          "**Validation.** Test relationships within the record. Line items should explain the subtotal under the applicable rounding rules. Tax, discounts, and adjustments should explain the total. Credits should follow the convention used by the receiving system.",
          "**Reconciliation.** Compare the record with evidence outside the document, such as a ledger entry or a bank transaction. An amount can narrow the search, while a payment reference, date, or counterparty can help distinguish between plausible matches.",
          "The exception message matters too. “Two invoices have this amount and neither matches the payment reference” gives a reviewer a concrete next step."
        ]
      },
      {
        "heading": "How I’d evaluate an integrity check",
        "paragraphs": [
          "I’d start with known-good records and introduce one change at a time. Swap two amounts, reverse a sign, change a currency code, or duplicate a reference. Then I’d introduce cases where several values change together, including records that still balance.",
          "I’d measure how often corrupted records pass through, which checks catch them, and how often valid records are flagged unnecessarily. That last measure matters because a queue full of false alarms can make actual errors harder to find.",
          "The question behind FIN-ICB is whether we can catch errors while the evidence needed to resolve them is still available. For an AI-assisted financial workflow, that means producing a structured record someone can trace to its source, check against related evidence, and investigate when something doesn’t add up."
        ]
      }
    ]
  }
];

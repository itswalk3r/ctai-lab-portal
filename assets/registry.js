/* CTAI Lab Portal registry: every grade and session from SESSION_MAP.md.
   status: "ready" = portal tool built · "external" = runs on another site (guide in the session pack)
           "planned" = not built yet.  Add new tools here; the portal home page reads this list. */
window.CTAI_REGISTRY = {
  grades: [
    { grade: 3, strand: "CTAI", sessions: [
      { n: 1, title: "Secret Codes", blurb: "Caesar cipher wheel: encode, decode, then crack an unknown shift.", chapters: "Ch 1 What's in a Name?", tool: "Cipher Wheel", status: "ready", href: "tools/g3-cipher-wheel/index.html" },
      { n: 2, title: "Robo Rabbit", blurb: "Plan, run and debug arrow programs on a grid.", chapters: "Ch 3, 4, 10, 14", tool: "Grid Robot", status: "ready", href: "tools/g3-grid-robot/index.html" },
      { n: 3, title: "Mirror & Fold Lab", blurb: "Mirror pictures, fold and punch paper, and see block towers from every side.", chapters: "Ch 2, 5, 8, 14", tool: "Mirror & Fold Lab", status: "ready", href: "tools/g3-mirror-fold/index.html" }
    ]},
    { grade: 4, strand: "CTAI", sessions: [
      { n: 1, title: "Parity Magic", blurb: "How computers catch errors: find the flipped coin.", chapters: "Ch 3 Patterns Around Us", tool: "Parity Grid", status: "ready", href: "tools/g4-parity-grid/index.html" },
      { n: 2, title: "Sorting Network", blurb: "Numbers race through compare-and-swap gates.", chapters: "Ch 4 Thousands Around Us", tool: "Sorting Network", status: "ready", href: "tools/g4-sorting-network/index.html" },
      { n: 3, title: "Button Machines", blurb: "Input → rule → output, then build one in Scratch.", chapters: "Ch 7, 9, 10", tool: "Rule Machine → Scratch", status: "ready", href: "tools/g4-rule-machine/index.html" }
    ]},
    { grade: 5, strand: "CTAI & ML", sessions: [
      { n: 1, title: "Find the Fake Coin", blurb: "One by one, halving or splitting into three: how computers search.", chapters: "Ch 8 Weight and Capacity", tool: "Fake Coin Finder", status: "ready", href: "tools/g5-fake-coin/index.html" },
      { n: 2, title: "Guess the Rule", blurb: "Learn rules from examples, then watch a computer learn yours.", chapters: "Ch 6, 7, 9", tool: "Rule Learner", status: "ready", href: "tools/g5-rule-learner/index.html" },
      { n: 3, title: "Cat vs Dog Classifier", blurb: "Train your first AI model on photos and try to fool it.", chapters: "Ch 7, 15", tool: "Teachable Machine", status: "external", href: "https://teachablemachine.withgoogle.com/train/image" }
    ]},
    { grade: 6, strand: "CTAI & ML", sessions: [
      { n: 1, title: "Canteen Data Detective", blurb: "Read the canteen's sales, make a bar chart, spot patterns, then decide like an AI.", chapters: "AI Ch 2, 3 · CT Ch 4", tool: "Canteen Data Detective", status: "ready", href: "tools/g6-canteen-data/index.html" },
      { n: 2, title: "AI Plant Classification", blurb: "Train a multi-class plant classifier on real data.", chapters: "AI Ch 1–2, CT Ch 4", tool: "Teachable Machine", status: "external", href: "https://teachablemachine.withgoogle.com/train/image" },
      { n: 3, title: "Kindness Detector", blurb: "An AI that reads messages, inside a Scratch chat app.", chapters: "AI Ch 3–4", tool: "ML for Kids + Scratch", status: "external", href: "https://machinelearningforkids.co.uk" }
    ]},
    { grade: 7, strand: "CTAI & ML", sessions: [
      { n: 1, title: "How a Camera Sees", blurb: "Binary bulbs, pixel art, shades of grey, then your own webcam photo as numbers.", chapters: "CT Ch 3, AI Ch 1", tool: "How a Camera Sees", status: "ready", href: "tools/g7-camera-sees/index.html" },
      { n: 2, title: "Rock Paper Scissors AI", blurb: "Live computer vision: play against your own model.", chapters: "AI Ch 1–2", tool: "Teachable Machine", status: "external", href: "https://teachablemachine.withgoogle.com/train/image" },
      { n: 3, title: "Predict It", blurb: "A number-based model that predicts, plus charts.", chapters: "AI Ch 1, 3", tool: "ML for Kids + Scratch", status: "external", href: "https://machinelearningforkids.co.uk" }
    ]},
    { grade: 8, strand: "CTAI & ML", sessions: [
      { n: 1, title: "Rules vs Data", blurb: "Clean data, write rules, measure accuracy.", chapters: "AI Ch 1, CT Ch 5", tool: "Rule Builder & Accuracy Lab", status: "ready", href: "tools/g8-rules-vs-data/index.html" },
      { n: 2, title: "AI Project Lifecycle", blurb: "A waste-sorter from problem to reflection.", chapters: "AI Ch 1–2", tool: "Teachable Machine + Lifecycle Canvas", status: "ready", href: "tools/g8-lifecycle-canvas/index.html" },
      { n: 3, title: "Bias Audit: Fix the Model", blurb: "Break a model with lopsided data, then fix it.", chapters: "AI Ch 3–4", tool: "Teachable Machine + Bias Results Sheet", status: "ready", href: "tools/g8-bias-results/index.html" }
    ]}
  ]
};

/* Shared helper: ?embed=1 hides the header bar when a tool sits inside the LMS. */
(function () {
  if (new URLSearchParams(location.search).get("embed") === "1") {
    document.documentElement.classList.add("embed");
    document.addEventListener("DOMContentLoaded", function () { document.body.classList.add("embed"); });
  }
})();

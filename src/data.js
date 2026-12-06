// Content ported 1:1 from ~/workspace/your_files/phys102-final-study-guide-DRAFT.md
// (finalized Dec 5, 2026 from the verified Canvas inventory, PHYS 102 Section 005,
// Prof. Keun Hyuk "Ken" Ahn). Nothing condensed, nothing invented, no video links.

export const EXAM_INTEL = {
  date: "Wed Dec 16, 2026, 8:30–11:00 AM",
  dateNote: "Working date from the exam schedule; Canvas still lists the date/time/room as TBA",
  room: "ME 224",
  roomNote: "Working room — confirm when Canvas posts it",
  format: "Comprehensive, 2.5 hours, ALL multiple-choice, scantron (cards collected at end), no partial credit",
  weight: "Final 32% of grade; three common exams 51% (17% each); homework 7%; in-class quizzes 10%",
  cutoffs: "A 84%, B+ 76%, B 68%, C+ 60%, C 52%, D 44%, F below 44%; C or better required for further physics courses",
  calculator: "Non-programmable scientific only; sharing prohibited (see “Approved Calculator Policy” on the Canvas syllabus page)",
  formulaSheet: "102_Formula_Sheet.pdf is posted in Canvas Files — use it as your reference sheet",
  bring: "Photo ID, #2 pencil (scantron)",
  sameDay: "MATH 138 final is the same day, 3:15–5:45 PM (CULM Lecture 1). Plan a real break between exams.",
  standing: "PHYS 102 grade C+; Exam 1 10/15, Exam 2 6/15 (Exam 2 topics are your weakest — extra practice added to Ch 4 and Ch 5), Exam 3 grade not yet posted",
  practiceFinal: "No practice final was posted as of Dec 5. Prof. Ahn posted practice sets for Exams 1, 2, and 3 only. No final-exam review module exists. The cumulative mixed practice set at the end of this guide is your practice exam.",
  videos: "There are no video links anywhere in Canvas. Lectures are in person; the Panopto page is blank and no recorded lectures are posted.",
  lab: "PHYS 102A (lab): “There is no exam in the lab course.” Grading is attendance 40% + lab reports 60%. Lab 103 report due Dec 7, Lab 121 due Dec 14.",
  priorFormat: "Prior common exams were ~15 MC questions in 90 minutes; the final is longer, so expect more questions, but the exact count is not posted.",
};

export const CHECKLIST = [
  {
    group: "Ch 1 — Measurement, units, significant figures",
    items: [
      "SI base units and prefixes (k, M, c, m, μ, n)",
      "Unit conversion chains; squaring/cubing conversions for area/volume",
      "Significant figures; scientific notation",
    ],
  },
  {
    group: "Ch 2 — 1D kinematics",
    items: [
      "The four constant-acceleration equations (know which unknown each one skips)",
      "Average vs. instantaneous velocity; acceleration from v–t graphs",
      "Free fall (a = −g); sign discipline",
    ],
  },
  {
    group: "Ch 3 — Vectors, 2D motion, projectiles",
    items: [
      "Vector components, magnitude, direction; adding vectors by components",
      "Projectile motion: independent x/y motion, time to top, max height, flight time, range",
      "Relative velocity",
    ],
  },
  {
    group: "Ch 4 — Newton's laws, friction, free-body diagrams",
    items: [
      "Newton's three laws; F = ma per axis; free-body diagrams",
      "Weight, normal force, tension; Atwood machine",
      "Static vs. kinetic friction; inclined planes; apparent weight",
    ],
  },
  {
    group: "Ch 5 — Circular motion & gravitation",
    items: [
      "Centripetal acceleration and force; which real force supplies it",
      "Flat curves (friction), banked curves, vertical circles / loop-the-loop",
      "Universal gravitation; g at height; satellite speed (Kepler's laws are excluded from the final)",
    ],
  },
  {
    group: "Ch 6 — Work & energy",
    items: [
      "Work (W = Fd cos θ); work–energy theorem",
      "Gravitational and elastic potential energy; Hooke's law; spring work (x², not (Δx)²)",
      "Conservation of mechanical energy; friction work (path-dependent)",
      "Power (P = W/t = Fv)",
    ],
  },
  {
    group: "Ch 7 — Momentum, impulse, collisions",
    items: [
      "Momentum and impulse (J = FΔt = Δp)",
      "Conservation of momentum (per axis); elastic, inelastic, perfectly inelastic collisions",
      "2D collisions; center of mass; ballistic-pendulum two-step pattern",
    ],
  },
  {
    group: "Ch 8 — Rotation",
    items: [
      "Angular position, velocity, acceleration; arc length s = rθ; v = rω; a_t = rα; a_c = v²/r",
      "Constant-α equations (twins of Ch 2); rpm → rad/s",
      "Torque (τ = rF sin φ); sign conventions",
    ],
  },
  {
    group: "Ch 5 §5–7 — The Law of Gravity (post-Exam 3, EMPHASIZED)",
    items: [
      "Universal gravitation F = Gm₁m₂/r²; g = GM/r² at height; weightlessness",
      "Satellite speed v = √(GM/r); Kepler's laws excluded",
      "Giancoli Ch 5 textbook problems 28, 30, 31, 46",
    ],
  },
  {
    group: "Ch 9 — Static Equilibrium (post-Exam 3, EMPHASIZED)",
    items: [
      "Two conditions for equilibrium: ΣF = 0 and Στ = 0",
      "Choosing the torque axis to eliminate an unknown force",
      "Center of gravity; stability and base of support",
      "Giancoli Ch 9 textbook problems 2, 4, 6, 12, 13, 17",
    ],
  },
  {
    group: "Final polish",
    items: [
      "Cumulative mixed practice (10 problems, answers in this guide)",
      "One-page formula sheet — reproduce from memory",
      "Exam tactics (easy questions first, estimate before calculating, units, diagrams, signs, sig figs)",
      "No practice final was posted (as of Dec 5) — the cumulative mixed practice in this guide is your practice exam",
    ],
  },
];

export const SCOPE_INTRO =
  "Final scope is confirmed comprehensive: Ch 1 through Ch 9 §1–4 plus Ch 5 §5–7 (gravity). Ch 8 §4–8 (rotational dynamics / angular momentum) is not in scope and is not in this guide. Post-Exam 3 topics — Ch 9 Static Equilibrium and Ch 5 §5–7 Gravity — are emphasized on the final.";

export const SCOPE_MAP = [
  { exam: "Exam 1 (Oct 7)", scope: "Math Review; Ch 1 §1–6; Ch 2 §1–8; Ch 3 §1–6" },
  { exam: "Exam 2 (Nov 4)", scope: "Ch 4; Ch 5 §1–4; Ch 6 §1 and 3" },
  { exam: "Exam 3 (Dec 2)", scope: "Ch 6 §4–7, 9, 10; Ch 7 (all); Ch 8 §1–3 (angular kinematics, torque intro)" },
  {
    exam: "Post-Exam 3 — EMPHASIZED on the final",
    scope:
      "Ch 9 §1–4 Static Equilibrium (lecture Dec 9; textbook problems 2, 4, 6, 12, 13, 17) and Ch 5 §5–7 The Law of Gravity, excluding Kepler's Laws (lecture Dec 10; problems 28, 30, 31, 46)",
  },
];

export const SCOPE_NOTES = [
  "Final scope — confirmed comprehensive: everything above, Ch 1 through Ch 9 §1–4 plus Ch 5 §5–7. Textbook: Giancoli, Physics — Principles with Applications, 7th ed. (Pearson); homework was Mastering Physics.",
  "Ch 8 §4–8 (rotational dynamics, moment of inertia, rotational KE, angular momentum) is NOT in scope. The unconfirmed skeleton has been deleted from this guide — do not study it.",
  "Your weakest area is Exam 2 (6/15): Ch 4, Ch 5 §1–4, and Ch 6 §1 and 3. Extra practice problems have been added to Ch 4 and Ch 5 in this guide. Weight those chapters heaviest in your review.",
  "Exam 3 grade — not yet posted as of Dec 5. Your estimate was 10/15. Use the Exam 3 guide to re-check the questions you were unsure about.",
];

export const FILES = {
  lectures:
    "Exactly 20 lecture PDFs in Canvas Files — L1, L2, L3, L4, L5, L6–L7, L8–L9, L10, L11, L12, L13, L14, L15–L16, L17–L18, L19, L20–L21, L22–L23, L24–L25, L26, L27–L28. (The PDFs are not labeled by chapter in Canvas, so work from this guide's chapter order and match by topic.)",
  formulaSheet: "102_Formula_Sheet.pdf in Canvas Files.",
  calculator:
    "“Approved Calculator Policy” on the Canvas syllabus page — non-programmable scientific calculators only, no sharing.",
  practiceSets: [
    {
      label: "Exam 1",
      text: "Practice Exam #1, #2, #3 + Spring 2026 Exam 1 practice problems. Answer key posted.",
    },
    { label: "Exam 2", text: "Practice Exam + practice problems. Answer key posted." },
    { label: "Exam 3", text: "Practice Exam + Spring 2026 Exam 3 practice problems." },
  ],
  noFinal: "No final-exam review module and no practice final were posted as of Dec 5.",
  noVideos: "No videos: no video links anywhere in Canvas; lectures are in person only.",
};

export const HOW_TO_USE = [
  "Read the “big idea” of each chapter first. If you can say the idea in one sentence, the formulas follow.",
  "Work every worked example on paper before reading the solution. Cover the solution, try it, then compare.",
  "Do the practice problems at the end of each chapter. Answers are given; short solution sketches follow the answer so you can find your error.",
  "Use the master topic list at the top — the complete checklist of everything the final can cover. Work through it in any order and check off each topic as you finish it.",
  "Reuse the earlier guides instead of re-learning from scratch: the Exam 1 review deck (Ch 1–3), the Exam 2 guide (Ch 4–6), the Exam 3 guide (Ch 6–8 §1–3), and the solved practice exams (PDF + HTML), including the 30-problem practice sets.",
];

export const ONE_SKILL = {
  title: "Pick the right tool before you touch a number.",
  items: [
    { tool: "Energy (Ch 6)", when: "Heights, distances, springs, speeds" },
    { tool: "Momentum (Ch 7)", when: "Collisions, sticking, explosions, recoil" },
    { tool: "Rotation (Ch 8)", when: "Something spins, rolls, or twists" },
    { tool: "Kinematics (Ch 2 / Ch 8 §2)", when: "The question asks for a time — neither conservation law helps; go back to kinematics" },
    { tool: "Free-body diagram first (Ch 4–5)", when: "Forces, friction, acceleration" },
  ],
};

export const CHAPTERS = [
  {
    id: "ch1",
    num: "Chapter 1",
    title: "Measurement, Units, Significant Figures",
    bigIdea:
      "Physics answers are numbers with units. A number without a unit is meaningless, and the exam punishes unit errors more than arithmetic errors. Most Ch 1 questions are unit conversions and significant figures — free points if you are careful.",
    concepts: [
      { label: "SI base units", text: "length m, mass kg, time s. Everything else is built from these." },
      { label: "Prefixes", text: "$k$ ($10^3$), $M$ ($10^6$), $c$ ($10^{-2}$), $m$ ($10^{-3}$), $\\mu$ ($10^{-6}$), $n$ ($10^{-9}$)." },
      { label: "Conversion chains", text: "multiply by fractions equal to 1, e.g. $1\\,\\text{ft} = 12\\,\\text{in}$, $1\\,\\text{in} = 2.54\\,\\text{cm}$. Cube the conversion for volumes: $1\\,\\text{ft}^3 = (30.48\\,\\text{cm})^3$." },
      { label: "Significant figures", text: "the answer has no more sig figs than the least-precise input. Trailing zeros after a decimal point count; leading zeros do not." },
      { label: "Scientific notation", text: "one digit before the decimal point, e.g. $4.7 \\times 10^8$." },
    ],
    examples: [
      {
        title: "Worked example 1.1 — Unit conversion (volume)",
        problem:
          "A box measures $2.1\\,\\text{in} \\times 3\\,\\text{in} \\times 10\\,\\text{in}$. What is its volume in $\\text{m}^3$?",
        steps: [
          "Volume $= 2.1 \\times 3 \\times 10 = 63\\,\\text{in}^3$.",
          "$1\\,\\text{in} = 0.0254\\,\\text{m}$, so $1\\,\\text{in}^3 = (0.0254)^3 = 1.64 \\times 10^{-5}\\,\\text{m}^3$.",
          "$V = 63 \\times 1.64 \\times 10^{-5} = 1.03 \\times 10^{-3}\\,\\text{m}^3 \\approx 10^{-3}\\,\\text{m}^3$.",
        ],
      },
    ],
    traps: [
      "Forgetting to cube (or square) a conversion for volume (or area).",
      "Reporting 5 sig figs when the inputs have 2. Round to the input precision.",
      "Mixing up milli ($10^{-3}$) and mega ($10^6$).",
    ],
    practice: [
      {
        q: "Convert $60.4\\,\\text{mi/h}$ to $\\text{m/s}$ ($1\\,\\text{mi} = 1609\\,\\text{m}$).",
        a: "$27.0\\,\\text{m/s}$.",
        note: "($60.4 \\times 1609 / 3600 = 27.0$.)",
      },
      {
        q: "How many seconds are in $15$ years?",
        a: "$4.7 \\times 10^8\\,\\text{s}$.",
        note: "($15 \\times 365 \\times 24 \\times 3600 = 4.73 \\times 10^8$.)",
      },
      {
        q: "A hydrant supplies $133\\,\\text{ft}^3/\\text{min}$. Express this in $\\text{cm}^3/\\text{h}$.",
        a: "$2.26 \\times 10^8\\,\\text{cm}^3/\\text{h}$.",
        note: "($1\\,\\text{ft}^3 = 28{,}317\\,\\text{cm}^3$; $133 \\times 28{,}317 \\times 60$.)",
      },
    ],
  },
  {
    id: "ch2",
    num: "Chapter 2",
    title: "1D Kinematics",
    bigIdea:
      "Kinematics describes how things move — position, velocity, acceleration — without asking why. Four equations cover all constant-acceleration motion. Your only job is to pick the one that has what you want and does not need what you do not have.",
    concepts: [
      { label: "Average velocity", text: "$v_{\\text{avg}} = \\Delta x / \\Delta t$. Instantaneous velocity: slope of the tangent to the $x$–$t$ graph." },
      { label: "Acceleration", text: "$a = \\Delta v / \\Delta t$. Slope of the $v$–$t$ graph; area under the $v$–$t$ graph is $\\Delta x$." },
      { label: "The four constant-acceleration equations", text: "take the direction of motion as $+$." },
      { label: "Free fall", text: "$a = -g = -9.80\\,\\text{m/s}^2$ (up is $+$). Dropped from rest means $v_0 = 0$." },
      { label: "Sign discipline", text: "an object thrown upward has $a = -g$ the whole flight — even at the top, where $v = 0$ but $a \\neq 0$." },
    ],
    table: {
      headers: ["Equation", "Use when you do NOT know"],
      rows: [
        ["$v = v_0 + at$", "displacement $\\Delta x$"],
        ["$\\Delta x = v_0 t + \\tfrac{1}{2}at^2$", "final velocity $v$"],
        ["$v^2 = v_0^2 + 2a\\Delta x$", "time $t$"],
        ["$\\Delta x = \\tfrac{1}{2}(v_0 + v)t$", "acceleration $a$"],
      ],
    },
    examples: [
      {
        title: "Worked example 2.1 — Braking distance",
        problem:
          "A car at $20\\,\\text{m/s}$ brakes with $a = -4.0\\,\\text{m/s}^2$. How far does it travel before stopping, and how long does it take?",
        steps: [
          "No $t$ wanted first → $v^2 = v_0^2 + 2a\\Delta x$: $0 = 400 + 2(-4.0)\\Delta x$ → $\\Delta x = 400/8.0 = 50\\,\\text{m}$.",
          "Time: $v = v_0 + at$ → $0 = 20 - 4.0t$ → $t = 5.0\\,\\text{s}$.",
        ],
      },
      {
        title: "Worked example 2.2 — Dropped stone",
        problem:
          "A stone is dropped from a bridge and hits the water $2.3\\,\\text{s}$ later. How high is the bridge?",
        steps: [
          "$v_0 = 0$, $h = \\tfrac{1}{2}gt^2 = 4.9(2.3)^2 = 4.9 \\times 5.29 = 25.9\\,\\text{m} \\approx 26\\,\\text{m}$.",
        ],
      },
    ],
    traps: [
      "“Dropped” means $v_0 = 0$; “thrown downward” does not.",
      "At the top of a toss, velocity is zero but acceleration is still $-g$.",
      "$\\Delta y$ is negative when the object ends below where it started. A ball thrown up from a 12 m flagpole that hits the ground in 2.0 s: $\\Delta y = -12\\,\\text{m}$, so $-12 = 2.0v_0 - 19.6$ → $v_0 = 3.8\\,\\text{m/s}$.",
    ],
    practice: [
      {
        q: "An airplane accelerates from rest at $10.8\\,\\text{m/s}^2$ down a $400\\,\\text{m}$ runway. Speed at takeoff?",
        a: "$93.0\\,\\text{m/s}$.",
        note: "($v^2 = 2(10.8)(400) = 8640$.)",
      },
      {
        q: "A car at $32.0\\,\\text{m/s}$ brakes at $3.50\\,\\text{m/s}^2$. Stopping distance?",
        a: "$146\\,\\text{m}$.",
        note: "($\\Delta x = 32^2/(2 \\times 3.50)$.)",
      },
      {
        q: "A ball is thrown straight up at $15\\,\\text{m/s}$. Max height and total flight time?",
        a: "$h_{\\max} = 11.5\\,\\text{m}$, $t_{\\text{total}} = 3.06\\,\\text{s}$.",
        note: "($h = v_0^2/2g = 225/19.6$; $t_{\\text{up}} = 15/9.8 = 1.53\\,\\text{s}$, double it.)",
      },
    ],
  },
  {
    id: "ch3",
    num: "Chapter 3",
    title: "Vectors, 2D Motion, Projectiles",
    bigIdea:
      "Motion in two dimensions is two independent 1D motions sharing one clock. Split every vector into $x$ and $y$ components, solve each direction separately, and recombine only at the end.",
    concepts: [
      { label: "Components", text: "$A_x = A\\cos\\theta$, $A_y = A\\sin\\theta$ ($\\theta$ from the $+x$ axis). Magnitude $A = \\sqrt{A_x^2 + A_y^2}$, direction $\\tan\\theta = A_y/A_x$." },
      { label: "Adding vectors", text: "add components, never magnitudes (unless they point the same way)." },
      { label: "Projectile motion (no air resistance)", text: "$a_x = 0$, $a_y = -g$." },
      { text: "$v_x = v_{0x} = v_0\\cos\\theta$ (constant the whole flight)." },
      { text: "$v_y = v_{0y} - gt$, $y = v_{0y}t - \\tfrac{1}{2}gt^2$." },
      { text: "Time to top: $t_{\\text{top}} = v_{0y}/g$. Max height: $h = v_{0y}^2/2g$." },
      { text: "Total flight time (same landing height): $t = 2v_{0y}/g$." },
      { text: "Range: $R = v_0^2 \\sin 2\\theta / g$ — maximum at $\\theta = 45°$." },
      { label: "Relative velocity", text: "$\\vec v_{A/B} = \\vec v_A - \\vec v_B$ (vector subtraction)." },
    ],
    examples: [
      {
        title: "Worked example 3.1 — Projectile",
        problem:
          "A ball is launched at $20\\,\\text{m/s}$ at $30°$ above horizontal from flat ground. Find max height, flight time, and range.",
        steps: [
          "$v_{0x} = 20\\cos30° = 17.3\\,\\text{m/s}$; $v_{0y} = 20\\sin30° = 10.0\\,\\text{m/s}$.",
          "$t_{\\text{top}} = 10.0/9.8 = 1.02\\,\\text{s}$; $h = 10.0^2/(2 \\times 9.8) = 5.1\\,\\text{m}$.",
          "$t_{\\text{total}} = 2.04\\,\\text{s}$; $R = v_{0x} t = 17.3 \\times 2.04 = 35.3\\,\\text{m}$ (check: $R = 400\\sin60°/9.8 = 35.4\\,\\text{m}$ ✓).",
        ],
      },
    ],
    traps: [
      "Horizontal velocity never changes in projectile motion. A ball thrown from a 50 m building at $5.0\\,\\text{m/s}$, $30°$ above horizontal still has $v_x = 4.3\\,\\text{m/s}$ when it lands — the height is irrelevant to $v_x$.",
      "Range is symmetric: $30°$ and $60°$ give the same range (same $\\sin 2\\theta$).",
      "When the landing height differs from the launch height, the $R = v_0^2\\sin2\\theta/g$ shortcut does not apply — solve $y(t) = y_{\\text{final}}$ instead.",
    ],
    practice: [
      {
        q: "A projectile is fired at $25\\,\\text{m/s}$ at $40°$. Max height and range on flat ground?",
        a: "$h = 13.2\\,\\text{m}$, $R = 62.8\\,\\text{m}$.",
        note: "($v_{0y} = 16.1$; $h = 16.1^2/19.6 = 13.2$; $R = 625\\sin80°/9.8 = 62.8$.)",
      },
      {
        q: "A ball rolls off a $1.2\\,\\text{m}$-high table at $3.0\\,\\text{m/s}$ horizontally. How far from the table base does it land?",
        a: "$1.48\\,\\text{m}$.",
        note: "($t = \\sqrt{2(1.2)/9.8} = 0.495\\,\\text{s}$; $x = 3.0 \\times 0.495$.)",
      },
      {
        q: "Two vectors: $\\vec A = 3\\hat i + 4\\hat j$, $\\vec B = -2\\hat i + 1\\hat j$. $|\\vec A + \\vec B|$ and its angle?",
        a: "$5.10$ at $78.7°$ above $+x$.",
        note: "($\\vec A + \\vec B = 1\\hat i + 5\\hat j$; $|\\cdot| = \\sqrt{26} = 5.10$; $\\theta = \\tan^{-1}(5/1) = 78.7°$.)",
      },
    ],
  },
  {
    id: "ch4",
    num: "Chapter 4",
    title: "Newton's Laws, Friction, Free-Body Diagrams",
    bigIdea:
      "Forces cause acceleration: $\\vec F_{\\text{net}} = m\\vec a$. Every Ch 4 problem is the same three steps: draw the free-body diagram, write $F_{\\text{net}} = ma$ per axis, solve. If you skip the diagram, you will miss a force.",
    concepts: [
      { label: "1st law", text: "no net force → no acceleration (rest stays at rest, motion stays uniform)." },
      { label: "2nd law", text: "$\\sum \\vec F = m\\vec a$ — a vector equation; apply it separately in $x$ and $y$." },
      { label: "3rd law", text: "forces come in equal-and-opposite pairs on different objects. Action–reaction pairs never cancel in one object's FBD." },
      { label: "Weight", text: "$W = mg$. Normal force: perpendicular to the surface, magnitude adjusts to the situation — it is $mg$ only on a flat surface with no vertical push." },
      { label: "Friction", text: "static $f_s \\le \\mu_s N$ (matches the push, up to a max); kinetic $f_k = \\mu_k N$ (constant while sliding). Friction opposes relative motion." },
      { label: "Inclined plane", text: "along the slope, gravity pulls with $mg\\sin\\theta$; normal is $N = mg\\cos\\theta$." },
      { label: "Tension", text: "pulls away from the object along the rope; Atwood machine: $a = (m_1 - m_2)g/(m_1 + m_2)$ for two masses over a pulley." },
      { label: "Apparent weight", text: "what a scale reads = normal force. Accelerating up → heavier; accelerating down → lighter; free fall → zero." },
    ],
    examples: [
      {
        title: "Worked example 4.1 — Block on an incline with friction",
        problem:
          "A $5.0\\,\\text{kg}$ block slides down a $30°$ incline with $\\mu_k = 0.20$. Find its acceleration.",
        steps: [
          "Along the slope: $mg\\sin\\theta - f_k = ma$; $N = mg\\cos\\theta$.",
          "$f_k = \\mu_k mg\\cos\\theta = 0.20 \\times 5.0 \\times 9.8 \\times 0.866 = 8.49\\,\\text{N}$.",
          "$mg\\sin\\theta = 5.0 \\times 9.8 \\times 0.5 = 24.5\\,\\text{N}$.",
          "$a = (24.5 - 8.49)/5.0 = 3.2\\,\\text{m/s}^2$ down the slope.",
          "Shortcut: $a = g(\\sin\\theta - \\mu_k\\cos\\theta) = 9.8(0.500 - 0.173) = 3.2\\,\\text{m/s}^2$.",
        ],
      },
      {
        title: "Worked example 4.2 — Atwood machine",
        problem:
          "Masses $3.0\\,\\text{kg}$ and $2.0\\,\\text{kg}$ hang over a light pulley. Find $a$ and the tension $T$.",
        steps: [
          "$a = (3.0 - 2.0)(9.8)/(3.0 + 2.0) = 9.8/5.0 = 1.96\\,\\text{m/s}^2$.",
          "For the $2.0\\,\\text{kg}$ mass (accelerating up): $T - m_2 g = m_2 a$ → $T = 2.0(9.8 + 1.96) = 23.5\\,\\text{N}$.",
        ],
      },
    ],
    traps: [
      "Normal force is not automatically $mg$ — on an incline it is $mg\\cos\\theta$, and with a vertical push/pull it changes.",
      "Static friction is a maximum, not a value: $f_s$ is whatever it needs to be up to $\\mu_s N$. A block at rest on a flat surface with no push has $f_s = 0$.",
      "Action–reaction pairs act on different bodies — they never appear as two arrows on the same FBD.",
    ],
    weakNote: "Exam 2 was your weakest (6/15) — two extra problems added here.",
    practice: [
      {
        q: "A $10\\,\\text{kg}$ box is pushed across a floor ($\\mu_k = 0.30$) at constant velocity. Applied force?",
        a: "$29.4\\,\\text{N}$.",
        note: "($F = f_k = \\mu_k mg = 0.30 \\times 98$.)",
      },
      {
        q: "What minimum horizontal force starts a $20\\,\\text{kg}$ crate moving if $\\mu_s = 0.45$?",
        a: "$88.2\\,\\text{N}$.",
        note: "($F_{\\min} = \\mu_s mg = 0.45 \\times 196$.)",
      },
      {
        q: "A $60\\,\\text{kg}$ person stands in an elevator accelerating upward at $2.0\\,\\text{m/s}^2$. Scale reading?",
        a: "$708\\,\\text{N}$ (≈ $72\\,\\text{kg}$).",
        note: "($N = m(g + a) = 60 \\times 11.8 = 708$.)",
      },
      {
        q: "A $1200\\,\\text{kg}$ car accelerates from rest to $25\\,\\text{m/s}$ in $8.0\\,\\text{s}$. What is the net horizontal force on the car?",
        a: "$3750\\,\\text{N}$.",
        note: "($a = 25/8.0 = 3.13\\,\\text{m/s}^2$; $F = ma = 1200 \\times 3.13$.)",
      },
      {
        q: "A $2.0\\,\\text{kg}$ block on a horizontal surface is pulled by a $12\\,\\text{N}$ force at $30°$ above horizontal; $\\mu_k = 0.25$. Find its acceleration.",
        a: "$3.5\\,\\text{m/s}^2$.",
        note: "($N = mg - F\\sin30° = 19.6 - 6.0 = 13.6\\,\\text{N}$; $f_k = 0.25 \\times 13.6 = 3.4\\,\\text{N}$; $F_x = 12\\cos30° = 10.4\\,\\text{N}$; $a = (10.4 - 3.4)/2.0$.)",
      },
    ],
  },
  {
    id: "ch5",
    num: "Chapter 5",
    title: "Circular Motion & Gravitation",
    bigIdea:
      "Anything moving in a circle is accelerating toward the center — even at constant speed. That centripetal acceleration needs a real force pointing inward. Identify which force plays that role (tension, friction, gravity, normal) and the problem is half solved.",
    concepts: [
      { label: "Centripetal acceleration", text: "$a_c = v^2/r = \\omega^2 r$, always toward the center." },
      { label: "Centripetal force", text: "$F_c = mv^2/r$ — this is a role, not a new force; some real force (or component) must supply it." },
      { label: "Angular speed", text: "$\\omega = v/r$ (rad/s). Period $T = 2\\pi r/v = 2\\pi/\\omega$." },
      { label: "Flat curve (friction supplies $F_c$)", text: "$v_{\\max} = \\sqrt{\\mu_s g r}$." },
      { label: "Banked curve (no friction needed)", text: "$\\tan\\theta = v^2/rg$." },
      { label: "Vertical circle", text: "at the top, $mg + N = mv^2/r$; minimum speed to stay on track (loop-the-loop): $v_{\\min} = \\sqrt{gr}$ (when $N = 0$)." },
      { label: "Universal gravitation", text: "$F = G m_1 m_2 / r^2$, $G = 6.67 \\times 10^{-11}\\,\\text{N·m}^2/\\text{kg}^2$." },
      { label: "$g$ at height", text: "$g = GM/r^2$ where $r$ is distance from Earth's center." },
      { label: "Satellite speed", text: "$v = \\sqrt{GM/r}$. Kepler's 3rd law (the period formula $T = 2\\pi\\sqrt{r^3/GM}$) is NOT on the final — excluded. See the dedicated §5–7 section after this chapter for the emphasized gravity material." },
    ],
    examples: [
      {
        title: "Worked example 5.1 — Flat curve",
        problem:
          "A car takes a flat curve of radius $50\\,\\text{m}$. $\\mu_s = 0.60$ between tires and road. Max speed without skidding?",
        steps: [
          "Friction supplies the centripetal force: $\\mu_s mg = mv^2/r$.",
          "$v_{\\max} = \\sqrt{\\mu_s g r} = \\sqrt{0.60 \\times 9.8 \\times 50} = \\sqrt{294} = 17.1\\,\\text{m/s}$ ($\\approx 62\\,\\text{km/h}$).",
        ],
      },
      {
        title: "Worked example 5.2 — Loop-the-loop",
        problem:
          "What minimum speed must a cart have at the top of a $10\\,\\text{m}$-radius loop to stay on the track?",
        steps: [
          "At the top, gravity alone supplies $F_c$ when $N = 0$: $mg = mv^2/r$.",
          "$v_{\\min} = \\sqrt{gr} = \\sqrt{9.8 \\times 10} = 9.9\\,\\text{m/s}$.",
        ],
      },
    ],
    traps: [
      "There is no outward “centrifugal force” in the inertial frame. The only radial force is inward.",
      "$F_c = mv^2/r$ is not an extra force to add to the FBD — it is what the real forces must add up to.",
      "For satellites, $r$ is measured from Earth's center, not its surface: $r = R_{\\text{Earth}} + h$.",
    ],
    weakNote: "Exam 2 was your weakest (6/15) — two extra problems added here.",
    practice: [
      {
        q: "A $1200\\,\\text{kg}$ car rounds a flat $80\\,\\text{m}$ curve at $20\\,\\text{m/s}$. What friction force is needed?",
        a: "$6000\\,\\text{N}$.",
        note: "($F = mv^2/r = 1200 \\times 400/80$.)",
      },
      {
        q: "A highway curve of radius $150\\,\\text{m}$ is banked for $25\\,\\text{m/s}$ with no friction. Banking angle?",
        a: "$23°$.",
        note: "($\\tan\\theta = 625/(9.8 \\times 150) = 0.425$.)",
      },
      {
        q: "A satellite orbits $400\\,\\text{km}$ above Earth ($R_E = 6.38 \\times 10^6\\,\\text{m}$, $M_E = 5.97 \\times 10^{24}\\,\\text{kg}$). Its speed?",
        a: "$7.67\\,\\text{km/s}$.",
        note: "($v = \\sqrt{GM/r}$, $r = 6.78 \\times 10^6\\,\\text{m}$; $v = \\sqrt{5.87 \\times 10^7}$.)",
      },
      {
        q: "A $0.50\\,\\text{kg}$ ball on a $0.80\\,\\text{m}$ string is swung in a horizontal circle at $3.0\\,\\text{rev/s}$. What is the tension in the string?",
        a: "$\\approx 142\\,\\text{N}$.",
        note: "($\\omega = 3.0 \\times 2\\pi = 18.8\\,\\text{rad/s}$; $v = \\omega r = 15.1\\,\\text{m/s}$; $F = mv^2/r = 0.50 \\times 227/0.80$.)",
      },
      {
        q: "A $500\\,\\text{kg}$ roller coaster car goes over a hill crest of radius $12\\,\\text{m}$ at $10\\,\\text{m/s}$. What is the normal force at the crest?",
        a: "$733\\,\\text{N}$.",
        note: "($N = mg - mv^2/r = 4900 - 500 \\times 100/12 = 4900 - 4167$.)",
      },
    ],
  },
];

CHAPTERS.push(
  {
    id: "ch5g",
    num: "Chapter 5 §5–7",
    title: "The Law of Gravity (post-Exam 3, EMPHASIZED on the final)",
    bigIdea:
      "Gravity is the same force that drops an apple and holds the Moon in orbit. The final emphasizes this section (lecture Dec 10), and it is new material since Exam 3 — study it fresh, not as a re-read of Ch 5 §1–4.",
    concepts: [
      { label: "Universal gravitation", text: "$F = G m_1 m_2 / r^2$, $G = 6.67 \\times 10^{-11}\\,\\text{N·m}^2/\\text{kg}^2$. $r$ is the distance between the centers of the two masses. Inverse-square: double the distance → one-quarter the force." },
      { label: "$g$ at height", text: "$g = GM/r^2$ where $r$ is measured from Earth's center: $r = R_{\\text{Earth}} + h$, $R_{\\text{Earth}} = 6.38 \\times 10^6\\,\\text{m}$, $M_{\\text{Earth}} = 5.97 \\times 10^{24}\\,\\text{kg}$, $GM_{\\text{Earth}} = 3.98 \\times 10^{14}\\,\\text{m}^3/\\text{s}^2$." },
      { label: "Satellite speed (circular orbit)", text: "gravity supplies the centripetal force, $GMm/r^2 = mv^2/r$ → $v = \\sqrt{GM/r}$. Faster orbit = lower orbit." },
      { label: "Weightlessness", text: "an orbiting astronaut feels weightless not because gravity is gone (it is ~90% of surface $g$ in low orbit) but because astronaut and spacecraft are in free fall together — there is no normal force." },
      { label: "Kepler's Laws are EXCLUDED from the final", text: "Do not study the period formula $T = 2\\pi\\sqrt{r^3/GM}$." },
    ],
    examples: [
      {
        title: "Worked example G.1 — g at altitude",
        problem:
          "A satellite orbits $2.0 \\times 10^6\\,\\text{m}$ above Earth's surface. What is $g$ there?",
        steps: [
          "$r = R_{\\text{Earth}} + h = 6.38 \\times 10^6 + 2.0 \\times 10^6 = 8.38 \\times 10^6\\,\\text{m}$.",
          "$g = GM/r^2 = 3.98 \\times 10^{14} / (8.38 \\times 10^6)^2 = 3.98 \\times 10^{14} / 7.02 \\times 10^{13} = 5.7\\,\\text{m/s}^2$.",
          "About 58% of surface gravity — far from zero.",
        ],
      },
      {
        title: "Worked example G.2 — Satellite speed",
        problem:
          "What speed keeps a satellite in a circular orbit at $r = 8.0 \\times 10^6\\,\\text{m}$ from Earth's center?",
        steps: [
          "$v = \\sqrt{GM/r} = \\sqrt{3.98 \\times 10^{14} / 8.0 \\times 10^6} = \\sqrt{4.98 \\times 10^7} = 7.1 \\times 10^3\\,\\text{m/s} \\approx 7.1\\,\\text{km/s}$.",
        ],
      },
    ],
    traps: [
      "$r$ is center-to-center. For a satellite $400\\,\\text{km}$ up, $r = 6.38 \\times 10^6 + 0.40 \\times 10^6 = 6.78 \\times 10^6\\,\\text{m}$ — using $400\\,\\text{km}$ alone is wrong by a factor of ~17.",
      "Weightlessness $\\neq$ no gravity. If gravity vanished, the satellite would fly off in a straight line.",
      "Kepler's 3rd law is out — if a question asks for an orbital period, that is a trap; the final's gravity questions use $F = Gm_1m_2/r^2$, $g = GM/r^2$, and $v = \\sqrt{GM/r}$.",
    ],
    practice: [
      {
        q: "What is the gravitational force between two $1000\\,\\text{kg}$ masses $2.0\\,\\text{m}$ apart?",
        a: "$1.7 \\times 10^{-5}\\,\\text{N}$.",
        note: "($F = 6.67 \\times 10^{-11} \\times 10^6 / 4.0$.)",
      },
      {
        q: "A planet has twice Earth's mass and $1.5\\times$ Earth's radius. What is $g$ on its surface?",
        a: "$8.7\\,\\text{m/s}^2$.",
        note: "($g = G(2M)/(1.5R)^2 = (2/2.25) \\times 9.8$.)",
      },
      {
        q: "Explain in one sentence why astronauts in orbit feel weightless even though gravity there is ~90% of surface gravity.",
        a: "They and the spacecraft are in free fall together, so there is no normal force to feel.",
      },
      {
        q: "Work Giancoli Ch 5 textbook problems 28, 30, 31, 46 — these are the problems Prof. Ahn assigned for this section.",
        a: "Assigned problems — work them from the textbook.",
      },
    ],
  },
  {
    id: "ch6",
    num: "Chapter 6",
    title: "Work & Energy (complete)",
    bigIdea:
      "Energy lets you skip the details: if you know the energy at the start and the work done along the way, you know the speed at the end — without ever finding the acceleration. When the question gives heights, distances, or springs (and not time), reach for energy first.",
    concepts: [
      { label: "Work (constant force)", text: "$W = F d \\cos\\theta$. Only the force component along the displacement does work. $\\theta = 90°$ → $W = 0$." },
      { label: "Kinetic energy", text: "$K = \\tfrac{1}{2}mv^2$." },
      { label: "Work–energy theorem", text: "$W_{\\text{net}} = \\Delta K = K_f - K_0$." },
      { label: "Gravitational PE", text: "$U_g = mgh$ (only $\\Delta h$ matters — pick any reference level)." },
      { label: "Spring force (Hooke's law)", text: "$F_s = -kx$ ($x$ from equilibrium). Elastic PE: $U_e = \\tfrac{1}{2}kx^2$. Double the stretch → $4\\times$ the energy." },
      { label: "Work by a spring from $x_0$ to $x_f$", text: "$W_s = \\tfrac{1}{2}k(x_0^2 - x_f^2)$. Stretching further costs work $\\tfrac{1}{2}k(x_f^2 - x_0^2)$ — note the squares; it is NOT $\\tfrac{1}{2}k(x_f - x_0)^2$." },
      { label: "Conservation of mechanical energy", text: "$(K + U_g + U_e)_0 + W_{\\text{NC}} = (K + U_g + U_e)_f$. With no nonconservative work ($W_{\\text{NC}} = 0$), mechanical energy is conserved." },
      { label: "Friction", text: "$W_f = -f_k d = -\\mu_k N d$ — always negative, depends on distance traveled (path-dependent, nonconservative)." },
      { label: "Power", text: "$P = W/t = Fv$ (for constant force along motion). $1\\,\\text{hp} = 746\\,\\text{W}$." },
    ],
    examples: [
      {
        title: "Worked example 6.1 — Spring launch",
        problem:
          "A $0.50\\,\\text{kg}$ block is pushed against a spring ($k = 200\\,\\text{N/m}$), compressing it $0.10\\,\\text{m}$, then released on a frictionless surface. Launch speed? How high would it rise if launched vertically?",
        steps: [
          "Stored: $U_e = \\tfrac{1}{2}(200)(0.10)^2 = 1.0\\,\\text{J}$.",
          "$1.0 = \\tfrac{1}{2}(0.50)v^2$ → $v^2 = 4.0$ → $v = 2.0\\,\\text{m/s}$.",
          "Vertical: $mgh = 1.0$ → $h = 1.0/(0.50 \\times 9.8) = 0.20\\,\\text{m}$.",
        ],
      },
      {
        title: "Worked example 6.2 — Slide with friction",
        problem:
          "A $2.0\\,\\text{kg}$ block slides from rest down a $5.0\\,\\text{m}$-long $30°$ incline, $\\mu_k = 0.20$. Speed at the bottom?",
        steps: [
          "Drop height: $h = 5.0\\sin30° = 2.5\\,\\text{m}$. $mgh = 2.0 \\times 9.8 \\times 2.5 = 49\\,\\text{J}$.",
          "Friction work: $W_f = -\\mu_k mg\\cos\\theta \\times d = -0.20 \\times 2.0 \\times 9.8 \\times 0.866 \\times 5.0 = -17.0\\,\\text{J}$.",
          "$K_f = 49 - 17 = 32\\,\\text{J} = \\tfrac{1}{2}(2.0)v^2$ → $v = \\sqrt{32} = 5.7\\,\\text{m/s}$.",
        ],
      },
    ],
    traps: [
      "Work is zero when force is perpendicular to displacement (e.g. normal force, or gravity on a level path) — do not include it.",
      "The spring energy uses $x^2$, not $(\\Delta x)^2$. Going from $x = 2\\,\\text{cm}$ to $x = 4\\,\\text{cm}$ stores $\\tfrac{1}{2}k(16 - 4)\\,\\text{cm}^2$, not $\\tfrac{1}{2}k(2\\,\\text{cm})^2$.",
      "Friction's work depends on the path length, not the endpoints — that is exactly why mechanical energy is not conserved with friction.",
    ],
    practice: [
      {
        q: "A $5.0\\,\\text{kg}$ box is pushed $3.0\\,\\text{m}$ by a $20\\,\\text{N}$ force at $30°$ above horizontal. Work done?",
        a: "$52\\,\\text{J}$.",
        note: "($W = 20 \\times 3.0 \\times \\cos30° = 51.96$.)",
      },
      {
        q: "A $70\\,\\text{kg}$ runner climbs $10\\,\\text{m}$ of stairs in $5.0\\,\\text{s}$. Power?",
        a: "$1370\\,\\text{W}$ (≈ $1.84\\,\\text{hp}$).",
        note: "($P = mgh/t = 70 \\times 9.8 \\times 10/5$.)",
      },
      {
        q: "A pendulum bob ($m = 0.80\\,\\text{kg}$) is released from a height $0.60\\,\\text{m}$ above its lowest point. Speed at the bottom?",
        a: "$3.43\\,\\text{m/s}$.",
        note: "($v = \\sqrt{2gh} = \\sqrt{2 \\times 9.8 \\times 0.60}$.)",
      },
    ],
  },
  {
    id: "ch7",
    num: "Chapter 7",
    title: "Momentum, Impulse, Collisions",
    bigIdea:
      "When things hit, stick, or blow apart, forces are huge and brief — too messy to track with $F = ma$. Momentum sidesteps all of it: in an isolated system, total momentum is conserved through any collision, no matter how violent.",
    concepts: [
      { label: "Momentum", text: "$\\vec p = m\\vec v$ (vector — direction matters)." },
      { label: "Impulse", text: "$\\vec J = \\vec F \\Delta t = \\Delta \\vec p$. Same $\\Delta p$ from a small force over a long time or a big force over a short time — that is why airbags work." },
      { label: "Conservation of momentum", text: "if $\\vec F_{\\text{ext}} = 0$ on the system, $\\vec p_{\\text{total}}$ is constant. Apply it per axis." },
      { label: "Elastic collision", text: "momentum AND kinetic energy both conserved. 1D, target at rest: $v_1' = \\frac{m_1 - m_2}{m_1 + m_2}v_1$, $v_2' = \\frac{2m_1}{m_1 + m_2}v_1$. Equal masses → they swap velocities. Heavy hits light → heavy barely slows." },
      { label: "Inelastic collision", text: "momentum conserved, KE is not (some becomes heat/deformation). Perfectly inelastic: objects stick; $v_f = (m_1v_1 + m_2v_2)/(m_1 + m_2)$." },
      { label: "2D collisions", text: "conserve $p_x$ and $p_y$ separately." },
      { label: "Center of mass", text: "$x_{\\text{CM}} = (m_1x_1 + m_2x_2 + \\cdots)/M_{\\text{total}}$. The CM moves as if all mass were there and all external forces acted there." },
    ],
    examples: [
      {
        title: "Worked example 7.1 — Elastic collision",
        problem:
          "A $2.0\\,\\text{kg}$ ball moving at $3.0\\,\\text{m/s}$ hits a stationary $1.0\\,\\text{kg}$ ball head-on, elastically. Final velocities?",
        steps: [
          "$v_1' = \\frac{2.0 - 1.0}{3.0}(3.0) = 1.0\\,\\text{m/s}$.",
          "$v_2' = \\frac{2(2.0)}{3.0}(3.0) = 4.0\\,\\text{m/s}$.",
          "Check momentum: $2.0 \\times 3.0 = 6.0$; $2.0 \\times 1.0 + 1.0 \\times 4.0 = 6.0$ ✓.",
          "Check KE: $\\tfrac{1}{2}(2)(9) = 9.0\\,\\text{J}$; $\\tfrac{1}{2}(2)(1) + \\tfrac{1}{2}(1)(16) = 1 + 8 = 9.0\\,\\text{J}$ ✓.",
        ],
      },
      {
        title: "Worked example 7.2 — Ballistic pendulum (two-step problem)",
        problem:
          "A $10\\,\\text{g}$ bullet at $300\\,\\text{m/s}$ embeds in a $2.0\\,\\text{kg}$ wooden block hanging as a pendulum. How high does the block swing?",
        steps: [
          "Step 1 (collision, momentum conserved, KE not): $v = \\frac{0.010 \\times 300}{0.010 + 2.0} = \\frac{3.0}{2.01} = 1.49\\,\\text{m/s}$.",
          "Step 2 (swing, energy conserved): $mgh = \\tfrac{1}{2}mv^2$ → $h = v^2/2g = 1.49^2/19.6 = 0.113\\,\\text{m} \\approx 11\\,\\text{cm}$.",
          "Key: never use energy across the collision itself — the bullet embedding loses KE.",
        ],
      },
    ],
    traps: [
      "Momentum is a vector: a ball bouncing off a wall changes momentum by $2mv$, not $0$ (direction flips).",
      "In a perfectly inelastic collision, KE is lost — do not write an energy equation for the impact. Use momentum for the impact, energy for the motion after.",
      "Recoil: a gun firing has zero total momentum before and after — the gun's momentum is equal and opposite to the bullet's.",
    ],
    practice: [
      {
        q: "A $0.50\\,\\text{kg}$ ball at $4.0\\,\\text{m/s}$ hits a stationary $0.50\\,\\text{kg}$ ball elastically. Final velocities?",
        a: "$v_1' = 0$, $v_2' = 4.0\\,\\text{m/s}$ (equal masses swap).",
      },
      {
        q: "A $1500\\,\\text{kg}$ car at $20\\,\\text{m/s}$ rear-ends a $1000\\,\\text{kg}$ car at $10\\,\\text{m/s}$; they stick. Final speed?",
        a: "$16\\,\\text{m/s}$.",
        note: "($v_f = (1500 \\times 20 + 1000 \\times 10)/2500 = 40{,}000/2500$.)",
      },
      {
        q: "A $70\\,\\text{kg}$ astronaut throws a $2.0\\,\\text{kg}$ wrench at $5.0\\,\\text{m/s}$. Astronaut's recoil speed?",
        a: "$0.14\\,\\text{m/s}$ opposite.",
        note: "($v = 2.0 \\times 5.0/70 = 0.143$.)",
      },
    ],
  },
  {
    id: "ch8",
    num: "Chapter 8",
    title: "Rotation (§1–3 only)",
    bigIdea:
      "Rotation is kinematics and dynamics all over again, with new names: angle $\\theta$ instead of $x$, angular velocity $\\omega$ instead of $v$, angular acceleration $\\alpha$ instead of $a$, torque $\\tau$ instead of $F$. Every linear formula has a rotational twin — learn the mapping once and you know both.",
    scopeNote:
      "§1–3 only (verified on Exam 3). Ch 8 §4–8 (rotational dynamics, moment of inertia, rotational KE, angular momentum) is NOT in scope for the final — do not study it.",
    concepts: [
      { label: "Angular position", text: "$\\theta$ (radians), angular velocity $\\omega = \\Delta\\theta/\\Delta t$, angular acceleration $\\alpha = \\Delta\\omega/\\Delta t$." },
      { label: "Arc length", text: "$s = r\\theta$ ($\\theta$ in radians). Tangential speed: $v = r\\omega$. Tangential acceleration: $a_t = r\\alpha$. Centripetal: $a_c = v^2/r = \\omega^2 r$." },
      { label: "Constant-$\\alpha$ equations", text: "exact twins of Ch 2 (see table below)." },
      { text: "$1\\,\\text{rev} = 2\\pi\\,\\text{rad} = 360°$. Convert rpm → rad/s: multiply by $2\\pi/60$." },
      { label: "Torque", text: "$\\tau = rF\\sin\\phi = rF_{\\perp}$ — force times lever arm. $\\phi$ is the angle between $\\vec r$ and $\\vec F$; maximum at $90°$, zero at $0°/180°$." },
      { label: "Sign convention", text: "pick a rotation direction as $+$ and stick to it." },
    ],
    table: {
      headers: ["Linear", "Rotational"],
      rows: [
        ["$v = v_0 + at$", "$\\omega = \\omega_0 + \\alpha t$"],
        ["$\\Delta x = v_0t + \\tfrac{1}{2}at^2$", "$\\Delta\\theta = \\omega_0 t + \\tfrac{1}{2}\\alpha t^2$"],
        ["$v^2 = v_0^2 + 2a\\Delta x$", "$\\omega^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta$"],
      ],
    },
    examples: [
      {
        title: "Worked example 8.1 — Spinning wheel",
        problem:
          "A wheel starts from rest with $\\alpha = 2.0\\,\\text{rad/s}^2$. After $5.0\\,\\text{s}$, find $\\omega$, the angle turned, and the number of revolutions.",
        steps: [
          "$\\omega = 0 + 2.0 \\times 5.0 = 10\\,\\text{rad/s}$.",
          "$\\Delta\\theta = \\tfrac{1}{2}(2.0)(5.0)^2 = 25\\,\\text{rad}$.",
          "Revolutions: $25/2\\pi = 3.98 \\approx 4.0\\,\\text{rev}$.",
        ],
      },
      {
        title: "Worked example 8.2 — Torque",
        problem:
          "A $10\\,\\text{N}$ force is applied at the end of a $0.40\\,\\text{m}$ wrench at $90°$ to the handle. Torque? What if the force is applied at $30°$?",
        steps: [
          "At $90°$: $\\tau = rF = 0.40 \\times 10 = 4.0\\,\\text{N·m}$.",
          "At $30°$: $\\tau = rF\\sin30° = 0.40 \\times 10 \\times 0.50 = 2.0\\,\\text{N·m}$.",
        ],
      },
    ],
    traps: [
      "Radians, not degrees, in $s = r\\theta$, $v = r\\omega$, and every rotational formula. Convert first.",
      "Torque is zero when the force points along the lever arm ($\\phi = 0°$) — pushing straight into a door hinge does nothing.",
      "Do not mix up $a_t = r\\alpha$ (speeding up/slowing down) with $a_c = v^2/r$ (changing direction). A spinning object has both.",
    ],
    practice: [
      {
        q: "A fan blade spins at $1200\\,\\text{rpm}$. Angular speed in rad/s?",
        a: "$126\\,\\text{rad/s}$.",
        note: "($1200 \\times 2\\pi/60 = 125.7$.)",
      },
      {
        q: "A wheel with $\\omega_0 = 4.0\\,\\text{rad/s}$ and $\\alpha = -1.5\\,\\text{rad/s}^2$ stops after how many radians?",
        a: "$5.33\\,\\text{rad}$.",
        note: "($\\Delta\\theta = \\omega_0^2/(2|\\alpha|) = 16/3$.)",
      },
      {
        q: "A point $0.30\\,\\text{m}$ from the center of a disk spinning at $5.0\\,\\text{rad/s}$ has what tangential speed and centripetal acceleration?",
        a: "$v = 1.5\\,\\text{m/s}$, $a_c = 7.5\\,\\text{m/s}^2$.",
        note: "($v = r\\omega = 1.5$; $a_c = v^2/r = 2.25/0.30 = 7.5$.)",
      },
    ],
  },
  {
    id: "ch9",
    num: "Chapter 9",
    title: "Static Equilibrium (post-Exam 3, EMPHASIZED on the final)",
    bigIdea:
      "A bridge, a ladder, a beam on two supports — anything standing still is in equilibrium: no net force and no net torque. Two equations, two unknowns is the usual pattern. The final emphasizes this section (lecture Dec 9), and it is new material since Exam 3.",
    concepts: [
      { label: "First condition (no translation)", text: "$\\sum \\vec F = 0$ — i.e. $\\sum F_x = 0$ and $\\sum F_y = 0$." },
      { label: "Second condition (no rotation)", text: "$\\sum \\tau = 0$ about any axis. Choose the axis through an unknown force to eliminate it from the torque equation." },
      { label: "Torque reminder", text: "$\\tau = rF\\sin\\phi$; sign convention — pick clockwise or counterclockwise as $+$ and stay consistent." },
      { label: "Center of gravity (CG)", text: "the point where the whole weight acts. For a uniform object it is the geometric center. $x_{\\text{CG}} = \\sum m_i x_i / M_{\\text{total}}$ (same as center of mass in uniform gravity)." },
      { label: "Stability", text: "an object is stable if its CG stays over its base of support when tilted. Wider base / lower CG = more stable." },
    ],
    examples: [
      {
        title: "Worked example 9.1 — Beam on two supports",
        problem:
          "A uniform $4.0\\,\\text{m}$, $20\\,\\text{kg}$ beam rests on supports at its ends. A $60\\,\\text{kg}$ person stands $1.0\\,\\text{m}$ from the left end. Find both support forces.",
        steps: [
          "Total weight: $(20 + 60)(9.8) = 784\\,\\text{N}$. $\\sum F_y$: $N_1 + N_2 = 784\\,\\text{N}$.",
          "Torques about the left end (beam weight acts at $2.0\\,\\text{m}$, person at $1.0\\,\\text{m}$): $4.0 N_2 - (20 \\times 9.8)(2.0) - (60 \\times 9.8)(1.0) = 0$ → $4.0 N_2 = 392 + 588 = 980$ → $N_2 = 245\\,\\text{N}$ (right support).",
          "$N_1 = 784 - 245 = 539\\,\\text{N}$ (left support — larger, because the person is nearer it).",
          "Check with torques about the right end: $4.0(539) - 392 - (60 \\times 9.8)(3.0) = 2156 - 392 - 1764 = 0$ ✓.",
        ],
      },
      {
        title: "Worked example 9.2 — Ladder against a frictionless wall",
        problem:
          "A uniform $3.0\\,\\text{m}$, $10\\,\\text{kg}$ ladder leans at $60°$ to the ground against a frictionless wall. Find the wall's normal force and the friction at the ground.",
        steps: [
          "$\\sum F_y$: $N_{\\text{ground}} = mg = 98\\,\\text{N}$.",
          "Torques about the foot (weight acts at $1.5\\,\\text{m}$ along the ladder; the wall force acts at the top, $3.0\\,\\text{m}$ up the ladder): $N_{\\text{wall}} (3.0 \\sin 60°) - mg (1.5 \\cos 60°) = 0$ → $N_{\\text{wall}} \\times 2.60 = 98 \\times 0.75 = 73.5$ → $N_{\\text{wall}} = 28\\,\\text{N}$.",
          "$\\sum F_x$: friction $f = N_{\\text{wall}} = 28\\,\\text{N}$. Minimum $\\mu_s = 28/98 = 0.29$.",
        ],
      },
    ],
    traps: [
      "The torque axis is your choice — pick it through an unknown force so that force drops out. Students who take torques about the center of the object keep all unknowns and drown.",
      "The beam's own weight acts at its center, not at an end. Forgetting the beam weight is the most common error.",
      "A frictionless wall can only push perpendicular to the wall — it has no vertical component and no friction force.",
    ],
    practice: [
      {
        q: "A uniform $5.0\\,\\text{m}$, $30\\,\\text{kg}$ beam rests on two supports $1.0\\,\\text{m}$ from each end. A $40\\,\\text{kg}$ mass sits at the beam's center. Find each support force.",
        a: "$343\\,\\text{N}$ each.",
        note: "(Symmetric — each support carries half of $(30 + 40)g$.)",
      },
      {
        q: "A $12\\,\\text{kg}$ sign hangs from the far end of a uniform $1.5\\,\\text{m}$, $4.0\\,\\text{kg}$ horizontal rod, hinged at the wall and held by a cable attached at the far end at $30°$ above the rod. Find the cable tension.",
        a: "$\\approx 2.7 \\times 10^2\\,\\text{N}$.",
        note: "(Torques about the hinge: $T \\sin 30° \\times 1.5 = (4.0g)(0.75) + (12g)(1.5) = 29.4 + 176 = 206$ → $T = 206/0.75 = 275\\,\\text{N}$.)",
      },
      {
        q: "Why is a wide, low object harder to tip over than a narrow, tall one of the same mass?",
        a: "Its center of gravity stays over its (wider) base of support for a larger tilt angle, and its lower CG needs a bigger tilt to move past the base edge.",
      },
      {
        q: "Work Giancoli Ch 9 textbook problems 2, 4, 6, 12, 13, 17 — these are the problems Prof. Ahn assigned for this section.",
        a: "Assigned problems — work them from the textbook.",
      },
    ],
  },
);

export const CUMULATIVE_INTRO =
  "These are original problems written for this guide (not from a posted practice final). Each one forces you to choose the right tool first. Answers with short solutions follow.";

export const CUMULATIVE = [
  {
    tags: "Ch 2 + 6",
    q: "A $3.0\\,\\text{kg}$ block is dropped from $12\\,\\text{m}$. What is its speed just before impact, and how long did it fall?",
    a: "$v = 15.3\\,\\text{m/s}$, $t = 1.56\\,\\text{s}$.",
    note: "($v = \\sqrt{2gh} = \\sqrt{235} = 15.3$; $t = v/g = 1.56$. Energy and kinematics agree.)",
  },
  {
    tags: "Ch 3",
    q: "A cannon fires at $50\\,\\text{m/s}$ at $37°$. How long until it hits flat ground, and what is the range?",
    a: "$t = 6.13\\,\\text{s}$, $R = 245\\,\\text{m}$.",
    note: "($v_{0y} = 30.1$; $t = 2 \\times 30.1/9.8 = 6.13$; $v_{0x} = 39.9$; $R = 39.9 \\times 6.13 = 245$.)",
  },
  {
    tags: "Ch 4",
    q: "A $4.0\\,\\text{kg}$ block on a frictionless $25°$ incline is held by a rope parallel to the slope. Tension?",
    a: "$16.6\\,\\text{N}$.",
    note: "($T = mg\\sin25° = 4.0 \\times 9.8 \\times 0.423$.)",
  },
  {
    tags: "Ch 5 §5–7",
    q: "What speed keeps a satellite in a circular orbit at $r = 8.0 \\times 10^6\\,\\text{m}$ from Earth's center? (Kepler's 3rd law / orbital period is excluded from the final — do not use it.)",
    a: "$7.1\\,\\text{km/s}$.",
    note: "($v = \\sqrt{GM/r} = \\sqrt{3.98 \\times 10^{14}/8.0 \\times 10^6} = \\sqrt{4.98 \\times 10^7} = 7.05 \\times 10^3\\,\\text{m/s}$.)",
  },
  {
    tags: "Ch 6",
    q: "A $0.20\\,\\text{kg}$ ball is released from rest $1.5\\,\\text{m}$ above a vertical spring ($k = 400\\,\\text{N/m}$). Maximum compression of the spring?",
    a: "$0.13\\,\\text{m}$.",
    note: "(Energy: $mg(h + x) = \\tfrac{1}{2}kx^2$ → $0.20 \\times 9.8(1.5 + x) = 200x^2$ → $200x^2 - 1.96x - 2.94 = 0$ → $x = 0.126\\,\\text{m} \\approx 0.13\\,\\text{m}$.)",
  },
  {
    tags: "Ch 7",
    q: "A $0.30\\,\\text{kg}$ hockey puck at $6.0\\,\\text{m/s}$ collides elastically with a stationary $0.20\\,\\text{kg}$ puck. Final speeds?",
    a: "$v_1' = 1.2\\,\\text{m/s}$, $v_2' = 7.2\\,\\text{m/s}$.",
    note: "($v_1' = (0.10/0.50)(6.0) = 1.2$; $v_2' = (0.60/0.50)(6.0) = 7.2$.)",
  },
  {
    tags: "Ch 7 + 6",
    q: "A $5.0\\,\\text{kg}$ block moving at $4.0\\,\\text{m/s}$ hits a spring ($k = 500\\,\\text{N/m}$) and sticks to it (spring is attached to a wall). Maximum compression?",
    a: "$0.40\\,\\text{m}$.",
    note: "($\\tfrac{1}{2}mv^2 = \\tfrac{1}{2}kx^2$ → $x = v\\sqrt{m/k} = 4.0\\sqrt{0.010} = 0.40$.)",
  },
  {
    tags: "Ch 8",
    q: "A merry-go-round (radius $2.0\\,\\text{m}$) accelerates from rest at $\\alpha = 0.50\\,\\text{rad/s}^2$. After $6.0\\,\\text{s}$, what is the tangential speed and centripetal acceleration at the rim?",
    a: "$v = 6.0\\,\\text{m/s}$, $a_c = 18\\,\\text{m/s}^2$.",
    note: "($\\omega = 3.0\\,\\text{rad/s}$; $v = r\\omega = 6.0$; $a_c = v^2/r = 36/2 = 18$.)",
  },
  {
    tags: "Ch 4 + 5",
    q: "A $1000\\,\\text{kg}$ car drives over a hill crest of radius $30\\,\\text{m}$ at $15\\,\\text{m/s}$. What is the normal force at the crest?",
    a: "$2300\\,\\text{N}$.",
    note: "($mg - N = mv^2/r$ → $N = 9800 - 1000 \\times 225/30 = 9800 - 7500 = 2300$.)",
  },
  {
    tags: "Ch 2 + 7",
    q: "A $60\\,\\text{kg}$ person jumps from a $1.0\\,\\text{m}$-high platform. Estimate the average force on their legs if they stop in $0.10\\,\\text{s}$ after landing.",
    a: "$\\approx 3.3 \\times 10^3\\,\\text{N}$ (≈ $5.6\\times$ body weight).",
    note: "(Impact speed $v = \\sqrt{2 \\times 9.8 \\times 1.0} = 4.43\\,\\text{m/s}$; $F_{\\text{avg}} = m\\Delta v/\\Delta t + mg = 60 \\times 4.43/0.10 + 588 = 2658 + 588 = 3246\\,\\text{N}$.)",
  },
  {
    tags: "Ch 9",
    q: "A uniform $6.0\\,\\text{m}$, $25\\,\\text{kg}$ plank rests on two supports at its ends. A $55\\,\\text{kg}$ person stands $2.0\\,\\text{m}$ from the left end. What force does each support exert?",
    a: "$N_{\\text{left}} = 482\\,\\text{N}$, $N_{\\text{right}} = 302\\,\\text{N}$.",
    note: "(Total weight $(25 + 55)(9.8) = 784\\,\\text{N}$. Torques about the left end: $6.0 N_R = (25 \\times 9.8)(3.0) + (55 \\times 9.8)(2.0) = 735 + 1078 = 1813$ → $N_R = 302\\,\\text{N}$; $N_L = 784 - 302 = 482\\,\\text{N}$.)",
  },
];

export const FORMULA_SHEET = [
  { topic: "Kinematics", formulas: "$v = v_0 + at$; $\\Delta x = v_0t + \\tfrac{1}{2}at^2$; $v^2 = v_0^2 + 2a\\Delta x$; $g = 9.80\\,\\text{m/s}^2$" },
  { topic: "Vectors", formulas: "$A_x = A\\cos\\theta$; $A_y = A\\sin\\theta$; $R = v_0^2\\sin2\\theta/g$" },
  { topic: "Newton", formulas: "$\\sum F = ma$; $W = mg$; $f_s \\le \\mu_s N$; $f_k = \\mu_k N$" },
  { topic: "Circular", formulas: "$a_c = v^2/r = \\omega^2 r$; $F = Gm_1m_2/r^2$; $v_{\\text{sat}} = \\sqrt{GM/r}$" },
  { topic: "Work/Energy", formulas: "$W = Fd\\cos\\theta$; $K = \\tfrac{1}{2}mv^2$; $U_g = mgh$; $U_e = \\tfrac{1}{2}kx^2$; $P = W/t = Fv$" },
  { topic: "Momentum", formulas: "$p = mv$; $J = F\\Delta t = \\Delta p$; $v_f = \\frac{m_1v_1 + m_2v_2}{m_1 + m_2}$ (stick)" },
  { topic: "Rotation", formulas: "$v = r\\omega$; $a_t = r\\alpha$; $\\omega = \\omega_0 + \\alpha t$; $\\tau = rF\\sin\\phi$" },
  { topic: "Equilibrium (Ch 9)", formulas: "$\\sum F_x = 0$; $\\sum F_y = 0$; $\\sum \\tau = 0$ (about any axis)" },
];

export const TACTICS = [
  "Do the easy questions first. MC exams reward breadth — a stuck question costs the same as a skipped one. Circle it, move on, come back.",
  "Estimate before you calculate. If the answer should be ~$10\\,\\text{m/s}$ and you get $1000$, you dropped a unit or squared the wrong thing.",
  "Check units in your answer. Energy in joules, momentum in kg·m/s, torque in N·m. Wrong units = wrong formula.",
  "Draw the diagram. FBD for Ch 4–5, energy bar chart (initial → final) for Ch 6, before/after momentum table for Ch 7.",
  "Mind the signs. Down is negative if up is positive. Friction always opposes motion. A bouncing ball's $\\Delta p$ is $2mv$, not zero.",
  "Significant figures: match the inputs (usually 3). Do not round mid-calculation; round only the final answer.",
  "Night before: no new material. Re-read this formula sheet, redo 2–3 worked examples from your weakest chapter, sleep.",
];

export const STILL_OPEN = [
  "Exam 3 grade — not yet posted as of Dec 5. Once it lands, use it to re-weight your weakest chapters.",
  "Final date/time/room — Canvas still lists them as TBA. Working date from the exam schedule: Wed Dec 16, 8:30–11:00 AM, ME 224. Confirm when Canvas posts it.",
  "Formula sheet on the final — 102_Formula_Sheet.pdf is posted in Canvas Files; confirm it is the sheet allowed on the final (the one-page summary in this guide is your backup).",
];

export const FOOTER_NOTE =
  "Guide finalized Dec 5, 2026, from the verified Canvas inventory (syllabus, Files, announcements), the Exam 1/2/3 guides, and the solved practice exams. No practice final was posted; no videos exist. No course-file names, slide titles, video links, or practice-final questions were invented.";

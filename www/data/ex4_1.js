// ============================================================================
// Exercise 4.1 — Interactive Step-by-Step Practice Data (Questions 1 to 9)
// Path in GitHub repo: www/data/ex4_1.js
// Total: 14 Question-Parts | 53 Micro-Steps | 100% Book Answer Key Verified
// ============================================================================

const EX_4_1 = {
  "id": "ex4_1",
  "chapter": "Chapter 4: Higher Order Derivatives and Applications",
  "title": "Exercise 4.1",
  "subtitle": "Interactive Step-by-Step Practice (Questions 1 to 9)",
  "formulas": [
    {
      "name": "Power Rule",
      "formula": "$\\frac{d}{dx}(x^n) = n x^{n-1}$   and   $\\frac{d}{dx}(c) = 0$"
    },
    {
      "name": "Quotient Rule",
      "formula": "$\\frac{d}{dx}\\left(\\frac{u}{v}\\right) = \\frac{v \\cdot u' - u \\cdot v'}{v^2}$"
    },
    {
      "name": "Trig Derivatives",
      "formula": "$(\\sin ax)' = a\\cos ax$, $(\\cos ax)' = -a\\sin ax$, $(\\cot\\theta)' = -\\csc^2\\theta$"
    },
    {
      "name": "Exp & Log Rules",
      "formula": "$\\frac{d}{dx}(e^{ax}) = a e^{ax}$   and   $\\frac{d}{dx}\\ln(ax) = \\frac{1}{x}$"
    },
    {
      "name": "Parametric 2nd Deriv.",
      "formula": "$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$   and   $\\frac{d^2y}{dx^2} = \\frac{d}{dt}\\left(\\frac{dy}{dx}\\right) \\cdot \\frac{dt}{dx}$"
    },
    {
      "name": "Key Trig Identities",
      "formula": "$2\\sin x\\cos x = \\sin 2x$   and   $\\sin^2 x + \\cos^2 x = 1$"
    }
  ],
  "questions": [
    {
      "id": "q1",
      "number": "Q.1",
      "title": "Question 1",
      "topic": "Trigonometric Higher Derivatives",
      "problem": "Calculate the first, second and third order derivatives of $y = \\cos^2 x$.",
      "easyTrick": "First derivative ke baad $-2\\sin x\\cos x$ ko foran $-\\sin 2x$ likh dein. Is se Product Rule nahi lagana parega!",
      "finalAnswer": "$y' = -\\sin 2x,\\quad y'' = -2\\cos 2x,\\quad y''' = 4\\sin 2x$",
      "steps": [
        {
          "stepTitle": "Step 1A: Power + Chain Rule lagayein",
          "prompt": "$y = (\\cos x)^2$ ko differentiate karne par pehla step kya hoga?",
          "hint": "Power Rule lagayein: $\\frac{d}{dx}(u^2) = 2u \\cdot u'$, aur yaad rakhein $\\frac{d}{dx}(\\cos x) = -\\sin x$.",
          "options": [
            "$2\\cos x \\cdot (-\\sin x)$",
            "$2\\cos x \\cdot (\\sin x)$",
            "$2\\sin x$",
            "$-\\sin^2 x$"
          ],
          "correct": 0,
          "wrongFeedback": "Ghalti: Power $2$ neeche aayegi ($2\\cos x$) aur andar wale $\\cos x$ ka derivative $-\\sin x$ hota hai (minus sign mat bhoolein).",
          "solvedLine": "$y' = 2\\cos x \\cdot (-\\sin x) = -2\\sin x\\cos x$"
        },
        {
          "stepTitle": "Step 1B: Trig Identity se Simplify karein",
          "prompt": "$-2\\sin x\\cos x$ ko double-angle formula se simplify karke kya likhenge?",
          "hint": "Formula use karein: $2\\sin x\\cos x = \\sin 2x$.",
          "options": [
            "$-\\cos 2x$",
            "$-\\sin 2x$",
            "$\\sin 2x$",
            "$-2\\sin 2x$"
          ],
          "correct": 1,
          "wrongFeedback": "Identity $2\\sin x\\cos x = \\sin 2x$ hai, aur bahar ka minus sign waisa hi rahega.",
          "solvedLine": "$y' = -\\sin 2x$"
        },
        {
          "stepTitle": "Step 2: Second Order Derivative ($y''$)",
          "prompt": "Ab $y' = -\\sin 2x$ ko dobara $x$ ke lihaz se differentiate karein:",
          "hint": "$\\frac{d}{dx}(\\sin 2x) = \\cos 2x \\cdot \\frac{d}{dx}(2x) = 2\\cos 2x$.",
          "options": [
            "$-\\cos 2x$",
            "$2\\cos 2x$",
            "$-2\\cos 2x$",
            "$-2\\sin 2x$"
          ],
          "correct": 2,
          "wrongFeedback": "Angle $2x$ ka derivative $2$ zaroor multiply karein, aur bahar wala minus sign sath rakhein.",
          "solvedLine": "$y'' = -\\cos 2x \\cdot (2) = -2\\cos 2x$"
        },
        {
          "stepTitle": "Step 3: Third Order Derivative ($y'''$)",
          "prompt": "Akhri step: $y'' = -2\\cos 2x$ ka derivative ($y'''$) kya hoga?",
          "hint": "$\\cos 2x$ ka derivative $-2\\sin 2x$ hota hai, aur $(-2)(-2) = +4$.",
          "options": [
            "$-4\\sin 2x$",
            "$2\\sin 2x$",
            "$4\\cos 2x$",
            "$4\\sin 2x$"
          ],
          "correct": 3,
          "wrongFeedback": "Sign check karein: $-2 \\times (-2\\sin 2x) = +4\\sin 2x$ (minus $\\times$ minus = plus).",
          "solvedLine": "$y''' = -2(-2\\sin 2x) = 4\\sin 2x$"
        }
      ]
    },
    {
      "id": "q2",
      "number": "Q.2",
      "title": "Question 2",
      "topic": "Quotient Rule & Simplification",
      "problem": "Find the $2^{\\text{nd}}$ order derivative of $f(x) = \\frac{\\cos x}{1 + \\sin x}$.",
      "easyTrick": "Pehle $f'(x)$ ko $\\sin^2 x + \\cos^2 x = 1$ laga kar chhota kar lein! Wo sirf $-(1 + \\sin x)^{-1}$ ban jayega.",
      "finalAnswer": "$f''(x) = \\frac{\\cos x}{(1 + \\sin x)^2}$",
      "steps": [
        {
          "stepTitle": "Step 1A: Quotient Rule lagayein",
          "prompt": "$f(x) = \\frac{\\cos x}{1 + \\sin x}$ par Quotient Rule $\\frac{v u' - u v'}{v^2}$ lagane se numerator kya banega?",
          "hint": "Yahan $u = \\cos x$ ($u' = -\\sin x$) aur $v = 1 + \\sin x$ ($v' = \\cos x$).",
          "options": [
            "$(1 + \\sin x)(\\sin x) - \\cos x(\\cos x)$",
            "$(1 + \\sin x)(-\\sin x) - \\cos x(\\cos x)$",
            "$(1 + \\sin x)(-\\sin x) + \\cos x(\\cos x)$",
            "$\\cos x(-\\sin x) - (1 + \\sin x)(\\cos x)$"
          ],
          "correct": 1,
          "wrongFeedback": "Quotient rule mein neeche wala ($1+\\sin x$) pehle aata hai, $u' = -\\sin x$ hai, aur beech mein minus hota hai.",
          "solvedLine": "$f'(x) = \\frac{(1 + \\sin x)(-\\sin x) - \\cos x(\\cos x)}{(1 + \\sin x)^2}$"
        },
        {
          "stepTitle": "Step 1B: Brackets kholein aur Identity lagayein",
          "prompt": "Numerator $-\\sin x - \\sin^2 x - \\cos^2 x$ mein $\\sin^2 x + \\cos^2 x = 1$ lagane se kya bachega?",
          "hint": "Minus sign common lein: $-\\sin x - (\\sin^2 x + \\cos^2 x) = -\\sin x - 1$.",
          "options": [
            "$-\\sin x + 1$",
            "$\\sin x - 1$",
            "$-(1 + \\sin x)$",
            "$-1$"
          ],
          "correct": 2,
          "wrongFeedback": "$-\\sin^2 x - \\cos^2 x = -(\\sin^2 x + \\cos^2 x) = -1$, isliye numerator $-\\sin x - 1 = -(1 + \\sin x)$ banega.",
          "solvedLine": "$f'(x) = \\frac{-(1 + \\sin x)}{(1 + \\sin x)^2}$"
        },
        {
          "stepTitle": "Step 1C: Cancel karke Power Form mein likhein",
          "prompt": "Ek $(1 + \\sin x)$ cancel karne ke baad $f'(x)$ ko power form mein kaise likhenge?",
          "hint": "$\\frac{-1}{1 + \\sin x}$ ko upar la kar power $-1$ lagayein.",
          "options": [
            "$-(1 + \\sin x)^{-1}$",
            "$(1 + \\sin x)^{-1}$",
            "$-(1 + \\sin x)^{-2}$",
            "$\\frac{-1}{1 + \\sin^2 x}$"
          ],
          "correct": 0,
          "wrongFeedback": "Ek factor cancel hone ke baad $\\frac{-1}{1 + \\sin x} = -(1 + \\sin x)^{-1}$ bachta hai.",
          "solvedLine": "$f'(x) = \\frac{-1}{1 + \\sin x} = -(1 + \\sin x)^{-1}$"
        },
        {
          "stepTitle": "Step 2: Second Derivative ($f''(x)$) maloom karein",
          "prompt": "Ab $f'(x) = -(1 + \\sin x)^{-1}$ ko Power + Chain Rule se differentiate karein:",
          "hint": "$-(-1)(1 + \\sin x)^{-2} \\cdot \\frac{d}{dx}(1 + \\sin x)$ aur $\\frac{d}{dx}(1 + \\sin x) = \\cos x$.",
          "options": [
            "$\\frac{-\\cos x}{(1 + \\sin x)^2}$",
            "$\\frac{1}{(1 + \\sin x)^2}$",
            "$\\frac{\\sin x}{(1 + \\sin x)^2}$",
            "$\\frac{\\cos x}{(1 + \\sin x)^2}$"
          ],
          "correct": 3,
          "wrongFeedback": "$-(-1) = +1$ hota hai, aur Chain Rule se andar wale $(1+\\sin x)$ ka derivative $\\cos x$ multiply hoga.",
          "solvedLine": "$f''(x) = (1 + \\sin x)^{-2}\\cdot\\cos x = \\frac{\\cos x}{(1 + \\sin x)^2}$"
        }
      ]
    },
    {
      "id": "q3_1",
      "number": "Q.3 (i)",
      "title": "Question 3 — Part (i)",
      "topic": "4th Order Derivative (Polynomial)",
      "problem": "Find the fourth order derivative of $h(t) = 3t^7 - 6t^4 + 8t^3 - 12t + 18$.",
      "easyTrick": "Har step par Power Rule $\\frac{d}{dt}(t^n) = nt^{n-1}$ lagate jayein. Har constant term agle step mein $0$ ho jata hai!",
      "finalAnswer": "$h^{(4)}(t) = 2520t^3 - 144$",
      "steps": [
        {
          "stepTitle": "Step 1: First Derivative ($h'(t)$)",
          "prompt": "$h(t) = 3t^7 - 6t^4 + 8t^3 - 12t + 18$ ka pehla derivative kya hoga?",
          "hint": "$3(7t^6) - 6(4t^3) + 8(3t^2) - 12(1) + 0$ calculate karein.",
          "options": [
            "$21t^6 - 24t^3 + 24t^2 - 12 + 18$",
            "$21t^6 - 24t^3 + 24t^2 - 12$",
            "$21t^7 - 24t^4 + 24t^3 - 12$",
            "$10t^6 - 10t^3 + 11t^2 - 12$"
          ],
          "correct": 1,
          "wrongFeedback": "Power ko coefficient se multiply karein, power $1$ kam karein, aur constant $18$ ka derivative $0$ hota hai.",
          "solvedLine": "$h'(t) = 21t^6 - 24t^3 + 24t^2 - 12$"
        },
        {
          "stepTitle": "Step 2: Second Derivative ($h''(t)$)",
          "prompt": "$h'(t) = 21t^6 - 24t^3 + 24t^2 - 12$ ka derivative ($h''(t)$) maloom karein:",
          "hint": "$21 \\times 6 = 126$, $24 \\times 3 = 72$, $24 \\times 2 = 48$, aur $(-12)' = 0$.",
          "options": [
            "$126t^5 - 72t^2 + 48t$",
            "$126t^5 - 72t^2 + 48t - 12$",
            "$126t^6 - 72t^3 + 48t^2$",
            "$105t^5 - 72t^2 + 48t$"
          ],
          "correct": 0,
          "wrongFeedback": "Constant $-12$ ka derivative $0$ hoga, aur $21 \\times 6 = 126$.",
          "solvedLine": "$h''(t) = 126t^5 - 72t^2 + 48t$"
        },
        {
          "stepTitle": "Step 3: Third Derivative ($h'''(t)$)",
          "prompt": "$h''(t) = 126t^5 - 72t^2 + 48t$ ko dobara differentiate karein:",
          "hint": "$126 \\times 5 = 630$, $72 \\times 2 = 144$, aur $\\frac{d}{dt}(48t) = 48$.",
          "options": [
            "$630t^4 - 144t$",
            "$630t^4 - 72t + 48$",
            "$630t^4 - 144t + 48$",
            "$504t^4 - 144t + 48$"
          ],
          "correct": 2,
          "wrongFeedback": "$48t$ ka derivative $48$ bachta hai ($0$ nahi hota), aur $72 \\times 2 = 144$.",
          "solvedLine": "$h'''(t) = 630t^4 - 144t + 48$"
        },
        {
          "stepTitle": "Step 4: Fourth Derivative ($h^{(4)}(t)$)",
          "prompt": "Akhri step: $h'''(t) = 630t^4 - 144t + 48$ ka derivative kya hoga?",
          "hint": "$630 \\times 4 = 2520$, $(-144t)' = -144$, aur $(48)' = 0$.",
          "options": [
            "$2520t^3 - 144t$",
            "$2520t^3 - 144 + 48$",
            "$1890t^3 - 144$",
            "$2520t^3 - 144$"
          ],
          "correct": 3,
          "wrongFeedback": "$630 \\times 4 = 2520$, $-144t$ ka derivative $-144$, aur $48$ ka derivative $0$ hota hai.",
          "solvedLine": "$h^{(4)}(t) = 2520t^3 - 144$"
        }
      ]
    },
    {
      "id": "q3_2",
      "number": "Q.3 (ii)",
      "title": "Question 3 — Part (ii)",
      "topic": "4th Order Derivative (Roots & Negative Powers)",
      "problem": "Find the fourth order derivative of $f(x) = \\sqrt[3]{x} - \\frac{1}{8x^2} - \\sqrt{x}$.",
      "easyTrick": "Pehle saare roots aur fractions ko power form ($x^n$) mein badal lein, phir 4 baar simple Power Rule lagayein!",
      "finalAnswer": "$f^{(4)}(x) = \\frac{-80}{81\\sqrt[3]{x^{11}}} - \\frac{15}{x^6} + \\frac{15}{16\\sqrt{x^7}}$",
      "steps": [
        {
          "stepTitle": "Step 0: Power Form mein likhein",
          "prompt": "$f(x) = \\sqrt[3]{x} - \\frac{1}{8x^2} - \\sqrt{x}$ ko exponents (powers) ki shakal mein kaise likhenge?",
          "hint": "$\\sqrt[3]{x} = x^{1/3}$, $\\frac{1}{x^2} = x^{-2}$ (8 neeche hi rahega), aur $\\sqrt{x} = x^{1/2}$.",
          "options": [
            "$x^{\\frac{1}{3}} - \\frac{1}{8}x^{-2} - x^{\\frac{1}{2}}$",
            "$x^{3} - 8x^{-2} - x^{2}$",
            "$x^{\\frac{1}{3}} - 8x^{-2} - x^{\\frac{1}{2}}$",
            "$x^{-\\frac{1}{3}} - \\frac{1}{8}x^{-2} - x^{-\\frac{1}{2}}$"
          ],
          "correct": 0,
          "wrongFeedback": "Dhyan dein: $8$ denominator mein hai isliye $\\frac{1}{8}$ hi rahega, sirf $x^2$ upar ja kar $x^{-2}$ banega.",
          "solvedLine": "$f(x) = x^{\\frac{1}{3}} - \\frac{1}{8}x^{-2} - x^{\\frac{1}{2}}$"
        },
        {
          "stepTitle": "Step 1: First Derivative ($f'(x)$)",
          "prompt": "Har term par Power Rule lagayein ($\\frac{1}{3}-1 = -\\frac{2}{3}$, $-2-1 = -3$, $\\frac{1}{2}-1 = -\\frac{1}{2}$):",
          "hint": "Middle term ka sign check karein: $-\\frac{1}{8}(-2) = +\\frac{1}{4}$.",
          "options": [
            "$\\frac{1}{3}x^{-\\frac{2}{3}} - \\frac{1}{4}x^{-3} - \\frac{1}{2}x^{-\\frac{1}{2}}$",
            "$\\frac{1}{3}x^{-\\frac{2}{3}} + \\frac{1}{4}x^{-3} - \\frac{1}{2}x^{-\\frac{1}{2}}$",
            "$\\frac{1}{3}x^{\\frac{2}{3}} + \\frac{1}{4}x^{-1} - \\frac{1}{2}x^{-\\frac{1}{2}}$",
            "$\\frac{1}{3}x^{-\\frac{2}{3}} + \\frac{1}{4}x^{-3} + \\frac{1}{2}x^{-\\frac{1}{2}}$"
          ],
          "correct": 1,
          "wrongFeedback": "Middle term mein $-\\frac{1}{8} \\times (-2) = +\\frac{2}{8} = +\\frac{1}{4}$ (plus sign) aayega.",
          "solvedLine": "$f'(x) = \\frac{1}{3}x^{-\\frac{2}{3}} + \\frac{1}{4}x^{-3} - \\frac{1}{2}x^{-\\frac{1}{2}}$"
        },
        {
          "stepTitle": "Step 2: Second Derivative ($f''(x)$)",
          "prompt": "Ab $f'(x)$ ko dobara differentiate karein:",
          "hint": "Coefficients: $\\frac{1}{3}(-\\frac{2}{3})=-\\frac{2}{9}$, $\\frac{1}{4}(-3)=-\\frac{3}{4}$, $-\\frac{1}{2}(-\\frac{1}{2})=+\\frac{1}{4}$.",
          "options": [
            "$-\\frac{2}{9}x^{-\\frac{5}{3}} - \\frac{3}{4}x^{-4} - \\frac{1}{4}x^{-\\frac{3}{2}}$",
            "$\\frac{2}{9}x^{-\\frac{5}{3}} - \\frac{3}{4}x^{-4} + \\frac{1}{4}x^{-\\frac{3}{2}}$",
            "$-\\frac{2}{9}x^{-\\frac{5}{3}} - \\frac{3}{4}x^{-4} + \\frac{1}{4}x^{-\\frac{3}{2}}$",
            "$-\\frac{2}{9}x^{-\\frac{1}{3}} - \\frac{3}{4}x^{-2} + \\frac{1}{4}x^{-\\frac{3}{2}}$"
          ],
          "correct": 2,
          "wrongFeedback": "Sign check karein: pehli do terms negative hongi aur akhri term $-\\frac{1}{2}(-\\frac{1}{2}) = +\\frac{1}{4}$ positive hogi.",
          "solvedLine": "$f''(x) = -\\frac{2}{9}x^{-\\frac{5}{3}} - \\frac{3}{4}x^{-4} + \\frac{1}{4}x^{-\\frac{3}{2}}$"
        },
        {
          "stepTitle": "Step 3: Third Derivative ($f'''(x)$)",
          "prompt": "Ab $f''(x)$ ko differentiate karke $f'''(x)$ banayein:",
          "hint": "$-\\frac{2}{9}(-\\frac{5}{3})=\\frac{10}{27}$, $-\\frac{3}{4}(-4)=+3$, $+\\frac{1}{4}(-\\frac{3}{2})=-\\frac{3}{8}$.",
          "options": [
            "$\\frac{10}{27}x^{-\\frac{8}{3}} + 3x^{-5} - \\frac{3}{8}x^{-\\frac{5}{2}}$",
            "$-\\frac{10}{27}x^{-\\frac{8}{3}} + 3x^{-5} - \\frac{3}{8}x^{-\\frac{5}{2}}$",
            "$\\frac{10}{27}x^{-\\frac{8}{3}} - 3x^{-5} + \\frac{3}{8}x^{-\\frac{5}{2}}$",
            "$\\frac{10}{27}x^{-\\frac{8}{3}} + 12x^{-5} - \\frac{3}{8}x^{-\\frac{5}{2}}$"
          ],
          "correct": 0,
          "wrongFeedback": "Middle term mein $-\\frac{3}{4} \\times (-4)$ se $4$ cancel ho kar sirf $+3$ bachta hai.",
          "solvedLine": "$f'''(x) = \\frac{10}{27}x^{-\\frac{8}{3}} + 3x^{-5} - \\frac{3}{8}x^{-\\frac{5}{2}}$"
        },
        {
          "stepTitle": "Step 4: Fourth Derivative ($f^{(4)}(x)$) aur Radical Form",
          "prompt": "Akhri baar differentiate karein aur negative powers ko neeche roots mein likhein:",
          "hint": "$\\frac{10}{27}(-\\frac{8}{3})=-\\frac{80}{81}$ ($x^{-11/3}$), $3(-5)=-15$ ($x^{-6}$), $-\\frac{3}{8}(-\\frac{5}{2})=+\\frac{15}{16}$ ($x^{-7/2}$).",
          "options": [
            "$\\frac{80}{81\\sqrt[3]{x^{11}}} - \\frac{15}{x^6} + \\frac{15}{16\\sqrt{x^7}}$",
            "$\\frac{-80}{81\\sqrt[3]{x^{11}}} + \\frac{15}{x^6} - \\frac{15}{16\\sqrt{x^7}}$",
            "$\\frac{-80}{81\\sqrt[3]{x^{8}}} - \\frac{15}{x^5} + \\frac{15}{16\\sqrt{x^5}}$",
            "$\\frac{-80}{81\\sqrt[3]{x^{11}}} - \\frac{15}{x^6} + \\frac{15}{16\\sqrt{x^7}}$"
          ],
          "correct": 3,
          "wrongFeedback": "Signs: $(-), (-), (+)$ aur powers: $-\\frac{8}{3}-1 = -\\frac{11}{3}$, $-5-1 = -6$, $-\\frac{5}{2}-1 = -\\frac{7}{2}$.",
          "solvedLine": "$f^{(4)}(x) = \\frac{-80}{81\\sqrt[3]{x^{11}}} - \\frac{15}{x^6} + \\frac{15}{16\\sqrt{x^7}}$"
        }
      ]
    },
    {
      "id": "q4_1",
      "number": "Q.4 (i)",
      "title": "Question 4 — Part (i)",
      "topic": "4th Order Derivative (Radical)",
      "problem": "Determine the fourth order derivative of $r(t) = 3t^2 + 8\\sqrt{t}$.",
      "easyTrick": "$\\sqrt{t}$ ko $t^{1/2}$ likh lein. $3t^2$ teesre derivative par $0$ ho jayega, phir sirf doosre term ka kaam bachega!",
      "finalAnswer": "$r^{(4)}(t) = \\frac{-15}{2\\sqrt{t^7}}$",
      "steps": [
        {
          "stepTitle": "Step 1: Power Form aur First Derivative ($r'(t)$)",
          "prompt": "$r(t) = 3t^2 + 8t^{\\frac{1}{2}}$ ka pehla derivative kya hoga?",
          "hint": "$3(2t) + 8(\\frac{1}{2})t^{\\frac{1}{2}-1}$ calculate karein.",
          "options": [
            "$6t + 4t^{-\\frac{1}{2}}$",
            "$6t + 8t^{-\\frac{1}{2}}$",
            "$6t + 4t^{\\frac{1}{2}}$",
            "$3t + 4t^{-\\frac{1}{2}}$"
          ],
          "correct": 0,
          "wrongFeedback": "$8 \\times \\frac{1}{2} = 4$ hota hai, aur power $\\frac{1}{2} - 1 = -\\frac{1}{2}$ banegi.",
          "solvedLine": "$r'(t) = 6t + 4t^{-\\frac{1}{2}}$"
        },
        {
          "stepTitle": "Step 2: Second Derivative ($r''(t)$)",
          "prompt": "$r'(t) = 6t + 4t^{-\\frac{1}{2}}$ ko differentiate karein:",
          "hint": "$6(1) + 4(-\\frac{1}{2})t^{-\\frac{1}{2}-1}$ — sign ka khayal rakhein!",
          "options": [
            "$6 + 2t^{-\\frac{3}{2}}$",
            "$6 - 2t^{-\\frac{3}{2}}$",
            "$6 - 2t^{-\\frac{1}{2}}$",
            "$-2t^{-\\frac{3}{2}}$"
          ],
          "correct": 1,
          "wrongFeedback": "$6t$ ka derivative $6$ hota hai, aur $4 \\times (-\\frac{1}{2}) = -2$ ke sath power $-\\frac{3}{2}$ aati hai.",
          "solvedLine": "$r''(t) = 6 - 2t^{-\\frac{3}{2}}$"
        },
        {
          "stepTitle": "Step 3: Third Derivative ($r'''(t)$)",
          "prompt": "$r''(t) = 6 - 2t^{-\\frac{3}{2}}$ ka derivative ($r'''(t)$) maloom karein:",
          "hint": "Constant $6$ ka derivative $0$, aur $-2(-\\frac{3}{2}) = +3$.",
          "options": [
            "$6 + 3t^{-\\frac{5}{2}}$",
            "$-3t^{-\\frac{5}{2}}$",
            "$3t^{-\\frac{5}{2}}$",
            "$3t^{-\\frac{3}{2}}$"
          ],
          "correct": 2,
          "wrongFeedback": "$6$ constant hai so wo $0$ ho jayega, aur $(-2)(-\\frac{3}{2}) = +3$ (positive).",
          "solvedLine": "$r'''(t) = 3t^{-\\frac{5}{2}}$"
        },
        {
          "stepTitle": "Step 4: Fourth Derivative ($r^{(4)}(t)$)",
          "prompt": "Akhri step: $r'''(t) = 3t^{-\\frac{5}{2}}$ ko differentiate karke root form mein likhein:",
          "hint": "$3(-\\frac{5}{2})t^{-\\frac{5}{2}-1} = -\\frac{15}{2}t^{-\\frac{7}{2}}$.",
          "options": [
            "$\\frac{15}{2\\sqrt{t^7}}$",
            "$\\frac{-15}{2\\sqrt{t^5}}$",
            "$\\frac{-15}{\\sqrt{t^7}}$",
            "$\\frac{-15}{2\\sqrt{t^7}}$"
          ],
          "correct": 3,
          "wrongFeedback": "$3 \\times (-\\frac{5}{2}) = -\\frac{15}{2}$ aur power $-\\frac{5}{2} - 1 = -\\frac{7}{2}$ jo neeche $\\sqrt{t^7}$ ban jata hai.",
          "solvedLine": "$r^{(4)}(t) = -\\frac{15}{2}t^{-\\frac{7}{2}} = \\frac{-15}{2\\sqrt{t^7}}$"
        }
      ]
    },
    {
      "id": "q4_2",
      "number": "Q.4 (ii)",
      "title": "Question 4 — Part (ii)",
      "topic": "4th Order Derivative (Trig Cycle)",
      "problem": "Determine the fourth order derivative of $y = \\cos x$.",
      "easyTrick": "$\\sin x$ aur $\\cos x$ ke derivatives 4 steps ke cycle mein repeat hote hain—4th derivative hamesha original function wapas deta hai!",
      "finalAnswer": "$y^{(4)} = \\cos x$",
      "steps": [
        {
          "stepTitle": "Step 1: First Derivative ($y'$)",
          "prompt": "$y = \\cos x$ ka pehla derivative kya hai?",
          "hint": "Yaad rakhein: 'c' se shuru hone wale trig functions ($\\cos, \\cot, \\csc$) ke derivative mein minus sign aata hai.",
          "options": [
            "$\\sin x$",
            "$-\\sin x$",
            "$-\\cos x$",
            "$\\cos x$"
          ],
          "correct": 1,
          "wrongFeedback": "$\\frac{d}{dx}(\\cos x) = -\\sin x$ (minus sign zaroor lagayein).",
          "solvedLine": "$y' = -\\sin x$"
        },
        {
          "stepTitle": "Step 2: Second Derivative ($y''$)",
          "prompt": "$y' = -\\sin x$ ko differentiate karein:",
          "hint": "$\\sin x$ ka derivative $+\\cos x$ hai, aur bahar pehle se minus laga hai.",
          "options": [
            "$-\\cos x$",
            "$\\cos x$",
            "$\\sin x$",
            "$-\\sin x$"
          ],
          "correct": 0,
          "wrongFeedback": "$-\\frac{d}{dx}(\\sin x) = -\\cos x$.",
          "solvedLine": "$y'' = -\\cos x$"
        },
        {
          "stepTitle": "Step 3: Third Derivative ($y'''$)",
          "prompt": "$y'' = -\\cos x$ ka derivative kya hoga?",
          "hint": "$-(-\\sin x) = +\\sin x$.",
          "options": [
            "$-\\sin x$",
            "$\\cos x$",
            "$\\sin x$",
            "$-\\cos x$"
          ],
          "correct": 2,
          "wrongFeedback": "Do minus signs mil kar plus ban jate hain: $-(-\\sin x) = +\\sin x$.",
          "solvedLine": "$y''' = -(-\\sin x) = \\sin x$"
        },
        {
          "stepTitle": "Step 4: Fourth Derivative ($y^{(4)}$)",
          "prompt": "Akhri step: $y''' = \\sin x$ ka derivative kya hoga?",
          "hint": "$\\frac{d}{dx}(\\sin x) = \\cos x$.",
          "options": [
            "$-\\cos x$",
            "$-\\sin x$",
            "$\\sin x$",
            "$\\cos x$"
          ],
          "correct": 3,
          "wrongFeedback": "$\\sin x$ ka derivative $+\\cos x$ hota hai—cycle complete!",
          "solvedLine": "$y^{(4)} = \\cos x$"
        }
      ]
    },
    {
      "id": "q4_3",
      "number": "Q.4 (iii)",
      "title": "Question 4 — Part (iii)",
      "topic": "4th Order Derivative (Trig + Exp + Log)",
      "problem": "Determine the fourth order derivative of $f(y) = \\sin 3y + e^{-2y} + \\ln(7y)$.",
      "easyTrick": "Akhri term $\\frac{d}{dy}\\ln(7y) = \\frac{1}{7y}\\cdot 7 = \\frac{1}{y} = y^{-1}$. $7$ foran kat jata hai, jisse baqi 3 steps bohat asan ho jate hain!",
      "finalAnswer": "$f^{(4)}(y) = 81\\sin 3y + 16e^{-2y} - 6y^{-4}$",
      "steps": [
        {
          "stepTitle": "Step 1: First Derivative ($f'(y)$)",
          "prompt": "$f(y) = \\sin 3y + e^{-2y} + \\ln(7y)$ ko $y$ ke lihaz se differentiate karein:",
          "hint": "$(\\sin 3y)' = 3\\cos 3y$, $(e^{-2y})' = -2e^{-2y}$, aur $(\\ln 7y)' = \\frac{7}{7y} = y^{-1}$.",
          "options": [
            "$3\\cos 3y - 2e^{-2y} + \\frac{1}{7}y^{-1}$",
            "$3\\cos 3y + 2e^{-2y} + y^{-1}$",
            "$3\\cos 3y - 2e^{-2y} + y^{-1}$",
            "$\\cos 3y - 2e^{-2y} + y^{-1}$"
          ],
          "correct": 2,
          "wrongFeedback": "Chain rule lagayein: $\\ln(7y)$ ka derivative $\\frac{1}{7y} \\cdot 7 = \\frac{1}{y} = y^{-1}$ hota hai ($7$ cancel ho jata hai).",
          "solvedLine": "$f'(y) = 3\\cos 3y - 2e^{-2y} + y^{-1}$"
        },
        {
          "stepTitle": "Step 2: Second Derivative ($f''(y)$)",
          "prompt": "$f'(y) = 3\\cos 3y - 2e^{-2y} + y^{-1}$ ko dobara differentiate karein:",
          "hint": "$3(-3\\sin 3y) - 2(-2e^{-2y}) + (-1)y^{-2}$ — har term ka sign check karein!",
          "options": [
            "$-9\\sin 3y + 4e^{-2y} - y^{-2}$",
            "$9\\sin 3y + 4e^{-2y} - y^{-2}$",
            "$-9\\sin 3y - 4e^{-2y} - y^{-2}$",
            "$-9\\sin 3y + 4e^{-2y} + y^{-2}$"
          ],
          "correct": 0,
          "wrongFeedback": "Signs check karein: $(\\cos 3y)'$ negative, $(-2)(-2)=+4$ positive, aur $(y^{-1})' = -y^{-2}$ negative.",
          "solvedLine": "$f''(y) = -9\\sin 3y + 4e^{-2y} - y^{-2}$"
        },
        {
          "stepTitle": "Step 3: Third Derivative ($f'''(y)$)",
          "prompt": "$f''(y) = -9\\sin 3y + 4e^{-2y} - y^{-2}$ ka derivative ($f'''(y)$) kya hoga?",
          "hint": "$-9(3\\cos 3y) + 4(-2e^{-2y}) - (-2)y^{-3}$.",
          "options": [
            "$27\\cos 3y - 8e^{-2y} + 2y^{-3}$",
            "$-27\\cos 3y - 8e^{-2y} + 2y^{-3}$",
            "$-27\\cos 3y - 8e^{-2y} - 2y^{-3}$",
            "$-27\\cos 3y + 8e^{-2y} + 2y^{-3}$"
          ],
          "correct": 1,
          "wrongFeedback": "Akhri term mein $-(-2)y^{-3} = +2y^{-3}$ (plus sign) aata hai, aur pehli do terms negative hoti hain.",
          "solvedLine": "$f'''(y) = -27\\cos 3y - 8e^{-2y} + 2y^{-3}$"
        },
        {
          "stepTitle": "Step 4: Fourth Derivative ($f^{(4)}(y)$)",
          "prompt": "Akhri step: $f'''(y) = -27\\cos 3y - 8e^{-2y} + 2y^{-3}$ ko differentiate karein:",
          "hint": "$-27(-3\\sin 3y) - 8(-2e^{-2y}) + 2(-3)y^{-4}$.",
          "options": [
            "$-81\\sin 3y + 16e^{-2y} - 6y^{-4}$",
            "$81\\sin 3y - 16e^{-2y} - 6y^{-4}$",
            "$81\\sin 3y + 16e^{-2y} + 6y^{-4}$",
            "$81\\sin 3y + 16e^{-2y} - 6y^{-4}$"
          ],
          "correct": 3,
          "wrongFeedback": "$-27(-3) = +81$, $-8(-2) = +16$, aur $2(-3) = -6$ with $y^{-4}$.",
          "solvedLine": "$f^{(4)}(y) = 81\\sin 3y + 16e^{-2y} - 6y^{-4}$"
        }
      ]
    },
    {
      "id": "q5",
      "number": "Q.5",
      "title": "Question 5",
      "topic": "Implicit Differentiation (2nd Order)",
      "problem": "If $x^2 + y^2 = 10$, find $y''$.",
      "easyTrick": "Implicit differentiation mein jab bhi $y$ wali term ka derivative lein to sath $y'$ zaroor lagayein, aur $y''$ mein $y'$ ki value wapas put karke LCM lein!",
      "finalAnswer": "$y'' = \\frac{-(x^2 + y^2)}{y^3}$",
      "steps": [
        {
          "stepTitle": "Step 1: Dono taraf differentiate karke $y'$ nikalein",
          "prompt": "$x^2 + y^2 = 10$ ko $x$ ke lihaz se differentiate karne par $y'$ kya milega?",
          "hint": "$2x + 2y \\cdot y' = 0 \\implies 2y \\cdot y' = -2x$.",
          "options": [
            "$y' = \\frac{x}{y}$",
            "$y' = -\\frac{y}{x}$",
            "$y' = -\\frac{x}{y}$",
            "$y' = \\frac{10 - 2x}{2y}$"
          ],
          "correct": 2,
          "wrongFeedback": "Constant $10$ ka derivative $0$ hota hai! $2x + 2y\\cdot y' = 0$ se $y' = -\\frac{x}{y}$ milta hai.",
          "solvedLine": "$2x + 2y\\cdot y' = 0 \\implies y' = -\\frac{x}{y}$"
        },
        {
          "stepTitle": "Step 2: $y' = -\\frac{x}{y}$ par Quotient Rule lagayein",
          "prompt": "$y' = -\\frac{x}{y}$ ko dobara $x$ ke lihaz se differentiate karne par kya milega?",
          "hint": "Minus sign bahar rakhein aur $\\frac{x}{y}$ par $\\frac{v u' - u v'}{v^2}$ lagayein (jahan $\\frac{d}{dx}(y) = y'$).",
          "options": [
            "$y'' = -\\left[\\frac{y(1) - x \\cdot y'}{y^2}\\right]$",
            "$y'' = -\\left[\\frac{y(1) - x(1)}{y^2}\\right]$",
            "$y'' = -\\left[\\frac{x \\cdot y' - y(1)}{y^2}\\right]$",
            "$y'' = \\frac{y(1) + x \\cdot y'}{y^2}$"
          ],
          "correct": 0,
          "wrongFeedback": "$y$ ka derivative $x$ ke lihaz se $1$ nahi balke $y'$ hota hai! Isliye $-\\left[\\frac{y - x\\cdot y'}{y^2}\\right]$ banega.",
          "solvedLine": "$y'' = -\\left[\\frac{y - x\\cdot y'}{y^2}\\right]$"
        },
        {
          "stepTitle": "Step 3: $y' = -\\frac{x}{y}$ put karein aur LCM lein",
          "prompt": "$y'$ ki jagah $-\\frac{x}{y}$ rakh kar numerator mein LCM $= y$ lene se final answer kya hoga?",
          "hint": "$y - x\\left(-\\frac{x}{y}\\right) = y + \\frac{x^2}{y} = \\frac{y^2 + x^2}{y}$, aur neeche pehle se $y^2$ hai.",
          "options": [
            "$y'' = \\frac{-(y^2 - x^2)}{y^3}$",
            "$y'' = \\frac{-(x^2 + y^2)}{y^3}$",
            "$y'' = \\frac{x^2 + y^2}{y^3}$",
            "$y'' = \\frac{-(x^2 + y^2)}{y^2}$"
          ],
          "correct": 1,
          "wrongFeedback": "$-x(-\\frac{x}{y}) = +\\frac{x^2}{y}$ hota hai, aur LCM wala $y$ neeche $y^2$ se multiply ho kar $y^3$ ban jata hai.",
          "solvedLine": "$y'' = -\\left[\\frac{\\frac{y^2 + x^2}{y}}{y^2}\\right] = \\frac{-(x^2 + y^2)}{y^3}$"
        }
      ]
    },
    {
      "id": "q6_1",
      "number": "Q.6 (i)",
      "title": "Question 6 — Part (i)",
      "topic": "Implicit Differentiation (2nd Order)",
      "problem": "Find $\\frac{d^2 y}{dx^2}$ if $2y^2 + 6x^2 = 76$.",
      "easyTrick": "Pehle $\\frac{dy}{dx}$ ko simplify karke $-\\frac{3x}{y}$ bana lein, phir $-3$ ko bahar rakh kar sirf $\\frac{x}{y}$ par Quotient Rule lagayein!",
      "finalAnswer": "$\\frac{d^2 y}{dx^2} = \\frac{-3(3x^2 + y^2)}{y^3}$",
      "steps": [
        {
          "stepTitle": "Step 1: Pehla Derivative ($\\frac{dy}{dx}$) nikalein",
          "prompt": "$2y^2 + 6x^2 = 76$ ko $x$ ke lihaz se differentiate karke $\\frac{dy}{dx}$ maloom karein:",
          "hint": "$4y\\frac{dy}{dx} + 12x = 0 \\implies \\frac{dy}{dx} = \\frac{-12x}{4y}$.",
          "options": [
            "$\\frac{dy}{dx} = -\\frac{3x}{y}$",
            "$\\frac{dy}{dx} = \\frac{3x}{y}$",
            "$\\frac{dy}{dx} = -\\frac{x}{3y}$",
            "$\\frac{dy}{dx} = -\\frac{3y}{x}$"
          ],
          "correct": 0,
          "wrongFeedback": "$4y\\frac{dy}{dx} = -12x$ ko $4y$ se divide karne par $\\frac{-12x}{4y} = -\\frac{3x}{y}$ bachta hai.",
          "solvedLine": "$4y\\frac{dy}{dx} + 12x = 0 \\implies \\frac{dy}{dx} = -\\frac{3x}{y}$"
        },
        {
          "stepTitle": "Step 2: Quotient Rule lagayein",
          "prompt": "$-3$ ko constant bahar rakh kar $\\frac{x}{y}$ ko differentiate karein:",
          "hint": "$\\frac{d}{dx}\\left(\\frac{x}{y}\\right) = \\frac{y(1) - x\\frac{dy}{dx}}{y^2}$.",
          "options": [
            "$-3\\left[\\frac{y + x\\frac{dy}{dx}}{y^2}\\right]$",
            "$-3\\left[\\frac{x\\frac{dy}{dx} - y}{y^2}\\right]$",
            "$-3\\left[\\frac{y - x\\frac{dy}{dx}}{y^2}\\right]$",
            "$3\\left[\\frac{y - x\\frac{dy}{dx}}{y^2}\\right]$"
          ],
          "correct": 2,
          "wrongFeedback": "$-3$ bahar rahega aur Quotient Rule ke mutabiq numerator $y - x\\frac{dy}{dx}$ hoga.",
          "solvedLine": "$\\frac{d^2 y}{dx^2} = -3\\left[\\frac{y - x\\frac{dy}{dx}}{y^2}\\right]$"
        },
        {
          "stepTitle": "Step 3: $\\frac{dy}{dx} = -\\frac{3x}{y}$ put karein aur LCM lein",
          "prompt": "$\\frac{dy}{dx} = -\\frac{3x}{y}$ substitute karke simplify karne par kya answer aayega?",
          "hint": "$y - x\\left(-\\frac{3x}{y}\\right) = y + \\frac{3x^2}{y} = \\frac{y^2 + 3x^2}{y}$.",
          "options": [
            "$\\frac{-3(x^2 + y^2)}{y^3}$",
            "$\\frac{-3(3x^2 + y^2)}{y^3}$",
            "$\\frac{3(3x^2 + y^2)}{y^3}$",
            "$\\frac{-3(3x^2 - y^2)}{y^3}$"
          ],
          "correct": 1,
          "wrongFeedback": "$-x\\left(-\\frac{3x}{y}\\right) = +\\frac{3x^2}{y}$ hota hai, aur LCM lene par $\\frac{-3(3x^2 + y^2)}{y^3}$ banta hai.",
          "solvedLine": "$\\frac{d^2 y}{dx^2} = -3\\left[\\frac{\\frac{y^2 + 3x^2}{y}}{y^2}\\right] = \\frac{-3(3x^2 + y^2)}{y^3}$"
        }
      ]
    },
    {
      "id": "q6_2",
      "number": "Q.6 (ii)",
      "title": "Question 6 — Part (ii)",
      "topic": "Implicit Differentiation (Cubic)",
      "problem": "Find $\\frac{d^2 y}{dx^2}$ if $x^3 + y^3 = 1$.",
      "easyTrick": "Pehle $3$ ko dono taraf se cancel kar dein, phir Quotient Rule lagayein aur akhir mein numerator se $2x$ common lein!",
      "finalAnswer": "$\\frac{d^2 y}{dx^2} = \\frac{-2x(x^3 + y^3)}{y^5}$",
      "steps": [
        {
          "stepTitle": "Step 1: Pehla Derivative ($\\frac{dy}{dx}$) nikalein",
          "prompt": "$x^3 + y^3 = 1$ ko $x$ ke lihaz se differentiate karke $\\frac{dy}{dx}$ maloom karein:",
          "hint": "$3x^2 + 3y^2\\frac{dy}{dx} = 0$ — dono taraf se $3$ cancel ho jayega.",
          "options": [
            "$\\frac{dy}{dx} = \\frac{x^2}{y^2}$",
            "$\\frac{dy}{dx} = -\\frac{x^2}{y^2}$",
            "$\\frac{dy}{dx} = -\\frac{y^2}{x^2}$",
            "$\\frac{dy}{dx} = \\frac{1 - 3x^2}{3y^2}$"
          ],
          "correct": 1,
          "wrongFeedback": "$1$ constant hai so iska derivative $0$ hoga; $3y^2\\frac{dy}{dx} = -3x^2 \\implies \\frac{dy}{dx} = -\\frac{x^2}{y^2}$.",
          "solvedLine": "$3x^2 + 3y^2\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{x^2}{y^2}$"
        },
        {
          "stepTitle": "Step 2: Quotient Rule lagayein",
          "prompt": "$\\frac{dy}{dx} = -\\frac{x^2}{y^2}$ ko dobara differentiate karne par kya milega?",
          "hint": "$(x^2)' = 2x$, $(y^2)' = 2y\\frac{dy}{dx}$, aur denominator $(y^2)^2 = y^4$.",
          "options": [
            "$-\\left[\\frac{2xy^2 - 2x^2y}{y^4}\\right]$",
            "$-\\left[\\frac{2xy^2 - 2x^2y\\frac{dy}{dx}}{y^2}\\right]$",
            "$-\\left[\\frac{2xy^2 - 2x^2y\\frac{dy}{dx}}{y^4}\\right]$",
            "$-\\left[\\frac{2x^2y\\frac{dy}{dx} - 2xy^2}{y^4}\\right]$"
          ],
          "correct": 2,
          "wrongFeedback": "$(y^2)'$ ke sath $\\frac{dy}{dx}$ lagana zaroori hai, aur denominator $(y^2)^2 = y^4$ hota hai.",
          "solvedLine": "$\\frac{d^2 y}{dx^2} = -\\left[\\frac{2xy^2 - 2x^2y\\frac{dy}{dx}}{y^4}\\right]$"
        },
        {
          "stepTitle": "Step 3: $\\frac{dy}{dx} = -\\frac{x^2}{y^2}$ put karein",
          "prompt": "Value put karne ke baad $-2x^2y\\left(-\\frac{x^2}{y^2}\\right)$ simplify ho kar kya banega?",
          "hint": "Minus $\\times$ minus = plus, $x^2 \\cdot x^2 = x^4$, aur upar wala $y$ neeche ke $y^2$ se ek baar cancel hoga.",
          "options": [
            "$+\\frac{2x^4}{y}$",
            "$-\\frac{2x^4}{y}$",
            "$+\\frac{2x^4}{y^2}$",
            "$+\\frac{2x^3}{y}$"
          ],
          "correct": 0,
          "wrongFeedback": "Check karein: $(-2x^2y)(-\\frac{x^2}{y^2}) = +\\frac{2x^4y}{y^2} = +\\frac{2x^4}{y}$.",
          "solvedLine": "$\\frac{d^2 y}{dx^2} = -\\left[\\frac{2xy^2 + \\frac{2x^4}{y}}{y^4}\\right]$"
        },
        {
          "stepTitle": "Step 4: LCM lein aur $2x$ Common nikalein",
          "prompt": "Numerator mein LCM $= y$ le kar $2x$ common nikalne se final book answer kya banega?",
          "hint": "$\\frac{2xy^3 + 2x^4}{y} \\div y^4 = \\frac{2x(y^3 + x^3)}{y^5}$ aur bahar ka minus sign sath rakhein.",
          "options": [
            "$\\frac{2x(x^3 + y^3)}{y^5}$",
            "$\\frac{-2x(x^3 + y^3)}{y^4}$",
            "$\\frac{-2x(x^2 + y^2)}{y^5}$",
            "$\\frac{-2x(x^3 + y^3)}{y^5}$"
          ],
          "correct": 3,
          "wrongFeedback": "LCM wala $y$ neeche $y^4$ se multiply ho kar $y^5$ banega, aur bahar minus sign rahega.",
          "solvedLine": "$\\frac{d^2 y}{dx^2} = \\frac{-2x(x^3 + y^3)}{y^5}$"
        }
      ]
    },
    {
      "id": "q7_1",
      "number": "Q.7 (i)",
      "title": "Question 7 — Part (i)",
      "topic": "Parametric 2nd Order Derivative",
      "problem": "Find $\\frac{d^2 y}{dx^2}$ if $x = -5t^3 - 7$ and $y = 3t^2 + 16$.",
      "easyTrick": "Exam ki sab se badi ghalti: 2nd derivative mein $\\frac{dt}{dx}$ multiply karna bhool jana! Hamesha $\\frac{d^2y}{dx^2} = \\frac{d}{dt}\\left(\\frac{dy}{dx}\\right) \\cdot \\frac{dt}{dx}$ lagayein.",
      "finalAnswer": "$\\frac{d^2 y}{dx^2} = \\frac{-2}{75t^4}$",
      "steps": [
        {
          "stepTitle": "Step 1: $\\frac{dx}{dt}$ aur $\\frac{dy}{dt}$ maloom karein",
          "prompt": "$x = -5t^3 - 7$ aur $y = 3t^2 + 16$ ko $t$ ke lihaz se differentiate karein:",
          "hint": "Constants $-7$ aur $16$ ka derivative $0$ hoga.",
          "options": [
            "$\\frac{dx}{dt} = -15t^2$  and  $\\frac{dy}{dt} = 6t$",
            "$\\frac{dx}{dt} = 15t^2$  and  $\\frac{dy}{dt} = 6t$",
            "$\\frac{dx}{dt} = -15t^2 - 7$  and  $\\frac{dy}{dt} = 6t + 16$",
            "$\\frac{dx}{dt} = -5t^2$  and  $\\frac{dy}{dt} = 3t$"
          ],
          "correct": 0,
          "wrongFeedback": "$-5(3t^2) = -15t^2$ (minus sign ke sath) aur $3(2t) = 6t$; constants $0$ ho jate hain.",
          "solvedLine": "$\\frac{dx}{dt} = -15t^2 \\quad \\text{and} \\quad \\frac{dy}{dt} = 6t$"
        },
        {
          "stepTitle": "Step 2: Chain Rule se $\\frac{dy}{dx}$ nikalein",
          "prompt": "$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$ lagane aur simplify karne par kya milega?",
          "hint": "$\\frac{6t}{-15t^2}$ ko $3t$ se cancel karein.",
          "options": [
            "$-\\frac{5t}{2}$",
            "$\\frac{2}{5t}$",
            "$-\\frac{2}{5t} = -\\frac{2}{5}t^{-1}$",
            "$-\\frac{2}{5t^2}$"
          ],
          "correct": 2,
          "wrongFeedback": "$dy/dt$ upar aur $dx/dt$ neeche hota hai: $\\frac{6t}{-15t^2} = -\\frac{2}{5t} = -\\frac{2}{5}t^{-1}$.",
          "solvedLine": "$\\frac{dy}{dx} = \\frac{6t}{-15t^2} = -\\frac{2}{5}t^{-1}$"
        },
        {
          "stepTitle": "Step 3: $\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right)$ maloom karein",
          "prompt": "$-\\frac{2}{5}t^{-1}$ ko $t$ ke lihaz se differentiate karein:",
          "hint": "$-\\frac{2}{5}(-1)t^{-1-1} = +\\frac{2}{5}t^{-2}$.",
          "options": [
            "$-\\frac{2}{5t^2}$",
            "$\\frac{2}{5t^2}$",
            "$\\frac{2}{5t}$",
            "$-\\frac{2}{5}$"
          ],
          "correct": 1,
          "wrongFeedback": "$(-\\frac{2}{5})(-1) = +\\frac{2}{5}$ (plus sign) aur $t^{-1-1} = t^{-2} = \\frac{1}{t^2}$.",
          "solvedLine": "$\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right) = \\frac{2}{5t^2}$"
        },
        {
          "stepTitle": "Step 4: $\\frac{dt}{dx}$ se Multiply karke $\\frac{d^2y}{dx^2}$ nikalein",
          "prompt": "Ab $\\frac{2}{5t^2}$ ko $\\frac{dt}{dx} = \\frac{1}{-15t^2}$ se multiply karein:",
          "hint": "$5 \\times (-15) = -75$ aur $t^2 \\cdot t^2 = t^4$.",
          "options": [
            "$\\frac{2}{75t^4}$",
            "$\\frac{-2}{75t^2}$",
            "$\\frac{-30}{5} = -6$",
            "$\\frac{-2}{75t^4}$"
          ],
          "correct": 3,
          "wrongFeedback": "$\\frac{dt}{dx} = \\frac{1}{dx/dt} = \\frac{1}{-15t^2}$, isliye $\\frac{2}{5t^2} \\cdot \\frac{1}{-15t^2} = \\frac{-2}{75t^4}$.",
          "solvedLine": "$\\frac{d^2 y}{dx^2} = \\frac{2}{5t^2} \\cdot \\frac{1}{-15t^2} = \\frac{-2}{75t^4}$"
        }
      ]
    },
    {
      "id": "q7_2",
      "number": "Q.7 (ii)",
      "title": "Question 7 — Part (ii)",
      "topic": "Parametric 2nd Order Derivative (Trig)",
      "problem": "Find $\\frac{d^2 y}{dx^2}$ if $x = \\cos\\theta$ and $y = \\sin\\theta$.",
      "easyTrick": "$\\frac{dy}{dx} = -\\cot\\theta$ aayega, phir 2nd derivative mein $\\frac{d\\theta}{dx} = \\frac{1}{-\\sin\\theta} = -\\csc\\theta$ multiply karna mat bhoolein!",
      "finalAnswer": "$\\frac{d^2 y}{dx^2} = -\\operatorname{cosec}^3\\theta$",
      "steps": [
        {
          "stepTitle": "Step 1: $\\frac{dx}{d\\theta}$ aur $\\frac{dy}{d\\theta}$ maloom karein",
          "prompt": "$x = \\cos\\theta$ aur $y = \\sin\\theta$ ko $\\theta$ ke lihaz se differentiate karein:",
          "hint": "$(\\cos\\theta)' = -\\sin\\theta$ aur $(\\sin\\theta)' = \\cos\\theta$.",
          "options": [
            "$\\frac{dx}{d\\theta} = \\sin\\theta$  and  $\\frac{dy}{d\\theta} = \\cos\\theta$",
            "$\\frac{dx}{d\\theta} = -\\sin\\theta$  and  $\\frac{dy}{d\\theta} = \\cos\\theta$",
            "$\\frac{dx}{d\\theta} = -\\sin\\theta$  and  $\\frac{dy}{d\\theta} = -\\cos\\theta$",
            "$\\frac{dx}{d\\theta} = \\cos\\theta$  and  $\\frac{dy}{d\\theta} = -\\sin\\theta$"
          ],
          "correct": 1,
          "wrongFeedback": "$\\cos\\theta$ ka derivative $-\\sin\\theta$ aur $\\sin\\theta$ ka derivative $+\\cos\\theta$ hota hai.",
          "solvedLine": "$\\frac{dx}{d\\theta} = -\\sin\\theta \\quad \\text{and} \\quad \\frac{dy}{d\\theta} = \\cos\\theta$"
        },
        {
          "stepTitle": "Step 2: $\\frac{dy}{dx}$ maloom karein",
          "prompt": "$\\frac{dy}{dx} = \\frac{dy/d\\theta}{dx/d\\theta} = \\frac{\\cos\\theta}{-\\sin\\theta}$ ko trig ratio mein kya likhenge?",
          "hint": "Yaad karein: $\\frac{\\cos\\theta}{\\sin\\theta} = \\cot\\theta$.",
          "options": [
            "$-\\tan\\theta$",
            "$\\cot\\theta$",
            "$-\\cot\\theta$",
            "$-\\csc\\theta$"
          ],
          "correct": 2,
          "wrongFeedback": "$\\frac{\\cos\\theta}{\\sin\\theta} = \\cot\\theta$ hota hai ($\\tan\\theta$ nahi), aur minus sign sath rahega.",
          "solvedLine": "$\\frac{dy}{dx} = \\frac{\\cos\\theta}{-\\sin\\theta} = -\\cot\\theta$"
        },
        {
          "stepTitle": "Step 3: $\\frac{d}{d\\theta}(-\\cot\\theta)$ aur $\\frac{d\\theta}{dx}$ lagayein",
          "prompt": "$\\frac{d^2y}{dx^2} = \\frac{d}{d\\theta}(-\\cot\\theta) \\cdot \\frac{d\\theta}{dx}$ mein dono values kya hongi?",
          "hint": "$\\frac{d}{d\\theta}(\\cot\\theta) = -\\csc^2\\theta$ (to $-\\cot\\theta$ ka $+\\csc^2\\theta$ hoga), aur $\\frac{d\\theta}{dx} = \\frac{1}{-\\sin\\theta} = -\\csc\\theta$.",
          "options": [
            "$(\\csc^2\\theta) \\cdot (-\\csc\\theta)$",
            "$(-\\csc^2\\theta) \\cdot (-\\csc\\theta)$",
            "$(\\sec^2\\theta) \\cdot (-\\csc\\theta)$",
            "$(\\csc^2\\theta) \\cdot (\\csc\\theta)$"
          ],
          "correct": 0,
          "wrongFeedback": "$-(-\\csc^2\\theta) = +\\csc^2\\theta$ hota hai, aur $\\frac{1}{-\\sin\\theta} = -\\csc\\theta$.",
          "solvedLine": "$\\frac{d^2 y}{dx^2} = \\csc^2\\theta \\cdot (-\\csc\\theta)$"
        },
        {
          "stepTitle": "Step 4: Final Answer Simplify karein",
          "prompt": "$\\csc^2\\theta \\cdot (-\\csc\\theta)$ ko multiply karne par kya banega?",
          "hint": "Powers add ho jati hain ($2 + 1 = 3$) aur minus sign bahar rahega.",
          "options": [
            "$\\operatorname{cosec}^3\\theta$",
            "$-\\operatorname{cosec}^2\\theta$",
            "$-\\sec^3\\theta$",
            "$-\\operatorname{cosec}^3\\theta$"
          ],
          "correct": 3,
          "wrongFeedback": "$(\\csc^2\\theta)(-\\csc\\theta) = -\\csc^3\\theta = -\\operatorname{cosec}^3\\theta$.",
          "solvedLine": "$\\frac{d^2 y}{dx^2} = -\\operatorname{cosec}^3\\theta$"
        }
      ]
    },
    {
      "id": "q8",
      "number": "Q.8",
      "title": "Question 8",
      "topic": "Successive Derivatives from $r'(t)$",
      "problem": "The derivative of function $r(t)$ is given by $r'(t) = 6t + 4t^{-1/2} + e^t$; find $r''(t)$, $r'''(t)$ and $r^{(4)}(t)$.",
      "easyTrick": "Dhyan dein: $r'(t)$ pehle se diya gaya hai! Bas isay 3 baar aur differentiate karna hai, aur $e^t$ ka derivative hamesha $e^t$ hi rehta hai.",
      "finalAnswer": "$r''(t) = 6 - 2t^{-\\frac{3}{2}} + e^t;\\quad r'''(t) = 3t^{-\\frac{5}{2}} + e^t;\\quad r^{(4)}(t) = \\frac{-15}{2}t^{-\\frac{7}{2}} + e^t$",
      "steps": [
        {
          "stepTitle": "Step 1: Second Derivative ($r''(t)$)",
          "prompt": "$r'(t) = 6t + 4t^{-\\frac{1}{2}} + e^t$ ko $t$ ke lihaz se differentiate karein:",
          "hint": "$6(1) + 4(-\\frac{1}{2})t^{-\\frac{1}{2}-1} + e^t$.",
          "options": [
            "$6 + 2t^{-\\frac{3}{2}} + e^t$",
            "$6 - 2t^{-\\frac{3}{2}} + e^t$",
            "$6 - 2t^{-\\frac{1}{2}} + e^t$",
            "$6 - 2t^{-\\frac{3}{2}} + t e^{t-1}$"
          ],
          "correct": 1,
          "wrongFeedback": "$4(-\\frac{1}{2}) = -2$, power $-\\frac{1}{2}-1 = -\\frac{3}{2}$, aur $\\frac{d}{dt}(e^t) = e^t$ rehta hai.",
          "solvedLine": "$r''(t) = 6 - 2t^{-\\frac{3}{2}} + e^t$"
        },
        {
          "stepTitle": "Step 2: Third Derivative ($r'''(t)$)",
          "prompt": "Ab $r''(t) = 6 - 2t^{-\\frac{3}{2}} + e^t$ ko differentiate karein:",
          "hint": "Constant $6$ ka derivative $0$ aur $-2(-\\frac{3}{2}) = +3$.",
          "options": [
            "$6 + 3t^{-\\frac{5}{2}} + e^t$",
            "$-3t^{-\\frac{5}{2}} + e^t$",
            "$3t^{-\\frac{5}{2}} + e^t$",
            "$3t^{-\\frac{1}{2}} + e^t$"
          ],
          "correct": 2,
          "wrongFeedback": "$6$ zero ho jata hai, $(-2)(-\\frac{3}{2}) = +3$, aur power $-\\frac{3}{2}-1 = -\\frac{5}{2}$.",
          "solvedLine": "$r'''(t) = 3t^{-\\frac{5}{2}} + e^t$"
        },
        {
          "stepTitle": "Step 3: Fourth Derivative ($r^{(4)}(t)$)",
          "prompt": "Akhri step: $r'''(t) = 3t^{-\\frac{5}{2}} + e^t$ ka derivative kya hoga?",
          "hint": "$3(-\\frac{5}{2}) = \\frac{-15}{2}$ aur power $-\\frac{5}{2}-1 = -\\frac{7}{2}$.",
          "options": [
            "$\\frac{-15}{2}t^{-\\frac{7}{2}} + e^t$",
            "$\\frac{15}{2}t^{-\\frac{7}{2}} + e^t$",
            "$\\frac{-15}{2}t^{-\\frac{3}{2}} + e^t$",
            "$\\frac{-15}{2}t^{-\\frac{7}{2}}$"
          ],
          "correct": 0,
          "wrongFeedback": "$3(-\\frac{5}{2}) = \\frac{-15}{2}$, power $-\\frac{7}{2}$, aur $+e^t$ waisa hi sath rahega.",
          "solvedLine": "$r^{(4)}(t) = \\frac{-15}{2}t^{-\\frac{7}{2}} + e^t$"
        }
      ]
    },
    {
      "id": "q9",
      "number": "Q.9",
      "title": "Question 9",
      "topic": "Implicit 2nd Derivative at a Point",
      "problem": "If $x^2 + y^2 = 25$, then find $\\frac{d^2 y}{dx^2}$ at point $(4, 3)$.",
      "easyTrick": "Ye bilkul Question 5 jaisa hai! Pehle $\\frac{d^2y}{dx^2} = \\frac{-(x^2 + y^2)}{y^3}$ nikalein, phir $x = 4$ aur $y = 3$ put kar dein.",
      "finalAnswer": "$\\frac{d^2 y}{dx^2} = \\frac{-25}{27}$",
      "steps": [
        {
          "stepTitle": "Step 1: Pehla Derivative ($\\frac{dy}{dx}$) nikalein",
          "prompt": "$x^2 + y^2 = 25$ ko differentiate karne par $\\frac{dy}{dx}$ kya hoga?",
          "hint": "$2x + 2y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{x}{y}$.",
          "options": [
            "$\\frac{dy}{dx} = \\frac{x}{y}$",
            "$\\frac{dy}{dx} = -\\frac{y}{x}$",
            "$\\frac{dy}{dx} = -\\frac{x}{y}$",
            "$\\frac{dy}{dx} = \\frac{25 - 2x}{2y}$"
          ],
          "correct": 2,
          "wrongFeedback": "$25$ ka derivative $0$ hota hai, isliye $2x + 2y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{x}{y}$.",
          "solvedLine": "$2x + 2y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{x}{y}$"
        },
        {
          "stepTitle": "Step 2: Second Derivative ($\\frac{d^2y}{dx^2}$) ka Formula banayein",
          "prompt": "$\\frac{dy}{dx} = -\\frac{x}{y}$ par Quotient Rule laga kar $\\frac{dy}{dx}$ put aur simplify karne par kya milega?",
          "hint": "Bilkul Q.5 ki tarah: $-\\left[\\frac{y - x(-x/y)}{y^2}\\right] = \\frac{-(x^2 + y^2)}{y^3}$.",
          "options": [
            "$\\frac{-(x^2 + y^2)}{y^3}$",
            "$\\frac{x^2 + y^2}{y^3}$",
            "$\\frac{-(x^2 - y^2)}{y^3}$",
            "$\\frac{-(x^2 + y^2)}{x^3}$"
          ],
          "correct": 0,
          "wrongFeedback": "Denominator mein $y^3$ hota hai (kyunke $y$ LCM neeche $y^2$ se multiply hota hai) aur upar $-(x^2+y^2)$.",
          "solvedLine": "$\\frac{d^2 y}{dx^2} = \\frac{-(x^2 + y^2)}{y^3}$"
        },
        {
          "stepTitle": "Step 3: Point $(4, 3)$ put karke Final Value nikalein",
          "prompt": "Ab $\\frac{-(x^2 + y^2)}{y^3}$ mein $x = 4$ aur $y = 3$ put karein:",
          "hint": "Upar $-(4^2 + 3^2) = -(16 + 9) = -25$ aur neeche $3^3 = 27$.",
          "options": [
            "$\\frac{-25}{9}$",
            "$\\frac{25}{27}$",
            "$\\frac{-25}{64}$",
            "$\\frac{-25}{27}$"
          ],
          "correct": 3,
          "wrongFeedback": "Point $(4, 3)$ mein $x = 4$ aur $y = 3$ hai, isliye $y^3 = 3^3 = 27$ aur answer $\\frac{-25}{27}$ hoga.",
          "solvedLine": "$\\left.\\frac{d^2 y}{dx^2}\\right|_{(4,3)} = \\frac{-(4^2 + 3^2)}{3^3} = \\frac{-25}{27}$"
        }
      ]
    }
  ]
};

// Browser global export (works offline without bundler)
if (typeof window !== "undefined") {
  window.EX_4_1 = EX_4_1;
}

/**
 * Client-side Career Counseling Report Generator
 * Generates comprehensive reports using anchor data + score patterns
 * NO API dependency — works 100% offline
 */

import { anchorData, anchorOrder } from './anchorData';

/**
 * Generate a full career counseling report from assessment results
 */
export function generateLocalReport(results) {
  const { ranked, primary, secondary, normalizedScores, scores } = results;
  const lowest = ranked[ranked.length - 1];
  const secondLowest = ranked[ranked.length - 2];
  const pData = anchorData[primary.code];
  const sData = anchorData[secondary.code];
  const lData = anchorData[lowest.code];

  // Determine score spread (how dominant is the primary anchor)
  const scoreDiff = primary.score - secondary.score;
  const isDominant = scoreDiff > 1.5;
  const isBalanced = scoreDiff < 0.5;

  let report = '';

  // ===== EXECUTIVE SUMMARY =====
  report += `## 🏆 Your Career DNA: Executive Summary\n\n`;
  
  if (isDominant) {
    report += `Your assessment reveals a **strongly dominant ${pData.name}** career anchor with a score of **${primary.score.toFixed(1)}**, significantly ahead of your secondary anchor. This indicates a clear and well-defined career identity — you know exactly what drives you professionally, and you're unlikely to be satisfied in roles that don't align with this core motivation.\n\n`;
  } else if (isBalanced) {
    report += `Your assessment reveals a **balanced combination** of ${pData.name} (${primary.score.toFixed(1)}) and ${sData.name} (${secondary.score.toFixed(1)}) as your career anchors. This close pairing suggests a nuanced career identity — you draw motivation from both of these dimensions, and your ideal role likely sits at their intersection.\n\n`;
  } else {
    report += `Your assessment reveals **${pData.name}** as your primary career anchor with a score of **${primary.score.toFixed(1)}**, complemented by **${sData.name}** (${secondary.score.toFixed(1)}) as your secondary anchor. This combination shapes a distinctive career identity that influences how you make professional decisions and what gives you fulfillment at work.\n\n`;
  }

  report += `The combination of **${pData.shortName}** and **${sData.shortName}** is particularly noteworthy. `;
  report += getCombinationInsight(primary.code, secondary.code);
  report += `\n\n`;

  report += `Your lowest scoring anchor is **${anchorData[lowest.code].name}** (${lowest.score.toFixed(1)}), which suggests this dimension is less central to your career satisfaction — though understanding it can reveal important blind spots.\n\n`;

  // ===== PRIMARY ANCHOR DEEP DIVE =====
  report += `## 🔍 Primary Anchor Deep Dive: ${pData.name}\n\n`;
  report += `${pData.description}\n\n`;
  report += `**What Drives You at Work:**\n`;
  pData.characteristics.forEach(c => {
    report += `- ${c}\n`;
  });
  report += `\n`;

  report += `**What Energizes You vs. What Drains You:**\n\n`;
  report += getEnergyDrain(primary.code);
  report += `\n\n`;

  report += `**Your Work Environment Sweet Spot:**\n`;
  report += `${pData.workEnvironment}\n\n`;

  // ===== CAREER SATISFACTION ANALYSIS =====
  report += `## 🎯 Current Career Satisfaction Analysis\n\n`;
  report += `**Conditions Where You Thrive:**\n`;
  report += getThriveConditions(primary.code);
  report += `\n`;

  report += `**Potential Friction Points in Your Current Role:**\n`;
  report += `${pData.potentialFriction}\n\n`;

  report += `**Career Health Checklist** — Ask yourself these 5 questions:\n`;
  const checklist = getCareerChecklist(primary.code);
  checklist.forEach((q, i) => {
    report += `${i + 1}. ${q}\n`;
  });
  report += `\n`;

  report += `If you answered "no" to 3 or more of these questions, your current role may not be well-aligned with your career anchor, and it may be time to explore alternatives.\n\n`;

  // ===== STRATEGIC CAREER MOVES =====
  report += `## 🚀 Strategic Career Moves & Pivot Strategies\n\n`;
  report += `**Ideal Roles for Your Profile:**\n`;
  pData.idealRoles.forEach(role => {
    report += `- ${role}\n`;
  });
  report += `\n`;

  report += `**Industries Where You'd Thrive:**\n`;
  const industries = getIndustries(primary.code);
  industries.forEach(ind => {
    report += `- **${ind.name}:** ${ind.reason}\n`;
  });
  report += `\n`;

  report += `**Leveraging Your Secondary Anchor (${sData.name}):**\n`;
  report += `Your secondary anchor gives you a unique edge. `;
  report += getSecondaryLeverage(primary.code, secondary.code);
  report += `\n\n`;

  report += `**Career Pivot Playbook:**\n`;
  report += `${pData.growthAdvice}\n\n`;

  // ===== BLIND SPOTS & GROWTH =====
  report += `## ⚠️ Potential Blind Spots & Growth Areas\n\n`;
  report += `Your lowest-scoring anchor, **${lData.name}** (${lowest.score.toFixed(1)}), reveals areas you may undervalue:\n\n`;
  report += getBlindSpots(primary.code, lowest.code);
  report += `\n`;

  report += `**Risks of Over-Indexing on ${pData.shortName}:**\n`;
  report += getOverIndexRisks(primary.code);
  report += `\n`;

  // ===== 30-60-90 DAY PLAN =====
  report += `## 📋 30-60-90 Day Action Plan\n\n`;
  report += `### Days 1-30: Self-Reflection & Career Audit\n`;
  const phase1 = getActionPlan1(primary.code);
  phase1.forEach(a => { report += `- ${a}\n`; });
  report += `\n`;

  report += `### Days 31-60: Exploration & Skill Building\n`;
  const phase2 = getActionPlan2(primary.code, secondary.code);
  phase2.forEach(a => { report += `- ${a}\n`; });
  report += `\n`;

  report += `### Days 61-90: Decision & Implementation\n`;
  const phase3 = getActionPlan3(primary.code);
  phase3.forEach(a => { report += `- ${a}\n`; });
  report += `\n`;

  report += `---\n\n`;
  report += `*This report was generated based on Edgar Schein's Career Orientations Inventory. It is designed for self-reflection and career planning purposes. For major career decisions, consider consulting with a professional career counselor.*\n`;

  return report;
}

// ===== HELPER FUNCTIONS =====

function getCombinationInsight(p, s) {
  const combos = {
    'TF-AU': 'As a technically skilled professional who also values independence, you are ideally suited for senior consulting, freelance specialist, or technical leadership roles where you can apply deep expertise without organizational constraints.',
    'TF-GM': 'You combine technical depth with managerial ambition — a rare and powerful combination. You are well-suited for CTO-type roles, R&D management, or technical program leadership where both skills converge.',
    'TF-EC': 'Your technical expertise combined with entrepreneurial drive positions you to build innovative products or deep-tech startups. You understand both the "how" and the "what" of creation.',
    'TF-CH': 'You thrive when solving the hardest technical problems. Roles in advanced R&D, competitive engineering, or complex system architecture would let both anchors flourish.',
    'TF-SE': 'You want to be an expert, but within a stable environment. Government research labs, established tech companies with strong tenure tracks, or academic positions align well.',
    'TF-SV': 'You want your technical skills to matter. Healthcare technology, environmental engineering, or educational technology allows you to apply expertise for meaningful impact.',
    'TF-LS': 'You value expertise but not at the cost of your personal life. Remote technical roles, consulting with flexible schedules, or academic positions offer this balance.',
    'GM-AU': 'An interesting tension — you want to lead but on your own terms. Entrepreneurial leadership, running your own department, or heading an autonomous business unit would satisfy both needs.',
    'GM-EC': 'You are a natural startup CEO or business builder. You combine the desire to create with the ability to manage and scale. Serial entrepreneurship or intrapreneurship roles fit perfectly.',
    'GM-CH': 'You seek leadership challenges. Turnaround management, crisis leadership, or leading organizational transformation projects let you manage while conquering difficult situations.',
    'GM-SE': 'You want to climb the ladder in a stable organization. Large corporations, government leadership, or banking management offer the hierarchy and security you seek.',
    'GM-SV': 'You want to lead for a purpose. Non-profit executive leadership, social enterprise management, or CSR directorship combines your managerial drive with meaning.',
    'GM-LS': 'You want to lead without sacrificing life balance. Look for management roles in organizations known for work-life balance, or consider portfolio management approaches.',
    'AU-EC': 'Maximum independence and creation drive. You are a natural solopreneur, freelancer building a personal brand, or founder who prefers to stay hands-on rather than build large teams.',
    'AU-CH': 'You want freedom AND difficulty. Independent consulting on complex problems, freelance crisis management, or solo competitive ventures combine both drives.',
    'AU-SE': 'A nuanced combination — you want independence but also security. Tenured academic positions, self-employment with long-term contracts, or government consulting roles bridge this gap.',
    'AU-SV': 'You want to serve on your own terms. Independent social work, freelance advocacy, or running a small mission-driven practice aligns with both anchors.',
    'AU-LS': 'Work-life balance AND freedom — you are designing a life, not just a career. Portfolio careers, freelancing, or remote-first positions with flexible arrangements are ideal.',
    'SE-EC': 'You want to create but with a safety net. Consider intrapreneurship within large organizations, or building a side business while maintaining stable employment.',
    'SE-SV': 'You want meaningful, stable work. Government social services, established non-profits, or healthcare institutions offer both purpose and security.',
    'SE-CH': 'You want challenges within a safe framework. Problem-solving roles in stable organizations — internal consulting, process improvement, or quality assurance leadership.',
    'SE-LS': 'Stability and life balance are your priorities. Government positions, unionized industries, or large corporations with strong benefits and predictable schedules fit well.',
    'EC-SV': 'You are a social entrepreneur at heart. Building ventures that solve real problems — impact startups, social enterprises, or innovative non-profit models.',
    'EC-CH': 'You want to build things that seem impossible. Deep-tech startups, moonshot projects, or competitive venture building in challenging markets excite you.',
    'EC-LS': 'You want to create on your own terms. Lifestyle businesses, bootstrapped ventures, or creative enterprises that align with your personal values and schedule.',
    'SV-CH': 'You want to tackle the world\'s hardest problems for good. Roles in global health challenges, climate tech, or human rights advocacy at the frontier.',
    'SV-LS': 'Purpose and balance — you want work that matters but not at the cost of everything else. Part-time mission-driven work, sustainable non-profits, or values-aligned consulting.',
    'CH-LS': 'You want exciting challenges without burnout. Roles that offer intense project-based work with recovery periods — consulting, seasonal challenges, or competitive roles with flexibility.',
  };

  const key1 = `${p}-${s}`;
  const key2 = `${s}-${p}`;
  return combos[key1] || combos[key2] || `This combination gives you a unique perspective that blends ${anchorData[p].shortName} motivations with ${anchorData[s].shortName} values, creating opportunities in roles that many others might overlook.`;
}

function getEnergyDrain(code) {
  const data = {
    TF: `**Energizers:** Solving complex problems in your domain, being recognized as an expert, learning new skills, mentoring others in your specialty, receiving challenging technical assignments.\n\n**Energy Drains:** Being forced into general management, attending meetings unrelated to your expertise, organizational politics, being asked to do work outside your competency, superficial work that doesn't require deep skill.`,
    GM: `**Energizers:** Leading cross-functional teams, making high-impact decisions, seeing organizational results from your leadership, mentoring future leaders, strategic planning sessions.\n\n**Energy Drains:** Doing highly technical individual contributor work, having no team to lead, being excluded from decision-making, lack of upward mobility, working in flat organizations with no hierarchy.`,
    AU: `**Energizers:** Setting your own schedule, choosing your projects, working independently, creating your own methods, having financial independence from a single employer.\n\n**Energy Drains:** Rigid schedules, micromanagement, standardized procedures, mandatory office hours, having to follow processes you didn't design, corporate bureaucracy.`,
    SE: `**Energizers:** Predictable routines, clear job descriptions, strong benefits packages, long-term employment assurances, well-defined career progression paths.\n\n**Energy Drains:** Organizational restructuring, ambiguous roles, startup environments, performance-based-only compensation, industries with high volatility, frequent job changes.`,
    EC: `**Energizers:** Starting new projects from scratch, creating innovative solutions, owning your work output, building something recognized as yours, overcoming startup obstacles.\n\n**Energy Drains:** Maintaining existing systems, following established processes, working on someone else's vision, bureaucratic approval chains, routine maintenance work.`,
    SV: `**Energizers:** Seeing direct impact of your work on people's lives, working for a cause you believe in, values-aligned colleagues, making ethical decisions, community impact.\n\n**Energy Drains:** Purely profit-driven environments, ethical compromises, work that feels meaningless, organizations with poor social responsibility, competitive cultures that ignore human impact.`,
    CH: `**Energizers:** Impossible deadlines met, complex puzzles solved, winning against competitors, learning entirely new domains, high-stakes situations with real consequences.\n\n**Energy Drains:** Repetitive tasks, easy problems, low-stakes work, environments without competition, maintaining the status quo, work that doesn't push your limits.`,
    LS: `**Energizers:** Flexible work arrangements, time for family and personal interests, supportive managers who respect boundaries, results-based evaluation, holistic life satisfaction.\n\n**Energy Drains:** 24/7 work cultures, excessive travel, managers who equate hours with dedication, guilt-tripping about work-life choices, all-consuming career demands.`,
  };
  return data[code] || '';
}

function getThriveConditions(code) {
  const data = {
    TF: `- Your role allows deep specialization in your area of expertise\n- You receive recognition from peers for your technical contributions\n- Continuous learning and professional development are supported\n- You have access to challenging, complex problems\n- Career advancement doesn't require abandoning your technical track\n`,
    GM: `- You have direct reports and influence over organizational outcomes\n- Cross-functional leadership opportunities are available\n- Clear promotion paths to senior management exist\n- Your strategic input is valued and acted upon\n- You have visibility with senior leadership\n`,
    AU: `- You have significant control over your work methods and schedule\n- Minimal bureaucracy and micromanagement\n- Remote/flexible work options are genuinely supported\n- You're evaluated on results, not hours logged\n- Creative freedom to approach problems your own way\n`,
    SE: `- Your position feels stable with long-term prospects\n- Benefits (health, retirement, insurance) are comprehensive\n- Career progression is predictable and well-defined\n- The organization has a track record of employee retention\n- Financial compensation is reliable and consistent\n`,
    EC: `- You have opportunities to build new products, services, or initiatives\n- Creative freedom and risk-taking are encouraged\n- You can see the direct results of your creative efforts\n- Ownership and attribution for your work is clear\n- Innovation is rewarded, not punished when it fails\n`,
    SV: `- Your work contributes to a mission you care about\n- The organization's values align with your personal beliefs\n- You can see the real-world impact of your contributions\n- Ethical decision-making is prioritized over profits\n- Colleagues share a sense of purpose and social responsibility\n`,
    CH: `- Problems are genuinely difficult and intellectually stimulating\n- Competition is healthy and present\n- New challenges arrive regularly — you're never bored\n- High-stakes situations test your abilities\n- Success is measured by overcoming obstacles\n`,
    LS: `- Work-life boundaries are respected and modeled by leadership\n- Flexible scheduling and remote work are genuinely available\n- Career advancement doesn't require sacrificing personal life\n- Parental leave, sabbaticals, and personal days are supported\n- The culture values whole-person well-being\n`,
  };
  return data[code] || '';
}

function getCareerChecklist(code) {
  const data = {
    TF: ['Does my current role allow me to deepen my technical expertise?', 'Am I recognized as a go-to expert in my area?', 'Do I have access to challenging problems that stretch my skills?', 'Is there a technical career ladder (not just management)?', 'Am I learning something new at least monthly?'],
    GM: ['Do I have meaningful leadership responsibilities?', 'Am I involved in strategic decisions that affect the organization?', 'Do I have a clear path to more senior management roles?', 'Am I managing cross-functional teams or projects?', 'Is my leadership impact visible and appreciated?'],
    AU: ['Can I set my own work schedule and methods?', 'Am I free from excessive meetings and bureaucracy?', 'Do I have the option to work remotely when needed?', 'Am I evaluated on outcomes rather than process compliance?', 'Do I feel a genuine sense of professional independence?'],
    SE: ['Is my job secure for the foreseeable future?', 'Are my benefits (health, retirement) comprehensive?', 'Is my career progression predictable and transparent?', 'Do I feel financially stable in my current role?', 'Does my organization have a history of retaining employees long-term?'],
    EC: ['Am I building something new or creative in my current role?', 'Do I have ownership over my projects and their outcomes?', 'Is innovation encouraged and rewarded?', 'Can I pursue new ideas without excessive approval barriers?', 'Do I feel like I\'m creating lasting value?'],
    SV: ['Does my work contribute to a cause I believe in?', 'Do I feel that my daily tasks make a positive impact?', 'Are my organization\'s values aligned with mine?', 'Would I be proud to tell others exactly what I do?', 'Am I surrounded by colleagues who share a sense of purpose?'],
    CH: ['Am I regularly facing problems that test my abilities?', 'Is there healthy competition in my work environment?', 'Do I feel intellectually stimulated by my daily tasks?', 'Are there high-stakes situations that push me to grow?', 'Am I being challenged enough to prevent boredom?'],
    LS: ['Can I maintain my desired work-life balance?', 'Does my organization respect personal time boundaries?', 'Am I able to attend to family and personal needs?', 'Would I need to sacrifice my personal life for a promotion?', 'Do I feel fulfilled across all areas of life, not just work?'],
  };
  return data[code] || [];
}

function getIndustries(code) {
  const data = {
    TF: [
      { name: 'Technology & Software Engineering', reason: 'Deep technical work with constant innovation and clear expertise tracks' },
      { name: 'Healthcare & Biomedical Research', reason: 'Specialized knowledge is critical and highly valued' },
      { name: 'Engineering & Manufacturing', reason: 'Technical mastery directly drives organizational success' },
    ],
    GM: [
      { name: 'Management Consulting', reason: 'Leadership across diverse clients and industries' },
      { name: 'Financial Services & Banking', reason: 'Clear hierarchies with significant managerial advancement' },
      { name: 'FMCG & Retail Operations', reason: 'Large-scale operations requiring cross-functional management' },
    ],
    AU: [
      { name: 'Freelance & Independent Consulting', reason: 'Maximum control over your work and schedule' },
      { name: 'Academia & Research', reason: 'Intellectual freedom with tenure-based security' },
      { name: 'Creative Industries & Digital Media', reason: 'Project-based work with high autonomy' },
    ],
    SE: [
      { name: 'Government & Public Sector', reason: 'Strong job security, pensions, and defined career paths' },
      { name: 'Banking & Insurance', reason: 'Stable industries with comprehensive benefits' },
      { name: 'Healthcare Administration', reason: 'Essential services with long-term employment stability' },
    ],
    EC: [
      { name: 'Startup Ecosystem & Venture Capital', reason: 'Creation and innovation are the core activity' },
      { name: 'Technology & SaaS', reason: 'Low barriers to product creation and rapid innovation cycles' },
      { name: 'E-commerce & D2C Brands', reason: 'Build and scale consumer-facing products' },
    ],
    SV: [
      { name: 'Non-Profit & Social Enterprise', reason: 'Mission-driven work is the primary objective' },
      { name: 'Education & EdTech', reason: 'Direct impact on human development and learning' },
      { name: 'Healthcare & Public Health', reason: 'Meaningful contribution to community well-being' },
    ],
    CH: [
      { name: 'Strategy Consulting', reason: 'Constantly new and difficult problems across industries' },
      { name: 'Cybersecurity & Intelligence', reason: 'High-stakes, adversarial problem-solving' },
      { name: 'Investment Banking & Trading', reason: 'Competitive, high-pressure, intellectually demanding' },
    ],
    LS: [
      { name: 'Remote-First Tech Companies', reason: 'Built around flexibility and results-based work' },
      { name: 'Education & Training', reason: 'Predictable schedules and meaningful work' },
      { name: 'Government & Regulated Industries', reason: 'Defined hours and strong work-life policies' },
    ],
  };
  return data[code] || [];
}

function getSecondaryLeverage(p, s) {
  return `Look for roles at the intersection of ${anchorData[p].shortName} and ${anchorData[s].shortName} — positions where your primary drive for ${anchorData[p].name.toLowerCase()} is enhanced by your secondary motivation toward ${anchorData[s].name.toLowerCase()}. This combination makes you stand out from candidates who only bring one dimension. In interviews, frame your unique value proposition as someone who combines ${anchorData[p].shortName.toLowerCase()} expertise with a ${anchorData[s].shortName.toLowerCase()} mindset.`;
}

function getBlindSpots(primary, lowest) {
  return `- Because **${anchorData[lowest].name}** scored lowest, you may undervalue ${getBlindSpotDetail(lowest)}\n- This doesn't mean it's unimportant — it means you may need to consciously develop this dimension\n- Consider: What would someone with a strong ${anchorData[lowest].shortName} anchor advise you about your career?\n- Building even moderate strength in your weakest area creates career resilience and adaptability\n`;
}

function getBlindSpotDetail(code) {
  const data = {
    TF: 'the importance of developing deep technical expertise — this could limit your credibility in knowledge-intensive roles',
    GM: 'leadership and management skills — you might miss opportunities to amplify your impact through others',
    AU: 'the freedom to work independently — you may tolerate excessive constraints without realizing they\'re holding you back',
    SE: 'financial planning and job security — you might take unnecessary career risks without adequate safety nets',
    EC: 'creating new ventures or innovations — you could miss opportunities to build something uniquely yours',
    SV: 'the purpose dimension of work — you might optimize for other factors while missing the fulfillment that comes from meaningful contribution',
    CH: 'seeking challenges and growth — you may stay in your comfort zone longer than is healthy for your development',
    LS: 'work-life balance — you risk burnout by not protecting personal time and relationships',
  };
  return data[code] || 'certain career dimensions that may become important in later career stages';
}

function getOverIndexRisks(code) {
  const data = {
    TF: `- Becoming too narrow — expertise in one area can become a liability if that field contracts\n- Resisting management opportunities that could expand your impact\n- Undervaluing soft skills like communication and stakeholder management\n- Becoming irreplaceable in your current role (preventing promotion)\n`,
    GM: `- Losing touch with the operational details that ground good leadership\n- Pursuing titles over meaningful work\n- Burnout from always seeking more responsibility\n- Neglecting technical skills that enhance managerial credibility\n`,
    AU: `- Isolation and limited collaboration opportunities\n- Difficulty working within necessary organizational structures\n- Missing the support systems that come with team membership\n- Income volatility if you're too independent\n`,
    SE: `- Staying in unfulfilling roles because they feel "safe"\n- Missing growth opportunities that require some risk\n- Becoming resistant to change even when it's beneficial\n- Career stagnation from prioritizing stability over development\n`,
    EC: `- Spreading yourself too thin across too many ventures\n- Difficulty maintaining and scaling what you've built\n- Financial instability from constant reinvention\n- Relationship strain from always being "on" with new ideas\n`,
    SV: `- Accepting low compensation because the work "matters"\n- Burnout from emotional over-investment in causes\n- Difficulty making pragmatic career decisions\n- Judging others whose career motivations differ from yours\n`,
    CH: `- Burnout from constantly seeking the next impossible challenge\n- Difficulty with routine but necessary work\n- Restlessness that prevents deep expertise development\n- Relationship strain from always being in "high intensity" mode\n`,
    LS: `- Being perceived as not committed or ambitious enough\n- Missing career advancement opportunities that require short-term sacrifice\n- Difficulty in competitive industries where presence equals value\n- Limiting your potential impact by over-protecting personal time\n`,
  };
  return data[code] || '';
}

function getActionPlan1(code) {
  const base = [
    'Journal for 10 minutes daily about what energized vs. drained you at work',
    'Review your current job description against your anchor profile — highlight alignment and gaps',
    'Complete a "career satisfaction inventory" — rate 10 aspects of your current role on a 1-10 scale',
    `Read about ${anchorData[code].name} in depth — Schein's original "Career Anchors" book is excellent`,
    'Have a candid conversation with a trusted mentor about your career direction',
  ];
  return base;
}

function getActionPlan2(primary, secondary) {
  return [
    `Connect with 3 professionals who work in ${anchorData[primary].idealRoles[0]} or ${anchorData[primary].idealRoles[1]} roles`,
    'Attend 2 industry events or webinars in your target sectors',
    `Identify 1 skill gap between your current capabilities and your ideal ${anchorData[primary].shortName} role`,
    'Start a side project or volunteer activity that exercises your primary anchor',
    `Explore how your secondary anchor (${anchorData[secondary].shortName}) can differentiate you — list 3 ways`,
    'Update your LinkedIn/resume to reflect your anchor-aligned career narrative',
  ];
}

function getActionPlan3(code) {
  return [
    'Create a decision matrix for your top 3 career options, weighted by your anchor priorities',
    'Set a specific timeline for your next career move (even if it\'s "stay and optimize current role")',
    'Build a 12-month professional development plan aligned with your primary anchor',
    'Identify 1 concrete action to address your biggest blind spot',
    'Schedule a quarterly "career anchor check-in" to reassess alignment and satisfaction',
  ];
}

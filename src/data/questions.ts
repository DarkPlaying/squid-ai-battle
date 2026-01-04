export interface Question {
    id: string;
    category: 'Business' | 'Creative' | 'Storytelling' | 'Logic';
    title: string;
    level: 'Beginner' | 'Intermediate' | 'Expert';
    targetOutput: string;
    goodKeywords: string[];
    badKeywords: string[];
    exampleGood: string;
    exampleBad: string;
}

export const QUESTIONS: Question[] = [
    // BEGINNER (7 Questions)
    {
        id: 'b1',
        level: 'Beginner',
        category: 'Business',
        title: 'Marketing Email',
        targetOutput: `Subject: 🚀 Your Black Friday Deal Ends Tonight!
Hey Alex,

48 HOURS LEFT: 75% OFF All Courses + Free Certificate!

⏰ Offer expires midnight
🎯 Best-rated: Python Bootcamp (4.8⭐ 12K reviews)
💰 Final price: $12.99 (was $199)

[Claim Now - Big Red Button]

The team @ PromptBattle`,
        goodKeywords: ['urgent', 'black friday', 'countdown', 'emoji', 'cta', '75%', 'friendly'],
        badKeywords: ['sale', 'generic', 'long'],
        exampleGood: "Write URGENT Black Friday email, 75% off courses, countdown timer emoji, social proof reviews, big CTA button, friendly tone, short paragraphs",
        exampleBad: "email about sale"
    },
    {
        id: 'b2',
        level: 'Beginner',
        category: 'Creative',
        title: 'Travel Itinerary',
        targetOutput: `**3-Day Tokyo Food Adventure**
Day 1: Shibuya
• 12PM: Ichiran Ramen (solo booths)
• 4PM: Harajuku crepes 
• 8PM: Izakaya hopping

Day 2: Tsukiji Market
• 6AM: Fresh sushi auction
• 11AM: Uni & tamago
• 7PM: Yakitori skewers

Day 3: Ginza
• 1PM: Michelin kaiseki
• 5PM: Matcha parfait crawl

Budget: ¥25,000 | Walk + subway`,
        goodKeywords: ['tokyo', 'food', 'itinerary', 'shibuya', 'ramen', 'sushi', 'budget', 'yen'],
        badKeywords: ['trip', 'japan', 'generic'],
        exampleGood: "3-day Tokyo food itinerary, specific neighborhoods, exact dishes, times, budget yen, authentic local spots, bullet format",
        exampleBad: "Tokyo trip"
    },
    // INTERMEDIATE (7 Questions)
    {
        id: 'i1',
        level: 'Intermediate',
        category: 'Business',
        title: 'Job Interview Answer',
        targetOutput: `"Tell me about a challenging project..."

"At ScaleUp Inc, our checkout flow had 68% cart abandonment. I led optimization:

✅ A/B tested 3 layouts (conversion +23%)
✅ Implemented guest checkout (-2 clicks)
✅ Progressive disclosure forms
✅ Exit-intent popup (+15% recovery)

Result: 42% abandonment drop, +$1.2M revenue.
Learned: Always validate assumptions with data."`,
        goodKeywords: ['star method', 'metrics', 'checkout', 'optimization', 'revenue', 'data', 'leadership'],
        badKeywords: ['difficult', 'story', 'generic'],
        exampleGood: "STAR method answer for checkout optimization project, specific metrics 68%→42% drop, $1.2M revenue, 3 experiments, leadership role, key learning",
        exampleBad: "difficult project story"
    },
    {
        id: 'i2',
        level: 'Intermediate',
        category: 'Business',
        title: 'Product Pitch',
        targetOutput: `"PromptBattle Pro - $9/mo

Win 3x more battles:
⚡ GPT-4o unlimited judging
🎯 Custom question bank
👥 Private tournament rooms
📊 Advanced analytics
🏆 Certificate badges

7-day free trial. Cancel anytime."`,
        goodKeywords: ['saas', 'pricing', 'benefits', 'emoji', 'trial', 'b2b', 'cta'],
        badKeywords: ['sell', 'app', 'please buy'],
        exampleGood: "SaaS pricing page for prompt battle tool, bullet benefits, emoji, trial offer, clear CTA, professional B2B tone",
        exampleBad: "sell my app"
    },
    // EXPERT (6 Questions)
    {
        id: 'e1',
        level: 'Expert',
        category: 'Business',
        title: 'Business Strategy',
        targetOutput: `**Netflix vs Disney+ Battle Plan**

Threat: Disney+ family content dominance
Opportunity: Adults 25-44 (our 68% users)

3-Pronged Counterattack:
1. Original unscripted series (80% cheaper)
2. Interactive live events (Twitch model)
3. Bundling partnerships (Spotify+)

Goal: +15% ARPU Q3 | Projected $240M uplift
Risk: Content cost inflation (mitigate: user-gen 20%)`,
        goodKeywords: ['strategy', 'netflix', 'disney+', 'demographics', 'counterattack', 'arpu', 'risk'],
        badKeywords: ['competitor', 'beat', 'generic'],
        exampleGood: "Netflix strategy memo vs Disney+, specific demographics 25-44, 3 counterattacks, metrics ARPU +15% $240M, risks/mitigations, executive format",
        exampleBad: "how beat competitor"
    },
    {
        id: 'e2',
        level: 'Expert',
        category: 'Storytelling',
        title: 'Historical Analysis',
        targetOutput: `**Why Rome Fell (3 Key Factors)**

1. Economic Collapse (60 AD+)
   - Currency debasement → hyperinflation
   - Trade routes severed (barbarian invasions)
   - Tax base evaporated (population decline)

2. Military Overstretch
   - 500K troops across 5M sq miles
   - Mercenary quality drop (loyalty issues)
   - Civil wars consumed resources

3. Cultural Decay
   - Bread/circuses eroded work ethic
   - Christianity shifted priorities
   - Elite corruption (lead poisoning theories)

Primary Cause: Economic → triggered cascade.`,
        goodKeywords: ['rome', 'collapse', 'economic', 'military', 'cultural', 'evidence', 'troops'],
        badKeywords: ['fall', 'why', 'generic'],
        exampleGood: "Roman Empire collapse analysis, 3 ranked causes with evidence, economic data 60AD currency, military stats 500K troops, cultural factors, primary cause conclusion",
        exampleBad: "why Rome fall"
    }
];

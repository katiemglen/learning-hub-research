"use client";

import { Sidebar } from "@/components/Sidebar";
import { PdfButton } from "@/components/PdfButton";
import { SectionHeading } from "@/components/SectionHeading";
import { SubHeading, SubSubHeading } from "@/components/SubHeading";
import { Table } from "@/components/Table";
import { Callout } from "@/components/Callout";
import { Card, CardGrid } from "@/components/Card";
import { CodeBlock } from "@/components/CodeBlock";
import { PriorityTable } from "@/components/PriorityTable";

export default function Home() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 lg:ml-72">
        <div id="research-content" className="max-w-4xl mx-auto px-6 md:px-10 py-12">
          {/* ── Hero ────────────────────────────────── */}
          <section id="overview" className="mb-20 animate-fade-in-up">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-accent font-mono text-sm tracking-wider">Research & Analysis</span>
              <span className="text-muted font-mono text-sm">— February 2026</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight leading-[1.1] mb-6">
              AI Learning Hub<br />
              <span className="text-accent">Platform Research</span>
              <br />
              <span className="text-muted text-3xl md:text-4xl lg:text-5xl font-medium">&amp; Architecture Guide</span>
            </h1>
            <p className="text-lg text-muted max-w-2xl leading-relaxed mb-8">
              A comprehensive analysis to inform the architecture of a multi-user AI Learning Hub course platform — examined through real platform data, industry benchmarks, and technical deep dives.
            </p>
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <PdfButton />
              <div className="flex items-center gap-4 text-sm text-muted">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green" />
                  Next.js + Convex + Vercel
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  Katie + Chad → SaaS
                </span>
              </div>
            </div>
            <p className="text-sm text-muted italic">
              Built for Chad &amp; Katie — real data, real frameworks, real decision material.
            </p>

            {/* Quick nav cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-10">
              {[
                { icon: "🏗️", label: "Platforms", id: "platforms" },
                { icon: "🔐", label: "Auth", id: "auth" },
                { icon: "🚀", label: "Trends", id: "trends" },
                { icon: "💰", label: "Money", id: "monetization" },
                { icon: "📊", label: "Engage", id: "engagement" },
                { icon: "⚙️", label: "Arch", id: "architecture" },
                { icon: "🎯", label: "Recs", id: "recommendations" },
                { icon: "📚", label: "Sources", id: "sources" },
              ].map(({ icon, label, id }) => (
                <button
                  key={id}
                  onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl border border-border bg-surface hover:bg-surface-hover hover:border-border-light transition-all text-sm"
                >
                  <span>{icon}</span>
                  <span className="text-foreground/80">{label}</span>
                </button>
              ))}
            </div>
          </section>

          {/* ══════════════════════════════════════════
              SECTION 1 — Platform Analysis
              ══════════════════════════════════════════ */}
          <section id="platforms" className="mb-20">
            <SectionHeading
              id="platforms-heading"
              number="01"
              title="Online University & Course Platform Analysis"
              subtitle="Comprehensive comparison of the major platforms and their approaches"
              icon="🏗️"
            />

            <SubHeading>Platform Overview &amp; Positioning</SubHeading>

            <Table
              headers={["Platform", "Model", "Best For", "Monthly Cost (Creator)", "Transaction Fee"]}
              rows={[
                ["Coursera", "Marketplace + B2B Teams", "University partnerships, enterprise upskilling", "Free to audit; Plus $59/mo for learners", "N/A (revenue share with instructors)"],
                ["Udemy", "Marketplace", "Broad consumer audience, volume play", "Free to create", "37–63% revenue share"],
                ["Skillshare", "Subscription marketplace", "Creative skills, casual learners", "Free to teach", "Royalty pool based on watch time"],
                ["Teachable", "Standalone school builder", "Solo creators, coaches", "$39–$399/mo", "0–7.5% on Starter plan"],
                ["Thinkific", "Standalone school builder", "Course creators, small businesses", "$49–$399/mo (free tier available)", "0% on paid plans"],
                ["Kajabi", "All-in-one business platform", "Experts building full businesses", "$143–$399/mo (annual)", "0% (2.7–2.9% + $0.30 processing)"],
                ["Podia", "Simple creator storefront", "Beginners, multi-product creators", "$33–$75/mo", "0–5% on Mover plan"],
                ["LearnDash", "WordPress LMS plugin", "WordPress users, enterprises", "$199–$799/yr", "0%"],
                ["Maven", "Cohort-based marketplace", "Live cohort courses, expert instructors", "Revenue share model", "Platform fee on enrollment"],
              ]}
            />

            <SubHeading>How Platforms Handle Multi-User &amp; Teams</SubHeading>

            <SubSubHeading>Individual Profiles &amp; Progress</SubSubHeading>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Every major platform tracks progress at the <strong className="text-foreground">individual user level</strong>. The universal data model is:
            </p>
            <CodeBlock>{`User → Enrollment → Course → Module → Lesson → CompletionRecord`}</CodeBlock>

            <CardGrid>
              <Card icon="📘" title="Coursera">
                <p>Each user has a personal profile with learning history, certificates earned, skills tracked. Coursera for Teams (5–125 employees, $399/user/yr) adds an admin dashboard on top of individual accounts.</p>
              </Card>
              <Card icon="📕" title="Udemy Business">
                <p>Team accounts where admin purchases licenses; each team member has their own profile, progress, and certificate history. Admin sees aggregate analytics.</p>
              </Card>
              <Card icon="📗" title="Teachable">
                <p>Each student gets an individual account. No native &quot;household&quot; or &quot;team&quot; feature — each email = one account. School owners see per-student progress.</p>
              </Card>
              <Card icon="📙" title="Thinkific">
                <p>Individual student accounts with completion tracking. Group/bulk enrollment supported via coupon codes or API. Thinkific Plus (enterprise tier) adds team management.</p>
              </Card>
              <Card icon="📓" title="Kajabi">
                <p>Individual accounts with progress tracking across products. Access groups segment what content each user sees. No native team/household feature.</p>
              </Card>
              <Card icon="📔" title="Maven">
                <p>Cohort-based model — each student enrolled in a specific cohort. Progress is tied to the cohort timeline (live sessions, assignments, peer interaction).</p>
              </Card>
            </CardGrid>

            <SubSubHeading>Household / Team Accounts</SubSubHeading>
            <p className="text-foreground/80 leading-relaxed mb-4">
              This is a <strong className="text-foreground">gap in most platforms</strong>. The common patterns:
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex gap-3 items-start p-4 rounded-lg border border-border bg-surface">
                <span className="text-accent font-bold">1.</span>
                <div>
                  <p className="font-medium text-foreground">Separate accounts, shared billing</p>
                  <p className="text-sm text-muted">(Coursera for Teams, Udemy Business) — admin buys licenses, distributes to team members who each create their own account.</p>
                </div>
              </div>
              <div className="flex gap-3 items-start p-4 rounded-lg border border-border bg-surface">
                <span className="text-accent font-bold">2.</span>
                <div>
                  <p className="font-medium text-foreground">No household support</p>
                  <p className="text-sm text-muted">(Teachable, Thinkific, Kajabi, Podia) — each user needs their own email/account. Sharing credentials is against TOS.</p>
                </div>
              </div>
              <div className="flex gap-3 items-start p-4 rounded-lg border border-border bg-surface">
                <span className="text-accent font-bold">3.</span>
                <div>
                  <p className="font-medium text-foreground">Family plans</p>
                  <p className="text-sm text-muted">(Skillshare) — one subscription, multiple profiles (similar to Netflix model). Each profile has independent watch history and progress.</p>
                </div>
              </div>
            </div>

            <Callout variant="insight">
              The Skillshare/Netflix &quot;family plan&quot; model is the most user-friendly for Katie + Chad. Start with a simple profile switcher (like Netflix), but architect the data model so each profile is a full user entity that can later become an independent account.
            </Callout>

            <SubHeading>User Journey Analysis</SubHeading>
            <p className="text-foreground/80 leading-relaxed mb-4">The best platforms follow this flow:</p>
            <CodeBlock>{`Signup → Onboarding Quiz → Personalized Dashboard → Course Selection → 
Module Start → Lesson Completion → Quiz/Assessment → Module Complete → 
Next Module Unlock → Course Complete → Certificate → Next Course Suggestion`}</CodeBlock>

            <CardGrid cols={3}>
              <Card icon="👋" title="Onboarding" accent>
                <p className="text-sm"><strong>Best in class:</strong> Coursera, Duolingo, Maven</p>
                <ul className="text-sm mt-2 space-y-1 list-disc list-inside text-foreground/70">
                  <li>Ask about goals, experience, time commitment</li>
                  <li>Personalize dashboard immediately</li>
                  <li>Show recommended first course</li>
                </ul>
              </Card>
              <Card icon="📊" title="Dashboard" accent>
                <p className="text-sm"><strong>Best in class:</strong> Coursera, Duolingo, LinkedIn Learning</p>
                <ul className="text-sm mt-2 space-y-1 list-disc list-inside text-foreground/70">
                  <li>&quot;Continue where you left off&quot;</li>
                  <li>Progress bar for active course(s)</li>
                  <li>Streak counter / daily goal</li>
                  <li>Recommended next section</li>
                </ul>
              </Card>
              <Card icon="📝" title="Lesson Flow" accent>
                <p className="text-sm"><strong>Best in class:</strong> Codecademy, Duolingo</p>
                <ul className="text-sm mt-2 space-y-1 list-disc list-inside text-foreground/70">
                  <li>Clear progress indicator</li>
                  <li>Mark as complete / auto-complete</li>
                  <li>Immediate next-step CTA</li>
                  <li>Option to retake / review</li>
                </ul>
              </Card>
            </CardGrid>

            <SubHeading>Dashboard Design Patterns</SubHeading>
            <Table
              headers={["Pattern", "Platform Example", "Why It Works"]}
              rows={[
                [<span key="hero" className="font-semibold text-accent">Hero &quot;Continue&quot; card</span>, "Coursera, Netflix", "Reduces decision fatigue — one-click to resume"],
                [<span key="prog" className="font-semibold text-accent">Progress ring/bar</span>, "Duolingo, Codecademy", "Visual motivation, shows proximity to completion"],
                [<span key="streak" className="font-semibold text-accent">Streak counter</span>, "Duolingo, Khan Academy", "Leverages loss aversion (don't break the streak!)"],
                [<span key="path" className="font-semibold text-accent">Learning path map</span>, "Codecademy, freeCodeCamp", "Shows the big picture + where you are"],
                [<span key="next" className="font-semibold text-accent">&quot;Up Next&quot; queue</span>, "LinkedIn Learning, YouTube", "Auto-suggests next content to maintain flow"],
                [<span key="time" className="font-semibold text-accent">Time invested stat</span>, "Coursera, Headspace", "Validates effort, builds identity"],
                [<span key="badge" className="font-semibold text-accent">Skill badges</span>, "Codecademy, Credly", "Tangible achievement markers"],
              ]}
            />

            <SubHeading>Generalized Data Model for Progress</SubHeading>
            <CodeBlock language="schema">{`users
  ├── id, name, email, avatar, role, preferences

enrollments
  ├── userId, courseId, enrolledAt, status (active/complete/dropped)
  ├── percentComplete, lastAccessedAt

progress_records
  ├── userId, lessonId, status (not_started/in_progress/complete)
  ├── completedAt, timeSpentSeconds, score (for quizzes)
  ├── attempts (for assessments)

certificates
  ├── userId, courseId, issuedAt, certificateUrl, verificationCode

streaks
  ├── userId, currentStreak, longestStreak, lastActiveDate`}</CodeBlock>
          </section>

          {/* ══════════════════════════════════════════
              SECTION 2 — Authentication
              ══════════════════════════════════════════ */}
          <section id="auth" className="mb-20">
            <SectionHeading
              id="auth-heading"
              number="02"
              title="Authentication & User Management for Scale"
              subtitle="Comparing auth providers for the Next.js + Convex stack"
              icon="🔐"
            />

            <SubHeading>Auth Provider Comparison</SubHeading>

            <Table
              headers={["Feature", "Clerk", "Auth0", "Convex Auth", "NextAuth", "WorkOS AuthKit"]}
              highlightCol={1}
              rows={[
                ["Convex Integration", "✅ First-class", "✅ via OIDC", "⚠️ Beta", "⚠️ Custom", "✅ via OIDC"],
                ["Next.js Support", "✅ App Router native", "✅ Good", "⚠️ Experimental", "✅ Built for Next.js", "✅ Good"],
                ["Free Tier", "50,000 MAU", "25,000 MAU", "Free (Convex compute)", "Free (self-hosted)", "1,000,000 MAU"],
                ["Social Login", "Google, GitHub, Apple, etc.", "30+ providers", "Google, GitHub, Apple", "Google, GitHub, Discord", "Google, MS, GitHub, Apple"],
                ["Magic Link", "✅", "✅", "✅ (email OTP)", "✅", "✅"],
                ["MFA", "✅", "✅ (Pro tier)", "❌ Not yet", "⚠️ Limited", "✅"],
                ["Pre-built UI", "✅ Beautiful, customizable", "✅ Universal Login", "❌ Build your own", "❌ Build your own", "✅ AuthKit"],
                ["User Mgmt Dashboard", "✅ Excellent", "✅ Excellent", "❌ Manual", "❌ Manual", "✅ Good"],
                ["Roles & Permissions", "✅ Orgs + Roles", "✅ RBAC", "❌ DIY", "❌ DIY", "✅ RBAC"],
                ["Multi-tenancy", "✅ Organizations", "✅", "❌", "❌", "✅ (B2B focused)"],
                ["DX / Setup Time", "⭐⭐⭐⭐⭐ (~15 min)", "⭐⭐⭐ (~45 min)", "⭐⭐⭐⭐ (~20 min)", "⭐⭐⭐ (~30 min)", "⭐⭐⭐⭐ (~20 min)"],
              ]}
            />

            <Callout variant="recommendation" title="Recommendation: Clerk">
              <ul className="space-y-2 mt-2">
                <li><strong>First-class Convex integration</strong> — Convex docs literally recommend Clerk first. Battle-tested and officially maintained.</li>
                <li><strong>Keyless mode</strong> — Start building immediately without creating a Clerk account. Claim the app later.</li>
                <li><strong>50,000 free users</strong> — Effectively free forever for Katie + Chad. Won&apos;t pay until 50K+ monthly users.</li>
                <li><strong>Pre-built components</strong> — {`<SignInButton>`}, {`<SignUpButton>`}, {`<UserButton>`} — drop-in UI that saves weeks.</li>
                <li><strong>Organizations feature</strong> — Perfect for future B2B (team accounts, company licenses).</li>
                <li><strong>User metadata</strong> — Store custom fields on the user profile without separate DB calls.</li>
              </ul>
            </Callout>

            <SubHeading>Architecture: Start Simple, Scale to SaaS</SubHeading>

            <div className="space-y-4 my-6">
              <Card icon="🏠" title="Phase 1: Katie + Chad (Now)">
                <CodeBlock>{`Clerk Auth → 2 users with "admin" role
Simple profile: name, avatar, preferences
Convex stores all course progress`}</CodeBlock>
              </Card>
              <Card icon="👥" title="Phase 2: Beta Launch (Friends & Family)">
                <CodeBlock>{`Clerk Auth → Invite-only signups
Roles: admin (Katie), student (everyone else)
Add instructor role for Katie as content creator`}</CodeBlock>
              </Card>
              <Card icon="🌍" title="Phase 3: Public SaaS">
                <CodeBlock>{`Clerk Auth → Public signup with social login + email
Roles: admin, instructor, student
Clerk Organizations → Team/company accounts
Stripe integration for payment gating`}</CodeBlock>
              </Card>
            </div>

            <SubHeading>User Roles Schema</SubHeading>
            <Table
              headers={["Role", "Permissions"]}
              rows={[
                [<span key="student" className="font-semibold text-green">student</span>, "View enrolled courses, track progress, earn certificates, access community"],
                [<span key="instructor" className="font-semibold text-amber">instructor</span>, "All student perms + create/edit course content, view student analytics"],
                [<span key="admin" className="font-semibold text-rose">admin</span>, "All perms + manage users, configure platform, access billing, manage roles"],
              ]}
            />

            <SubHeading>What Converts Best for Signup</SubHeading>
            <Table
              headers={["Auth Method", "Signup Conversion Rate", "Best For"]}
              rows={[
                [<span key="g" className="font-semibold text-accent">Google Social Login</span>, "50–70% higher than email/password", "Fastest friction removal. #1 priority."],
                ["Email + Password", "Baseline", "Required as fallback, familiar to all"],
                ["Magic Link (email)", "20–30% higher than password", "Great for mobile, no password to forget"],
                ["Apple Sign-In", "Growing fast on iOS", "Required for App Store if you add mobile"],
                ["GitHub Login", "High for developer audiences", "Perfect for an AI/tech learning platform"],
              ]}
            />

            <Callout variant="recommendation">
              Offer <strong>Google + GitHub social login</strong> (for our tech audience) + email/password as fallback. Add magic link for mobile users. This covers 95%+ of the target audience.
            </Callout>
          </section>

          {/* ══════════════════════════════════════════
              SECTION 3 — EdTech Trends
              ══════════════════════════════════════════ */}
          <section id="trends" className="mb-20">
            <SectionHeading
              id="trends-heading"
              number="03"
              title="2025–2026 EdTech Features & Trends"
              subtitle="The latest innovations shaping online learning platforms"
              icon="🚀"
            />

            <SubHeading>AI-Powered Adaptive Learning</SubHeading>
            <p className="text-foreground/80 leading-relaxed mb-4">
              The <strong className="text-foreground">biggest trend in 2025–2026 edtech</strong>. Platforms are using AI to:
            </p>
            <CardGrid>
              <Card icon="🎚️" title="Adjust Difficulty">
                <p>Based on quiz/assessment performance — if student scores &gt;85%, skip foundational content and advance to intermediate.</p>
              </Card>
              <Card icon="🗺️" title="Personalize Paths">
                <p>AI analyzes which topics a user struggles with and surfaces more practice in those areas.</p>
              </Card>
              <Card icon="🧮" title="Generate Problems">
                <p>AI creates unlimited variations of exercises tailored to the student&apos;s weak spots.</p>
              </Card>
              <Card icon="💡" title="Smart Recommendations">
                <p>&quot;Students like you also benefited from this module&quot; — collaborative filtering.</p>
              </Card>
            </CardGrid>

            <Callout variant="recommendation" title="Implementation for Our Platform">
              Track quiz scores and time-per-lesson in Convex. Build a simple recommendation engine: if score &lt; 70%, suggest review material. Use AI (Convex actions → OpenAI/Anthropic) for supplementary explanations. Start rule-based, evolve to ML as data accumulates.
            </Callout>

            <SubHeading>Spaced Repetition for Retention</SubHeading>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Research-backed: the &quot;forgetting curve&quot; (Ebbinghaus, 1885) shows that without review, learners <strong className="text-rose">forget ~70% within 24 hours</strong>. Spaced repetition fights this.
            </p>
            <Callout variant="tip" title="Implementation Approach">
              After completing a module, schedule review prompts at intervals: <strong>1 day, 3 days, 7 days, 14 days, 30 days</strong>. Use a simplified SM-2 algorithm (SuperMemo): items answered correctly get longer intervals; wrong answers get shorter intervals. Store <code>nextReviewDate</code> and <code>easinessFactor</code> per lesson per user in Convex.
            </Callout>

            <SubHeading>Microlearning (Bite-Sized Lessons)</SubHeading>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Lessons of <strong className="text-foreground">5–10 minutes</strong> are now the standard. Attention spans for online learning average 6–10 minutes before engagement drops.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex gap-3 items-start p-3 rounded-lg border border-border bg-surface">
                <span className="text-lg">📊</span>
                <p className="text-sm text-foreground/80">LinkedIn Learning: courses under 20 minutes total have <strong className="text-green">2–3x higher completion rates</strong></p>
              </div>
              <div className="flex gap-3 items-start p-3 rounded-lg border border-border bg-surface">
                <span className="text-lg">🦉</span>
                <p className="text-sm text-foreground/80">Duolingo&apos;s entire model is built on <strong className="text-green">5-minute lessons</strong></p>
              </div>
              <div className="flex gap-3 items-start p-3 rounded-lg border border-border bg-surface">
                <span className="text-lg">📱</span>
                <p className="text-sm text-foreground/80">TikTok/YouTube Shorts have trained users to consume in <strong className="text-green">short bursts</strong></p>
              </div>
            </div>

            <Callout variant="recommendation" title="Recommended Structure">
              <strong>Lesson</strong> (5–10 min) → <strong>Module</strong> (4–6 lessons, 30–60 min) → <strong>Course</strong> (4–8 modules, 8–16 hours). One concept per lesson.
            </Callout>

            <SubHeading>Cohort-Based vs. Self-Paced</SubHeading>
            <Table
              headers={["Dimension", "Self-Paced", "Cohort-Based"]}
              rows={[
                ["Completion rate", <span key="sp-cr" className="text-rose">5–15% (Coursera/Udemy avg)</span>, <span key="cb-cr" className="text-green">60–85% (Maven, On Deck)</span>],
                ["Price point", "$10–$200", "$200–$5,000+"],
                ["Scalability", <span key="sp-s" className="text-green">Infinite (no instructor time)</span>, <span key="cb-s" className="text-rose">Limited by cohort size</span>],
                ["Community", "Weak", <span key="cb-c" className="text-green">Strong (built-in peer group)</span>],
                ["Content freshness", "Can go stale", "Updated each cohort"],
                ["Instructor effort", "One-time creation", "Ongoing per cohort"],
              ]}
            />

            <Callout variant="recommendation">
              Start <strong>self-paced</strong> (scalable, low maintenance) but design the architecture to support <strong>optional cohort features</strong> later (live Q&amp;A sessions, discussion threads, peer assignments). The AI tutor fills the &quot;instructor presence&quot; gap.
            </Callout>

            <SubHeading>Interactive Sandboxes</SubHeading>
            <p className="text-foreground/80 leading-relaxed mb-4">Growing trend: embed interactive coding/prompting environments directly in lessons.</p>
            <CardGrid>
              <Card icon="📦" title="Sandpack (CodeSandbox)">
                <p>React-based, embeds a full code editor + preview in the browser.</p>
              </Card>
              <Card icon="⚡" title="StackBlitz WebContainers">
                <p>Runs Node.js in the browser, no server needed.</p>
              </Card>
              <Card icon="🔧" title="Replit Embed">
                <p>Full IDE embeddable via iframe.</p>
              </Card>
              <Card icon="🤖" title="Custom Prompt Sandbox" accent>
                <p>For AI courses: textarea that calls an API and shows AI response inline. <strong>Our unique differentiator.</strong></p>
              </Card>
            </CardGrid>

            <SubHeading>Video-First vs. Text-First</SubHeading>
            <Table
              headers={["Content Type", "Completion Rate", "Production Cost", "Accessibility", "Update Ease"]}
              rows={[
                ["Video", "Higher engagement, lower completion", "High", "Needs captions, transcripts", "Hard to update"],
                ["Text + Images", "Lower engagement, higher completion", "Low", "Screen reader friendly", "Easy to update"],
                [<span key="mixed" className="font-semibold text-accent">Interactive (mixed)</span>, <span key="high" className="text-green font-medium">Highest engagement + completion</span>, "Medium", "Varies", "Medium"],
              ]}
            />

            <Callout variant="recommendation" title="The 2025–2026 Consensus: Mixed Media Wins">
              <ol className="space-y-1 mt-2 list-decimal list-inside">
                <li>Short video intro (1–2 min) for each lesson to build connection</li>
                <li>Text-based core content (scannable, searchable, accessible)</li>
                <li>Interactive exercises embedded throughout</li>
                <li>Video walkthroughs for complex topics</li>
              </ol>
              <p className="mt-2"><strong>Our approach: Text-first with embedded short videos</strong> — easiest to create, update, and aligns with how AI/tech content is best consumed.</p>
            </Callout>

            <SubHeading>Gamification: What Actually Works</SubHeading>
            <Table
              headers={["Element", "Impact", "Evidence"]}
              rows={[
                [<span key="streak" className="font-semibold text-accent">Streaks</span>, "⭐⭐⭐⭐⭐", "Duolingo's #1 retention driver. Loss aversion is powerful."],
                [<span key="prog" className="font-semibold text-accent">Progress bars</span>, "⭐⭐⭐⭐⭐", "\"Endowed progress effect\" — increases completion by 20–30%"],
                [<span key="cert" className="font-semibold text-accent">Certificates / badges</span>, "⭐⭐⭐⭐", "External validation. LinkedIn-shareable certs drive completion + virality"],
                ["XP / Points", "⭐⭐⭐", "Moderate effect. Best when tied to unlocking content."],
                [<span key="lead" className="text-rose">Leaderboards</span>, "⭐⭐", "Can motivate top performers but demotivate average learners."],
                [<span key="vc" className="text-rose">Virtual currency</span>, "⭐", "Generally gimmicky for adult learning."],
              ]}
            />

            <Callout variant="recommendation">
              Implement <strong>streaks, progress bars, and certificates</strong>. Skip leaderboards and virtual currency — they don&apos;t align with the &quot;two people learning together&quot; vibe and feel childish for adult tech learners.
            </Callout>

            <SubHeading>AI Tutors / Chatbot Assistants</SubHeading>
            <p className="text-foreground/80 leading-relaxed mb-4">
              The <strong className="text-accent">hottest feature in 2025–2026 edtech</strong>. Examples: Khan Academy&apos;s Khanmigo, Coursera Coach, Duolingo Max.
            </p>
            <Callout variant="recommendation" title="Implementation for Our Platform">
              <ul className="space-y-1 mt-1 list-disc list-inside">
                <li>Embed AI assistant on every lesson page</li>
                <li>Context-aware: knows the lesson, student&apos;s progress, quiz scores</li>
                <li>Explains concepts differently, generates practice problems, answers questions</li>
                <li>Uses Socratic approach: guiding questions instead of direct answers</li>
                <li>Built with Convex actions → OpenAI/Anthropic API, conversation history stored per user per lesson</li>
              </ul>
            </Callout>

            <SubHeading>Mobile-First Design Patterns</SubHeading>
            <p className="text-foreground/80 leading-relaxed mb-4">
              <strong className="text-foreground">60–70% of online learning</strong> happens on mobile devices (2025). Platforms with mobile apps see <strong className="text-green">2x higher daily engagement</strong>.
            </p>
            <CardGrid cols={3}>
              <Card icon="📱" title="Bottom Navigation">
                <p className="text-sm">Max 4–5 tabs: Home, Learn, Progress, Profile. Not hamburger menu.</p>
              </Card>
              <Card icon="🃏" title="Card-Based Layouts">
                <p className="text-sm">Thumb-friendly, swipeable cards for content.</p>
              </Card>
              <Card icon="📴" title="Offline Mode">
                <p className="text-sm">Cache lesson content for commute / plane learning.</p>
              </Card>
            </CardGrid>

            <Callout variant="recommendation">
              Build <strong>responsive web first</strong> (Next.js), then add <strong>PWA capabilities</strong> for offline + push notifications. Consider React Native mobile app in Phase 3 if demand exists.
            </Callout>

            <SubHeading>Community Features Impact</SubHeading>
            <Table
              headers={["Feature", "Platform Example", "Impact on Retention"]}
              rows={[
                ["Lesson comments / Q&A", "Udemy, Coursera", "Moderate — helps stuck students"],
                ["Discussion forums", "Discourse, Circle", "High for engaged students, low participation overall"],
                ["Peer review", "Coursera, Maven", "High — forces deeper engagement"],
                ["Study groups", "Maven, Minerva", <span key="vh" className="text-green font-medium">Very high — social accountability</span>],
                ["Live Q&A with instructor", "Maven, Teachable Live", "High — builds connection"],
              ]}
            />

            <SubHeading>Accessibility Standards</SubHeading>
            <p className="text-foreground/80 leading-relaxed mb-4">
              <strong className="text-foreground">WCAG 2.1 AA compliance</strong> is the target. Key requirements:
            </p>
            <CardGrid cols={3}>
              <Card icon="📹" title="Captions">
                <p className="text-sm">All video content must have captions/transcripts.</p>
              </Card>
              <Card icon="🎨" title="Contrast">
                <p className="text-sm">Color contrast ratio minimum 4.5:1 for text.</p>
              </Card>
              <Card icon="⌨️" title="Keyboard Nav">
                <p className="text-sm">All interactive elements keyboard-navigable with visible focus.</p>
              </Card>
              <Card icon="👁️" title="Screen Readers">
                <p className="text-sm">Proper heading hierarchy, ARIA labels throughout.</p>
              </Card>
              <Card icon="🔍" title="Text Resize">
                <p className="text-sm">Resizable to 200% without breaking layout.</p>
              </Card>
              <Card icon="🎯" title="Target Size">
                <p className="text-sm">WCAG 2.2: minimum 24x24 CSS pixels for interactive targets.</p>
              </Card>
            </CardGrid>
          </section>

          {/* ══════════════════════════════════════════
              SECTION 4 — Monetization
              ══════════════════════════════════════════ */}
          <section id="monetization" className="mb-20">
            <SectionHeading
              id="monetization-heading"
              number="04"
              title="Monetization & Packaging for Standalone Sale"
              subtitle="Pricing strategies, payment integration, and business models"
              icon="💰"
            />

            <SubHeading>Pricing Models Comparison</SubHeading>
            <Table
              headers={["Model", "Pros", "Cons", "Best For"]}
              rows={[
                ["One-time purchase", "Simple, high perceived value", "No recurring revenue, harder to update", "Standalone courses, evergreen content"],
                ["Monthly subscription", "Predictable MRR, lower barrier", "Churn risk, must constantly add content", "Content libraries, ongoing learning"],
                ["Annual subscription", "Better retention, more revenue upfront", "Higher barrier to entry", "Established platforms with proven value"],
                [<span key="tiered" className="font-semibold text-accent">Tiered (free + paid)</span>, "Funnel for leads, proves value before payment", "Free tier can cannibalize paid", "SaaS, platforms with clear upgrade path"],
                ["Cohort-based", "Highest per-student revenue, high completion", "Not scalable, instructor time required", "Premium/expert-led courses"],
              ]}
            />

            <SubHeading>Recommended Pricing Strategy</SubHeading>

            <div className="space-y-4 my-6">
              <Card icon="🔬" title="Phase 1: Validate (Katie + Chad)">
                <p>No pricing needed — build for yourselves first. This is your R&amp;D phase.</p>
              </Card>
              <Card icon="🚀" title="Phase 2: Early Access / Beta" accent>
                <ul className="space-y-1 list-disc list-inside text-sm">
                  <li><strong>Free tier:</strong> First module of each course (hook them)</li>
                  <li><strong>One-time purchase:</strong> $49–$99 per individual course</li>
                  <li><strong>Bundle:</strong> All courses for $149–$249 (one-time)</li>
                  <li>Early adopter discount: 50% off for first 100 students</li>
                </ul>
              </Card>
              <Card icon="🌍" title="Phase 3: Scale to SaaS" accent>
                <ul className="space-y-1 list-disc list-inside text-sm">
                  <li><strong>Free:</strong> 1 introductory course + limited AI tutor (10 interactions/month)</li>
                  <li><strong>Pro ($19–$29/mo or $149–$249/yr):</strong> All courses + unlimited AI tutor + certificates + community</li>
                  <li><strong>Team ($49–$99/mo for up to 5 users):</strong> Everything in Pro + team dashboard + analytics</li>
                  <li><strong>Lifetime deal ($299–$499):</strong> For launch momentum. Cap at 500 seats.</li>
                </ul>
              </Card>
            </div>

            <SubHeading>AI/Tech Course Pricing Benchmarks</SubHeading>
            <Table
              headers={["Platform / Creator", "Course Type", "Price"]}
              rows={[
                ["Udemy (market rate)", "AI/ML courses", "$12.99–$19.99 (perpetual discounts)"],
                ["Coursera Plus", "All-access subscription", "$59/mo or $399/yr"],
                ["Maven (cohort courses)", "AI/tech expert-led", "$500–$2,000 per cohort"],
                ["Andrej Karpathy", "Neural Networks", "Free (YouTube)"],
                ["DeepLearning.AI", "AI Specializations", "$49/mo (subscription)"],
                ["fast.ai", "Practical Deep Learning", "Free"],
                ["Boot.dev", "Backend development", "$29/mo or $199/yr"],
                ["Brilliant", "Math + science + CS", "$24.99/mo or $149.99/yr"],
              ]}
            />

            <Callout variant="insight">
              The market is bifurcated. Marketplace courses (Udemy) race to the bottom ($10–$20). Subscription platforms command $15–$60/mo. Cohort-based can charge $500+. <strong>For a standalone platform with AI tutoring as a differentiator, $19–$29/mo subscription is the sweet spot.</strong>
            </Callout>

            <SubHeading>Free Tier Strategy</SubHeading>
            <CardGrid>
              <Card icon="🆓" title="Make Free (Lead Magnets)">
                <ul className="space-y-1 list-disc list-inside text-sm">
                  <li>&quot;What is AI?&quot; introductory module</li>
                  <li>Platform tour / onboarding experience</li>
                  <li>1–2 sample lessons from each course</li>
                  <li>Limited AI tutor (10 interactions/month)</li>
                  <li>Community access (read-only)</li>
                </ul>
              </Card>
              <Card icon="🔒" title="Gate Behind Payment" accent>
                <ul className="space-y-1 list-disc list-inside text-sm">
                  <li>Full course content</li>
                  <li>Unlimited AI tutor</li>
                  <li>Certificates</li>
                  <li>Advanced courses / learning paths</li>
                  <li>Interactive sandboxes</li>
                  <li>Community participation</li>
                  <li>Progress tracking across courses</li>
                </ul>
              </Card>
            </CardGrid>

            <SubHeading>B2B vs B2C</SubHeading>
            <Table
              headers={["Dimension", "B2C", "B2B"]}
              rows={[
                ["Price sensitivity", "High — individuals pay out-of-pocket", "Lower — companies have training budgets"],
                ["Decision speed", "Fast (impulse possible)", "Slow (procurement, approval)"],
                ["Contract size", "$19–$249/yr", "$1,000–$50,000+/yr"],
                ["Support expectations", "Self-serve", "Dedicated account manager"],
                ["Key features", "Personal progress, certificates", "Admin dashboard, reporting, SSO, bulk licenses"],
              ]}
            />

            <Callout variant="recommendation">
              Start B2C, add B2B features in Phase 3. Clerk Organizations enables multi-tenancy for team accounts with minimal additional work.
            </Callout>

            <SubHeading>Payment Integration</SubHeading>
            <Table
              headers={["Provider", "Pros", "Cons", "Best For"]}
              rows={[
                [<span key="stripe" className="font-semibold text-accent">Stripe</span>, "Industry standard, incredible docs, handles subscriptions natively, Stripe Checkout", "Must handle tax compliance yourself (or add Stripe Tax)", "Our recommendation — most flexible, best ecosystem"],
                ["Lemon Squeezy", "Merchant of Record (handles all tax/VAT), built for digital products", "Smaller ecosystem, higher fees (5% + $0.50)", "Solo creators avoiding tax headaches"],
                ["Paddle", "Merchant of Record, B2B SaaS focused", "Enterprise-oriented pricing, less flexible", "B2B SaaS at scale"],
              ]}
            />

            <Callout variant="recommendation" title="Recommendation: Stripe">
              Integrates with everything, best docs, handles subscriptions natively, and Convex has patterns for Stripe webhooks. Use Stripe Checkout for hosted payment pages (saves weeks of UI dev). Add Stripe Tax when selling internationally.
            </Callout>

            <SubHeading>Affiliate / Referral Programs</SubHeading>
            <CardGrid cols={3}>
              <Card icon="🎁" title="Referral">
                <p className="text-sm">1 month free for both referrer and referee. Simple, effective, low cost.</p>
              </Card>
              <Card icon="🤝" title="Affiliate">
                <p className="text-sm">20–30% commission (standard for digital). Use Rewardful or FirstPromoter (Stripe integration).</p>
              </Card>
              <Card icon="🎓" title="Student Bonus">
                <p className="text-sm">&quot;Complete a course, share your certificate, get 20% off next course&quot; — drives organic sharing.</p>
              </Card>
            </CardGrid>
          </section>

          {/* ══════════════════════════════════════════
              SECTION 5 — Engagement
              ══════════════════════════════════════════ */}
          <section id="engagement" className="mb-20">
            <SectionHeading
              id="engagement-heading"
              number="05"
              title="Progress Tracking & Engagement Best Practices"
              subtitle="What to show users, how to notify them, and how to keep them learning"
              icon="📊"
            />

            <SubHeading>Per-User Dashboard — What to Show</SubHeading>

            <div className="space-y-6 my-6">
              <div>
                <h4 className="text-lg font-semibold text-green mb-3">🟢 Tier 1 — Must Have (Day 1)</h4>
                <CardGrid>
                  <Card icon="🎯" title={`"Continue Learning" Card`}>
                    <p className="text-sm">The single most important element. Shows current course, lesson, progress bar. One click to resume.</p>
                  </Card>
                  <Card icon="📊" title="Overall Progress">
                    <p className="text-sm">&quot;3 of 8 modules complete (37%)&quot; — clear, motivating.</p>
                  </Card>
                  <Card icon="🔥" title="Streak Counter">
                    <p className="text-sm">&quot;5-day streak! 🔥&quot; with calendar heatmap visualization.</p>
                  </Card>
                  <Card icon="⏱️" title="Time Invested">
                    <p className="text-sm">&quot;12 hours of learning this month&quot; — validates effort.</p>
                  </Card>
                </CardGrid>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-accent mb-3">🔵 Tier 2 — High Value (Phase 2)</h4>
                <CardGrid>
                  <Card icon="🗺️" title="Learning Path Visualization">
                    <p className="text-sm">Visual roadmap showing completed, current, and upcoming modules.</p>
                  </Card>
                  <Card icon="🏆" title="Skills/Badges Earned">
                    <p className="text-sm">Visual tokens of achievement displayed prominently.</p>
                  </Card>
                  <Card icon="📋" title="Recommended Next">
                    <p className="text-sm">AI-powered suggestions based on progress and interests.</p>
                  </Card>
                  <Card icon="📈" title="Weekly Goal Progress">
                    <p className="text-sm">&quot;3 of 5 lessons this week&quot; — builds habit.</p>
                  </Card>
                </CardGrid>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-muted mb-3">⚪ Tier 3 — Nice to Have (Phase 3)</h4>
                <CardGrid cols={3}>
                  <Card icon="🧠" title="Review Queue">
                    <p className="text-sm">Spaced repetition: &quot;3 reviews due today.&quot;</p>
                  </Card>
                  <Card icon="👥" title="Community Activity">
                    <p className="text-sm">Recent discussions, new responses.</p>
                  </Card>
                  <Card icon="📊" title="Skill Radar Chart">
                    <p className="text-sm">Visual competency across topic areas.</p>
                  </Card>
                </CardGrid>
              </div>
            </div>

            <SubHeading>Push Notification Strategy</SubHeading>
            <p className="text-foreground/80 leading-relaxed mb-4">The Golden Rules:</p>
            <div className="space-y-2 mb-6">
              {[
                "Max 1 push notification per day (less is more)",
                "Never at night (respect 8 PM – 9 AM quiet hours, user-configurable)",
                "Vary the message (don't send the same \"Time to study!\" every day)",
                "Provide value, not guilt (\"Your review will take just 3 minutes\" > \"You haven't studied!\")",
                "Let users set frequency (daily, every other day, weekly)",
              ].map((rule, i) => (
                <div key={i} className="flex gap-3 items-start p-3 rounded-lg border border-border bg-surface">
                  <span className="text-accent font-bold text-sm mt-0.5">{i + 1}</span>
                  <p className="text-sm text-foreground/80">{rule}</p>
                </div>
              ))}
            </div>

            <Table
              headers={["Notification Type", "Example", "When to Send"]}
              rows={[
                [<span key="streak" className="font-semibold text-rose">Streak at risk</span>, "\"Your 7-day streak ends at midnight! 🔥 Quick 3-min review?\"", "6–8 PM on days with no activity"],
                [<span key="sr" className="font-semibold text-accent">Spaced repetition review</span>, "\"Time for a quick review of Module 3 (est. 5 min)\"", "Based on SM-2 algorithm schedule"],
                ["New content", "\"New lesson: Advanced RAG Techniques\"", "On publish"],
                [<span key="cele" className="font-semibold text-green">Milestone celebration</span>, "\"🎉 You've completed 50% of AI Fundamentals!\"", "On achievement"],
                ["Social proof", "\"Chad just completed Module 4!\"", "When co-learner makes progress"],
                ["Weekly summary", "\"Last week: 45 min, 3 lessons. This week's goal?\"", "Monday morning"],
              ]}
            />

            <SubHeading>Email Drip Campaigns</SubHeading>
            <div className="space-y-4 my-6">
              <Card icon="👋" title="Welcome Sequence (Days 0–7)">
                <ul className="space-y-1 list-disc list-inside text-sm">
                  <li><strong>Day 0:</strong> Welcome + quick start guide</li>
                  <li><strong>Day 1:</strong> &quot;Your first lesson is waiting&quot; + direct link</li>
                  <li><strong>Day 3:</strong> Tips for getting the most out of the platform</li>
                  <li><strong>Day 7:</strong> &quot;Here&apos;s what you&apos;ve learned so far&quot; + progress summary</li>
                </ul>
              </Card>
              <Card icon="🔔" title="Engagement Nudges (Ongoing)">
                <ul className="space-y-1 list-disc list-inside text-sm">
                  <li><strong>3 days inactive:</strong> &quot;Pick up where you left off&quot;</li>
                  <li><strong>7 days inactive:</strong> &quot;We saved your progress — here&apos;s what&apos;s next&quot;</li>
                  <li><strong>14 days inactive:</strong> &quot;5-minute refresher on what you&apos;ve learned&quot;</li>
                  <li><strong>30 days inactive:</strong> &quot;Here&apos;s what&apos;s new since you last visited&quot;</li>
                </ul>
              </Card>
              <Card icon="🎉" title="Completion Celebration">
                <ul className="space-y-1 list-disc list-inside text-sm">
                  <li><strong>Module complete:</strong> &quot;🎉 You&apos;ve finished Module 3! Here&apos;s Module 4.&quot;</li>
                  <li><strong>Course complete:</strong> &quot;Certificate earned! Share it + here&apos;s your next course&quot;</li>
                </ul>
              </Card>
            </div>

            <SubHeading>Certificates &amp; Credentials</SubHeading>
            <CardGrid>
              <Card icon="📜" title="Must-Have Features">
                <ul className="space-y-1 list-disc list-inside text-sm">
                  <li>PDF certificate with unique verification code</li>
                  <li>Shareable link (anyone can verify)</li>
                  <li>LinkedIn &quot;Add to Profile&quot; button</li>
                  <li>Course name, completion date, skills, issuing entity</li>
                  <li>Verification page on your domain</li>
                </ul>
              </Card>
              <Card icon="🔮" title="Advanced (Phase 3)">
                <ul className="space-y-1 list-disc list-inside text-sm">
                  <li><strong>Open Badges 3.0</strong> (W3C standard) — machine-readable, verifiable credentials</li>
                  <li><strong>Credly integration</strong> — industry-standard credential platform</li>
                </ul>
              </Card>
            </CardGrid>

            <SubHeading>Learning Path Visualization</SubHeading>
            <div className="space-y-3 my-6">
              {[
                { name: "Linear roadmap", desc: "Like a subway map — clear start → finish path. Best for sequential courses." },
                { name: "Skill tree", desc: "Like a game skill tree — \"Complete AI Basics to unlock Prompt Engineering OR Computer Vision.\" Best for branching." },
                { name: "Progress bar + milestone markers", desc: "Simplest to implement. Works great for single courses." },
              ].map((p, i) => (
                <div key={i} className="flex gap-3 items-start p-4 rounded-lg border border-border bg-surface">
                  <span className="text-accent font-bold">{i + 1}</span>
                  <div>
                    <p className="font-medium text-foreground">{p.name}</p>
                    <p className="text-sm text-muted">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Callout variant="recommendation">
              Start with a <strong>linear roadmap with branching</strong> — show the main path through courses with optional side paths. Think freeCodeCamp&apos;s certification paths.
            </Callout>

            <SubHeading>Analytics for the Course Creator</SubHeading>
            <Table
              headers={["Metric", "Why It Matters"]}
              rows={[
                ["Enrollment count", "How many people are signing up"],
                ["Active learners (DAU/WAU/MAU)", "Who's actually learning, not just signed up"],
                ["Completion rate per course", "Which courses are working, which aren't"],
                [<span key="drop" className="font-semibold text-rose">Drop-off points</span>, "Which specific lessons lose students (fix or restructure them)"],
                ["Average time per lesson", "Is content too long or too short?"],
                ["Quiz scores distribution", "Is content too easy or too hard?"],
                [<span key="ai" className="font-semibold text-accent">AI tutor usage</span>, "What questions are students asking? (goldmine for improving content)"],
                ["Streak distribution", "How many students are building habits?"],
                ["Revenue metrics", "MRR, churn, LTV, new subscribers"],
                ["NPS / satisfaction", "Periodic surveys embedded in the platform"],
              ]}
            />
          </section>

          {/* ══════════════════════════════════════════
              SECTION 6 — Architecture
              ══════════════════════════════════════════ */}
          <section id="architecture" className="mb-20">
            <SectionHeading
              id="architecture-heading"
              number="06"
              title="Technical Architecture Recommendations"
              subtitle="Convex schema, auth flow, notifications, and performance"
              icon="⚙️"
            />

            <SubHeading>Convex Schema for Multi-User Progress</SubHeading>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Based on Convex&apos;s document model, schema definition, and index system:
            </p>

            <CodeBlock language="TypeScript">{`// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // ── Users ──────────────────────────────────────────
  users: defineTable({
    clerkId: v.string(),           // Clerk user ID
    email: v.string(),
    name: v.string(),
    avatarUrl: v.optional(v.string()),
    role: v.union(
      v.literal("student"),
      v.literal("instructor"),
      v.literal("admin")
    ),
    preferences: v.optional(v.object({
      dailyGoalMinutes: v.optional(v.number()),
      notificationFrequency: v.optional(
        v.union(v.literal("daily"), v.literal("weekly"), v.literal("off"))
      ),
      theme: v.optional(v.union(v.literal("light"), v.literal("dark"))),
    })),
    onboardingComplete: v.boolean(),
    createdAt: v.number(),
  })
    .index("by_clerk_id", ["clerkId"])
    .index("by_email", ["email"])
    .index("by_role", ["role"]),

  // ── Courses ────────────────────────────────────────
  courses: defineTable({
    title: v.string(),
    slug: v.string(),
    description: v.string(),
    thumbnailUrl: v.optional(v.string()),
    difficulty: v.union(
      v.literal("beginner"),
      v.literal("intermediate"),
      v.literal("advanced")
    ),
    estimatedHours: v.number(),
    isPublished: v.boolean(),
    isFree: v.boolean(),
    sortOrder: v.number(),
    tags: v.array(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_slug", ["slug"])
    .index("by_published", ["isPublished"])
    .index("by_sort", ["sortOrder"]),

  // ── Modules (sections within a course) ─────────────
  modules: defineTable({
    courseId: v.id("courses"),
    title: v.string(),
    description: v.optional(v.string()),
    sortOrder: v.number(),
    estimatedMinutes: v.number(),
  })
    .index("by_course", ["courseId"])
    .index("by_course_sort", ["courseId", "sortOrder"]),

  // ── Lessons ────────────────────────────────────────
  lessons: defineTable({
    moduleId: v.id("modules"),
    courseId: v.id("courses"),      // denormalized for efficiency
    title: v.string(),
    slug: v.string(),
    contentType: v.union(
      v.literal("text"),
      v.literal("video"),
      v.literal("interactive"),
      v.literal("quiz")
    ),
    content: v.string(),            // Markdown or JSON
    videoUrl: v.optional(v.string()),
    estimatedMinutes: v.number(),
    sortOrder: v.number(),
    isPreview: v.boolean(),         // Available in free tier?
  })
    .index("by_module", ["moduleId"])
    .index("by_module_sort", ["moduleId", "sortOrder"])
    .index("by_course", ["courseId"])
    .index("by_slug", ["courseId", "slug"]),

  // ── Enrollments ────────────────────────────────────
  enrollments: defineTable({
    userId: v.id("users"),
    courseId: v.id("courses"),
    status: v.union(
      v.literal("active"),
      v.literal("completed"),
      v.literal("dropped")
    ),
    enrolledAt: v.number(),
    completedAt: v.optional(v.number()),
    lastAccessedAt: v.number(),
    percentComplete: v.number(),    // cached, updated on progress
  })
    .index("by_user", ["userId"])
    .index("by_user_course", ["userId", "courseId"])
    .index("by_course", ["courseId"])
    .index("by_user_status", ["userId", "status"]),

  // ── Lesson Progress (per-user, per-lesson) ─────────
  lessonProgress: defineTable({
    userId: v.id("users"),
    lessonId: v.id("lessons"),
    courseId: v.id("courses"),      // denormalized
    moduleId: v.id("modules"),     // denormalized
    status: v.union(
      v.literal("not_started"),
      v.literal("in_progress"),
      v.literal("completed")
    ),
    completedAt: v.optional(v.number()),
    timeSpentSeconds: v.number(),
    quizScore: v.optional(v.number()),
    quizAttempts: v.optional(v.number()),
  })
    .index("by_user_lesson", ["userId", "lessonId"])
    .index("by_user_course", ["userId", "courseId"])
    .index("by_user_module", ["userId", "moduleId"]),

  // ── Streaks ────────────────────────────────────────
  streaks: defineTable({
    userId: v.id("users"),
    currentStreak: v.number(),
    longestStreak: v.number(),
    lastActiveDate: v.string(),     // "2026-02-16" format
  })
    .index("by_user", ["userId"]),

  // ── Certificates ───────────────────────────────────
  certificates: defineTable({
    userId: v.id("users"),
    courseId: v.id("courses"),
    issuedAt: v.number(),
    verificationCode: v.string(),
    pdfUrl: v.optional(v.string()),
  })
    .index("by_user", ["userId"])
    .index("by_verification", ["verificationCode"])
    .index("by_user_course", ["userId", "courseId"]),

  // ── Spaced Repetition Reviews ──────────────────────
  reviewItems: defineTable({
    userId: v.id("users"),
    lessonId: v.id("lessons"),
    nextReviewDate: v.string(),     // "2026-02-20" format
    easinessFactor: v.number(),     // SM-2 factor (default 2.5)
    interval: v.number(),           // days until next review
    repetitions: v.number(),        // successful review count
  })
    .index("by_user_date", ["userId", "nextReviewDate"])
    .index("by_user_lesson", ["userId", "lessonId"]),

  // ── AI Tutor Conversations ─────────────────────────
  tutorConversations: defineTable({
    userId: v.id("users"),
    lessonId: v.optional(v.id("lessons")),
    messages: v.array(v.object({
      role: v.union(v.literal("user"), v.literal("assistant")),
      content: v.string(),
      timestamp: v.number(),
    })),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_user_lesson", ["userId", "lessonId"]),

  // ── Comments / Q&A ────────────────────────────────
  comments: defineTable({
    userId: v.id("users"),
    lessonId: v.id("lessons"),
    parentId: v.optional(v.id("comments")),
    content: v.string(),
    createdAt: v.number(),
    updatedAt: v.optional(v.number()),
    isResolved: v.boolean(),
  })
    .index("by_lesson", ["lessonId"])
    .index("by_user", ["userId"])
    .index("by_parent", ["parentId"]),

  // ── Subscriptions (Stripe) ─────────────────────────
  subscriptions: defineTable({
    userId: v.id("users"),
    stripeCustomerId: v.string(),
    stripeSubscriptionId: v.optional(v.string()),
    plan: v.union(
      v.literal("free"),
      v.literal("pro"),
      v.literal("team"),
      v.literal("lifetime")
    ),
    status: v.union(
      v.literal("active"),
      v.literal("canceled"),
      v.literal("past_due"),
      v.literal("trialing")
    ),
    currentPeriodEnd: v.optional(v.number()),
    createdAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_stripe_customer", ["stripeCustomerId"])
    .index("by_stripe_subscription", ["stripeSubscriptionId"]),
});`}</CodeBlock>

            <SubHeading>Why This Schema Works</SubHeading>
            <CardGrid>
              <Card icon="⚡" title="Denormalized courseId">
                <p className="text-sm">On <code>lessons</code> and <code>lessonProgress</code> — Convex indexes are most efficient with equality-match on the first field. Avoids multi-step lookups.</p>
              </Card>
              <Card icon="🎯" title="Separate enrollments & progress">
                <p className="text-sm">Enrollments are course-level, progress is lesson-level. Dashboard only reads enrollments, keeping the hot path fast.</p>
              </Card>
              <Card icon="🔥" title="Streaks as separate table">
                <p className="text-sm">Updated once per day per user. Fast streak checks on page load without querying all lesson progress.</p>
              </Card>
              <Card icon="🧠" title="reviewItems index design">
                <p className="text-sm">Indexed by <code>[userId, nextReviewDate]</code> — efficiently query &quot;what reviews are due today?&quot;</p>
              </Card>
            </CardGrid>

            <SubHeading>Recommended Auth Flow</SubHeading>
            <CodeBlock>{`Browser → Clerk (SignIn/SignUp) → JWT issued → 
Convex WebSocket connects with Clerk JWT → 
Convex verifies via Clerk OIDC → 
ctx.auth.getUserIdentity() in Convex functions → 
First login: create user record in "users" table → 
Subsequent: look up user by clerkId`}</CodeBlock>

            <p className="text-foreground/80 leading-relaxed mt-4">
              <strong>Implementation:</strong> <code>@clerk/nextjs</code> for frontend auth → Convex Clerk integration → <code>getOrCreateUser</code> mutation on every authenticated request.
            </p>

            <SubHeading>Push Notifications Architecture</SubHeading>
            <Table
              headers={["Channel", "Technology", "Best For", "Implementation"]}
              rows={[
                [<span key="wp" className="font-semibold text-accent">Web Push</span>, "Service Worker + Push API", "Real-time engagement for web users", "web-push npm, store subscriptions in Convex"],
                ["Email", "Resend, SendGrid, or Postmark", "Drip campaigns, weekly summaries", "Convex scheduled functions → email API"],
                ["SMS", "Twilio", "Urgent/critical only (Phase 3)", "Convex action → Twilio API"],
              ]}
            />

            <Callout variant="recommendation" title="Recommended Notification Stack">
              <strong>Resend</strong> for transactional email ($0 for 100 emails/day). <strong>Web Push</strong> via service worker for real-time nudges. Convex <code>crons</code> for scheduled notifications. Convex <code>scheduled functions</code> for spaced-repetition reminders.
            </Callout>

            <SubHeading>Content Management</SubHeading>
            <CardGrid>
              <Card icon="📝" title="Markdown-Based Content">
                <p className="text-sm">Lessons stored as Markdown in Convex. Easy to write, easy to update via admin panel or API.</p>
              </Card>
              <Card icon="🖥️" title="Admin Panel">
                <p className="text-sm">A <code>/admin</code> route (role-gated) with course builder, rich text editor (Tiptap or Novel), media uploader, and preview mode.</p>
              </Card>
              <Card icon="🤖" title="API-Based Updates">
                <p className="text-sm">Convex mutations called from scripts — Atlas can update lesson content programmatically.</p>
              </Card>
              <Card icon="📋" title="Content Versioning">
                <p className="text-sm">Store <code>updatedAt</code> timestamps and optionally a versions array. Enables &quot;What&apos;s changed since you last visited&quot; features.</p>
              </Card>
            </CardGrid>

            <SubHeading>Asset Hosting</SubHeading>
            <Table
              headers={["Asset Type", "Recommendation", "Why"]}
              rows={[
                ["Images", <span key="img" className="font-semibold text-accent">Convex file storage or Cloudflare Images</span>, "Convex is built-in and simple. Cloudflare for CDN + transformations at scale."],
                ["Videos", <span key="vid" className="font-semibold text-accent">Mux or Cloudflare Stream</span>, "Handle encoding, adaptive streaming, analytics. Mux better DX; Cloudflare cheaper."],
                ["Documents (PDFs)", "Convex file storage", "Simple, secure (can gate behind auth)"],
                ["Interactive content", "Bundled with the app", "React components, Sandpack embeds — all client-side"],
              ]}
            />

            <SubHeading>Performance for Mobile Users</SubHeading>
            <CardGrid cols={3}>
              <Card icon="🖼️" title="Image Optimization">
                <p className="text-sm">Next.js Image component — automatic optimization, lazy loading, WebP.</p>
              </Card>
              <Card icon="📄" title="ISR">
                <p className="text-sm">Pre-render course catalog and lesson pages at build time, revalidate on content update.</p>
              </Card>
              <Card icon="⚡" title="Reactive Queries">
                <p className="text-sm">Convex syncs data in real-time without polling — minimal bandwidth.</p>
              </Card>
              <Card icon="✂️" title="Code Splitting">
                <p className="text-sm">Next.js App Router automatic code splitting per route.</p>
              </Card>
              <Card icon="💾" title="Service Worker">
                <p className="text-sm">Precache app shell + current lesson content for offline access.</p>
              </Card>
              <Card icon="🚀" title="Optimistic Updates">
                <p className="text-sm">Mark lesson complete immediately in UI, sync to Convex in background.</p>
              </Card>
            </CardGrid>

            <Callout variant="tip" title="Target Performance Metrics">
              <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                <div><strong>First Contentful Paint:</strong> &lt; 1.5s</div>
                <div><strong>Largest Contentful Paint:</strong> &lt; 2.5s</div>
                <div><strong>Time to Interactive:</strong> &lt; 3.5s</div>
                <div><strong>Cumulative Layout Shift:</strong> &lt; 0.1</div>
              </div>
            </Callout>
          </section>

          {/* ══════════════════════════════════════════
              SECTION 7 — Recommendations
              ══════════════════════════════════════════ */}
          <section id="recommendations" className="mb-20">
            <SectionHeading
              id="recommendations-heading"
              number="07"
              title="Recommendations Summary"
              subtitle="Prioritized roadmap from foundation to advanced features"
              icon="🎯"
            />

            <PriorityTable
              number="1"
              title="Foundation — Build This First"
              subtitle="Core decisions and infrastructure"
              color="green"
              items={[
                { decision: "Auth", recommendation: "Clerk", rationale: "First-class Convex integration, 50K free users, pre-built UI, Organizations for B2B" },
                { decision: "Database", recommendation: "Convex (already chosen)", rationale: "Real-time, serverless, great DX with Next.js" },
                { decision: "Schema", recommendation: "Implement schema above", rationale: "Handles multi-user progress, streaks, certificates, subscriptions" },
                { decision: "Content format", recommendation: "Text-first (Markdown) + short videos", rationale: "Easiest to create, update, and make accessible" },
                { decision: "Lesson structure", recommendation: "5–10 min lessons, 4–6/module, 4–8 modules/course", rationale: "Aligns with microlearning research" },
                { decision: "Dashboard", recommendation: "Continue Learning hero + progress bar + streak", rationale: "The 3 highest-impact engagement elements" },
                { decision: "Hosting", recommendation: "Vercel + Convex + Convex file storage", rationale: "Already in the stack, minimal new services" },
              ]}
            />

            <PriorityTable
              number="2"
              title="Engagement Features — Build Next"
              subtitle="Retention and differentiation"
              color="accent"
              hasEffort
              items={[
                { feature: "Streaks", recommendation: "Daily activity tracking with streak counter", effort: "Low — simple date comparison" },
                { feature: "Progress tracking", recommendation: "Per-lesson completion in Convex", effort: "Low — core to schema" },
                { feature: "Certificates", recommendation: "PDF generation + verification URL", effort: "Medium — @react-pdf/renderer" },
                { feature: "AI Tutor", recommendation: "Convex action → Anthropic/OpenAI with lesson context", effort: "Medium — the differentiator" },
                { feature: "Notifications (email)", recommendation: "Resend for welcome sequence + nudges", effort: "Medium" },
                { feature: "PWA", recommendation: "Service worker for offline + web push", effort: "Medium" },
              ]}
            />

            <PriorityTable
              number="3"
              title="Monetization & Scale — Build When Ready"
              subtitle="Revenue generation and growth"
              color="amber"
              hasEffort
              items={[
                { feature: "Payments", recommendation: "Stripe Checkout + Webhooks to Convex", effort: "Medium" },
                { feature: "Pricing", recommendation: "Freemium: Free + $19–$29/mo Pro + $49–$99/mo Team", effort: "Pricing research supports this range" },
                { feature: "Spaced repetition", recommendation: "SM-2 algorithm with review reminders", effort: "Medium" },
                { feature: "Community", recommendation: "Lesson comments + Discord integration", effort: "Low–Medium" },
                { feature: "Admin analytics", recommendation: "Creator dashboard: enrollment, completion, drop-offs", effort: "Medium" },
                { feature: "Affiliate/referral", recommendation: "Rewardful or custom referral codes via Stripe", effort: "Low" },
              ]}
            />

            <PriorityTable
              number="4"
              title="Advanced Features — Future Roadmap"
              subtitle="Long-term vision"
              color="cyan"
              hasEffort
              items={[
                { feature: "Cohort-based courses", recommendation: "Time-locked content + live sessions", effort: "High" },
                { feature: "Interactive sandboxes", recommendation: "Prompt Playground component for AI courses", effort: "High" },
                { feature: "B2B / Team accounts", recommendation: "Clerk Organizations + team billing via Stripe", effort: "Medium" },
                { feature: "Mobile app", recommendation: "React Native with Clerk + Convex", effort: "High" },
                { feature: "Adaptive learning", recommendation: "ML-based difficulty adjustment", effort: "High (requires data)" },
                { feature: "Open Badges / Credly", recommendation: "Verifiable credentials for LinkedIn", effort: "Medium" },
                { feature: "Localization", recommendation: "i18n support for international expansion", effort: "Medium" },
              ]}
            />

            {/* The Strategy Quote */}
            <div className="my-12 p-8 rounded-2xl bg-gradient-to-br from-accent/10 via-surface to-green-dim border border-accent/20">
              <p className="text-xs uppercase tracking-wider text-accent font-semibold mb-4">The One-Sentence Strategy</p>
              <blockquote className="text-xl md:text-2xl font-medium text-foreground leading-relaxed italic">
                &ldquo;Build a text-first, AI-tutored learning platform on Next.js + Convex + Clerk that starts as Katie &amp; Chad&apos;s personal learning tool and grows into a subscription SaaS with the Prompt Playground as its unique differentiator.&rdquo;
              </blockquote>
            </div>
          </section>

          {/* ══════════════════════════════════════════
              SECTION 8 — Sources
              ══════════════════════════════════════════ */}
          <section id="sources" className="mb-20">
            <SectionHeading
              id="sources-heading"
              number="08"
              title="Sources & References"
              subtitle="All research sources used in this document"
              icon="📚"
            />

            <div className="space-y-3">
              {[
                { label: "Clerk Documentation", url: "https://clerk.com/docs" },
                { label: "Clerk Pricing", url: "https://clerk.com/pricing", note: "50,000 free MRUs per app" },
                { label: "Convex Auth Documentation", url: "https://docs.convex.dev/auth" },
                { label: "Convex Schema Documentation", url: "https://docs.convex.dev/database/schemas" },
                { label: "Convex Indexes", url: "https://docs.convex.dev/database/reading-data/indexes" },
                { label: "Auth0 Pricing", url: "https://auth0.com/pricing", note: "25,000 free MAU" },
                { label: "WorkOS AuthKit", url: "https://authkit.com", note: "1M free MAU" },
                { label: "Teachable Pricing", url: "https://www.teachable.com/pricing", note: "$29–$399/mo" },
                { label: "Kajabi Pricing", url: "https://www.kajabi.com/pricing", note: "$143–$399/mo annual" },
                { label: "Podia Pricing", url: "https://www.podia.com/pricing", note: "$33–$75/mo" },
                { label: "Coursera Plus", url: "https://www.coursera.org/courseraplus", note: "$59/mo" },
                { label: "Coursera for Teams", url: "https://www.coursera.org/business/teams", note: "5–125 users" },
                { label: "Maven (Cohort-Based)", url: "https://maven.com/about" },
                { label: "Stripe for SaaS", url: "https://stripe.com/use-cases/saas" },
                { label: "Ebbinghaus Forgetting Curve", url: "#", note: "Ebbinghaus, H. (1885). Memory: A Contribution to Experimental Psychology" },
                { label: "SM-2 Algorithm (SuperMemo)", url: "https://www.supermemo.com/en/blog/application-of-a-computer-to-improve-the-results-obtained-in-working-with-the-supermemo-method" },
                { label: "WCAG 2.1 AA Standards", url: "https://www.w3.org/TR/WCAG21/" },
                { label: "WCAG 2.2", url: "https://www.w3.org/TR/WCAG22/" },
                { label: "Open Badges 3.0 (W3C)", url: "https://www.imsglobal.org/spec/ob/v3p0" },
              ].map((ref, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg border border-border bg-surface hover:bg-surface-hover transition-colors">
                  <span className="text-muted text-xs font-mono mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:text-accent-dim transition-colors text-sm font-medium"
                    >
                      {ref.label}
                    </a>
                    {ref.note && (
                      <p className="text-xs text-muted mt-0.5">{ref.note}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-border pt-8 pb-16 text-center">
            <p className="text-sm text-muted">
              This document is research only — no code changes or deployments have been made.
            </p>
            <p className="text-sm text-muted mt-1">
              Ready to discuss implementation priorities whenever you are.
            </p>
            <p className="text-xs text-muted/60 mt-4">
              Prepared by Atlas · February 2026
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}

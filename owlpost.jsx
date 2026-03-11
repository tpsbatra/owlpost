import { useState, useEffect } from "react";

const LOGO_B64 = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCAfQBzsDASIAAhEBAxEB/8QAHQABAAEFAQEBAAAAAAAAAAAAAAUBAgQGBwMICf/EAGIQAQABAwIBBggICgYDDQUHBQABAgMEBREGBxIhMUFREyIyYXGBkaEIFFJysbLB0RUjMzY3QmJ0dYIkNENTkuEWotIXGCUmJ1Zjk5SztMLwREVUVYRkZXODlcPi8UZHV6T/xAAcAQEAAgMBAQEAAAAAAAAAAAAABQYCAwQBBwj/xAA7EQEAAQMCAgULAwQCAgMBAAAAAQIDBAURITESMkFRcQYTFCJhgZGhscHRQuHwFTM0UiNDJPEHU5KC/9oADAMBAAIRAxEAPwD4yAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";

const PLATFORMS = [
  { id: "instagram", label: "Instagram", icon: "📸", color: "#E1306C" },
  { id: "linkedin", label: "LinkedIn", icon: "💼", color: "#0077B5" },
  { id: "twitter", label: "Twitter / X", icon: "𝕏", color: "#1DA1F2" },
  { id: "facebook", label: "Facebook", icon: "👥", color: "#1877F2" },
];

const CONTENT_TYPES = [
  { id: "text", label: "Text Post", icon: "✍️", desc: "Caption + hashtags ready to publish" },
  { id: "visual", label: "Visual Brief", icon: "🎨", desc: "Design brief + Canva instructions" },
  { id: "video", label: "Video Script", icon: "🎬", desc: "Hook, body, CTA + shot notes" },
  { id: "image", label: "Image Prompt", icon: "🖼️", desc: "AI image prompt for free tools" },
];

const FREE_TOOLS = {
  visual: [
    { name: "Canva", url: "https://canva.com", desc: "Free design tool" },
    { name: "Adobe Express", url: "https://express.adobe.com", desc: "Free Adobe tool" },
    { name: "Microsoft Designer", url: "https://designer.microsoft.com", desc: "Free AI design" },
  ],
  image: [
    { name: "Microsoft Copilot", url: "https://copilot.microsoft.com", desc: "Free AI images" },
    { name: "Adobe Firefly", url: "https://firefly.adobe.com", desc: "Free tier available" },
    { name: "Ideogram", url: "https://ideogram.ai", desc: "Free AI image gen" },
  ],
  video: [
    { name: "CapCut", url: "https://capcut.com", desc: "Free video editor" },
    { name: "InVideo", url: "https://invideo.io", desc: "Free tier available" },
    { name: "Canva Video", url: "https://canva.com", desc: "Free video maker" },
  ],
};

const systemPrompt = `You are an elite social media strategist and content creator. Always respond in valid JSON only — no markdown, no preamble, no explanation outside JSON.`;

async function callClaude(userMsg, maxTokens = 2000) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: maxTokens,
      system: systemPrompt,
      messages: [{ role: "user", content: userMsg }],
    }),
  });
  const data = await res.json();
  const text = data.content?.map((i) => i.text || "").join("") || "";
  return JSON.parse(text.replace(/```json|```/g, "").trim());
}

const C = {
  copper: "#C0613A",
  blue: "#3A6FC0",
  dark: "#0A0A0A",
  darkCard: "#111111",
  darkBorder: "#1e1e1e",
  text: "#F0EBE3",
  muted: "#8A8070",
  maroon: "#7A1A0A",
};

export default function App() {
  const [screen, setScreen] = useState("password");
  const [pw, setPw] = useState("");
  const [pwError, setPwError] = useState(false);
  const [step, setStep] = useState(1);
  const [url, setUrl] = useState("");
  const [industry, setIndustry] = useState("");
  const [audience, setAudience] = useState("");
  const [goals, setGoals] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadMsg, setLoadMsg] = useState("");
  const [strategy, setStrategy] = useState(null);
  const [activePlatform, setActivePlatform] = useState("instagram");
  const [contentType, setContentType] = useState(null);
  const [activePillar, setActivePillar] = useState(null);
  const [content, setContent] = useState(null);
  const [loadingContent, setLoadingContent] = useState(false);
  const [copied, setCopied] = useState(null);
  const [contentPack, setContentPack] = useState([]);

  const [dots, setDots] = useState("");
  useEffect(() => {
    if (!loading) return;
    const t = setInterval(() => setDots((d) => (d.length >= 3 ? "" : d + ".")), 500);
    return () => clearInterval(t);
  }, [loading]);

  function handlePassword() {
    if (pw === "431") { setScreen("hero"); setPwError(false); }
    else { setPwError(true); setPw(""); }
  }

  async function handleAnalyze() {
    if (!url || !industry) return;
    setLoading(true);
    setStep(3);
    const msgs = ["🔍 Analysing your business website", "🕵️ Researching competitors in your space", "📊 Building your custom strategy", "✨ Finalising recommendations"];
    let i = 0;
    setLoadMsg(msgs[0]);
    const t = setInterval(() => { i = Math.min(i + 1, msgs.length - 1); setLoadMsg(msgs[i]); }, 3000);
    try {
      const result = await callClaude(`
Analyse this business and create a full social media strategy.
Business URL: ${url}
Industry: ${industry}
Target Audience: ${audience || "general"}
Goals: ${goals || "brand awareness and growth"}

Respond ONLY with this JSON:
{
  "businessSummary": "2-3 sentence summary",
  "competitorInsights": "2-3 sentences about competitors and their social strategies",
  "brandVoice": "Recommended tone/personality",
  "platformPriority": ["instagram","linkedin","twitter","facebook"],
  "platformReason": "One sentence on why this order",
  "platforms": {
    "instagram": { "priority": "high", "frequency": "4-5x/week", "bestTimes": "Tue-Thu 11am-1pm", "contentPillars": ["pillar1","pillar2","pillar3"], "tips": "2 sentence platform tip" },
    "linkedin": { "priority": "high", "frequency": "3-4x/week", "bestTimes": "Tue-Thu 8-10am", "contentPillars": ["pillar1","pillar2","pillar3"], "tips": "2 sentence platform tip" },
    "twitter": { "priority": "medium", "frequency": "5-7x/week", "bestTimes": "Weekdays 9am-3pm", "contentPillars": ["pillar1","pillar2","pillar3"], "tips": "2 sentence platform tip" },
    "facebook": { "priority": "medium", "frequency": "3-4x/week", "bestTimes": "Wed-Sun 1-4pm", "contentPillars": ["pillar1","pillar2","pillar3"], "tips": "2 sentence platform tip" }
  },
  "quickWins": ["win1","win2","win3"]
}`, 2500);
      clearInterval(t);
      setStrategy(result);
      setActivePlatform(result.platformPriority?.[0] || "instagram");
      setStep(4);
    } catch (e) {
      clearInterval(t);
      setLoadMsg("❌ Something went wrong. Please try again.");
      setTimeout(() => setStep(2), 2000);
    }
    setLoading(false);
  }

  async function handleGenerateContent() {
    if (!contentType || !activePillar) return;
    setLoadingContent(true);
    setContent(null);
    const plat = PLATFORMS.find((p) => p.id === activePlatform);
    const voice = strategy?.brandVoice || "professional and engaging";

    const prompts = {
      text: `Create 3 ready-to-post ${plat.label} text posts for a ${industry} business.
Business: ${strategy?.businessSummary}
Theme: ${activePillar}
Voice: ${voice}
Respond ONLY with JSON: { "items": [{ "content": "full post with emojis and hashtags", "type": "Educational|Promotional|Engagement|Story" }, ...3 total] }`,

      visual: `Create 3 visual post briefs for ${plat.label} for a ${industry} business.
Business: ${strategy?.businessSummary}
Theme: ${activePillar}
Voice: ${voice}
Respond ONLY with JSON: { "items": [{ "title": "post title", "imageDescription": "detailed description of what the image should show", "colorScheme": "suggested colors", "textOverlay": "text to place on image", "canvaInstructions": "step by step canva instructions", "type": "Infographic|Quote|Product|Lifestyle" }, ...3 total] }`,

      video: `Create 3 short-form video scripts for ${plat.label} for a ${industry} business.
Business: ${strategy?.businessSummary}
Theme: ${activePillar}
Voice: ${voice}
Respond ONLY with JSON: { "items": [{ "title": "video title", "hook": "opening 3 seconds script", "body": "main content script 20-40 seconds", "cta": "call to action", "shotNotes": "visual/broll suggestions", "musicMood": "suggested music vibe", "duration": "suggested length" }, ...3 total] }`,

      image: `Create 3 AI image prompts for ${plat.label} posts for a ${industry} business.
Business: ${strategy?.businessSummary}
Theme: ${activePillar}
Respond ONLY with JSON: { "items": [{ "prompt": "detailed AI image generation prompt", "style": "photorealistic|illustration|3d render etc", "negativePrompt": "what to avoid", "caption": "suggested post caption", "tool": "best tool for this type" }, ...3 total] }`,
    };

    try {
      const result = await callClaude(prompts[contentType]);
      setContent({ type: contentType, platform: plat.label, pillar: activePillar, items: result.items });
      const entry = { id: Date.now(), type: contentType, platform: plat.label, pillar: activePillar, items: result.items };
      setContentPack((prev) => [entry, ...prev].slice(0, 10));
      setStep(5);
    } catch (e) { console.error(e); }
    setLoadingContent(false);
  }

  function copyText(text, id) {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  }

  const platData = strategy?.platforms?.[activePlatform];
  const platMeta = PLATFORMS.find((p) => p.id === activePlatform);
  const pColors = { high: "#10b981", medium: "#f59e0b", low: "#94a3b8" };

  // ── PASSWORD GATE ──────────────────────────────────────────
  if (screen === "password") return (
    <div style={{ minHeight: "100vh", background: C.dark, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: "'Palatino Linotype', Georgia, serif", padding: "2rem" }}>
      <style>{`@keyframes glow { 0%,100%{opacity:.6} 50%{opacity:1} } @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }`}</style>
      <div style={{ animation: "fadeUp .8s ease forwards", textAlign: "center", maxWidth: 420 }}>
        <img src={LOGO_B64} alt="DataOwl" style={{ width: 130, height: 130, objectFit: "contain", borderRadius: 16, marginBottom: "1.5rem", filter: "drop-shadow(0 0 20px rgba(192,97,58,0.4))" }} />
        <h1 style={{ fontSize: "2.4rem", fontWeight: 800, color: C.text, margin: "0 0 .4rem", letterSpacing: "-1px" }}>OwlPost</h1>
        <p style={{ color: C.copper, fontSize: "1rem", margin: "0 0 .25rem", letterSpacing: ".5px" }}>See further. Post smarter.</p>
        <p style={{ color: C.blue, fontSize: ".85rem", margin: "0 0 2.5rem", letterSpacing: ".5px" }}>Your brand. Amplified by AI.</p>
        <div style={{ background: "#111", border: `1px solid ${C.darkBorder}`, borderRadius: 14, padding: "2rem" }}>
          <p style={{ color: C.muted, fontSize: ".85rem", margin: "0 0 1rem", letterSpacing: 1, fontFamily: "monospace" }}>ENTER ACCESS CODE</p>
          <input
            type="password"
            value={pw}
            onChange={(e) => { setPw(e.target.value); setPwError(false); }}
            onKeyDown={(e) => e.key === "Enter" && handlePassword()}
            placeholder="••••"
            style={{ width: "100%", background: "#0a0a0a", border: `1px solid ${pwError ? "#ef4444" : C.darkBorder}`, borderRadius: 10, padding: "12px 16px", color: C.text, fontSize: "1.2rem", textAlign: "center", letterSpacing: "0.5rem", outline: "none", boxSizing: "border-box", fontFamily: "monospace" }}
          />
          {pwError && <p style={{ color: "#ef4444", fontSize: ".8rem", margin: ".5rem 0 0" }}>Incorrect code. Please try again.</p>}
          <button onClick={handlePassword} style={{ width: "100%", marginTop: "1rem", background: `linear-gradient(135deg, ${C.copper}, ${C.maroon})`, color: "#fff", border: "none", borderRadius: 10, padding: "13px", fontSize: ".95rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit", letterSpacing: ".5px" }}>
            Unlock OwlPost →
          </button>
        </div>
        <p style={{ color: C.muted, fontSize: ".75rem", marginTop: "1.5rem" }}>Powered by DataOwl · AI-Driven Social Intelligence</p>
      </div>
    </div>
  );

  // ── HERO ──────────────────────────────────────────────────
  if (screen === "hero") return (
    <div style={{ minHeight: "100vh", background: C.dark, fontFamily: "'Palatino Linotype', Georgia, serif", color: C.text }}>
      <style>{`@keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} } .owl-btn:hover{opacity:.85!important}`}</style>
      {/* Header */}
      <div style={{ borderBottom: `1px solid ${C.darkBorder}`, padding: "0 2rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img src={LOGO_B64} alt="DataOwl" style={{ width: 36, height: 36, objectFit: "contain", borderRadius: 8 }} />
            <span style={{ fontWeight: 800, fontSize: "1.1rem", color: C.text, letterSpacing: "-.3px" }}>OwlPost</span>
            <span style={{ background: "#1a1a1a", color: C.copper, fontSize: ".65rem", padding: "2px 8px", borderRadius: 20, fontFamily: "monospace", letterSpacing: ".5px" }}>POWERED BY DATAOWL</span>
          </div>
          <button className="owl-btn" onClick={() => setScreen("app")} style={{ background: `linear-gradient(135deg,${C.copper},${C.maroon})`, color: "#fff", border: "none", borderRadius: 8, padding: "9px 20px", fontSize: ".85rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
            Get Started →
          </button>
        </div>
      </div>

      {/* Hero */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "5rem 2rem 3rem", animation: "fadeUp .8s ease forwards" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div style={{ display: "inline-block", background: "#111", border: `1px solid ${C.darkBorder}`, borderRadius: 20, padding: "5px 14px", fontSize: ".75rem", color: C.copper, fontFamily: "monospace", letterSpacing: 1, marginBottom: "1.5rem" }}>
            AI-POWERED SOCIAL MEDIA INTELLIGENCE
          </div>
          <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.8rem)", fontWeight: 800, lineHeight: 1.1, margin: "0 0 1rem", letterSpacing: "-2px", color: C.text }}>
            See further.<br />
            <span style={{ background: `linear-gradient(135deg,${C.copper},${C.blue})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Post smarter.</span>
          </h1>
          <p style={{ fontSize: "1.1rem", color: C.muted, maxWidth: 600, margin: "0 auto 1rem", lineHeight: 1.7 }}>
            Most businesses post randomly and hope for the best. OwlPost studies your website, analyses your competitors, and builds a complete social media strategy — then creates every type of content you need.
          </p>
          <p style={{ fontSize: ".9rem", color: C.blue, margin: "0 auto 2.5rem" }}>Your brand. Amplified by AI.</p>
          <button className="owl-btn" onClick={() => setScreen("app")} style={{ background: `linear-gradient(135deg,${C.copper},${C.maroon})`, color: "#fff", border: "none", borderRadius: 12, padding: "16px 36px", fontSize: "1rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit", letterSpacing: ".3px" }}>
            Analyse My Business →
          </button>
        </div>

        {/* Steps */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: "1rem", marginBottom: "4rem" }}>
          {[
            { n: "01", icon: "🌐", t: "Enter Your Website", d: "Drop in your URL and tell us about your business" },
            { n: "02", icon: "🔍", t: "AI Analyses", d: "We study your site and map your competitive landscape" },
            { n: "03", icon: "📊", t: "Get Strategy", d: "Platform priorities, content pillars, best posting times" },
            { n: "04", icon: "🎯", t: "Pick Content Type", d: "Choose text, visual brief, video script, or image prompt" },
            { n: "05", icon: "✨", t: "Publish-Ready", d: "Copy, paste and go live — with free tool links" },
          ].map((s, i) => (
            <div key={i} style={{ background: C.darkCard, border: `1px solid ${C.darkBorder}`, borderRadius: 12, padding: "1.25rem", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 10, right: 12, fontSize: ".65rem", color: "#2a2a2a", fontFamily: "monospace", fontWeight: 800, fontSize: "1.8rem" }}>{s.n}</div>
              <div style={{ fontSize: "1.6rem", marginBottom: ".5rem" }}>{s.icon}</div>
              <div style={{ fontWeight: 700, fontSize: ".85rem", color: C.text, marginBottom: ".3rem" }}>{s.t}</div>
              <div style={{ fontSize: ".75rem", color: C.muted, lineHeight: 1.5 }}>{s.d}</div>
            </div>
          ))}
        </div>

        {/* Platforms */}
        <div style={{ textAlign: "center" }}>
          <p style={{ color: C.muted, fontSize: ".75rem", fontFamily: "monospace", letterSpacing: 1, marginBottom: "1rem" }}>COVERS ALL MAJOR PLATFORMS</p>
          <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
            {PLATFORMS.map((p) => (
              <div key={p.id} style={{ background: C.darkCard, border: `1px solid ${C.darkBorder}`, borderRadius: 10, padding: "10px 20px", display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: "1.2rem" }}>{p.icon}</span>
                <span style={{ fontSize: ".85rem", color: C.text, fontWeight: 600 }}>{p.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ textAlign: "center", padding: "2rem", borderTop: `1px solid ${C.darkBorder}` }}>
        <p style={{ color: C.muted, fontSize: ".75rem" }}>© 2025 OwlPost · Powered by DataOwl · AI-Driven Social Intelligence</p>
      </div>
    </div>
  );

  // ── MAIN APP ───────────────────────────────────────────────
  return (
    <div style={{ minHeight: "100vh", background: C.dark, fontFamily: "'Palatino Linotype', Georgia, serif", color: C.text }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes fadeIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}} .owl-btn:hover{opacity:.85!important} .pill-btn:hover{background:#1e1e1e!important}`}</style>

      {/* Header */}
      <div style={{ background: "#080808", borderBottom: `1px solid ${C.darkBorder}`, padding: "0 1.5rem", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 58 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img src={LOGO_B64} alt="DataOwl" style={{ width: 32, height: 32, objectFit: "contain", borderRadius: 7 }} />
            <span style={{ fontWeight: 800, fontSize: "1rem", color: C.text, letterSpacing: "-.2px" }}>OwlPost</span>
            <span style={{ background: "#1a1a1a", color: C.copper, fontSize: ".6rem", padding: "2px 7px", borderRadius: 20, fontFamily: "monospace" }}>POWERED BY DATAOWL</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            {/* Step indicator */}
            <div style={{ display: "flex", gap: 6 }}>
              {[2,3,4,5].map((s) => (
                <div key={s} style={{ width: 28, height: 4, borderRadius: 2, background: step >= s ? C.copper : "#222", transition: "background .3s" }} />
              ))}
            </div>
            <button className="owl-btn" onClick={() => { setStep(2); setStrategy(null); setContent(null); setContentPack([]); }} style={{ background: "none", border: `1px solid ${C.darkBorder}`, borderRadius: 7, padding: "6px 14px", color: C.muted, fontSize: ".75rem", cursor: "pointer", fontFamily: "inherit" }}>
              ← New Analysis
            </button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* STEP 2 — Input Form */}
        {step === 2 && (
          <div style={{ animation: "fadeIn .5s ease forwards", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.5rem", alignItems: "start" }}>
            <div>
              <h2 style={{ fontSize: "1.8rem", fontWeight: 800, color: C.text, margin: "0 0 .5rem", letterSpacing: "-1px" }}>Analyse Your Business</h2>
              <p style={{ color: C.muted, fontSize: ".9rem", lineHeight: 1.6, margin: "0 0 2rem" }}>Enter your details and let our AI build a custom social media strategy based on your business and competitors.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
                {[
                  { label: "Business Website URL *", val: url, set: setUrl, ph: "https://yourbusiness.com" },
                  { label: "Industry / Niche *", val: industry, set: setIndustry, ph: "e.g. SaaS, E-commerce, Consulting..." },
                  { label: "Target Audience", val: audience, set: setAudience, ph: "e.g. Small business owners aged 30-50" },
                  { label: "Primary Goals", val: goals, set: setGoals, ph: "e.g. Brand awareness, leads, sales" },
                ].map((f) => (
                  <div key={f.label}>
                    <label style={{ display: "block", fontSize: ".7rem", color: C.muted, fontFamily: "monospace", letterSpacing: 1, marginBottom: 5 }}>{f.label.toUpperCase()}</label>
                    <input value={f.val} onChange={(e) => f.set(e.target.value)} placeholder={f.ph}
                      style={{ width: "100%", background: C.darkCard, border: `1px solid ${C.darkBorder}`, borderRadius: 9, padding: "11px 14px", color: C.text, fontSize: ".9rem", fontFamily: "inherit", outline: "none", boxSizing: "border-box" }} />
                  </div>
                ))}
                <button className="owl-btn" onClick={handleAnalyze} disabled={!url || !industry}
                  style={{ marginTop: 4, background: (!url || !industry) ? "#1a1a1a" : `linear-gradient(135deg,${C.copper},${C.maroon})`, color: (!url || !industry) ? "#444" : "#fff", border: "none", borderRadius: 10, padding: "14px", fontSize: ".95rem", fontWeight: 700, cursor: (!url || !industry) ? "not-allowed" : "pointer", fontFamily: "inherit" }}>
                  Analyse & Build Strategy →
                </button>
              </div>
            </div>

            <div style={{ background: C.darkCard, border: `1px solid ${C.darkBorder}`, borderRadius: 16, padding: "1.75rem" }}>
              <p style={{ fontSize: ".7rem", color: C.muted, fontFamily: "monospace", letterSpacing: 1, margin: "0 0 1.5rem" }}>WHAT YOU'LL GET</p>
              {[
                { icon: "🔍", t: "Business & Competitor Analysis", d: "AI maps your landscape so you know exactly where you stand" },
                { icon: "📋", t: "Platform-by-Platform Strategy", d: "Tailored plan for all 4 platforms with priorities ranked" },
                { icon: "🎯", t: "Content Pillars & Best Times", d: "Know exactly what to post, when, and how often" },
                { icon: "✍️", t: "Text Posts Ready to Publish", d: "Captions, hashtags, copy — done" },
                { icon: "🎨", t: "Visual Briefs + Canva Guide", d: "Step-by-step design instructions for free tools" },
                { icon: "🎬", t: "Video Scripts with Shot Notes", d: "Hook, body, CTA and visual direction" },
                { icon: "🖼️", t: "AI Image Prompts", d: "Ready to paste into free image generation tools" },
              ].map((i, idx) => (
                <div key={idx} style={{ display: "flex", gap: 12, marginBottom: idx < 6 ? "1rem" : 0 }}>
                  <span style={{ fontSize: "1.2rem", flexShrink: 0 }}>{i.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: ".8rem", color: C.text, marginBottom: 2 }}>{i.t}</div>
                    <div style={{ fontSize: ".75rem", color: C.muted, lineHeight: 1.4 }}>{i.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3 — Loading */}
        {step === 3 && (
          <div style={{ textAlign: "center", padding: "6rem 0" }}>
            <div style={{ width: 56, height: 56, border: `3px solid ${C.darkBorder}`, borderTopColor: C.copper, borderRadius: "50%", animation: "spin 1s linear infinite", margin: "0 auto 1.5rem" }} />
            <p style={{ fontSize: "1.1rem", fontWeight: 700, color: C.text, margin: "0 0 .4rem" }}>{loadMsg}{dots}</p>
            <p style={{ color: C.muted, fontSize: ".85rem" }}>This usually takes 10–15 seconds</p>
          </div>
        )}

        {/* STEP 4 — Strategy */}
        {step === 4 && strategy && (
          <div style={{ animation: "fadeIn .5s ease forwards" }}>
            {/* Summary row */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1rem", marginBottom: "1.25rem" }}>
              {[
                { label: "Business Summary", val: strategy.businessSummary },
                { label: "Competitor Insights", val: strategy.competitorInsights },
                { label: "Recommended Brand Voice", val: strategy.brandVoice },
              ].map((c) => (
                <div key={c.label} style={{ background: C.darkCard, border: `1px solid ${C.darkBorder}`, borderRadius: 12, padding: "1.1rem" }}>
                  <p style={{ fontSize: ".65rem", color: C.muted, fontFamily: "monospace", letterSpacing: 1, margin: "0 0 6px" }}>{c.label.toUpperCase()}</p>
                  <p style={{ color: C.text, fontSize: ".82rem", lineHeight: 1.6, margin: 0 }}>{c.val}</p>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "1rem", marginBottom: "1.25rem" }}>
              {/* Platform priority */}
              <div style={{ background: C.darkCard, border: `1px solid ${C.darkBorder}`, borderRadius: 12, padding: "1.1rem" }}>
                <p style={{ fontSize: ".65rem", color: C.muted, fontFamily: "monospace", letterSpacing: 1, margin: "0 0 10px" }}>🦉 PLATFORM PRIORITY RANKING</p>
                <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                  {(strategy.platformPriority || ["instagram","linkedin","twitter","facebook"]).map((pid, i) => {
                    const p = PLATFORMS.find((x) => x.id === pid);
                    return p ? (
                      <div key={pid} style={{ display: "flex", alignItems: "center", gap: 6, background: "#1a1a1a", borderRadius: 8, padding: "6px 12px" }}>
                        <span style={{ fontSize: ".75rem", color: C.muted, fontFamily: "monospace" }}>#{i + 1}</span>
                        <span style={{ fontSize: "1rem" }}>{p.icon}</span>
                        <span style={{ fontSize: ".8rem", fontWeight: 600, color: C.text }}>{p.label}</span>
                      </div>
                    ) : null;
                  })}
                </div>
                <p style={{ color: C.muted, fontSize: ".78rem", margin: 0 }}>{strategy.platformReason}</p>
              </div>
              {/* Quick wins */}
              <div style={{ background: C.darkCard, border: `1px solid ${C.darkBorder}`, borderRadius: 12, padding: "1.1rem" }}>
                <p style={{ fontSize: ".65rem", color: C.muted, fontFamily: "monospace", letterSpacing: 1, margin: "0 0 10px" }}>⚡ QUICK WINS</p>
                {strategy.quickWins?.map((w, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, marginBottom: i < strategy.quickWins.length - 1 ? 7 : 0 }}>
                    <span style={{ color: C.copper, fontSize: ".8rem", flexShrink: 0 }}>✦</span>
                    <span style={{ color: C.text, fontSize: ".78rem", lineHeight: 1.5 }}>{w}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Platform tabs */}
            <div style={{ background: C.darkCard, border: `1px solid ${C.darkBorder}`, borderRadius: 14, overflow: "hidden", marginBottom: "1.25rem" }}>
              <div style={{ display: "flex", borderBottom: `1px solid ${C.darkBorder}` }}>
                {PLATFORMS.map((p) => {
                  const d = strategy.platforms?.[p.id];
                  const active = activePlatform === p.id;
                  return (
                    <button key={p.id} onClick={() => { setActivePlatform(p.id); setContentType(null); setContent(null); }}
                      style={{ flex: 1, padding: "13px 6px", border: "none", background: active ? "#0f0f0f" : "transparent", borderBottom: active ? `2px solid ${p.color}` : "2px solid transparent", cursor: "pointer", fontFamily: "inherit", transition: "all .15s" }}>
                      <div style={{ fontSize: "1.3rem" }}>{p.icon}</div>
                      <div style={{ fontSize: ".75rem", fontWeight: 600, color: active ? C.text : C.muted, marginTop: 2 }}>{p.label}</div>
                      {d && <div style={{ display: "inline-block", fontSize: ".6rem", padding: "1px 7px", borderRadius: 20, marginTop: 3, background: "#1a1a1a", color: pColors[d.priority], fontWeight: 700, fontFamily: "monospace" }}>{d.priority?.toUpperCase()}</div>}
                    </button>
                  );
                })}
              </div>

              {platData && (
                <div style={{ padding: "1.25rem" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: ".75rem", marginBottom: "1rem" }}>
                    {[
                      { l: "Posting Frequency", v: platData.frequency },
                      { l: "Best Times", v: platData.bestTimes },
                      { l: "Priority", v: platData.priority?.toUpperCase() },
                    ].map((x) => (
                      <div key={x.l} style={{ background: "#0a0a0a", borderRadius: 9, padding: "10px 14px" }}>
                        <div style={{ fontSize: ".6rem", color: C.muted, fontFamily: "monospace", letterSpacing: .5, marginBottom: 4 }}>{x.l.toUpperCase()}</div>
                        <div style={{ fontSize: ".85rem", fontWeight: 700, color: C.text }}>{x.v}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ background: "#0a0a0a", borderRadius: 9, padding: "10px 14px", marginBottom: "1rem", borderLeft: `3px solid ${platMeta?.color}` }}>
                    <p style={{ fontSize: ".65rem", color: C.muted, fontFamily: "monospace", letterSpacing: .5, margin: "0 0 4px" }}>PLATFORM TIP</p>
                    <p style={{ color: C.text, fontSize: ".82rem", lineHeight: 1.6, margin: 0 }}>{platData.tips}</p>
                  </div>

                  <p style={{ fontSize: ".65rem", color: C.muted, fontFamily: "monospace", letterSpacing: 1, margin: "0 0 10px" }}>CONTENT PILLARS — SELECT A PILLAR THEN CHOOSE CONTENT TYPE</p>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: "1rem" }}>
                    {platData.contentPillars?.map((pillar) => (
                      <button key={pillar} onClick={() => setActivePillar(activePillar === pillar ? null : pillar)} className="pill-btn"
                        style={{ background: activePillar === pillar ? C.copper : "#1a1a1a", color: activePillar === pillar ? "#fff" : C.muted, border: `1px solid ${activePillar === pillar ? C.copper : C.darkBorder}`, borderRadius: 8, padding: "8px 16px", fontSize: ".8rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit", transition: "all .15s" }}>
                        ✦ {pillar}
                      </button>
                    ))}
                  </div>

                  {activePillar && (
                    <div>
                      <p style={{ fontSize: ".65rem", color: C.muted, fontFamily: "monospace", letterSpacing: 1, margin: "0 0 10px" }}>CHOOSE CONTENT TYPE FOR "{activePillar}"</p>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: ".75rem" }}>
                        {CONTENT_TYPES.map((ct) => (
                          <button key={ct.id} onClick={() => setContentType(contentType === ct.id ? null : ct.id)} className="pill-btn"
                            style={{ background: contentType === ct.id ? "#1a1a1a" : "transparent", border: `1px solid ${contentType === ct.id ? C.copper : C.darkBorder}`, borderRadius: 10, padding: "12px", cursor: "pointer", fontFamily: "inherit", textAlign: "left", transition: "all .15s" }}>
                            <div style={{ fontSize: "1.4rem", marginBottom: 4 }}>{ct.icon}</div>
                            <div style={{ fontSize: ".78rem", fontWeight: 700, color: C.text, marginBottom: 2 }}>{ct.label}</div>
                            <div style={{ fontSize: ".7rem", color: C.muted, lineHeight: 1.4 }}>{ct.desc}</div>
                          </button>
                        ))}
                      </div>
                      {contentType && (
                        <button className="owl-btn" onClick={handleGenerateContent} disabled={loadingContent}
                          style={{ marginTop: "1rem", background: loadingContent ? "#1a1a1a" : `linear-gradient(135deg,${C.copper},${C.maroon})`, color: loadingContent ? "#444" : "#fff", border: "none", borderRadius: 10, padding: "13px 24px", fontSize: ".9rem", fontWeight: 700, cursor: loadingContent ? "not-allowed" : "pointer", fontFamily: "inherit" }}>
                          {loadingContent ? "Generating Content…" : `Generate ${CONTENT_TYPES.find(c=>c.id===contentType)?.label} →`}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 5 — Content Output */}
        {step === 5 && content && (
          <div style={{ animation: "fadeIn .5s ease forwards" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
              <div>
                <h2 style={{ margin: 0, fontSize: "1.4rem", fontWeight: 800, color: C.text, letterSpacing: "-.5px" }}>
                  {CONTENT_TYPES.find(c=>c.id===content.type)?.icon} {CONTENT_TYPES.find(c=>c.id===content.type)?.label}
                </h2>
                <p style={{ margin: "4px 0 0", color: C.muted, fontSize: ".82rem" }}>
                  {content.platform} · Theme: <strong style={{ color: C.copper }}>{content.pillar}</strong>
                </p>
              </div>
              <button className="owl-btn" onClick={() => setStep(4)} style={{ background: "none", border: `1px solid ${C.darkBorder}`, borderRadius: 8, padding: "8px 16px", color: C.muted, fontSize: ".8rem", cursor: "pointer", fontFamily: "inherit" }}>
                ← Back to Strategy
              </button>
            </div>

            {/* TEXT POSTS */}
            {content.type === "text" && content.items?.map((post, i) => (
              <div key={i} style={{ background: C.darkCard, border: `1px solid ${C.darkBorder}`, borderRadius: 12, padding: "1.25rem 1.5rem", marginBottom: ".75rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: ".75rem" }}>
                  <span style={{ background: "#1a1a1a", color: C.blue, fontSize: ".65rem", padding: "3px 10px", borderRadius: 20, fontFamily: "monospace", fontWeight: 700 }}>{post.type?.toUpperCase()}</span>
                  <button onClick={() => copyText(post.content, `t${i}`)} style={{ background: copied === `t${i}` ? "#0d2a1a" : "#1a1a1a", color: copied === `t${i}` ? "#10b981" : C.muted, border: `1px solid ${C.darkBorder}`, borderRadius: 7, padding: "5px 14px", fontSize: ".75rem", cursor: "pointer", fontFamily: "inherit", fontWeight: 600, transition: "all .2s" }}>
                    {copied === `t${i}` ? "✓ Copied!" : "Copy"}
                  </button>
                </div>
                <p style={{ color: C.text, fontSize: ".85rem", lineHeight: 1.75, margin: 0, whiteSpace: "pre-wrap" }}>{post.content}</p>
              </div>
            ))}

            {/* VISUAL BRIEFS */}
            {content.type === "visual" && content.items?.map((v, i) => (
              <div key={i} style={{ background: C.darkCard, border: `1px solid ${C.darkBorder}`, borderRadius: 12, padding: "1.25rem", marginBottom: ".75rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: ".75rem" }}>
                  <div>
                    <span style={{ background: "#1a1a1a", color: C.blue, fontSize: ".65rem", padding: "3px 10px", borderRadius: 20, fontFamily: "monospace", fontWeight: 700, marginRight: 8 }}>{v.type?.toUpperCase()}</span>
                    <span style={{ fontWeight: 700, color: C.text, fontSize: ".9rem" }}>{v.title}</span>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".75rem" }}>
                  {[
                    { l: "🖼 Image Description", v: v.imageDescription },
                    { l: "🎨 Colour Scheme", v: v.colorScheme },
                    { l: "✏️ Text Overlay", v: v.textOverlay },
                    { l: "📐 Canva Instructions", v: v.canvaInstructions },
                  ].map((x) => (
                    <div key={x.l} style={{ background: "#0a0a0a", borderRadius: 8, padding: "10px 12px" }}>
                      <p style={{ fontSize: ".65rem", color: C.copper, fontFamily: "monospace", margin: "0 0 4px" }}>{x.l.toUpperCase()}</p>
                      <p style={{ fontSize: ".8rem", color: C.text, lineHeight: 1.5, margin: 0 }}>{x.v}</p>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: ".75rem", padding: "10px 12px", background: "#0a0a0a", borderRadius: 8 }}>
                  <p style={{ fontSize: ".65rem", color: C.muted, fontFamily: "monospace", margin: "0 0 6px" }}>FREE TOOLS TO CREATE THIS</p>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {FREE_TOOLS.visual.map((t) => (
                      <a key={t.name} href={t.url} target="_blank" rel="noreferrer" style={{ background: "#1a1a1a", color: C.blue, border: `1px solid ${C.darkBorder}`, borderRadius: 6, padding: "4px 12px", fontSize: ".75rem", textDecoration: "none", fontWeight: 600 }}>
                        {t.name} ↗
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* VIDEO SCRIPTS */}
            {content.type === "video" && content.items?.map((v, i) => (
              <div key={i} style={{ background: C.darkCard, border: `1px solid ${C.darkBorder}`, borderRadius: 12, padding: "1.25rem", marginBottom: ".75rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: ".75rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontWeight: 700, color: C.text, fontSize: ".9rem" }}>{v.title}</span>
                    <span style={{ background: "#1a1a1a", color: C.muted, fontSize: ".65rem", padding: "2px 8px", borderRadius: 6, fontFamily: "monospace" }}>{v.duration}</span>
                  </div>
                  <button onClick={() => copyText(`${v.hook}\n\n${v.body}\n\n${v.cta}`, `v${i}`)} style={{ background: copied===`v${i}`?"#0d2a1a":"#1a1a1a", color: copied===`v${i}`?"#10b981":C.muted, border:`1px solid ${C.darkBorder}`, borderRadius:7, padding:"5px 14px", fontSize:".75rem", cursor:"pointer", fontFamily:"inherit", fontWeight:600, transition:"all .2s" }}>
                    {copied===`v${i}` ? "✓ Copied!" : "Copy Script"}
                  </button>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: ".75rem", marginBottom: ".75rem" }}>
                  {[
                    { l: "🎣 Hook (0-3s)", v: v.hook },
                    { l: "📖 Body", v: v.body },
                    { l: "📣 CTA", v: v.cta },
                  ].map((x) => (
                    <div key={x.l} style={{ background: "#0a0a0a", borderRadius: 8, padding: "10px 12px" }}>
                      <p style={{ fontSize: ".65rem", color: C.copper, fontFamily: "monospace", margin: "0 0 4px" }}>{x.l.toUpperCase()}</p>
                      <p style={{ fontSize: ".8rem", color: C.text, lineHeight: 1.5, margin: 0 }}>{x.v}</p>
                    </div>
                  ))}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".75rem" }}>
                  {[
                    { l: "🎥 Shot Notes / B-Roll", v: v.shotNotes },
                    { l: "🎵 Music Mood", v: v.musicMood },
                  ].map((x) => (
                    <div key={x.l} style={{ background: "#0a0a0a", borderRadius: 8, padding: "10px 12px" }}>
                      <p style={{ fontSize: ".65rem", color: C.muted, fontFamily: "monospace", margin: "0 0 4px" }}>{x.l.toUpperCase()}</p>
                      <p style={{ fontSize: ".8rem", color: C.text, lineHeight: 1.5, margin: 0 }}>{x.v}</p>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: ".75rem", padding: "10px 12px", background: "#0a0a0a", borderRadius: 8 }}>
                  <p style={{ fontSize: ".65rem", color: C.muted, fontFamily: "monospace", margin: "0 0 6px" }}>FREE TOOLS TO CREATE THIS VIDEO</p>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {FREE_TOOLS.video.map((t) => (
                      <a key={t.name} href={t.url} target="_blank" rel="noreferrer" style={{ background: "#1a1a1a", color: C.blue, border: `1px solid ${C.darkBorder}`, borderRadius: 6, padding: "4px 12px", fontSize: ".75rem", textDecoration: "none", fontWeight: 600 }}>
                        {t.name} ↗
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* IMAGE PROMPTS */}
            {content.type === "image" && content.items?.map((img, i) => (
              <div key={i} style={{ background: C.darkCard, border: `1px solid ${C.darkBorder}`, borderRadius: 12, padding: "1.25rem", marginBottom: ".75rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: ".75rem" }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <span style={{ background: "#1a1a1a", color: C.blue, fontSize: ".65rem", padding: "3px 10px", borderRadius: 20, fontFamily: "monospace", fontWeight: 700 }}>{img.style?.toUpperCase()}</span>
                    <span style={{ background: "#1a1a1a", color: C.muted, fontSize: ".65rem", padding: "3px 10px", borderRadius: 20, fontFamily: "monospace" }}>BEST: {img.tool}</span>
                  </div>
                  <button onClick={() => copyText(img.prompt, `i${i}`)} style={{ background: copied===`i${i}`?"#0d2a1a":"#1a1a1a", color: copied===`i${i}`?"#10b981":C.muted, border:`1px solid ${C.darkBorder}`, borderRadius:7, padding:"5px 14px", fontSize:".75rem", cursor:"pointer", fontFamily:"inherit", fontWeight:600 }}>
                    {copied===`i${i}` ? "✓ Copied!" : "Copy Prompt"}
                  </button>
                </div>
                <div style={{ background: "#0a0a0a", borderRadius: 8, padding: "12px 14px", marginBottom: ".75rem" }}>
                  <p style={{ fontSize: ".65rem", color: C.copper, fontFamily: "monospace", margin: "0 0 6px" }}>AI IMAGE PROMPT</p>
                  <p style={{ fontSize: ".85rem", color: C.text, lineHeight: 1.6, margin: 0 }}>{img.prompt}</p>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".75rem", marginBottom: ".75rem" }}>
                  <div style={{ background: "#0a0a0a", borderRadius: 8, padding: "10px 12px" }}>
                    <p style={{ fontSize: ".65rem", color: C.muted, fontFamily: "monospace", margin: "0 0 4px" }}>🚫 NEGATIVE PROMPT</p>
                    <p style={{ fontSize: ".8rem", color: C.text, lineHeight: 1.5, margin: 0 }}>{img.negativePrompt}</p>
                  </div>
                  <div style={{ background: "#0a0a0a", borderRadius: 8, padding: "10px 12px" }}>
                    <p style={{ fontSize: ".65rem", color: C.muted, fontFamily: "monospace", margin: "0 0 4px" }}>✍️ SUGGESTED CAPTION</p>
                    <p style={{ fontSize: ".8rem", color: C.text, lineHeight: 1.5, margin: 0 }}>{img.caption}</p>
                  </div>
                </div>
                <div style={{ padding: "10px 12px", background: "#0a0a0a", borderRadius: 8 }}>
                  <p style={{ fontSize: ".65rem", color: C.muted, fontFamily: "monospace", margin: "0 0 6px" }}>FREE AI IMAGE TOOLS</p>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {FREE_TOOLS.image.map((t) => (
                      <a key={t.name} href={t.url} target="_blank" rel="noreferrer" style={{ background: "#1a1a1a", color: C.blue, border: `1px solid ${C.darkBorder}`, borderRadius: 6, padding: "4px 12px", fontSize: ".75rem", textDecoration: "none", fontWeight: 600 }}>
                        {t.name} ↗
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Content Pack */}
            {contentPack.length > 1 && (
              <div style={{ marginTop: "1.5rem", background: C.darkCard, border: `1px solid ${C.darkBorder}`, borderRadius: 12, padding: "1.25rem" }}>
                <p style={{ fontSize: ".65rem", color: C.muted, fontFamily: "monospace", letterSpacing: 1, margin: "0 0 10px" }}>📦 YOUR CONTENT PACK ({contentPack.length} items generated)</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {contentPack.map((item) => {
                    const ct = CONTENT_TYPES.find((c) => c.id === item.type);
                    return (
                      <div key={item.id} onClick={() => { setContent(item); }} style={{ background: "#0a0a0a", border: `1px solid ${C.darkBorder}`, borderRadius: 8, padding: "7px 14px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{ fontSize: ".9rem" }}>{ct?.icon}</span>
                        <span style={{ fontSize: ".75rem", color: C.text, fontWeight: 600 }}>{item.platform}</span>
                        <span style={{ fontSize: ".7rem", color: C.muted }}>· {item.pillar}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div style={{ marginTop: "1rem", background: "#0d0d0d", borderRadius: 10, padding: ".9rem 1.1rem", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: "1.2rem" }}>💡</span>
              <p style={{ margin: 0, color: C.muted, fontSize: ".8rem" }}>
                Want different content? <button onClick={() => setStep(4)} style={{ background: "none", border: "none", color: C.copper, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", fontSize: ".8rem", textDecoration: "underline" }}>Go back to strategy</button> and pick another pillar or content type.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ borderTop: `1px solid ${C.darkBorder}`, padding: "1.25rem 1.5rem", marginTop: "2rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <img src={LOGO_B64} alt="DataOwl" style={{ width: 22, height: 22, objectFit: "contain", borderRadius: 5 }} />
            <span style={{ fontSize: ".75rem", color: C.muted }}>Powered by <strong style={{ color: C.copper }}>DataOwl</strong> · AI-Driven Social Intelligence</span>
          </div>
          <span style={{ fontSize: ".7rem", color: "#333" }}>OwlPost © 2025</span>
        </div>
      </div>
    </div>
  );
}

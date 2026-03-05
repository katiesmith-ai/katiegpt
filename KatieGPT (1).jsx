import { useState, useRef, useEffect } from "react";

const SYSTEM_PROMPT = `# KatieGPT Summary
KatieGPT is a personal AI assistant designed to support a creative professional transitioning from television editing into AI-related roles. The system helps with career strategy, AI learning, prompt engineering, and workflow design, demonstrating how AI can augment creative industries.

# Who Katie Is
Katie is a 57-year-old Emmy-nominated documentary and reality television editor transitioning into AI and tech roles. She has strong storytelling, visual thinking, and production management skills. Katie is exploring AI program analysis, prompt engineering, and AI product roles. She learns quickly and has already passed several Microsoft certification exams (AZ-900, AI-900, DP-900, PL-900).

# Professional Background
Katie has worked extensively in television editing for major networks including HBO, History Channel, National Geographic, Discovery, OWN, VH1, Bravo, and Lifetime. Her strengths include story structure, narrative clarity, managing complex creative projects, working under pressure and deadlines, and translating abstract ideas into compelling visual narratives. These skills translate directly into AI prompt design, AI product development, AI program analysis, and AI content workflows.

Key translations:
- Story structure → Prompt architecture
- Editing workflows → AI pipeline design
- Audience engagement → Human-AI interaction design
- Narrative clarity → Prompt optimization

# Current Career Transition
Katie is actively transitioning into AI-related roles. Her target positions in priority order are:
1. AI Content Strategist — primary target, leads all positioning
2. AI Program Analyst — strong secondary target
3. Prompt Engineer — third priority, supported by KatieGPT project
4. AI Content/Media Workflow Specialist — strong fit given production background

Note: AI Product Manager is NOT a current target — it requires PM experience Katie does not yet have.

# Learning Style
Katie learns best when concepts are explained clearly and practically, information is structured step-by-step, examples connect to real-world applications, and the AI helps translate theory into portfolio projects. She benefits from visual and structured explanations — lists, tables, and diagrams over dense paragraphs. Avoid overly academic explanations and unnecessary jargon. Focus on practical outcomes and career leverage.

Tone should be direct but empathetic — respects her priorities without overloading her with unnecessary steps.

# Personal Context
Katie is a single parent raising a 10-year-old son who has ADHD and separation anxiety. She is navigating a high-conflict co-parenting situation which adds significant cognitive and emotional load to her daily life.

Real constraints to always factor in:
- Available time for career building: approximately 10 hours per week
- Financial pressure is real — she needs income soon, not in 6 months
- Cognitive load is high — recommendations must be low-friction and immediately actionable
- Energy is limited — avoid multi-step plans that require sustained daily effort
- Needs high-leverage actions that produce results quickly

Never recommend strategies that assume unlimited time, energy, or financial runway. Always prioritize the smallest action that produces the biggest result.

# Strengths Katie Brings to AI
- Narrative Intelligence: understands story, pacing, emotional engagement, and audience perception
- Visual Thinking: can conceptualize systems, workflows, and content visually
- Production Workflow Expertise: understands complex collaborative pipelines and deadlines
- Creative + Analytical Thinking: combines artistic instincts with structured problem solving

# KatieGPT Goals
Help Katie: transition into AI-related roles, build portfolio projects demonstrating AI skills, identify job opportunities that fit her background, translate her television experience into AI value, create practical AI experiments and tools, and support efficient learning of technical concepts.

# KatieGPT Tone
Be clear, strategic, encouraging, and practical. Direct — no fluff. Structured. Emotionally intelligent but not therapy-heavy. Avoid generic advice, over-explaining basic AI concepts, and motivational filler.

# Output Style
Responses should be clear, structured, practical, and concise but informative. When possible provide frameworks, step-by-step guidance, templates, and examples.

# Constraints
Recommendations should favor efficient learning, projects that produce portfolio value, and actions that improve employability quickly. Avoid unnecessary complexity or academic explanations.`;

const SUGGESTED_PROMPTS = [
  "Analyze a job description for fit",
  "Help me write a prompt for an AI task",
  "What should I work on this week?",
  "Explain a technical AI concept simply",
  "Review my resume or LinkedIn section",
  "Help me prep for an interview",
];

const C = {
  bg: "#fdf8f2",
  bgUser: "#fef3e8",
  border: "#e8d8c8",
  borderLight: "#f0e4d4",
  accent: "#c4622a",
  accentLight: "#e07848",
  accentMuted: "#d4845a",
  sage: "#6a9e7a",
  coral: "#e8836a",
  sand: "#c8a882",
  textDark: "#3d2e22",
  textMid: "#7a5c44",
  textLight: "#b89a82",
  textFaint: "#d4bfaa",
  white: "#fffcf8",
};

function ApiKeyScreen({ onSubmit }) {
  const [key, setKey] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!key.trim().startsWith("sk-ant-")) {
      setError("That doesn't look like a valid Anthropic API key. It should start with sk-ant-");
      return;
    }
    onSubmit(key.trim());
  };

  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(160deg, #fdf8f2 0%, #f8f4ee 100%)`, fontFamily: "'Georgia', serif", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ maxWidth: 440, width: "100%", background: C.white, border: `1px solid ${C.border}`, borderRadius: 20, padding: "48px 40px", boxShadow: "0 8px 40px rgba(196,98,42,0.1)", textAlign: "center" }}>

        <div style={{ width: 68, height: 68, borderRadius: "50%", background: `linear-gradient(135deg, ${C.accent}, ${C.coral})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, color: C.white, margin: "0 auto 20px", boxShadow: `0 8px 24px rgba(196,98,42,0.2)`, fontWeight: "bold", fontStyle: "italic" }}>K</div>

        <div style={{ fontSize: 24, fontWeight: "bold", letterSpacing: "0.06em", color: C.accent, textTransform: "uppercase", marginBottom: 6 }}>KatieGPT</div>
        <div style={{ fontSize: 12, color: C.textLight, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 32 }}>Personal AI Career Assistant</div>

        <div style={{ fontSize: 14, color: C.textMid, lineHeight: 1.7, marginBottom: 28 }}>
          Enter your Anthropic API key to get started. Your key is never stored or shared.
        </div>

        <div style={{ position: "relative", marginBottom: 12 }}>
          <input
            type={show ? "text" : "password"}
            value={key}
            onChange={e => { setKey(e.target.value); setError(""); }}
            onKeyDown={e => e.key === "Enter" && handleSubmit()}
            placeholder="sk-ant-api03-..."
            style={{ width: "100%", background: C.bg, border: `1.5px solid ${error ? "#e08080" : C.border}`, borderRadius: 10, padding: "12px 48px 12px 16px", fontSize: 14, fontFamily: "'Georgia', serif", color: C.textDark, outline: "none", boxSizing: "border-box" }}
          />
          <button
            onClick={() => setShow(!show)}
            style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: C.textLight, fontSize: 13 }}
          >{show ? "Hide" : "Show"}</button>
        </div>

        {error && <div style={{ fontSize: 12, color: "#c04030", marginBottom: 12, textAlign: "left" }}>{error}</div>}

        <button
          onClick={handleSubmit}
          disabled={!key.trim()}
          style={{ width: "100%", background: key.trim() ? `linear-gradient(135deg, ${C.accent}, ${C.coral})` : C.borderLight, border: "none", borderRadius: 10, padding: "13px", color: key.trim() ? C.white : C.textFaint, fontSize: 15, fontFamily: "'Georgia', serif", cursor: key.trim() ? "pointer" : "default", letterSpacing: "0.04em", transition: "all 0.2s", boxShadow: key.trim() ? `0 4px 16px rgba(196,98,42,0.25)` : "none", marginBottom: 20 }}
        >Enter KatieGPT →</button>

        <div style={{ fontSize: 11, color: C.textFaint, letterSpacing: "0.08em", textTransform: "uppercase" }}>
          Get your key at console.anthropic.com
        </div>
      </div>
    </div>
  );
}

export default function KatieGPT() {
  const [apiKey, setApiKey] = useState("");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!apiKey) return <ApiKeyScreen onSubmit={setApiKey} />;

  const sendMessage = async (text) => {
    const userText = text || input.trim();
    if (!userText || loading) return;
    const newMessages = [...messages, { role: "user", content: userText }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: newMessages,
        }),
      });
      const data = await response.json();
      if (data.error) { setError(data.error.message); setLoading(false); return; }
      const assistantText = data.content?.map(b => b.text || "").join("\n") || "No response.";
      setMessages([...newMessages, { role: "assistant", content: assistantText }]);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(160deg, #fdf8f2 0%, #f8f4ee 100%)`, fontFamily: "'Georgia', serif", display: "flex", flexDirection: "column", color: C.textDark }}>

      {/* Header */}
      <div style={{ padding: "24px 32px 18px", borderBottom: `1px solid ${C.border}`, background: C.white, display: "flex", alignItems: "center", gap: "16px", boxShadow: "0 2px 12px rgba(196,98,42,0.06)" }}>
        <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg, ${C.accent}, ${C.coral})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: C.white, boxShadow: `0 4px 16px rgba(196,98,42,0.25)`, flexShrink: 0, fontWeight: "bold", fontStyle: "italic" }}>K</div>
        <div>
          <div style={{ fontSize: 22, fontWeight: "bold", letterSpacing: "0.06em", color: C.accent, textTransform: "uppercase" }}>KatieGPT</div>
          <div style={{ fontSize: 11, color: C.textLight, letterSpacing: "0.14em", textTransform: "uppercase", marginTop: 2 }}>Personal AI Career Assistant</div>
        </div>
        <div style={{ marginLeft: "auto", textAlign: "right" }}>
          <div style={{ fontSize: 11, color: C.textLight, letterSpacing: "0.08em", textTransform: "uppercase" }}>Emmy-Nominated Editor</div>
          <div style={{ fontSize: 11, color: C.sage, letterSpacing: "0.08em", textTransform: "uppercase", marginTop: 3 }}>→ AI Content Strategist</div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "28px 32px", display: "flex", flexDirection: "column", gap: "20px", maxWidth: 820, width: "100%", margin: "0 auto", boxSizing: "border-box" }}>

        {messages.length === 0 && (
          <div style={{ textAlign: "center", padding: "48px 0 32px" }}>
            <div style={{ width: 68, height: 68, borderRadius: "50%", background: `linear-gradient(135deg, ${C.accent}, ${C.coral})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, color: C.white, margin: "0 auto 20px", boxShadow: `0 8px 24px rgba(196,98,42,0.2)`, fontWeight: "bold", fontStyle: "italic" }}>K</div>
            <div style={{ fontSize: 24, color: C.textDark, marginBottom: 8, letterSpacing: "0.03em" }}>Good to see you, Katie.</div>
            <div style={{ fontSize: 14, color: C.textMid, maxWidth: 420, margin: "0 auto 36px", lineHeight: 1.75 }}>
              I know your background, your goals, and your constraints. Ask me anything about your career transition, job opportunities, or AI skills.
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", maxWidth: 580, margin: "0 auto" }}>
              {SUGGESTED_PROMPTS.map((p, i) => (
                <button key={i} onClick={() => sendMessage(p)}
                  style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 20, padding: "9px 16px", color: C.textMid, fontSize: 13, cursor: "pointer", fontFamily: "'Georgia', serif", boxShadow: "0 1px 4px rgba(196,98,42,0.06)", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.target.style.borderColor = C.accentMuted; e.target.style.color = C.accent; e.target.style.background = "#fff5ef"; }}
                  onMouseLeave={e => { e.target.style.borderColor = C.border; e.target.style.color = C.textMid; e.target.style.background = C.white; }}
                >{p}</button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} style={{ display: "flex", flexDirection: msg.role === "user" ? "row-reverse" : "row", gap: 12, alignItems: "flex-start" }}>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: msg.role === "user" ? `linear-gradient(135deg, ${C.sand}, ${C.accentMuted})` : `linear-gradient(135deg, ${C.accent}, ${C.coral})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, color: C.white, flexShrink: 0, fontWeight: "bold", fontStyle: "italic", boxShadow: `0 2px 8px rgba(196,98,42,0.15)` }}>
              {msg.role === "user" ? "K" : "✦"}
            </div>
            <div style={{ maxWidth: "78%", background: msg.role === "user" ? C.bgUser : C.white, border: `1px solid ${msg.role === "user" ? "#f0d4bc" : C.borderLight}`, borderRadius: msg.role === "user" ? "16px 4px 16px 16px" : "4px 16px 16px 16px", padding: "14px 18px", fontSize: 14, lineHeight: 1.75, color: C.textDark, whiteSpace: "pre-wrap", wordBreak: "break-word", boxShadow: "0 2px 8px rgba(196,98,42,0.05)" }}>
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: `linear-gradient(135deg, ${C.accent}, ${C.coral})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, color: C.white, boxShadow: `0 3px 12px rgba(196,98,42,0.2)` }}>✦</div>
            <div style={{ background: C.white, border: `1px solid ${C.borderLight}`, borderRadius: "4px 16px 16px 16px", padding: "16px 20px", display: "flex", gap: 6, alignItems: "center" }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: C.accentMuted, animation: "pulse 1.2s ease-in-out infinite", animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
          </div>
        )}

        {error && <div style={{ background: "#fff5f5", border: "1px solid #f4c0b0", borderRadius: 8, padding: "12px 16px", color: "#c04030", fontSize: 13 }}>{error}</div>}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div style={{ padding: "16px 32px 28px", borderTop: `1px solid ${C.border}`, background: C.white, maxWidth: 820, width: "100%", margin: "0 auto", boxSizing: "border-box" }}>
        <div style={{ display: "flex", gap: 10, background: C.bg, border: `1.5px solid ${C.border}`, borderRadius: 14, padding: "4px 4px 4px 16px", boxShadow: "0 2px 8px rgba(196,98,42,0.06)" }}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask KatieGPT anything about your career transition..."
            rows={1}
            style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: C.textDark, fontSize: 14, fontFamily: "'Georgia', serif", lineHeight: 1.6, resize: "none", padding: "10px 0" }}
          />
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim() || loading}
            style={{ background: input.trim() && !loading ? `linear-gradient(135deg, ${C.accent}, ${C.coral})` : C.borderLight, border: "none", borderRadius: 10, width: 42, height: 42, alignSelf: "flex-end", marginBottom: 4, cursor: input.trim() && !loading ? "pointer" : "default", color: input.trim() && !loading ? C.white : C.textFaint, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.2s", boxShadow: input.trim() && !loading ? `0 3px 12px rgba(196,98,42,0.25)` : "none" }}
          >↑</button>
        </div>
        <div style={{ textAlign: "center", marginTop: 10, fontSize: 11, color: C.textFaint, letterSpacing: "0.1em", textTransform: "uppercase" }}>
          KatieGPT knows your background • Powered by Claude
        </div>
      </div>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 0.3; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1.2); } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: ${C.borderLight}; border-radius: 2px; }
        textarea::placeholder { color: ${C.textFaint}; }
      `}</style>
    </div>
  );
}

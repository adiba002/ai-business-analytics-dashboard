"use client";

import { useState } from "react";
import { Sparkles, Send, Bot, User, LoaderCircle, Lightbulb, TrendingUp, Users } from "lucide-react";
import { monthlyData, customers, formatCurrency } from "@/lib/data";

type Message = { role: "user" | "assistant"; content: string };

const suggestions = [
  "Summarise this year's revenue performance.",
  "Which month had the highest revenue?",
  "What can I do to improve customer retention?"
];

export default function AssistantPage() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    const next = [...messages, { role: "user" as const, content: trimmed }];
    setMessages(next); setQuestion(""); setLoading(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed, history: next.slice(-8), businessData: { monthlyRevenue: monthlyData, customerCount: customers.length, sampleCustomers: customers.slice(0, 5) } })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "The assistant could not respond.");
      setMessages([...next, { role: "assistant", content: data.answer }]);
    } catch (err) {
      setMessages([...next, { role: "assistant", content: err instanceof Error ? err.message : "Something went wrong. Please try again." }]);
    } finally { setLoading(false); }
  };
  return <div className="page assistant-page">
    <div className="page-heading"><div><div className="eyebrow">YOUR BUSINESS COPILOT</div><h1>AI Assistant</h1><p>Ask questions and explore insights from your business data.</p></div><span className="ai-available"><i/> AI assistant</span></div>
    <div className="assistant-layout">
      <section className="panel chat-panel">
        <div className="chat-top"><div className="chat-bot-icon"><Sparkles size={18}/></div><div><strong>Pulse AI</strong><small>Business insights assistant</small></div><span className="online-label"><i/> Ready</span></div>
        <div className="chat-messages">
          {messages.length===0 ? <div className="chat-welcome"><div className="welcome-orb"><Sparkles size={27}/></div><h2>What would you like to understand?</h2><p>Ask me about revenue, orders, customer trends or ideas to grow your business.</p><div className="suggestion-list">{suggestions.map(s=><button key={s} onClick={()=>send(s)}>{s}<span>↗</span></button>)}</div></div> :
            messages.map((m,i)=><div className={`message-row ${m.role}`} key={i}><div className="message-avatar">{m.role==="assistant"?<Bot size={17}/>:<User size={16}/>}</div><div className="message-bubble"><span>{m.role==="assistant"?"Pulse AI":"You"}</span><p>{m.content}</p></div></div>)}
          {loading && <div className="message-row assistant"><div className="message-avatar"><Bot size={17}/></div><div className="message-bubble"><span>Pulse AI</span><p className="thinking"><LoaderCircle size={15}/> Thinking...</p></div></div>}
        </div>
        <form className="chat-composer" onSubmit={e=>{e.preventDefault();send(question);}}>
          <input value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Ask about your business data..." aria-label="Ask the AI assistant" disabled={loading}/>
          <button className="send-button" type="submit" disabled={!question.trim()||loading} aria-label="Send message"><Send size={17}/></button>
        </form>
        <p className="chat-disclaimer">AI responses can be inaccurate. Verify important business decisions independently.</p>
      </section>
      <aside className="assistant-side">
        <section className="panel context-card"><div className="side-card-title"><Lightbulb size={17}/><strong>Available context</strong></div><p>The assistant receives the sample business figures shown below with each question.</p><div className="context-stat"><TrendingUp size={17}/><div><strong>{formatCurrency(monthlyData.reduce((a,m)=>a+m.revenue,0))}</strong><small>Sample annual revenue</small></div></div><div className="context-stat"><Users size={17}/><div><strong>2,486</strong><small>Dashboard customer metric</small></div></div><div className="context-stat"><Sparkles size={17}/><div><strong>12 months</strong><small>Monthly revenue records</small></div></div></section>
        <div className="privacy-note"><strong>Privacy & security</strong><p>Your API key is stored on the server in an environment variable. Do not enter passwords, payment details or other sensitive personal information into the chat.</p></div>
      </aside>
    </div>
  </div>;
}

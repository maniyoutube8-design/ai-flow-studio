import React, { useState } from 'react';
import { Film, WandSparkles, Image, AudioLines, Clapperboard, Settings, Plus, Sparkles, Download, Clock3 } from 'lucide-react';

const styles = ['3D Anime', 'Dramatic Cinematic', 'Realistic Movie', '3D Animation', '2D Anime', '2D Cartoon'];

export default function App() {
  const [style, setStyle] = useState('3D Anime');
  const [language, setLanguage] = useState('Hindi + Urdu + English');
  const [script, setScript] = useState('');
  const [duration, setDuration] = useState('1–3 minutes');
  const [notice, setNotice] = useState('');

async function createProject() {
  if (!script.trim()) {
    setNotice('Please paste your story script first.');
    return;
  }

  setNotice('Connecting to AI Flow Studio...');

  try {
    const response = await fetch('/.netlify/functions/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        script,
        style,
        language,
        duration
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Connection failed');
    }

    setNotice(data.message);
  } catch (error) {
    setNotice(error.message);
  }
}
  
  
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-icon"><Film size={21}/></div><div><b>AI FLOW</b><small>STUDIO</small></div></div>
      <div className="nav-label">WORKSPACE</div>
      <button className="nav active"><Clapperboard size={18}/> Create video</button>
      <button className="nav"><Image size={18}/> My projects</button>
      <button className="nav"><AudioLines size={18}/> Audio studio</button>
      <div className="side-bottom"><button className="nav"><Settings size={18}/> Settings</button><p>Studio workspace<br/><span>Starter edition</span></p></div>
    </aside>

    <main className="main">
      <header className="topbar"><div><span className="eyebrow">AI FILMMAKING WORKSPACE</span><h1>Create your story</h1></div><div className="status"><span className="dot"/> Ready to create</div></header>

      <section className="welcome">
        <div><span className="pill"><Sparkles size={13}/> SCRIPT TO VIDEO</span><h2>Your story.<br/><em>On the big screen.</em></h2><p>Turn a written script into a scene-by-scene video project with voice, music and cinematic visuals.</p></div>
        <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-film"><Film size={54}/><span>STORY<br/>ENGINE</span></div><Sparkles className="spark s1"/><Sparkles className="spark s2"/></div>
      </section>

      <div className="section-head"><div><span className="eyebrow">01 / YOUR INPUT</span><h3>Start with a script</h3></div><span className="muted">The script is your starting point</span></div>
      <section className="panel">
        <label htmlFor="script">STORY SCRIPT</label>
        <textarea id="script" value={script} onChange={e=>setScript(e.target.value)} placeholder="Paste your story or dialogue here...&#10;&#10;Example: A young photographer discovers a mysterious old camera..."/>
        <div className="field-row">
          <div className="field"><label htmlFor="language">VOICE LANGUAGE</label><select id="language" value={language} onChange={e=>setLanguage(e.target.value)}><option>Hindi + Urdu + English</option><option>Urdu</option><option>Hindi</option><option>English</option></select></div>
          <div className="field"><label htmlFor="duration">VIDEO DURATION</label><select id="duration" value={duration} onChange={e=>setDuration(e.target.value)}><option>1–3 minutes</option><option>30–60 seconds</option><option>5–10 minutes</option><option>Custom duration</option></select></div>
        </div>
      </section>

      <div className="section-head"><div><span className="eyebrow">02 / VISUAL DIRECTION</span><h3>Choose your style</h3></div><span className="muted">6 styles available</span></div>
      <section className="style-grid">
        {styles.map((s,i)=><button key={s} onClick={()=>setStyle(s)} className={`style-card ${style===s?'selected':''}`}><div className={`style-art art-${i+1}`}><span>{String(i+1).padStart(2,'0')}</span><div className="art-orb"/></div><div className="style-name">{s}</div><div className="style-check">{style===s?'SELECTED':'SELECT STYLE'}</div></button>)}
      </section>

      <section className="audio-strip"><div className="audio-icon"><AudioLines/></div><div><b>Automatic audio plan</b><p>Voice narration · Character dialogue · Background music · Sound effects</p></div><span className="coming">PROVIDER SETUP NEXT</span></section>
      <button className="create-btn" onClick={createProject}><WandSparkles size={19}/> Create video project <span>→</span></button>
      {notice && <div className="notice">{notice}</div>}
      <p className="footnote"><Clock3 size={13}/> This starter includes the interface only. Real AI video, voice and music generation require connected provider APIs and may have free-tier limits.</p>
      <footer>AI FLOW STUDIO <span>·</span> BUILT FOR STORYTELLERS</footer>
    </main>
  </div>;
}

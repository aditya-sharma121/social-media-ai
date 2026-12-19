import { useEffect, useMemo, useState } from 'react';
import { Sparkles, Copy, Download, WandSparkles, CalendarDays, Hash, Instagram, Facebook, Linkedin, MessageCircle, Smartphone, Trash2, CheckCircle2, Circle, FileText } from 'lucide-react';

const examples = {
  Fashion: { hook: 'Your next favourite look is here ✨', benefits: 'Fresh styles, comfortable fits and looks made for every day.', tags: '#FashionIndia #StyleInspo #NewCollection #ShopLocal #EverydayStyle' },
  Restaurant: { hook: 'Good food. Great mood. ❤️', benefits: 'Freshly prepared favourites, warm service and flavours worth sharing.', tags: '#FoodieIndia #GoodFood #FoodLovers #LocalEats #TasteOfIndia' },
  Education: { hook: 'Small steps today. Big achievements tomorrow. 📚', benefits: 'Learn with clear guidance, practical examples and a supportive environment.', tags: '#LearnEveryDay #StudentLife #EducationIndia #StudySmart #SkillUp' },
  Beauty: { hook: 'A little care goes a long way ✨', benefits: 'Make time for yourself with thoughtful care and a relaxing experience.', tags: '#BeautyCare #SelfCare #SalonIndia #FeelGood #LocalBusiness' },
  Other: { hook: 'Something good is happening — come take a look! 🌟', benefits: 'Quality, care and service you can count on.', tags: '#SupportLocal #IndiaBusiness #SmallBusiness #MadeForYou #DiscoverMore' }
};
const starterIdeas = [
  'Introduce your business and the story behind it',
  'Share one useful tip your audience can try today',
  'Showcase a popular product or service',
  'Answer a frequently asked customer question',
  'Share a customer review or kind feedback',
  'Post a behind-the-scenes moment',
  'Announce an offer or invite people to visit'
];
const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const readStore = (key, fallback) => {
  try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; }
  catch { return fallback; }
};

export default function App() {
  const [business, setBusiness] = useState('');
  const [category, setCategory] = useState('Fashion');
  const [product, setProduct] = useState('');
  const [audience, setAudience] = useState('');
  const [platform, setPlatform] = useState('Instagram');
  const [language, setLanguage] = useState('Hinglish');
  const [tone, setTone] = useState('Friendly');
  const [offer, setOffer] = useState('');
  const [caption, setCaption] = useState('');
  const [draftTitle, setDraftTitle] = useState('');
  const [saved, setSaved] = useState(() => readStore('smai-drafts', []));
  const [planner, setPlanner] = useState(() => readStore('smai-planner', starterIdeas.map((idea, i) => ({ id: i + 1, day: dayNames[i], idea, done: false }))));
  const [notice, setNotice] = useState('');
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const handler = event => { event.preventDefault(); setInstallPrompt(event); };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  useEffect(() => { try { localStorage.setItem('smai-drafts', JSON.stringify(saved)); } catch { setNotice('Browser storage is full. Remove old drafts to save more.'); } }, [saved]);
  useEffect(() => { try { localStorage.setItem('smai-planner', JSON.stringify(planner)); } catch { setNotice('Could not save the planner on this device.'); } }, [planner]);

  const generated = useMemo(() => {
    const base = examples[category];
    const name = business.trim() || 'Our business';
    const item = product.trim() || 'our latest collection';
    const target = audience.trim();
    const offerText = offer.trim();
    const englishTone = tone === 'Professional' ? 'Discover a thoughtful choice, made with quality and care.' : tone === 'Energetic' ? 'Ready to try something amazing? Let’s go! 🚀' : base.benefits;
    const hindiTone = tone === 'Professional' ? 'Behtar quality aur bharosemand service ke saath.' : tone === 'Energetic' ? 'Toh der kis baat ki? Aaj hi try karein! 🚀' : 'Aapki zarooraton ko dhyan mein rakhkar, quality aur care ke saath.';
    const hook = language === 'English' ? base.hook : language === 'Hindi' ? 'Aapke liye kuch khaas! ✨' : base.hook;
    const targetLine = target ? (language === 'English' ? `Made especially with ${target} in mind. ` : language === 'Hindi' ? `${target} ko dhyan mein rakhkar taiyaar kiya gaya. ` : `${target} ke liye khaas. `) : '';
    const action = platform === 'LinkedIn' ? (language === 'English' ? 'Connect with us to know more.' : 'Jyada jaankari ke liye humse judein.') : platform === 'WhatsApp' ? (language === 'English' ? 'Message us on WhatsApp!' : 'WhatsApp par message karein!') : (language === 'English' ? 'Send us a message to know more!' : 'Jyada jaankari ke liye message karein!');
    const offerLine = offerText ? (language === 'English' ? `\n\nSpecial offer: ${offerText}` : `\n\nKhaas offer: ${offerText}`) : '';
    const tags = base.tags;
    if (language === 'English') return `${hook}\n\nDiscover ${item} at ${name}. ${targetLine}${englishTone}${offerLine}\n\n${action}\n\n${tags}`;
    if (language === 'Hindi') return `${hook}\n\n${name} par ${item} dekhein. ${targetLine}${hindiTone}${offerLine}\n\n${action}\n\n${tags}`;
    return `${hook}\n\n${name} par dekhiye ${item}. ${targetLine}${base.benefits}${offerLine}\n\n${action}\n\n${tags}`;
  }, [business, category, product, audience, platform, language, tone, offer]);

  function generate() {
    setCaption(generated);
    setDraftTitle(product.trim() || business.trim() || 'Social media post');
    setNotice('Draft ready. Review and edit it before posting.');
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); setNotice('Copied to clipboard!'); }
    catch { setNotice('Copy is unavailable here. Select the caption and copy it manually.'); }
  }
  function save() {
    if (!caption.trim()) { setNotice('Generate or write a caption before saving.'); return; }
    const item = { id: Date.now(), title: draftTitle.trim() || 'Social media post', caption, updatedAt: new Date().toISOString() };
    setSaved(current => [item, ...current].slice(0, 50));
    setNotice('Draft saved on this device.');
  }
  function remove(id) { setSaved(current => current.filter(item => item.id !== id)); }
  function downloadText(filename, text) {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = filename; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function install() {
    if (!installPrompt) { setNotice('After deployment, open the site in Chrome and use the browser menu → Add to Home screen.'); return; }
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  }
  function updateIdea(id, value) { setPlanner(current => current.map(day => day.id === id ? { ...day, idea: value } : day)); }
  function toggleDone(id) { setPlanner(current => current.map(day => day.id === id ? { ...day, done: !day.done } : day)); }
  function resetPlanner() { setPlanner(starterIdeas.map((idea, i) => ({ id: i + 1, day: dayNames[i], idea, done: false }))); setNotice('Weekly plan reset.'); }
  function exportPlanner() {
    const content = planner.map(day => `${day.day} — ${day.done ? '[Done]' : '[To do]'}\n${day.idea}`).join('\n\n');
    downloadText('social-media-weekly-plan.txt', content);
  }

  return <main className="shell">
    <header className="topbar"><a className="brand" href="#"><span className="brand-icon"><Sparkles size={19}/></span> SocialMedia<span>AI</span></a><div className="top-actions"><span className="beta">CONTENT STUDIO · MVP</span><button className="install" onClick={install}><Smartphone size={14}/> Install App</button></div></header>
    <section className="hero"><div className="eyebrow"><span className="dot"/> YOUR BUSINESS, YOUR VOICE</div><h1>Make content.<br/><em>Grow your brand.</em></h1><p>Create social post drafts, plan a week of content and keep your work in one simple studio.</p></section>
    <div className="layout">
      <section className="panel form-panel"><div className="panel-head"><div><div className="eyebrow">01 / YOUR DETAILS</div><h2>Tell us about your post</h2></div><WandSparkles size={22}/></div>
        <label>Business name<input value={business} onChange={e=>setBusiness(e.target.value)} placeholder="e.g. Urban Threads" maxLength={70}/></label>
        <div className="two"><label>Business category<select value={category} onChange={e=>setCategory(e.target.value)}><option>Fashion</option><option>Restaurant</option><option>Education</option><option>Beauty</option><option>Other</option></select></label><label>Platform<select value={platform} onChange={e=>setPlatform(e.target.value)}><option>Instagram</option><option>Facebook</option><option>LinkedIn</option><option>WhatsApp</option></select></label></div>
        <label>Product or service<input value={product} onChange={e=>setProduct(e.target.value)} placeholder="What are you promoting?" maxLength={100}/></label>
        <label>Target audience <span className="optional">optional</span><input value={audience} onChange={e=>setAudience(e.target.value)} placeholder="e.g. college students, families" maxLength={100}/></label>
        <div className="two"><label>Language<select value={language} onChange={e=>setLanguage(e.target.value)}><option>Hinglish</option><option>English</option><option>Hindi</option></select></label><label>Tone<select value={tone} onChange={e=>setTone(e.target.value)}><option>Friendly</option><option>Professional</option><option>Energetic</option></select></label></div>
        <label>Offer or key detail <span className="optional">optional</span><input value={offer} onChange={e=>setOffer(e.target.value)} placeholder="e.g. 10% off this weekend" maxLength={140}/></label>
        <button className="primary" onClick={generate}><Sparkles size={17}/> Generate post draft</button>
        <p className="fine">Uses built-in templates for now. No external AI service or API key is required.</p>
      </section>
      <section className="right-col">
        <div className="panel preview"><div className="panel-head"><div><div className="eyebrow">02 / YOUR CONTENT</div><h2>Post preview</h2></div><span className="platform">{platform === 'Instagram' ? <Instagram size={15}/> : platform === 'Facebook' ? <Facebook size={15}/> : platform === 'LinkedIn' ? <Linkedin size={15}/> : <MessageCircle size={15}/>} {platform}</span></div>
          {caption ? <><label className="caption-title">Draft title<input value={draftTitle} onChange={e=>setDraftTitle(e.target.value)} maxLength={80}/></label><div className="caption" contentEditable suppressContentEditableWarning onBlur={e=>setCaption(e.currentTarget.innerText)}>{caption}</div><div className="caption-meta"><span>{caption.trim().split(/\s+/).filter(Boolean).length} words</span><span>{caption.length} characters</span></div><div className="actions"><button className="secondary" onClick={()=>copy(caption)}><Copy size={15}/> Copy</button><button className="secondary" onClick={save}>Save draft</button><button className="secondary" onClick={()=>downloadText('social-media-caption.txt', caption)}><Download size={15}/> Download</button></div></> : <div className="empty"><div className="empty-icon"><MessageCircle size={25}/></div><b>Your next post starts here</b><span>Fill in your business details and tap Generate post draft.</span></div>}
          {notice && <p className="notice" role="status">{notice}</p>}
        </div>
        <div className="panel ideas"><div className="panel-head"><div><div className="eyebrow">03 / STAY CONSISTENT</div><h2><CalendarDays size={19}/> Weekly content planner</h2></div><span className="count">{planner.filter(day => day.done).length}/7 done</span></div><p className="planner-help">Edit each idea, then tick it when your post is ready. Your plan stays on this device.</p><div className="planner-list">{planner.map(day=><div className={`planner-day ${day.done ? 'is-done' : ''}`} key={day.id}><button className="done-toggle" aria-label={day.done ? `Mark ${day.day} as not done` : `Mark ${day.day} as done`} onClick={()=>toggleDone(day.id)}>{day.done ? <CheckCircle2 size={19}/> : <Circle size={19}/>}</button><div className="planner-copy"><b>{day.day}</b><input aria-label={`${day.day} content idea`} value={day.idea} onChange={e=>updateIdea(day.id,e.target.value)} maxLength={150}/></div></div>)}</div><div className="actions"><button className="secondary" onClick={exportPlanner}><Download size={14}/> Export plan</button><button className="secondary" onClick={resetPlanner}>Reset ideas</button></div></div>
        <div className="panel saved"><div className="panel-head"><div><div className="eyebrow">YOUR WORKSPACE</div><h2><FileText size={18}/> Saved drafts <span className="count">{saved.length}</span></h2></div><Hash size={19}/></div>{saved.length ? saved.map(item=><div className="saved-item" key={item.id}><button className="saved-title" onClick={()=>{setCaption(item.caption);setDraftTitle(item.title);setNotice('Draft opened for editing.')}}>{item.title}<small>{new Date(item.updatedAt || Date.now()).toLocaleDateString()}</small></button><button className="remove" aria-label={`Delete ${item.title}`} onClick={()=>remove(item.id)}><Trash2 size={15}/></button></div>) : <p className="muted">Your saved drafts will appear here on this device.</p>}<p className="fine">Drafts are stored locally in this browser. They are not synced between devices.</p></div>
      </section>
    </div>
    <footer>Made for businesses building their voice online. <span>SocialMediaAI · Early version</span></footer>
  </main>;
}

import { useEffect, useMemo, useState } from 'react';
import { Sparkles, Copy, Download, WandSparkles, CalendarDays, Hash, Instagram, Facebook, Linkedin, MessageCircle, Smartphone } from 'lucide-react';

const examples = {
  Fashion: { hook: 'Your next favourite look is here ✨', benefits: 'Fresh styles, comfortable fits and looks made for every day.', tags: '#FashionIndia #StyleInspo #NewCollection #ShopLocal #EverydayStyle' },
  Restaurant: { hook: 'Good food. Great mood. ❤️', benefits: 'Freshly prepared favourites, warm service and flavours worth sharing.', tags: '#FoodieIndia #GoodFood #FoodLovers #LocalEats #TasteOfIndia' },
  Education: { hook: 'Small steps today. Big achievements tomorrow. 📚', benefits: 'Learn with clear guidance, practical examples and a supportive environment.', tags: '#LearnEveryDay #StudentLife #EducationIndia #StudySmart #SkillUp' },
  Beauty: { hook: 'A little care goes a long way ✨', benefits: 'Make time for yourself with thoughtful care and a relaxing experience.', tags: '#BeautyCare #SelfCare #SalonIndia #FeelGood #LocalBusiness' },
  Other: { hook: 'Something good is happening — come take a look! 🌟', benefits: 'Quality, care and service you can count on.', tags: '#SupportLocal #IndiaBusiness #SmallBusiness #MadeForYou #DiscoverMore' }
};
const ideas = ['Introduce your business and the story behind it', 'Share one useful tip your audience can try today', 'Showcase a popular product or service', 'Answer a frequently asked customer question', 'Share a customer review or kind feedback', 'Post a behind-the-scenes moment', 'Announce an offer or invite people to visit'];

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
  const [saved, setSaved] = useState(() => { try { return JSON.parse(localStorage.getItem('smai-drafts') || '[]'); } catch { return []; } });
  const [notice, setNotice] = useState('');
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const handler = event => { event.preventDefault(); setInstallPrompt(event); };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const generated = useMemo(() => {
    const base = examples[category];
    const name = business.trim() || 'Our business';
    const item = product.trim() || 'our latest collection';
    const audienceLine = audience.trim() ? (language === 'English' ? `Made especially with ${audience.trim()} in mind. ` : `${audience.trim()} ke liye khaas. `) : '';
    const toneLine = tone === 'Professional' ? 'Discover a thoughtful choice, made with quality and care.' : tone === 'Energetic' ? 'Ready to try something amazing? Let’s go! 🚀' : base.benefits;
    const hook = language === 'English' ? base.hook : language === 'Hindi' ? 'Aapke liye kuch khaas! ✨' : base.hook;
    const action = platform === 'LinkedIn' ? 'Connect with us to know more.' : platform === 'WhatsApp' ? 'WhatsApp par message karein!' : 'Message us to know more!';
    const offerLine = offer.trim() ? (language === 'English' ? `\n\nSpecial offer: ${offer.trim()}` : `\n\nKhaas offer: ${offer.trim()}`) : '';
    return language === 'English'
      ? `${hook}\n\nDiscover ${item} at ${name}. ${audienceLine}${toneLine}${offerLine}\n\n${action}\n\n${base.tags}`
      : `${hook}\n\n${name} par dekhiye ${item}. ${audienceLine}${toneLine}${offerLine}\n\n${action}\n\n${base.tags}`;
  }, [business, category, product, audience, platform, language, tone, offer]);

  function generate() { setCaption(generated); setNotice('Draft ready — edit it before posting.'); }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); setNotice('Copied to clipboard!'); }
    catch { setNotice('Copy not available in this browser. Select the text to copy.'); }
  }
  function save() {
    if (!caption) return;
    const next = [{ id: Date.now(), title: product || business || 'Social post', caption }, ...saved].slice(0, 20);
    setSaved(next); localStorage.setItem('smai-drafts', JSON.stringify(next)); setNotice('Draft saved on this device.');
  }
  function download() {
    if (!caption) return;
    const blob = new Blob([caption], { type: 'text/plain' });
    const url = URL.createObjectURL(blob); const a = document.createElement('a');
    a.href = url; a.download = 'social-media-caption.txt'; a.click(); URL.revokeObjectURL(url);
  }
  async function install() {
    if (!installPrompt) { setNotice('After deployment, open the site in Chrome and use the browser menu → Add to Home screen.'); return; }
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  }
  function remove(id) {
    const next = saved.filter(x => x.id !== id); setSaved(next); localStorage.setItem('smai-drafts', JSON.stringify(next));
  }

  return <main className="shell">
    <header className="topbar"><a className="brand" href="#"><span className="brand-icon"><Sparkles size={19}/></span> SocialMedia<span>AI</span></a><div className="top-actions"><span className="beta">CONTENT STUDIO · MVP</span><button className="install" onClick={install}><Smartphone size={14}/> Install App</button></div></header>
    <section className="hero"><div className="eyebrow"><span className="dot"/> YOUR BUSINESS, YOUR VOICE</div><h1>Make content.<br/><em>Grow your brand.</em></h1><p>Create a social post draft, discover content ideas and keep your work in one simple studio.</p></section>
    <div className="layout">
      <section className="panel form-panel"><div className="panel-head"><div><div className="eyebrow">01 / YOUR DETAILS</div><h2>Tell us about your post</h2></div><WandSparkles size={22}/></div>
        <label>Business name<input value={business} onChange={e=>setBusiness(e.target.value)} placeholder="e.g. Urban Threads"/></label>
        <div className="two"><label>Business category<select value={category} onChange={e=>setCategory(e.target.value)}><option>Fashion</option><option>Restaurant</option><option>Education</option><option>Beauty</option><option>Other</option></select></label><label>Platform<select value={platform} onChange={e=>setPlatform(e.target.value)}><option>Instagram</option><option>Facebook</option><option>LinkedIn</option><option>WhatsApp</option></select></label></div>
        <label>Product or service<input value={product} onChange={e=>setProduct(e.target.value)} placeholder="What are you promoting?"/></label>
        <label>Target audience <span className="optional">optional</span><input value={audience} onChange={e=>setAudience(e.target.value)} placeholder="e.g. college students, families"/></label>
        <div className="two"><label>Language<select value={language} onChange={e=>setLanguage(e.target.value)}><option>Hinglish</option><option>English</option><option>Hindi</option></select></label><label>Tone<select value={tone} onChange={e=>setTone(e.target.value)}><option>Friendly</option><option>Professional</option><option>Energetic</option></select></label></div>
        <label>Offer or key detail <span className="optional">optional</span><input value={offer} onChange={e=>setOffer(e.target.value)} placeholder="e.g. 10% off this weekend"/></label>
        <button className="primary" onClick={generate}><Sparkles size={17}/> Generate post draft</button>
        <p className="fine">This first version uses built-in writing templates. It does not call an AI service yet.</p>
      </section>
      <section className="right-col">
        <div className="panel preview"><div className="panel-head"><div><div className="eyebrow">02 / YOUR CONTENT</div><h2>Post preview</h2></div><span className="platform">{platform === 'Instagram' ? <Instagram size={15}/> : platform === 'Facebook' ? <Facebook size={15}/> : platform === 'LinkedIn' ? <Linkedin size={15}/> : <MessageCircle size={15}/>} {platform}</span></div>
          {caption ? <><div className="caption" contentEditable suppressContentEditableWarning onBlur={e=>setCaption(e.currentTarget.innerText)}>{caption}</div><div className="actions"><button className="secondary" onClick={()=>copy(caption)}><Copy size={15}/> Copy</button><button className="secondary" onClick={save}>Save draft</button><button className="secondary" onClick={download}><Download size={15}/> Download</button></div></> : <div className="empty"><div className="empty-icon"><MessageCircle size={25}/></div><b>Your next post starts here</b><span>Fill in your business details and tap Generate post draft.</span></div>}
          {notice && <p className="notice">{notice}</p>}
        </div>
        <div className="panel ideas"><div className="panel-head"><div><div className="eyebrow">03 / STAY CONSISTENT</div><h2><CalendarDays size={19}/> 7 content ideas</h2></div></div><div className="idea-list">{ideas.map((idea,i)=><div className="idea" key={idea}><span>0{i+1}</span>{idea}</div>)}</div></div>
        <div className="panel saved"><div className="panel-head"><div><div className="eyebrow">YOUR WORKSPACE</div><h2>Saved drafts <span className="count">{saved.length}</span></h2></div><Hash size={19}/></div>{saved.length ? saved.map(item=><div className="saved-item" key={item.id}><button className="saved-title" onClick={()=>setCaption(item.caption)}>{item.title}</button><button className="remove" onClick={()=>remove(item.id)}>Remove</button></div>) : <p className="muted">Your saved drafts will appear here on this device.</p>}</div>
      </section>
    </div>
    <footer>Made for businesses building their voice online. <span>SocialMediaAI · Early version</span></footer>
  </main>;
}
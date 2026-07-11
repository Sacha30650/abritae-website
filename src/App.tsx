import { useEffect, useState } from 'react'
import {
  ArrowRight, Bot, Check, ChevronDown, Cloud, Fingerprint,
  HardDrive, KeyRound, LockKeyhole, Menu, MessageCircleMore,
  Network, Search, Server, ShieldCheck, Sparkles, Users, X, Zap,
} from 'lucide-react'

const offers = [
  {
    name: 'Essentiel', kicker: 'Pour commencer', price: '990 €', suffix: 'TTC · lancement',
    description: 'La messagerie privée de votre famille, chiffrée et hébergée chez vous.',
    features: ['Messagerie chiffrée', '1 à 4 personnes', 'Photos & fichiers privés', 'Environ 1 To utile', 'Accès sécurisé à distance'],
  },
  {
    name: 'Confort', kicker: 'Le choix des familles', price: '1 890 €', suffix: 'TTC · lancement', featured: true,
    description: 'Votre espace familial complet : conversations, souvenirs, cloud et coffre.',
    features: ['Tout Essentiel', '4 à 8 personnes', 'Environ 2 To utiles', 'Cloud photos & documents', 'Coffre-fort Abritae Vault', 'Sauvegardes simplifiées'],
  },
  {
    name: 'Premium IA', kicker: 'Pour aller plus loin', price: 'Dès 2 790 €', suffix: 'TTC',
    description: 'Retrouvez et comprenez vos données grâce à une IA qui travaille localement.',
    features: ['Tout Confort', 'Matériel renforcé', 'Stockage supérieur', 'Recherche photos & documents', 'Assistant IA local', 'Vos données ne servent pas à entraîner une IA'],
  },
]

const faqs = [
  ['Est-ce vraiment chez moi ?', 'Oui. La box Abritae est installée dans votre domicile ou votre entreprise. Vos services et vos données principales s’exécutent sur cette machine, sous votre contrôle.'],
  ['Puis-je y accéder à distance ?', 'Oui. Vous retrouvez vos messages, fichiers et mots de passe depuis vos appareils autorisés, grâce à une connexion sécurisée.'],
  ['Que se passe-t-il si ma box tombe en panne ?', 'Vos données peuvent être protégées par des sauvegardes locales et, en option, une copie distante chiffrée. Abritae Care peut prendre en charge le diagnostic et la remise en service.'],
  ['Y a-t-il un abonnement obligatoire ?', 'Non pour les offres Famille. Vous achetez votre box. Les services Care et les sauvegardes distantes sont facultatifs. Les offres Pro sont infogérées par abonnement.'],
  ['Abritae peut-il lire mes messages ?', 'La messagerie est conçue pour protéger le contenu des conversations par chiffrement. La promesse d’Abritae est précisément de réduire les intermédiaires et de rendre le contrôle au client.'],
  ['Est-ce réservé aux personnes techniques ?', 'Non. Abritae est livré configuré. L’objectif est d’offrir les bénéfices du privé et de l’auto-hébergement sans demander de devenir administrateur système.'],
]

function Brand() {
  return <a className="brand" href="#top" aria-label="Accueil Abritae">
    <span className="brand-mark"><span /></span>
    <span className="brand-name">abritae</span>
  </a>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [pro, setPro] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll(); window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return <>
    <header className={scrolled ? 'nav scrolled' : 'nav'}>
      <div className="nav-inner">
        <Brand />
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Navigation principale">
          <a href="#vision" onClick={closeMenu}>Pourquoi Abritae</a>
          <a href="#ecosystem" onClick={closeMenu}>L’écosystème</a>
          <a href="#offres" onClick={closeMenu}>Les offres</a>
          <a href="#pro" onClick={closeMenu}>Professionnels</a>
          <a href="#contact" className="nav-cta" onClick={closeMenu}>Nous rencontrer <ArrowRight size={15}/></a>
        </nav>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Ouvrir le menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-noise" />
        <div className="orb orb-one"/><div className="orb orb-two"/>
        <div className="container hero-grid">
          <div className="hero-copy reveal">
            <div className="eyebrow"><span className="pulse"/> Pensé et hébergé en France</div>
            <h1>Votre vie numérique.<br/><em>Chez vous.</em></h1>
            <p className="hero-lead">Discutez, partagez vos souvenirs et protégez vos fichiers sur une box chiffrée que <strong>vous</strong> contrôlez.</p>
            <div className="hero-actions">
              <a className="button primary" href="#offres">Découvrir les box <ArrowRight size={18}/></a>
              <a className="button ghost" href="#vision"><span className="play">▶</span> Comprendre Abritae</a>
            </div>
            <div className="hero-trust">
              <span><ShieldCheck size={17}/> Données chez vous</span>
              <span><LockKeyhole size={17}/> Chiffrement</span>
              <span><Server size={17}/> Sans cloud imposé</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Visualisation de la box Abritae et de ses services">
            <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
            <div className="service-chip chip-message"><MessageCircleMore/><span><b>Messages</b><small>Chiffrés</small></span></div>
            <div className="service-chip chip-cloud"><Cloud/><span><b>Cloud</b><small>À la maison</small></span></div>
            <div className="service-chip chip-vault"><KeyRound/><span><b>Vault</b><small>Vos secrets</small></span></div>
            <div className="box-wrap">
              <div className="box-top"><div className="box-glow"/></div>
              <div className="box-front">
                <div className="mini-brand"><span className="mini-mark"/> abritae</div>
                <div className="status-light"/>
              </div>
              <div className="box-side"/>
              <div className="box-shadow"/>
            </div>
            <div className="data-thread thread-one"/><div className="data-thread thread-two"/>
          </div>
        </div>
        <div className="hero-bottom">
          <span>Une alternative privée à</span>
          <div><b>WhatsApp</b><b>Google Drive</b><b>1Password</b><b>ChatGPT</b></div>
        </div>
      </section>

      <section id="vision" className="manifesto section">
        <div className="container narrow">
          <span className="section-index">01 — LE CONSTAT</span>
          <h2>Internet connaît toute votre vie.<br/><span>Il est temps de la ramener à la maison.</span></h2>
          <p>Nos conversations, nos photos et nos mots de passe sont éparpillés chez des entreprises qui changent leurs règles. Abritae réunit l’essentiel sur une box privée, simple et silencieuse.</p>
        </div>
        <div className="container compare-grid">
          <article className="compare-card before">
            <div className="compare-label">Aujourd’hui</div>
            <h3>Vos données voyagent.</h3>
            <div className="chaos-cloud">
              <span>Messages</span><span>Photos</span><span>Fichiers</span><span>Mots de passe</span><span>IA</span>
              <i className="line l1"/><i className="line l2"/><i className="line l3"/>
            </div>
            <p>Des comptes partout. Des abonnements qui s’empilent. Des données hors de votre portée.</p>
          </article>
          <article className="compare-card after">
            <div className="compare-label">Avec Abritae</div>
            <h3>Tout revient chez vous.</h3>
            <div className="home-diagram">
              <div className="home-core"><span className="brand-mark"><span/></span><b>Chez vous</b></div>
              <span className="node n1"><MessageCircleMore/></span><span className="node n2"><Cloud/></span>
              <span className="node n3"><KeyRound/></span><span className="node n4"><Sparkles/></span>
            </div>
            <p>Un seul lieu. Un accès sécurisé. Une technologie qui travaille pour vous, pas l’inverse.</p>
          </article>
        </div>
      </section>

      <section id="ecosystem" className="ecosystem section dark-section">
        <div className="container">
          <div className="section-head light">
            <div><span className="section-index">02 — L’ÉCOSYSTÈME</span><h2>Quatre espaces.<br/>Un seul <em>chez-vous.</em></h2></div>
            <p>Chaque service fonctionne ensemble, sans enfermer vos données dans une plateforme distante.</p>
          </div>
          <div className="bento">
            <article className="bento-card messages-card">
              <div className="card-icon lime"><MessageCircleMore/></div><span className="tag">LE CŒUR D’ABRITAE</span>
              <h3>Messages</h3><p>Votre messagerie familiale ou professionnelle, privée et chiffrée.</p>
              <div className="chat-demo">
                <div className="bubble incoming">Les photos sont sur la box ?<small>18:42</small></div>
                <div className="bubble outgoing">Oui, bien au chaud chez nous 🔐<small>18:43 ··</small></div>
              </div>
            </article>
            <article className="bento-card cloud-card">
              <div className="card-icon blue"><Cloud/></div><h3>Cloud</h3><p>Photos, fichiers et souvenirs disponibles partout, stockés chez vous.</p>
              <div className="photo-stack"><div className="photo p1"/><div className="photo p2"/><div className="photo p3"/><span>+ 2 438 souvenirs</span></div>
            </article>
            <article className="bento-card vault-card">
              <div className="card-icon coral"><KeyRound/></div><h3>Vault</h3><p>Vos mots de passe dans un coffre-fort natif et chiffré.</p>
              <div className="vault-ui"><Fingerprint/><div><b>Coffre déverrouillé</b><span>Par biométrie</span></div><Check/></div>
            </article>
            <article className="bento-card ai-card">
              <div className="card-icon violet"><Bot/></div><span className="tag">OPTION PREMIUM</span>
              <h3>IA locale</h3><p>Posez des questions à vos documents et retrouvez un souvenir, sans envoyer votre vie à une IA distante.</p>
              <div className="search-ui"><Search/><span>Retrouve les photos de Bretagne…</span><Sparkles/></div>
            </article>
          </div>
        </div>
      </section>

      <section className="principles section">
        <div className="container">
          <div className="section-head"><div><span className="section-index">03 — NOS PRINCIPES</span><h2>Privé par nature.<br/>Simple par choix.</h2></div></div>
          <div className="principles-grid">
            <article><span>01</span><LockKeyhole/><h3>Vos clés, vos données</h3><p>Le contrôle ne dépend pas d’une promesse marketing : il commence par l’emplacement de vos données.</p></article>
            <article><span>02</span><Network/><h3>Ouvert, pas captif</h3><p>Abritae s’appuie sur des standards et des technologies éprouvées pour préserver votre liberté.</p></article>
            <article><span>03</span><Zap/><h3>Prêt à l’emploi</h3><p>Pas besoin de savoir administrer un serveur. Nous installons, sécurisons et vous accompagnons.</p></article>
          </div>
        </div>
      </section>

      <section id="offres" className="pricing section">
        <div className="container">
          <div className="section-head centered">
            <span className="section-index">04 — LES OFFRES</span>
            <h2>Une box. Pas un énième abonnement.</h2>
            <p>Vous achetez votre espace numérique. Les services d’assistance et de sauvegarde distante restent facultatifs.</p>
          </div>
          <div className="audience-toggle" role="tablist">
            <button className={!pro ? 'active' : ''} onClick={() => setPro(false)}>Particuliers & familles</button>
            <button className={pro ? 'active' : ''} onClick={() => setPro(true)}>Professionnels</button>
          </div>
          {!pro ? <div className="price-grid">
            {offers.map((offer) => <article className={offer.featured ? 'price-card featured' : 'price-card'} key={offer.name}>
              {offer.featured && <div className="popular">Recommandée</div>}
              <span className="price-kicker">{offer.kicker}</span><h3>{offer.name}</h3>
              <p className="price-desc">{offer.description}</p>
              <div className="price"><b>{offer.price}</b><span>{offer.suffix}</span></div>
              <a href="#contact" className={offer.featured ? 'button primary full' : 'button outline full'}>Choisir {offer.name} <ArrowRight size={17}/></a>
              <ul>{offer.features.map(f => <li key={f}><Check size={16}/>{f}</li>)}</ul>
            </article>)}
          </div> : <div className="pro-price-panel">
            <div className="pro-price-copy">
              <span className="price-kicker">ABRITAE SUITE PRO</span>
              <h3>L’espace de travail souverain des petites équipes.</h3>
              <p>Conversations chiffrées, fichiers privés, coffre, monitoring et support — réunis sur une infrastructure maîtrisée.</p>
              <div className="pro-price"><b>149 €</b><span>HT / mois<br/><small>+ 890 € HT de mise en service</small></span></div>
              <a className="button primary" href="#contact">Étudier mon projet <ArrowRight size={17}/></a>
            </div>
            <div className="pro-features">
              {[[MessageCircleMore,'Messagerie d’équipe'],[Cloud,'Cloud & fichiers privés'],[KeyRound,'Coffre partagé'],[ShieldCheck,'Monitoring & mises à jour'],[Users,'Comptes collaborateurs'],[HardDrive,'Sauvegardes configurables']].map(([Icon,label]) => {
                const C = Icon as typeof MessageCircleMore; return <div key={String(label)}><C/><span>{String(label)}</span><Check/></div>
              })}
            </div>
          </div>}
          <p className="pricing-note">Prix de lancement. Configuration finale et capacité adaptées à vos usages. Paiement en plusieurs fois disponible selon conditions.</p>
        </div>
      </section>

      <section id="pro" className="pro-section section">
        <div className="container pro-grid">
          <div className="pro-copy"><span className="section-index">POUR LES PROFESSIONNELS</span><h2>Votre équipe mérite mieux qu’un empilement de SaaS.</h2><p>Abritae Suite Pro réunit les conversations, les fichiers et les accès de votre entreprise, avec un interlocuteur et un budget prévisible.</p>
            <div className="pro-stats"><div><b>1</b><span>infrastructure</span></div><div><b>1</b><span>interlocuteur</span></div><div><b>0</b><span>profilage publicitaire</span></div></div>
            <a className="text-link" href="#contact">Découvrir Suite Pro <ArrowRight/></a>
          </div>
          <div className="pro-console">
            <div className="console-top"><span/><span/><span/><b>abritae cockpit</b></div>
            <div className="console-body"><div className="health-ring"><div><ShieldCheck/><b>Protégé</b><span>Tous les services opérationnels</span></div></div>
              <div className="health-list"><div><MessageCircleMore/><span>Messages</span><i/> En ligne</div><div><Cloud/><span>Cloud</span><i/> En ligne</div><div><KeyRound/><span>Vault</span><i/> En ligne</div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="faq section">
        <div className="container faq-grid">
          <div><span className="section-index">05 — QUESTIONS</span><h2>Simple à utiliser.<br/>Facile à comprendre.</h2><p>Le privé ne devrait pas être réservé aux experts.</p></div>
          <div className="faq-list">{faqs.map(([q,a], i) => <article className={openFaq === i ? 'open' : ''} key={q}>
            <button onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{q}</span><ChevronDown/></button>
            <div className="faq-answer"><p>{a}</p></div>
          </article>)}</div>
        </div>
      </section>

      <section id="contact" className="final-cta section">
        <div className="container cta-card">
          <div className="cta-glow"/><span className="section-index light-index">PRENEZ LE CONTRÔLE</span>
          <h2>Et si votre numérique<br/>habitait enfin <em>chez vous ?</em></h2>
          <p>Parlons de votre foyer, de votre équipe et de ce que vous souhaitez vraiment protéger.</p>
          <div className="cta-actions"><a className="button lime-button" href="mailto:bonjour@abritae.fr?subject=Je souhaite découvrir Abritae">Demander une présentation <ArrowRight/></a><span>Échange de 30 min · Sans engagement</span></div>
        </div>
      </section>
    </main>

    <footer><div className="container footer-grid"><div><Brand/><p>Votre messagerie chiffrée privée.<br/>Chez vous.</p></div><div><b>Découvrir</b><a href="#vision">Pourquoi Abritae</a><a href="#ecosystem">Écosystème</a><a href="#offres">Offres</a></div><div><b>Solutions</b><a href="#offres">Familles</a><a href="#pro">Professionnels</a><a href="#ecosystem">IA locale</a></div><div><b>Contact</b><a href="mailto:bonjour@abritae.fr">bonjour@abritae.fr</a><a href="#contact">Demander une démo</a></div></div><div className="container footer-bottom"><span>© 2026 Abritae. Conçu en France.</span><div><a href="#">Confidentialité</a><a href="#">Mentions légales</a></div></div></footer>
  </>
}

export default App

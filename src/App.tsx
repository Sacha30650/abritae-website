import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight, Brain, Check, Cloud, Database, Fingerprint,
  HardDrives, Key, List, Lock, ShieldCheck, X,
} from '@phosphor-icons/react'

const services = [
  { id: 'MSG', icon: Lock, name: 'Messages', title: 'Parlez sans intermédiaire.', text: 'Une messagerie chiffrée pour votre cercle privé, hébergée directement sur votre box.', meta: 'Conversations · Médias · Groupes' },
  { id: 'CLD', icon: Cloud, name: 'Cloud', title: 'Gardez vos souvenirs proches.', text: 'Photos, vidéos et documents restent disponibles partout sans quitter votre infrastructure.', meta: 'Fichiers · Photos · Partage' },
  { id: 'VLT', icon: Key, name: 'Vault', title: 'Protégez ce qui ouvre tout.', text: 'Vos mots de passe et secrets vivent dans un coffre natif, chiffré et accessible par biométrie.', meta: 'Identifiants · Secrets · Accès' },
  { id: 'AIX', icon: Brain, name: 'IA locale', title: 'Interrogez vos données, pas le cloud.', text: 'Retrouvez un document ou un souvenir avec une IA qui travaille localement pour vous.', meta: 'Recherche · Documents · Mémoire' },
]

const familyOffers = [
  { name: 'Essentiel', price: '990 €', note: 'TTC au lancement', desc: 'Votre messagerie privée à la maison.', features: ['1 à 4 personnes', 'Environ 1 To utile', 'Messages et fichiers', 'Accès distant sécurisé'] },
  { name: 'Confort', price: '1 890 €', note: 'TTC au lancement', desc: 'L’espace numérique complet de la famille.', featured: true, features: ['4 à 8 personnes', 'Environ 2 To utiles', 'Cloud photos et documents', 'Abritae Vault', 'Sauvegardes simplifiées'] },
  { name: 'Premium IA', price: '2 790 €', note: 'TTC à partir de', desc: 'Votre mémoire familiale devient consultable.', features: ['Tout Confort', 'Matériel renforcé', 'Stockage supérieur', 'Recherche locale', 'Assistant IA privé'] },
]

const faqs = [
  ['Est-ce vraiment installé chez moi ?', 'Oui. Votre box et vos services principaux fonctionnent à votre domicile ou dans votre entreprise. Vous gardez le contrôle physique de votre infrastructure.'],
  ['Puis-je accéder à mes données en déplacement ?', 'Oui. Vos appareils autorisés se connectent à distance par un accès sécurisé, sans rendre vos données publiques.'],
  ['Que se passe-t-il en cas de panne ?', 'Des sauvegardes locales et une copie distante chiffrée optionnelle peuvent protéger vos données. Abritae Care accompagne le diagnostic et la remise en service.'],
  ['Un abonnement est-il obligatoire ?', 'Non pour les offres Famille. Vous achetez votre box. L’assistance Care et la sauvegarde distante restent optionnelles.'],
  ['Faut-il être technicien ?', 'Non. La box arrive configurée. Abritae prend en charge l’installation, la sécurité et l’accompagnement.'],
]

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
}

function Brand() {
  return <a className="brand" href="#top" aria-label="Abritae, accueil">
    <span className="brand-glyph"><i /><i /></span><span>abritae</span>
  </a>
}

function CoreVisual() {
  const reduce = useReducedMotion()
  return <div className="core-stage" aria-label="Noyau privé Abritae connecté à vos services">
    <div className="core-grid" />
    <div className="core-coordinate coord-a">43.8367 N</div>
    <div className="core-coordinate coord-b">004.3601 E</div>
    <motion.div className="core-orbit orbit-1" animate={reduce ? {} : { rotate: 360 }} transition={{ duration: 32, repeat: Infinity, ease: 'linear' }} />
    <motion.div className="core-orbit orbit-2" animate={reduce ? {} : { rotate: -360 }} transition={{ duration: 48, repeat: Infinity, ease: 'linear' }} />
    <div className="core-cross horizontal" /><div className="core-cross vertical" />
    {['Messages', 'Cloud', 'Vault', 'IA locale'].map((label, i) => <div className={`core-node node-${i + 1}`} key={label}><span>{String(i + 1).padStart(2, '0')}</span>{label}</div>)}
    <motion.div className="core-device" initial={reduce ? false : { opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .25, ease: [0.16, 1, 0.3, 1] }}>
      <div className="device-top"><span>ABRITAE / CORE</span><i /></div>
      <div className="device-face"><span className="device-mark"><i /><i /></span><b>LOCAL<br/>PRIVATE<br/>ONLINE</b></div>
      <div className="device-status"><i /><span>SYSTEM READY</span><small>FR-01</small></div>
    </motion.div>
  </div>
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [pro, setPro] = useState(false)
  const [faq, setFaq] = useState<number | null>(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting), { threshold: 0 })
    const top = document.querySelector('.top-sentinel')
    if (top) observer.observe(top)
    return () => observer.disconnect()
  }, [])

  return <div id="top" className="site-shell">
    <div className="top-sentinel" />
    <header className={scrolled ? 'nav scrolled' : 'nav'}>
      <div className="nav-inner">
        <Brand />
        <nav className={menu ? 'nav-links open' : 'nav-links'} aria-label="Navigation principale">
          <a href="#systeme" onClick={() => setMenu(false)}>Le système</a>
          <a href="#principes" onClick={() => setMenu(false)}>La différence</a>
          <a href="#offres" onClick={() => setMenu(false)}>Les offres</a>
          <a href="#pro" onClick={() => setMenu(false)}>Professionnels</a>
          <a href="#contact" className="nav-cta" onClick={() => setMenu(false)}>Réserver une démo <ArrowRight /></a>
        </nav>
        <button className="menu-button" onClick={() => setMenu(!menu)} aria-label={menu ? 'Fermer le menu' : 'Ouvrir le menu'}>{menu ? <X /> : <List />}</button>
      </div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-lines" />
        <div className="container hero-layout">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease: [0.16, 1, 0.3, 1] }}>
            <div className="signal-label"><span /> INFRASTRUCTURE PRIVÉE · FRANCE</div>
            <h1>Votre vie numérique.<strong>Sous votre toit.</strong></h1>
            <p>Messages, fichiers et mots de passe sur une box privée que vous contrôlez.</p>
            <div className="hero-actions">
              <a href="#contact" className="button primary">Réserver une démo <ArrowRight /></a>
              <a href="#offres" className="button secondary">Voir les offres</a>
            </div>
          </motion.div>
          <CoreVisual />
        </div>
        <div className="container trust-rail">
          <span>Votre infrastructure</span>
          <div><ShieldCheck /> Hébergée chez vous</div><div><Lock /> Chiffrée</div><div><Database /> Sans cloud imposé</div>
        </div>
      </section>

      <section id="principes" className="manifesto">
        <div className="container manifesto-grid">
          <motion.p {...reveal}>Aujourd’hui, votre vie est dispersée entre des plateformes qui changent leurs règles.</motion.p>
          <motion.h2 {...reveal}>Le cloud devrait être un lieu.<br/><strong>Le vôtre.</strong></motion.h2>
        </div>
        <div className="container migration-line" aria-hidden="true"><span>PLATEFORMES DISTANTES</span><i /><b>ABRITAE</b><i /><span>CHEZ VOUS</span></div>
      </section>

      <section id="systeme" className="system-section">
        <div className="container system-intro">
          <motion.h2 {...reveal}>Un noyau.<br/>Quatre espaces privés.</motion.h2>
          <motion.p {...reveal}>Chaque service partage la même infrastructure sécurisée. Vous ne multipliez plus les comptes, les abonnements ou les copies de vos données.</motion.p>
        </div>
        <div className="service-stack container">
          {services.map((service, i) => {
            const Icon = service.icon
            return <motion.article className="service-row" key={service.id} {...reveal} transition={{ ...reveal.transition, delay: i * .04 }}>
              <div className="service-id">{service.id}</div>
              <div className="service-icon"><Icon weight="thin" /></div>
              <div className="service-name"><span>{service.name}</span><small>{service.meta}</small></div>
              <div className="service-copy"><h3>{service.title}</h3><p>{service.text}</p></div>
              <ArrowRight className="service-arrow" />
            </motion.article>
          })}
        </div>
      </section>

      <section className="control-section">
        <div className="container control-layout">
          <motion.div className="control-copy" {...reveal}>
            <span className="section-tag">LE CONTRÔLE CHANGE DE CÔTÉ</span>
            <h2>Simple dehors.<br/>Rigoureux dedans.</h2>
            <p>Abritae rend l’auto-hébergement accessible sans masquer ce qui compte : l’emplacement, la sécurité et la propriété de vos données.</p>
          </motion.div>
          <motion.div className="spec-board" {...reveal}>
            <div className="spec-top"><b>ABRITAE / SECURITY MODEL</b><span>ACTIVE</span></div>
            <div className="spec-row"><span>01</span><ShieldCheck /><b>Contrôle physique</b><p>La machine est installée chez vous.</p></div>
            <div className="spec-row"><span>02</span><Fingerprint /><b>Accès protégé</b><p>Seuls vos appareils autorisés entrent.</p></div>
            <div className="spec-row"><span>03</span><HardDrives /><b>Continuité</b><p>Sauvegardes locales et distantes en option.</p></div>
            <div className="spec-foot"><span>PRIVATE BY LOCATION</span><span>SECURE BY DESIGN</span></div>
          </motion.div>
        </div>
      </section>

      <section id="offres" className="pricing-section">
        <div className="container pricing-head">
          <div><span className="section-tag">CHOISIR VOTRE INFRASTRUCTURE</span><h2>Une box.<br/>Pas un service de plus.</h2></div>
          <div className="audience-toggle" role="tablist"><button className={!pro ? 'active' : ''} onClick={() => setPro(false)}>Famille</button><button className={pro ? 'active' : ''} onClick={() => setPro(true)}>Professionnels</button></div>
        </div>
        <div className="container">
          {!pro ? <div className="pricing-grid">
            {familyOffers.map((offer) => <article className={offer.featured ? 'price-plan featured' : 'price-plan'} key={offer.name}>
              <div className="plan-top"><h3>{offer.name}</h3>{offer.featured && <span>RECOMMANDÉE</span>}</div>
              <p>{offer.desc}</p><div className="plan-price"><b>{offer.price}</b><small>{offer.note}</small></div>
              <ul>{offer.features.map(f => <li key={f}><Check weight="bold" />{f}</li>)}</ul>
              <a href="#contact" className={offer.featured ? 'button primary full' : 'button secondary full'}>Choisir {offer.name}<ArrowRight /></a>
            </article>)}
          </div> : <div className="pro-offer">
            <div><span>ABRITAE SUITE PRO</span><h3>Votre espace de travail souverain.</h3><p>Messagerie, fichiers, coffre partagé, supervision et support sur une infrastructure maîtrisée.</p><a href="#contact" className="button primary">Réserver une démo <ArrowRight /></a></div>
            <div className="pro-price"><b>149 €</b><span>HT / mois</span><small>+ 890 € HT de mise en service</small></div>
            <ul>{['Messagerie d’équipe', 'Cloud privé', 'Coffre partagé', 'Monitoring', 'Comptes collaborateurs', 'Sauvegardes'].map(f => <li key={f}><Check />{f}</li>)}</ul>
          </div>}
          <p className="pricing-note">Prix de lancement. Capacité finale adaptée à vos usages. Paiement en plusieurs fois disponible selon conditions.</p>
        </div>
      </section>

      <section id="pro" className="pro-section">
        <div className="container pro-layout">
          <motion.div {...reveal}><h2>Pour votre équipe,<br/>une seule infrastructure.</h2><p>Remplacez l’empilement de logiciels par un environnement cohérent, privé et accompagné.</p><a href="#contact" className="text-link">Découvrir Suite Pro <ArrowRight /></a></motion.div>
          <motion.div className="pro-metrics" {...reveal}><div><b>1</b><span>infrastructure</span></div><div><b>1</b><span>interlocuteur</span></div><div><b>0</b><span>profilage publicitaire</span></div></motion.div>
        </div>
      </section>

      <section className="faq-section">
        <div className="container faq-layout"><div><h2>Les réponses,<br/>sans jargon.</h2><p>Le privé ne devrait pas être réservé aux experts.</p></div><div className="faq-list">{faqs.map(([q, a], i) => <article className={faq === i ? 'open' : ''} key={q}><button onClick={() => setFaq(faq === i ? null : i)}><span>{q}</span><span>{faq === i ? '−' : '+'}</span></button><div className="faq-answer"><p>{a}</p></div></article>)}</div></div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-grid" />
        <div className="container contact-layout"><div className="contact-mark"><span className="brand-glyph large"><i /><i /></span></div><div><span className="section-tag">PRENEZ LE CONTRÔLE</span><h2>Votre numérique peut<br/>habiter chez vous.</h2><p>Parlons de ce que vous souhaitez protéger et de la box adaptée à vos usages.</p><a href="mailto:bonjour@abritae.fr?subject=Demande de démonstration Abritae" className="button primary">Réserver une démo <ArrowRight /></a><small>Échange de 30 minutes, sans engagement</small></div></div>
      </section>
    </main>

    <footer><div className="container footer-top"><div><Brand /><p>Votre infrastructure numérique privée.<br/>Chez vous.</p></div><div><b>Explorer</b><a href="#systeme">Le système</a><a href="#offres">Les offres</a><a href="#pro">Suite Pro</a></div><div><b>Contact</b><a href="mailto:bonjour@abritae.fr">bonjour@abritae.fr</a><a href="#contact">Réserver une démo</a></div></div><div className="container footer-bottom"><span>© 2026 Abritae. Conçu en France.</span><span>Confidentialité · Mentions légales</span></div></footer>
  </div>
}

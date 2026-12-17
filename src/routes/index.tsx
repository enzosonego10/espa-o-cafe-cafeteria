import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState, useRef } from 'react';
import { ArrowUpRight, ArrowRight, MapPin, Phone, Copy, Check, Wifi, Sun, Bike, Accessibility, Car, Footprints, Bus, Instagram, Facebook, Menu, X, Clock, Pause, Play, Coffee, Utensils, Star } from 'lucide-react';
import logo from '@/assets/logo.png.asset.json';
import ambiente from '@/assets/ambiente.jpg.asset.json';
import cafe from '@/assets/cafe.jpg.asset.json';
import gelado from '@/assets/cafe-gelado.jpg.asset.json';
import salgados from '@/assets/salgados.jpg.asset.json';
import casa from '@/assets/nossa-casa.jpg.asset.json';
import bolos from '@/assets/bolos.jpg.asset.json';
import { ADDRESS, PHONE, MAPS, isCafeOpen, directionsUrl, type TravelMode } from '@/lib/cafe';

const title = 'Espaço Café | Mais que só um café em Santa Cruz do Rio Pardo';
const description = 'Café da manhã, brunch, almoço e doces em um espaço para boas conversas. Conheça o Espaço Café, veja os horários e saiba como chegar.';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
  component: Index,
});
const categories = [
  { title: 'Cafés', label: 'UMA PAUSA QUENTINHA', text: 'Seu café, no seu tempo. Uma pausa que faz bem.', image: cafe.url, alt: 'Bebida de café com chantilly servida no Espaço Café', icon: Coffee },
  { title: 'Café gelado', label: 'LEVE & REFRESCANTE', text: 'Para refrescar o dia e prolongar a conversa.', image: gelado.url, alt: 'Bebida gelada com chantilly do Espaço Café', icon: Coffee },
  { title: 'Brunch e salgados', label: 'PARA MATAR A FOME', text: 'Do começo do dia àquela fome da tarde.', image: salgados.url, alt: 'Salgado servido no Espaço Café', icon: Utensils },
  { title: 'Bolos e doces', label: 'UM FINAL MAIS DOCE', text: 'Porque sempre cabe um pouco de doçura.', image: bolos.url, alt: 'Imagem ilustrativa de uma fatia de bolo de chocolate', icon: Coffee, illustrative: true },
];
const nav = [['Início', '#inicio'], ['Cardápio', '#cardapio'], ['Nossa casa', '#nossa-casa'], ['Visite-nos', '#visite-nos'], ['Contato', '#contato']];
const modes: { value: TravelMode; label: string; icon: typeof Car }[] = [{ value: 'driving', label: 'De carro', icon: Car }, { value: 'walking', label: 'A pé', icon: Footprints }, { value: 'transit', label: 'Ônibus', icon: Bus }, { value: 'bicycling', label: 'Bicicleta', icon: Bike }];
const schema = { '@context': 'https://schema.org', '@type': 'CafeOrCoffeeShop', name: 'Espaço Café', telephone: '+551433732804', priceRange: 'R$ 20–40', address: { '@type': 'PostalAddress', streetAddress: 'Av. Dr. Cyro de Mello Camarinha, 437, Centro', addressLocality: 'Santa Cruz do Rio Pardo', addressRegion: 'SP', postalCode: '18900-073', addressCountry: 'BR' }, geo: { '@type': 'GeoCoordinates', latitude: -22.9022918, longitude: -49.6266909 }, hasMap: MAPS, openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:30', closes: '18:30' }, { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '08:00', closes: '17:30' }], acceptsReservations: true, sameAs: ['https://www.instagram.com/espacocafecafeteria/', 'https://www.facebook.com/459758924076599/', 'https://www.tripadvisor.com/Restaurant_Review-g2346576-d8166253-Reviews-Espaco_Cafe_Cafeteria-Santa_Cruz_Do_Rio_Pardo_State_of_Sao_Paulo.html'] };

function Index() {
  const [open, setOpen] = useState<boolean | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [origin, setOrigin] = useState('');
  const [mode, setMode] = useState<TravelMode>('driving');
  const [copied, setCopied] = useState('');
  const [copyError, setCopyError] = useState('');
  const [selected, setSelected] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    const update = () => setOpen(isCafeOpen(new Date()));
    update();
    const timer = setInterval(update, 30000);
    return () => { clearInterval(timer); if (copyTimer.current) clearTimeout(copyTimer.current); };
  }, []);
  useEffect(() => { if (selected !== null) dialogRef.current?.showModal(); }, [selected]);
  async function copy(text: string, name: string) {
    try { await navigator.clipboard.writeText(text); setCopied(name); setCopyError(''); if (copyTimer.current) clearTimeout(copyTimer.current); copyTimer.current = setTimeout(() => setCopied(''), 2500); }
    catch { setCopyError(`Não foi possível copiar. Selecione o ${name.toLowerCase()} exibido e copie manualmente.`); }
  }
  const category = selected === null ? undefined : categories[selected];
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section id="inicio" className="hero">
        <div className="hero-visual"><img src={ambiente.url} alt="Interior acolhedor do Espaço Café, com mesas de madeira e parede de tijolos" fetchPriority="high" /><div className="sunlight" /></div>
        <header className="header wrap">
          <a className="brand" href="#inicio" aria-label="Espaço Café — início"><img src={logo.url} alt="Espaço Café Cafeteria" /></a>
          <nav className={`nav ${menuOpen ? 'mobile-open' : ''}`} aria-label="Menu principal">{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
          <a className="button reserve" href="tel:+551433732804">Reservar mesa <ArrowUpRight size={15} /></a>
          <button className="mobile-toggle" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </header>
        <main id="conteudo" className="hero-content wrap">
          <div className="eyebrow"><span className="small-line" /> CAFETERIA · SANTA CRUZ DO RIO PARDO</div>
          <h1>Mais que<br />só um<br /><span>café.</span></h1>
          <p className="hero-subtitle">Um bom café, algo gostoso e um espaço<br className="desktop-break" /> para aproveitar o que realmente importa.</p>
          <div className="hero-actions"><a className="button dark" href="#cardapio">Ver cardápio <ArrowRight size={17} /></a><a className="direction-link" href="#visite-nos"><span className="round"><ArrowUpRight size={19} /></span> Como chegar</a></div>
          <div className={`opening ${open ? 'is-open' : ''}`} aria-live="polite"><span className="status-dot" />{open === null ? 'Consultando horário…' : open ? 'Aberto agora' : 'Fechado agora'}<span className="opening-divider">·</span><span className="opening-note">Seu próximo café está aqui.</span></div>
          <div className="hero-stats"><div><strong>4,4 <Star size={14} fill="currentColor" /></strong><span>Avaliação média</span></div><div><strong>665+</strong><span>Avaliações</span></div><div><strong>R$ 20–40</strong><span>Por pessoa</span></div></div>
          <a className="stats-source" href={MAPS} target="_blank" rel="noopener noreferrer">Dados de terceiros · confira no Google Maps <ArrowUpRight size={11} /></a>
        </main>
        <div className="hero-script">Bom café,<br /><span>dias melhores.</span><svg viewBox="0 0 160 16" aria-hidden="true"><path d="M3 12 Q70 0 150 6" /></svg></div>
        <div className="photo-caption"><span /> NOSSA CASA, SEU ESPAÇO.</div>
      </section>
      <section className={`marquee ${paused ? 'paused' : ''}`} aria-label="Café da manhã, brunch, almoço, doces, café gelado e boa conversa"><div className="marquee-track" aria-hidden="true">{[0, 1, 2, 3].map(n => <span key={n}>Café da manhã <i>✳</i> Brunch <i>✳</i> Almoço <i>✳</i> Doces <i>✳</i> Café gelado <i>✳</i> Boa conversa <i>✳</i> </span>)}</div><button onClick={() => setPaused(!paused)} aria-label={paused ? 'Retomar letreiro' : 'Pausar letreiro'}>{paused ? <Play size={14} /> : <Pause size={14} />}</button></section>
      <section id="cardapio" className="menu-section wrap section-space">
        <div className="section-heading"><div><p className="eyebrow">ESCOLHA SUA PAUSA</p><h2>Para cada hora do dia.</h2></div><p>Do primeiro café ao último pedacinho.<br />Encontre o seu momento favorito.</p><a className="button outline" href="https://www.instagram.com/espacocafecafeteria/" target="_blank" rel="noopener noreferrer">Veja no Instagram <ArrowUpRight size={15} /></a></div>
        <div className="menu-grid">{categories.map((item, i) => <article className="menu-card" key={item.title}><img src={item.image} alt={item.alt} loading="lazy" />{item.illustrative && <span className="illustrative">Imagem ilustrativa</span>}<div className="card-content"><p className="eyebrow">{item.label}</p><h3>{item.title}</h3><p>{item.text}</p><div className="card-bottom"><span>Consulte no balcão</span><button className="round" aria-label={`Conhecer ${item.title}`} onClick={() => setSelected(i)}><ArrowUpRight size={20} /></button></div></div></article>)}</div>
      </section>
      <section id="nossa-casa" className="story"><div className="story-text"><p className="eyebrow">NOSSA CASA</p><h2>Um espaço<br />para boas<br /><em>conversas.</em></h2><p>Uma pausa na rotina. Um encontro à mesa.<br />Aqui, café e boa companhia<br />combinam em qualquer hora do dia.</p><a className="button outline light-outline" href="#visite-nos">Venha conhecer <ArrowUpRight size={16} /></a></div><div className="story-image"><img src={casa.url} alt="Fachada iluminada do Espaço Café ao anoitecer" loading="lazy" /><span>ESPAÇO CAFÉ · SANTA CRUZ DO RIO PARDO</span></div><div className="story-quote"><Coffee size={32} strokeWidth={1} /><p>BOM CAFÉ<br />BOA<br />COMPANHIA</p><span className="quote-line" /><span className="script">Sempre cabe<br />mais um café.</span><span className="botanical" aria-hidden="true">❧</span></div></section>
      <section className="amenities wrap" aria-label="Diferenciais">{[{ icon: Wifi, name: 'Wi-Fi', text: 'Conecte-se. Ou desconecte.' }, { icon: Sun, name: 'Mesas ao ar livre', text: 'Sua pausa com ar fresco.' }, { icon: Bike, name: 'Delivery e retirada', text: 'Seu café vai com você.' }, { icon: Accessibility, name: 'Espaço acessível', text: 'Um espaço para todos.' }].map(item => <div key={item.name}><item.icon size={30} strokeWidth={1.2} /><div><h3>{item.name}</h3><p>{item.text}</p></div></div>)}</section>
      <section id="visite-nos" className="visit-section wrap section-space"><div className="section-heading"><div><p className="eyebrow">PERTINHO DE VOCÊ</p><h2>Venha tomar um café.</h2></div><span className="script visit-script">A gente guarda um lugar pra você.</span></div><div className="visit-grid"><div className="visit-info" id="contato"><div className="contact-block"><MapPin size={23} strokeWidth={1.4} /><div><h3>Nosso endereço</h3><p>Av. Dr. Cyro de Mello Camarinha, 437<br />Centro · Santa Cruz do Rio Pardo – SP<br />CEP 18900-073</p><button className="copy-button" onClick={() => copy(ADDRESS, 'Endereço')}>{copied === 'Endereço' ? <Check size={13} /> : <Copy size={13} />}{copied === 'Endereço' ? 'Endereço copiado' : 'Copiar endereço'}</button></div></div><div className="contact-block"><Clock size={23} strokeWidth={1.4} /><div><h3>Seu café tem hora</h3><dl><div><dt>Segunda a sexta</dt><dd>07:30 – 18:30</dd></div><div><dt>Sábado*</dt><dd>08:00 – 17:30</dd></div><div><dt>Domingo</dt><dd>Fechado</dd></div></dl><p className="fine-print">*Confirme a abertura de sábado com a loja: uma fonte indica 08:30. Horários podem mudar em feriados.</p></div></div><div className="contact-block"><Phone size={23} strokeWidth={1.4} /><div><h3>Vamos conversar?</h3><a className="phone-text" href="tel:+551433732804">{PHONE}</a><button className="copy-button" onClick={() => copy(PHONE, 'Telefone')}>{copied === 'Telefone' ? <Check size={13} /> : <Copy size={13} />}{copied === 'Telefone' ? 'Telefone copiado' : 'Copiar telefone'}</button><div className="contact-actions"><a className="button dark" href="tel:+551433732804">Ligar agora <Phone size={14} /></a></div></div></div><p className="services-note">No local · Delivery · Retirada · Reservas<br />Aceitamos cartões de crédito.</p><p className="copy-feedback" role="status">{copyError || (copied ? `${copied} copiado!` : '')}</p></div><div className="location-panel"><div className="map-container"><iframe title="Localização do Espaço Café no Google Maps" src="https://www.google.com/maps?q=-22.9022918,-49.6266909&z=17&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><a className="map-place" href={MAPS} target="_blank" rel="noopener noreferrer"><MapPin size={18} /><span><strong>Espaço Café</strong><small>O seu próximo destino.</small></span><ArrowUpRight size={17} /></a></div><form className="directions-form" onSubmit={e => { e.preventDefault(); window.open(directionsUrl(origin, mode), '_blank', 'noopener,noreferrer'); }}><div className="directions-title"><h3>Como chegar</h3><span>ESCOLHA SEU CAMINHO</span></div><label htmlFor="origin">Seu endereço ou cidade de partida</label><div className="origin-field"><MapPin size={17} /><input id="origin" value={origin} onChange={e => setOrigin(e.target.value)} placeholder="De onde você vem?" maxLength={300} /></div><p className="fine-print">Deixe em branco para usar sua localização no Google Maps.</p><div className="travel-modes" role="group" aria-label="Meio de transporte">{modes.map(item => <button type="button" key={item.value} className={mode === item.value ? 'active' : ''} aria-pressed={mode === item.value} onClick={() => setMode(item.value)}><item.icon size={17} />{item.label}</button>)}</div><div className="route-actions"><button className="button dark" type="submit">Traçar rota <ArrowUpRight size={17} /></button><a href={MAPS} target="_blank" rel="noopener noreferrer">Abrir no Google Maps <ArrowUpRight size={13} /></a></div></form></div></div></section>
      <footer className="footer"><div className="footer-top wrap"><a href="#inicio" className="footer-brand" aria-label="Espaço Café — início"><img src={logo.url} alt="Espaço Café Cafeteria" loading="lazy" /></a><div className="footer-invite"><p className="eyebrow">BOA COMPANHIA COMEÇA AQUI</p><h2>O café é nosso.<br />O momento é seu.</h2><a href="tel:+551433732804">Reserve sua mesa <ArrowUpRight size={17} /></a></div><div className="footer-contact"><a href="tel:+551433732804">{PHONE}</a><p>Av. Dr. Cyro de Mello Camarinha, 437<br />Santa Cruz do Rio Pardo – SP</p><div className="socials"><a href="https://www.instagram.com/espacocafecafeteria/" aria-label="Instagram do Espaço Café" target="_blank" rel="noopener noreferrer"><Instagram size={18} /></a><a href="https://www.facebook.com/459758924076599/" aria-label="Facebook do Espaço Café" target="_blank" rel="noopener noreferrer"><Facebook size={18} /></a><a href={MAPS} aria-label="Espaço Café no Google Maps" target="_blank" rel="noopener noreferrer"><MapPin size={18} /></a><a href="https://www.tripadvisor.com/Restaurant_Review-g2346576-d8166253-Reviews-Espaco_Cafe_Cafeteria-Santa_Cruz_Do_Rio_Pardo_State_of_Sao_Paulo.html" aria-label="Espaço Café no Tripadvisor" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><circle cx="6.5" cy="13" r="4.5" /><circle cx="17.5" cy="13" r="4.5" /><circle cx="6.5" cy="13" r="1.5" /><circle cx="17.5" cy="13" r="1.5" /><path d="m10 17 2 3 2-3M3 9 1 6h5c4-3 8-3 12 0h5l-2 3M11 13h2" /></svg></a></div></div><span className="footer-script script">Bom café,<br />dias melhores.</span></div><div className="footer-bottom wrap"><p>© {new Date().getFullYear()} Espaço Café. Todos os direitos reservados.</p><a href="#inicio">Feito para bons encontros. <ArrowUpRight size={12} /></a></div></footer>
      <dialog ref={dialogRef} className="category-dialog" onClose={() => setSelected(null)} onClick={e => { if (e.target === e.currentTarget) dialogRef.current?.close(); }}>{category && <><button className="dialog-close round" aria-label="Fechar detalhes" onClick={() => dialogRef.current?.close()}><X size={18} /></button><img src={category.image} alt={category.alt} /><div className="dialog-content"><p className="eyebrow">{category.label}</p><h2>{category.title}</h2><p>{category.text}</p><p>Conheça as opções e os valores disponíveis no balcão. Para consultar o cardápio do dia, ligue para a gente.</p>{category.illustrative && <p className="fine-print">Imagem ilustrativa, não representa um produto específico da casa.</p>}<a className="button dark" href="tel:+551433732804">{PHONE} <Phone size={15} /></a></div></>}</dialog>
    </>
  );
}

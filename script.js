const ADDRESS='Av. Dr. Cyro de Mello Camarinha, 437, Centro, Santa Cruz do Rio Pardo – SP, CEP 18900-073';
const PHONE='(14) 3373-2804';
const WHATSAPP='5514998180995';
const whatsappMessage='Olá, Espaço Café! Gostaria de falar com a cafeteria.';
document.querySelectorAll('.whatsapp-icon').forEach(icon=>{icon.innerHTML='<circle cx="12" cy="12" r="9"></circle><path d="M8.7 8.4c.2-.3.5-.4.8-.2l1.2.7c.3.2.4.5.2.8l-.5.8c.6 1.2 1.5 2.1 2.7 2.7l.8-.5c.3-.2.6-.1.8.2l.7 1.2c.2.3.1.6-.2.8-.5.4-1.1.6-1.7.5-2.2-.4-4.2-1.8-5.5-3.7-.8-1.2-1-2.4-.5-3.3.3-.2.7-.4 1.2-.5Z"></path>';});
const MAPS='https://www.google.com/maps/?cid=10587424908340891743';
const categories=[
  {title:'Cafés',label:'UMA PAUSA QUENTINHA',text:'Seu café, no seu tempo. Uma pausa que faz bem.',image:'assets/cafe.jpg',alt:'Bebida de café com chantilly servida no Espaço Café'},
  {title:'Café gelado',label:'LEVE & REFRESCANTE',text:'Para refrescar o dia e prolongar a conversa.',image:'assets/cafe-gelado.jpg',alt:'Bebida gelada com chantilly do Espaço Café'},
  {title:'Brunch e salgados',label:'PARA MATAR A FOME',text:'Do começo do dia àquela fome da tarde.',image:'assets/salgados.jpg',alt:'Salgado servido no Espaço Café'},
  {title:'Bolos e doces',label:'UM FINAL MAIS DOCE',text:'Porque sempre cabe um pouco de doçura.',image:'assets/bolos.jpg',alt:'Imagem ilustrativa de uma fatia de bolo de chocolate',illustrative:true}
];
const menuGrid=document.querySelector('#menu-grid');
menuGrid.innerHTML=categories.map((item,index)=>`<article class="menu-card"><img src="${item.image}" alt="${item.alt}" loading="lazy">${item.illustrative?'<span class="illustrative">Imagem ilustrativa</span>':''}<div class="card-content"><p class="eyebrow">${item.label}</p><h3>${item.title}</h3><p>${item.text}</p><div class="card-bottom"><a class="menu-whatsapp" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Olá, Espaço Café! Gostaria de consultar ${item.title}.`)}" target="_blank" rel="noopener noreferrer">WhatsApp</a><button class="round category-open" data-index="${index}" aria-label="Conhecer ${item.title}"><svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"></path><path d="M7 7h10v10"></path></svg></button></div></div></article>`).join('');
const mapPlace=document.querySelector('.map-place');
mapPlace.parentElement.after(mapPlace);
const footerContact=document.querySelector('.footer-contact');
const footerWhatsapp=document.createElement('a');
footerWhatsapp.className='footer-whatsapp';
footerWhatsapp.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(whatsappMessage)}`;
footerWhatsapp.target='_blank';
footerWhatsapp.rel='noopener noreferrer';
footerWhatsapp.textContent='WhatsApp: (14) 99818-0995';
footerContact.insertBefore(footerWhatsapp,footerContact.querySelector('p'));
const dialog=document.querySelector('#category-dialog');
document.querySelectorAll('.category-open').forEach(button=>button.addEventListener('click',()=>{const item=categories[button.dataset.index];document.querySelector('#dialog-image').src=item.image;document.querySelector('#dialog-image').alt=item.alt;document.querySelector('#dialog-label').textContent=item.label;document.querySelector('#dialog-title').textContent=item.title;document.querySelector('#dialog-text').textContent=item.text;document.querySelector('.dialog-content .whatsapp-button').href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Olá, Espaço Café! Gostaria de consultar ${item.title}.`)}`;dialog.showModal();}));
document.querySelector('#dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
const mobileToggle=document.querySelector('.mobile-toggle');
const nav=document.querySelector('.nav');
mobileToggle.addEventListener('click',()=>{const open=nav.classList.toggle('mobile-open');mobileToggle.setAttribute('aria-expanded',String(open));mobileToggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');mobileToggle.textContent=open?'×':'☰';});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('mobile-open');mobileToggle.setAttribute('aria-expanded','false');mobileToggle.setAttribute('aria-label','Abrir menu');mobileToggle.textContent='☰';}));
function updateOpening(){const now=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Sao_Paulo'}));const day=now.getDay();const minutes=now.getHours()*60+now.getMinutes();const open=day!==0&&(day===6?minutes>=480&&minutes<1050:minutes>=450&&minutes<1110);document.querySelector('#opening-status').textContent=open?'Aberto agora':'Fechado agora';document.querySelector('.opening').classList.toggle('is-open',open);}
updateOpening();setInterval(updateOpening,30000);
document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{const value=button.dataset.copy==='address'?ADDRESS:PHONE;try{await navigator.clipboard.writeText(value);button.textContent=button.dataset.copy==='address'?'✓ Endereço copiado':'✓ Telefone copiado';document.querySelector('#copy-feedback').textContent=`${button.dataset.copy==='address'?'Endereço':'Telefone'} copiado!`;setTimeout(()=>{button.textContent=button.dataset.copy==='address'?'▣ Copiar endereço':'▣ Copiar telefone';},2500);}catch{document.querySelector('#copy-feedback').textContent='Não foi possível copiar. Selecione o texto e copie manualmente.';}}));
document.querySelector('#year').textContent=new Date().getFullYear();

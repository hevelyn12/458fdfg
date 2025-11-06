
// Demo product data (will be replaced by admin in real app)
const sampleProducts = [
  {id:1, title:'Camiseta Roxa Clássica', price:79.90, img:'https://picsum.photos/seed/roxa/800/600', bio:'Tecido suave, corte moderno.'},
  {id:2, title:'Moletom Azul Elegante', price:129.90, img:'https://picsum.photos/seed/azul/800/600', bio:'Conforto e estilo.'}
];

function formatBRL(v){ return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}); }

function renderProducts(){
  const el = document.getElementById('produtos') || document.querySelector('.grid');
  el.innerHTML = '';
  sampleProducts.forEach(p=>{
    const card = document.createElement('div');
    card.className='product card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}" />
      <h4>${p.title}</h4>
      <p>${p.bio}</p>
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong>${formatBRL(p.price)}</strong>
        <button data-id="${p.id}" class="buyBtn">Comprar</button>
      </div>
    `;
    el.appendChild(card);
  });
  document.querySelectorAll('.buyBtn').forEach(b=>{
    b.addEventListener('click', ()=>startCheckout(b.dataset.id));
  });
}

function startCheckout(id){
  const product = sampleProducts.find(p=>p.id==id);
  const addr = prompt('Digite seu endereço completo para envio (ex: Rua, nº, Bairro, Cidade, CEP):');
  if(!addr) return alert('Endereço obrigatório.');

  // Payment selection
  const pay = prompt('Escolha forma de pagamento: 1 - PIX (envie comprovante via WhatsApp)\n2 - Cartão (simulado)\n3 - Boleto (simulado)\nDigite 1, 2 ou 3:');
  if(!pay) return alert('Pagamento cancelado.');

  const order = {
    id: 'PED' + Date.now(),
    product,
    address: addr,
    paymentMethod: pay=='1'?'PIX':(pay=='2'?'Cartão':'Boleto'),
    status: 'Aguardando comprovante',
    createdAt: new Date().toISOString()
  };

  // Save to localStorage (demo)
  const orders = JSON.parse(localStorage.getItem('orders')||'[]');
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));
  alert('Pedido criado: ' + order.id + '\nVocê será direcionado ao WhatsApp para enviar o comprovante se escolheu PIX.');
  // Open WhatsApp chat with pictographed number (user provided)
  window.open('https://wa.me/5511951593078', '_blank');
}

renderProducts();

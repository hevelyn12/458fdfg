
// Simple client-side admin demo (not secure — for demonstration only)
const adminPassword = 'senha123';
const adminUser = 'admin';

function $(id){ return document.getElementById(id); }

function showPanel(){
  $('loginBox').style.display='none';
  $('panel').style.display='block';
  loadProducts();
  loadPayments();
  loadOrders();
}

$('loginBtn').addEventListener('click', ()=>{
  const user = $('user').value.trim();
  const pass = $('pass').value;
  if(user===adminUser && pass===adminPassword) showPanel();
  else alert('Credenciais inválidas.');
});

$('logoutBtn').addEventListener('click', ()=>{
  $('loginBox').style.display='block';
  $('panel').style.display='none';
});

function loadProducts(){
  const area = $('productList');
  area.innerHTML='';
  const prods = JSON.parse(localStorage.getItem('demo_products')||'[]');
  if(prods.length===0){
    // seed with public products
    const seed = [
      {id:1,title:'Camiseta Roxa Clássica',price:79.90,bio:'Tecido suave',img:'https://picsum.photos/seed/roxa/800/600'}
    ];
    localStorage.setItem('demo_products', JSON.stringify(seed));
    renderList(seed);
  } else renderList(prods);

  function renderList(list){
    list.forEach(p=>{
      const d = document.createElement('div');
      d.className='product';
      d.innerHTML = `<strong>${p.title} — R$ ${p.price}</strong>
      <p>${p.bio}</p>
      <img src="${p.img}" style="width:120px;height:80px;object-fit:cover;border-radius:6px"/>
      <div style="margin-top:8px">
        <button class="edit" data-id="${p.id}">Editar</button>
        <button class="del" data-id="${p.id}">Remover</button>
      </div>`;
      area.appendChild(d);
    });
  }
}

function loadPayments(){
  const area = $('payments');
  area.innerHTML='';
  const pays = JSON.parse(localStorage.getItem('demo_payments')||'[]');
  if(pays.length===0){
    const seed = [
      {id:1,method:'PIX',img:'',notes:'Envie o comprovante via WhatsApp.'},
      {id:2,method:'Cartão',img:'',notes:'Cartões aceitos: Visa, Master.'},
      {id:3,method:'Boleto',img:'',notes:'Gerar boleto no momento da compra.'}
    ];
    localStorage.setItem('demo_payments', JSON.stringify(seed));
    renderPayments(seed);
  } else renderPayments(pays);

  function renderPayments(list){
    list.forEach(p=>{
      const d = document.createElement('div');
      d.className='card';
      d.style.marginBottom='8px';
      d.innerHTML = `<strong>${p.method}</strong>
      <p>${p.notes}</p>
      <div style="display:flex;gap:8px;margin-top:8px">
        <input type="file" data-id="${p.id}" class="upload" />
        <button class="saveImg" data-id="${p.id}">Salvar Imagem</button>
      </div>`;
      area.appendChild(d);
    });
  }
}

function loadOrders(){
  const area = $('orders');
  area.innerHTML='';
  const orders = JSON.parse(localStorage.getItem('orders')||'[]').reverse();
  if(orders.length===0){ area.innerHTML='<p>Sem pedidos</p>'; return; }
  orders.forEach(o=>{
    const d=document.createElement('div');
    d.className='card';
    d.innerHTML = `<strong>${o.id} — ${o.paymentMethod}</strong>
      <p>Produto: ${o.product.title} — ${o.product.price}</p>
      <p>Endereco: ${o.address}</p>
      <p>Status: ${o.status}</p>
      <small>Criado em: ${new Date(o.createdAt).toLocaleString()}</small>
      <div style="margin-top:8px">
        <button class="markSent" data-id="${o.id}">Marcar como Enviado</button>
      </div>`;
    area.appendChild(d);
  });
  document.querySelectorAll('.markSent').forEach(b=>{
    b.addEventListener('click',(ev)=>{
      const id = ev.target.dataset.id;
      const orders = JSON.parse(localStorage.getItem('orders')||'[]');
      const idx = orders.findIndex(x=>x.id===id);
      if(idx>-1){ orders[idx].status='Enviado'; localStorage.setItem('orders',JSON.stringify(orders)); loadOrders(); }
    });
  });
}


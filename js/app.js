let adm=false;
const EMJ={"e_burger": "🍔", "e_yaroa": "🍟", "e_papas": "🍟", "e_burrito": "🌯", "e_sand": "🥪", "e_hotdog": "🌭", "e_mofongo": "🥘", "e_parr": "🍖", "e_chich": "🥓"};
for(const k in EMJ)IM[k]="data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="#2A200D"/><text x="100" y="128" font-size="96" text-anchor="middle">'+EMJ[k]+'</text></svg>');
function KS(n){return n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")}
function PIMG(p){return IM["i_"+KS(p[0])]||IM[p[2]]||IM.ph}
const PROTM={n:"PROTEÍNA",min:1,max:1,o:[["Pollo",0],["Res",0]]};
const C=[
["Pa Picar","Riko Burgers",[["Papas Fritas",100,"papas_fritas","Papas fritas.",[]],["Papas Sazonadas",150,"papas_sazonadas","Papas sazonadas.",[]],["Aros de Cebolla",150,"aros_de_cebolla","6 unidades.",[]],["Palitos de Mozzarella",200,"palitos_de_mozzarella","5 unidades.",[]],["Nuggets de Pollo",200,"nuggets_de_pollo","6 unidades.",[]],["Muslitos de Cangrejo",200,"muslitos_de_cangrejo","4 unidades.",[]]]],
["Más Riko","Riko Burgers",[["Papas Supremas",350,"papas_supremas","Papas fritas cargadas. Elige tu tipo.",[{"n":"TIPO","min":1,"max":1,"o":[["Res",0],["Pollo",0],["Pollo & Tocino",0],["Angus",150],["Mixta",150]]}]],["Canasticas de Plátano (5 Unidades)",350,"canasticas_de_platano_5_unidades","5 canasticas de plátano. No disponible para delivery. Elige tu relleno.",[{"n":"RELLENO","min":1,"max":1,"o":[["Pollo",0],["Pollo y Tocino",0],["Pulled Pork",0]]}]],["Burritos",350,"burritos","Burrito cortado en dos. Elige tu relleno.",[{"n":"RELLENO","min":1,"max":1,"o":[["Pollo",0],["Pollo y Tocino",0],["Pulled Pork",0]]}]],["Tacos",350,"tacos","3 unidades. Elige tu relleno.",[{"n":"RELLENO","min":1,"max":1,"o":[["Pollo",0],["Pollo y Tocino",0],["Pulled Pork",0]]}]],["Quesadillas",350,"quesadillas","Quesadilla cortada en tres. Elige tu relleno.",[{"n":"RELLENO","min":1,"max":1,"o":[["Pollo",0],["Pollo y Tocino",0],["Pulled Pork",0]]}]],["Cajita para Niños",250,"cajita_para_ninos","Mini hamburguesa, papas francesas, palitos de mozzarella y nuggets.",[]]]],
["Chimi Lovers","Riko Burgers",[["Chimi Riko",250,"chimi_riko","Carne de res, coleslaw, mayo, honey mustard y queso fundido.",[]],["Mister Chicken",350,"mister_chicken","Pechuga de pollo, coleslaw, mayo, aros de cebolla, honey mustard y queso fundido.",[]],["Pulled Pork Chimi",350,"pulled_pork_chimi","Pulled pork, coleslaw, cebolla caramelizada, queso fundido, honey BBQ y salsa Riko.",[]],["El Tímido",450,"el_timido","Pulled pork, carne de res, coleslaw, queso fundido, cebolla caramelizada, honey BBQ y salsa Riko.",[]],["Chimi Supremo",550,"chimi_supremo","Coleslaw, salsa Riko, doble carne Angus, queso frito, bacon y salsa Philly.",[]]]],
["Chimi Hots","Riko Burgers",[["Don Perro",550,"don_perro","Lo mejor de dos mundos. Coleslaw, salsa Riko, carne de res, salchicha BBQ, olioli de ajo y cilantro, dip dorado (dip de maíz y mozzarella) y tajín.",[]],["Perro Jr",550,"perro_jr","Lo mejor de dos mundos. Coleslaw, salsa Riko, carne de res, salchicha BBQ, mozzarella, dip de piña, bacon y cebolla caramelizada.",[]]]],
["Hamburguesas Clásicas","Riko Burgers",[["Cheeseburger",250,"cheeseburger","Carne de res, queso americano y salsa Riko. Elige sencilla, doble o triple.",[{"n":"TAMAÑO","min":1,"max":1,"o":[["Sencilla",0],["Doble",150],["Triple",300]]}]],["Bacon Cheeseburger",300,"bacon_cheeseburger","Carne de res, queso americano, bacon y salsa Riko. Elige sencilla, doble o triple.",[{"n":"TAMAÑO","min":1,"max":1,"o":[["Sencilla",0],["Doble",150],["Triple",300]]}]]]],
["Hamburguesas de Pollo","Riko Burgers",[["BBQ Chicken Crisp",350,"bbq_chicken_crisp","Pechuga crispy, queso americano, bacon, aros de cebolla, salsa Riko y honey BBQ.",[]],["Chicken Little",350,"chicken_little","Pechuga a la plancha, mozzarella, coleslaw, mayo, honey mustard y salsa Riko.",[]]]],
["Especialidad de la Casa","Riko Burgers",[["Baby Back Burger",700,"baby_back_burger","Carne de res, queso americano, aros de cebolla, coleslaw, salsa Riko, honey BBQ y topping de costilla baby back.",[]],["La Italiana",550,"la_italiana","Doble carne de res, mozzarella, pastrami, salami Genoa, peperoni y salsas pesto y carbonara.",[]],["Base X Bolas",500,"base_x_bolas","Salsa Riko, carne de res, mozzarella, queso frito, plátano maduro, crema agria, bacon, decorada con queso fundido y crispy bacon.",[]],["Angus Burger",500,"angus_burger","Doble carne Angus certificada, doble mozzarella, coleslaw, cebolla caramelizada, salsa Riko y aderezo de chinola.",[]],["Big Riko",500,"big_riko","Doble carne de res, doble queso americano, bacon, cebolla caramelizada, salsa Riko y honey BBQ.",[]],["Trevi",500,"trevi","Carne de res, queso americano, pulled pork, salsa Riko, honey BBQ, topping de queso fundido y crispy bacon.",[]],["Mundialista",500,"mundialista","Carne de res, mozzarella crispy, bacon, aros de cebolla, salsa Riko y miel picante casera.",[]],["La Resbalosa",450,"la_resbalosa","Doble carne de res, mozzarella, sumergida en salsa Philly y crispy bacon.",[]],["Riko Burger",400,"riko_burger","Carne de res, mozzarella, plátano maduro, huevo, cebolla caramelizada, queso fundido y salsa Riko.",[]],["México Lindo",350,"mexico_lindo","Carne de res, queso americano, coleslaw, ají picante en hojuelas, cebolla caramelizada, honey mustard y salsa Philly.",[]]]],
["Cervezas","Riko Burgers",[["The One",150,"the_one","Cerveza fría.",[]],["Presidente",150,"presidente","Cerveza fría.",[]],["5,0",175,"5_0","Cerveza fría.",[]],["Michelob",175,"michelob","Cerveza fría.",[]],["Coors Original",175,"coors_original","Cerveza fría.",[]],["Miller",175,"miller","Cerveza fría.",[]],["Corona",175,"corona","Cerveza fría.",[]],["Modelo Rubia",175,"modelo_rubia","Cerveza fría.",[]],["Modelo Negra",200,"modelo_negra","Cerveza fría.",[]],["Stella Artois",200,"stella_artois","Cerveza fría.",[]],["Heineken",200,"heineken","Cerveza fría.",[]],["Smirnoff",200,"smirnoff","Bebida fría.",[]],["Blue Moon",200,"blue_moon","Cerveza fría.",[]],["9,0",250,"9_0","Cerveza fría.",[]]]],
["Bebidas","Riko Burgers",[["Agua",25,"agua","Agua. Solo para delivery.",[]],["Coca Cola 13 Oz",50,"coca_cola_13_oz","Coca Cola 13 oz. Solo para delivery.",[]],["Coca Cola 2 Lt",200,"coca_cola_2_lt","Coca Cola 2 litros. Solo para delivery.",[]],["Jugos Naturales",125,"jugos_naturales","Jugos naturales. Solo para delivery.",[]]]]
];
const $=s=>document.querySelector(s),f=n=>"RD$ "+n.toLocaleString("es-DO",{minimumFractionDigits:2}),cart=[];let cur=null,qty=1;
$("#lg").src=IM.logo;document.querySelectorAll("img.wai").forEach(i=>i.src=IM.wa);
const CK='<svg width="14" height="14" viewBox="0 0 24 24"><path fill="currentColor" d="M9,20.42L2.79,14.21L5.62,11.38L9,14.77L18.88,4.88L21.71,7.71L9,20.42Z"/></svg>';
const REC=["Jugos Naturales","Nuggets de Pollo","Chicken Little","Big Riko","Mister Chicken","Don Perro","Bacon Cheeseburger"];
function ag(p){return p[5]===false}
function list(){const q=$("#q").value.toLowerCase();let h="",n="";
if(!q){const rc=[];C.forEach((c,ci)=>c[2].forEach((p,pi)=>{if(REC.includes(p[0]))rc.push([REC.indexOf(p[0]),ci,pi,p])}));rc.sort((x,y)=>x[0]-y[0]);
n+='<a href="#" data-c="rec">Nuestra recomendación 😮</a>';
h+='<h2 id="rec">Nuestra recomendación 😮'+(adm?'<button class="recb" data-ad="rec">＋ Agregar</button>':'')+'</h2><div class="rw"><div class="rs">'+rc.map(([,ci,pi,p])=>`<div class="rc${ag(p)?" ag":""}" data-p="${ci}.${pi}"><div class="ri"><img src="${PIMG(p)}" alt="${p[0]}">${ag(p)?'<span class="ago">Agotado</span>':""}<span class="pl">+</span></div><b>${p[1]?f(p[1]):"Consultar"}</b><span>${p[0]}</span></div>`).join("")+'</div><button class="nx" aria-label="Siguiente"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M8.6 16.6L13.2 12 8.6 7.4 10 6l6 6-6 6z"/></svg></button></div>'}
C.forEach((c,ci)=>{const it=c[2].map((p,pi)=>[p,pi]).filter(([p])=>!q||(p[0]+p[3]+c[0]).toLowerCase().includes(q));if(!it.length&&!(adm&&!q))return;n+=`<a href="#" data-c="c${ci}">${c[0]}</a>`;h+=`<h2 id="c${ci}">${c[0]}<small>${c[1]}</small>${admTools(ci)}</h2><div class="grid">`+it.map(([p,pi])=>`<div class="row${ag(p)?" ag":""}" data-p="${ci}.${pi}"><div class="t"><b>${p[0]}</b><p>${p[3]}</p><div class="pr">${p[1]?f(p[1]):"Consultar precio"}</div></div><div class="gi"><img src="${PIMG(p)}" alt="${p[0]}">${ag(p)?'<span class="ago">Agotado</span>':""}<span class="pl">+</span></div></div>`).join("")+"</div>"});
$("#list").innerHTML=h||'<p style="color:var(--f80);margin-top:24px">No encontramos resultados.</p>';$("#nav").innerHTML=n;const nx=$(".nx");const rs=$(".rs");rs&&(rs.insertAdjacentHTML("beforeend",rs.innerHTML),auto(rs,nx));const np=$("#np");if(np)np.textContent=C.reduce((a,c)=>a+c[2].length,0)+" productos";io();reveal()}
let raf;function auto(rs,nx){cancelAnimationFrame(raf);if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;let pos=rs.scrollLeft,hold=false,t;
const pause=ms=>{hold=true;clearTimeout(t);t=setTimeout(()=>{pos=rs.scrollLeft;hold=false},ms)};
["pointerdown","touchstart","wheel"].forEach(ev=>rs.addEventListener(ev,()=>pause(2500),{passive:true}));
rs.addEventListener("mouseenter",()=>{hold=true;clearTimeout(t)});rs.addEventListener("mouseleave",()=>pause(300));
rs.addEventListener("scroll",()=>{const h=rs.scrollWidth/2;if(rs.scrollLeft>=h)rs.scrollLeft-=h});
nx&&(nx.onclick=e=>{e.stopPropagation();pause(1500);rs.scrollBy({left:320,behavior:"smooth"})});
const step=()=>{if(!rs.isConnected)return;if(!hold&&!adm&&$("#home").classList.contains("on")){const h=rs.scrollWidth/2;pos+=.6;if(pos>=h)pos-=h;rs.scrollLeft=pos}raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)}
let rvo;function reveal(){rvo&&rvo.disconnect();rvo=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");rvo.unobserve(x.target);setTimeout(()=>x.target.style.removeProperty("--d"),700)}}),{threshold:.05});document.querySelectorAll("#list h2,#list .row,#list .rw").forEach((el,i)=>{el.classList.add("rv");el.style.setProperty("--d",(i%4)*60+"ms");rvo.observe(el)})}
let ob;function io(){ob&&ob.disconnect();ob=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){document.querySelectorAll("#nav a").forEach(a=>a.classList.toggle("on",a.dataset.c==x.target.id));const a=$("#nav a.on");a&&$("#nav").scrollTo({left:a.offsetLeft-30,behavior:"smooth"})}}),{rootMargin:"-70px 0px -80% 0px"});document.querySelectorAll("h2").forEach(h=>ob.observe(h))}
function show(v){document.querySelectorAll(".view").forEach(e=>e.classList.toggle("on",e.id==v));if(v=="prod")scrollTo({top:0,behavior:"instant"});bar()}
function open_(k){const[ci,pi]=k.split(".");if(ag(C[ci][2][pi]))return;cur=C[ci][2][pi];qty=1;$("#pim").src=PIMG(cur);$("#phn").textContent=$("#pt").textContent=cur[0];$("#pd").textContent=cur[3];$("#pp").textContent=cur[1]?f(cur[1]):"Consultar precio";
$("#mods").innerHTML=cur[4].map((m,i)=>`<div class="pn open" data-m="${i}"><button class="ph2" data-t><div><div class="ct">${m.n}</div><div class="va">${m.min?"Seleccione mínimo "+m.min+" opciones":"Seleccione hasta "+m.max+" opciones"}</div></div><span class="rt"><span class="chip">${m.min?"Obligatorio":"Opcional"}</span><span class="arr"><svg width="16" height="16" viewBox="0 0 24 24"><path d="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z"/></svg></span></span></button><div class="pb"><div><div class="og">${m.o.map((o,j)=>`<label class="opt"><input type="checkbox" data-i="${i}" data-j="${j}"><span class="bx">${CK}</span><span class="ol">${o[0]}${o[1]?`<b>+ ${f(o[1])}</b>`:""}</span></label>`).join("")}</div></div></div></div>`).join("");
window._y=scrollY;upd();show("prod");try{history.pushState({p:1},"")}catch(e){}}
function sel(){return cur[4].map((m,i)=>m.o.filter((o,j)=>document.querySelector(`input[data-i="${i}"][data-j="${j}"]`)?.checked))}
function unit(){return cur[1]+sel().flat().reduce((s,o)=>s+o[1],0)}
function upd(){$("#qn").textContent=qty;$("#mn").disabled=qty<=1;const s=sel();cur[4].forEach((m,i)=>{const c=document.querySelector(`.pn[data-m="${i}"] .chip`);c.classList.toggle("ok",s[i].length>=m.min&&m.min>0);if(s[i].length>=m.min)document.querySelector(`.pn[data-m="${i}"] .va`).classList.remove("err")});$("#ap").textContent=cur[1]?f(unit()*qty):"";$("#add").firstElementChild.textContent=cur[1]?"Agregar":"Consultar por WhatsApp"}
document.addEventListener("change",e=>{const t=e.target;if(t.dataset.i===undefined)return;const m=cur[4][t.dataset.i],ch=[...document.querySelectorAll(`input[data-i="${t.dataset.i}"]`)];if(t.checked&&ch.filter(c=>c.checked).length>m.max){if(m.max==1)ch.forEach(c=>c!==t&&(c.checked=false));else t.checked=false}upd()});
document.addEventListener("click",e=>{const t=e.target,r=t.closest("[data-p]");if(r){if(r.classList.contains("ag"))return;return open_(r.dataset.p)}if(t.closest("[data-back]"))return back_();const h=t.closest("[data-t]");if(h)h.parentElement.classList.toggle("open");const a=t.closest("#nav a");if(a){e.preventDefault();$("#"+a.dataset.c).scrollIntoView()}
const b=t.closest(".add");if(b){const rc=b.getBoundingClientRect(),d=document.createElement("span");d.className="rip";const z=Math.max(rc.width,rc.height);d.style.cssText=`width:${z}px;height:${z}px;left:${e.clientX-rc.left-z/2}px;top:${e.clientY-rc.top-z/2}px`;b.appendChild(d);setTimeout(()=>d.remove(),600)}});
$("#mn").onclick=()=>{if(qty>1){qty--;upd();bmp($("#qn"))}};$("#pl").onclick=()=>{if(qty<99){qty++;upd();bmp($("#qn"))}};
$("#add").onclick=()=>{if(cur&&ag(cur)){toast("Este producto está agotado");return}const s=sel();for(let i=0;i<cur[4].length;i++){if(s[i].length<cur[4][i].min){const p=document.querySelector(`.pn[data-m="${i}"]`);p.classList.add("open","shake");p.querySelector(".va").classList.add("err");setTimeout(()=>p.classList.remove("shake"),400);p.scrollIntoView({block:"center"});toast("Selecciona las opciones obligatorias");return}}
if(!cur[1]){go("https://wa.me/"+WAN+"?text="+encodeURIComponent("Hola, quiero consultar: "+cur[0]));return}
const it={n:cur[0],q:qty,u:unit(),o:s.flat().map(o=>o[0]).join(", ")},ex=cart.find(x=>x.n==it.n&&x.o==it.o&&x.u==it.u);ex?ex.q+=it.q:cart.push(it);
toast("Agregado al pedido ✓");back_();setTimeout(()=>{const b=$("#bar");b.classList.remove("bp");void b.offsetWidth;b.classList.add("bp")},120)};
function tot(){return cart.reduce((s,e)=>s+e.q*e.u,0)}/* ===== CARRITO PERSISTENTE (CARRITO-PERSISTENTE): el carrito sobrevive a la recarga ===== */
const CART_KEY="rikoburgers_cart";
function guardarCarrito(){try{if(!cart.length)localStorage.removeItem(CART_KEY);else localStorage.setItem(CART_KEY,JSON.stringify(cart))}catch(e){}}
function restaurarCarrito(){try{const s=localStorage.getItem(CART_KEY);if(!s)return;const a=JSON.parse(s);if(!Array.isArray(a))return;cart.splice(0,cart.length,...a.filter(e=>e&&typeof e.n==="string"&&typeof e.q==="number"&&typeof e.u==="number"))}catch(e){}}
function bar(){const b=$("#bar"),n=cart.reduce((s,e)=>s+e.q,0);b.style.display=n&&$("#home").classList.contains("on")?"flex":"none";b.innerHTML=`<span><span class="n">${n}</span>Ver pedido</span><span>${f(tot())}</span>`;guardarCarrito()}
function cls(){sincronizarOferta();$("#cls").innerHTML=cart.map((e,i)=>`<div class="cl"><div>${e.n}${e.o?`<small>${esc(e.o)}</small>`:""}${e.gratis?`<small>GRATIS · ${esc(e.oferta||"Oferta del día")}</small>`:""}${e.c?`<small>“${esc(e.c)}”</small>`:""}<button data-d="${i}">Quitar</button></div><div class="cr"><b>${f(e.q*e.u)}</b><div class="mq"><button data-q="${i}" data-s="-1">−</button><span>${e.q}</span><button data-q="${i}" data-s="1">+</button></div></div></div>`).join("")||'<p style="color:var(--f80)">Tu pedido está vacío.</p>';$("#ct").textContent=f(tot());bar();updCheckout();guardarCarrito()}
document.addEventListener("click",e=>{const d=e.target.dataset.d,q=e.target.dataset.q;if(d!==undefined){cart.splice(d,1);cls();if(!cart.length)shut($("#sh"))}if(q!==undefined){const it=cart[q];it.q+=+e.target.dataset.s;if(it.q<1)cart.splice(q,1);cls();if(!cart.length)shut($("#sh"))}});
$("#bar").onclick=()=>{cls();$("#sh").classList.add("on")};$("#cx").onclick=()=>shut($("#sh"));$("#sh").addEventListener("click",e=>{if(e.target.id=="sh")shut($("#sh"))});
/* TIEMPO-ESTIMADO: tiempo estimado de entrega. */
/* ===== PEDIDO: servicio, pago y ubicación (lo que necesita el bot) ===== */
const NEGOCIO_LA=19.2150705,NEGOCIO_LO=-70.5291931,DISTANCIA_MAX_M=7000;let PEDIDO_MINIMO=50;
const TARIFAS_FALLBACK=[[0,150,50],[151,350,75],[351,2200,100],[2201,2299,100],[2300,3100,125],[3101,3199,125],[3200,4400,150],[4401,4499,150],[4500,5000,175],[5001,5500,200],[5501,5599,200],[5600,6400,250],[6401,6499,250],[6500,7000,300]];
let TARIFAS=TARIFAS_FALLBACK;
let servicio="domicilio",pago="efectivo",banco="",gps=null,distM=null,feeEst=null,feeExacta=false;
const DISTANCIA_URL="https://n8n-riko.duckdns.org/webhook/menu-distancia-b94b8ca5258151c4a0ab5b655b5b52e6";
function distMts(la1,lo1,la2,lo2){const R=6371000,r=d=>d*Math.PI/180,a=Math.sin(r(la2-la1)/2)**2+Math.cos(r(la1))*Math.cos(r(la2))*Math.sin(r(lo2-lo1)/2)**2;return 2*R*Math.asin(Math.sqrt(a))}
function costoDelivery(d){if(d==null||d>DISTANCIA_MAX_M)return null;const t=TARIFAS.find(t=>d>=t[0]&&d<=t[1]);return t?t[2]:null}
/* TARJETA-7: la tarjeta sí se acepta a domicilio, con 7% solo sobre la comida. */
const RECARGO_TARJETA=0.07;
function recargoTarjeta(){return pago=="tarjeta"&&servicio=="domicilio"?Math.round(tot()*RECARGO_TARJETA*100)/100:0}
function totalPagar(){return tot()+(servicio=="domicilio"&&feeEst?feeEst:0)+recargoTarjeta()}
/* ===== OFERTAS POR DÍA (OFERTAS-DIA): lunes Nuggets gratis, martes Palitos gratis =====
   Regla por día de la semana (fecha local del navegador). El gratis es UNO
   ADICIONAL a RD$0: si el usuario ya pidió ese producto, no se descuenta el
   que pagó, se agrega otra línea gratis. */
const OFERTAS_DIA={1:{nombre:"Lunes de Nuggets",gratis:"Nuggets de pollo"},2:{nombre:"Martes de Palitos",gratis:"Palitos de mozzarella"}};
const CAT_OFERTA=["Chimi Lovers","Chimi Hots","Hamburguesas Clásicas","Hamburguesas de Pollo","Especialidad de la Casa"];
function catDe(nombre){for(const c of C)for(const p of c[2])if(p[0]===nombre)return c[0];return null}
function ofertaHoy(fecha){const d=(fecha||new Date()).getDay();return OFERTAS_DIA[d]||null}
function calificaOferta(it){return!!it&&it.n!=="Cheeseburger"&&CAT_OFERTA.includes(catDe(it.n))}
function ofertaAplicable(items,fecha){const of=ofertaHoy(fecha);if(!of)return null;if(!items.some(e=>calificaOferta(e)))return null;return of}
function sincronizarOferta(fecha){const of=ofertaAplicable(cart.filter(e=>!e.gratis),fecha);const ex=cart.find(e=>e.gratis);if(of&&!ex)cart.push({n:of.gratis,q:1,u:0,o:"",gratis:true,oferta:of.nombre});else if(!of&&ex)cart.splice(cart.indexOf(ex),1);else if(of&&ex&&ex.n!==of.gratis){cart.splice(cart.indexOf(ex),1);cart.push({n:of.gratis,q:1,u:0,o:"",gratis:true,oferta:of.nombre})}}
function locUI(t,c){const s=$("#lst");s.textContent=t;s.className="ls "+(c||"");$("#lbtn").classList.toggle("ok",c=="ok")}
function mostrarFee(){const e=$("#lfee");if(!e)return;
if(distM==null){e.textContent="";e.className="ls";return}
if(distM>DISTANCIA_MAX_M){e.textContent="No hacemos delivery hasta ahí (más de 7 km).";e.className="ls err";return}
if(feeEst==null){e.textContent="El costo del delivery te lo confirma el bot por WhatsApp.";e.className="ls";return}
if(feeExacta){e.textContent="Delivery: "+f(feeEst);e.className="ls ok";return}
e.textContent="Delivery estimado: "+f(feeEst)+" · el bot te confirma el total exacto.";e.className="ls ok"}
async function pedirDistancia(la,lo){try{const c=new AbortController();const t=setTimeout(()=>c.abort(),10000);const r=await fetch(DISTANCIA_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({lat:la,lng:lo}),signal:c.signal});clearTimeout(t);if(!r.ok)return null;const j=await r.json();return j&&j.ok===true&&Number.isFinite(j.distancia_m)?j.distancia_m:null}catch(e){return null}}
function getLoc(){return new Promise(r=>{if(!navigator.geolocation){locUI("Tu navegador no permite obtener la ubicación.","err");return r(null)}locUI("Obteniendo ubicación…");navigator.geolocation.getCurrentPosition(async p=>{gps={la:p.coords.latitude,lo:p.coords.longitude};const dExacta=await pedirDistancia(gps.la,gps.lo);if(dExacta!=null){distM=Math.round(dExacta);feeExacta=true}else{distM=Math.round(distMts(NEGOCIO_LA,NEGOCIO_LO,gps.la,gps.lo));feeExacta=false}feeEst=costoDelivery(distM);locUI("✓ Ubicación lista (se enviará como enlace de Google Maps)","ok");$("#lbtn").textContent="📍 Actualizar mi ubicación";mostrarFee();updCheckout();r(gps)},e=>{gps=null;distM=null;feeEst=null;feeExacta=false;locUI(e.code==1?"Permiso denegado. Activa la ubicación en tu navegador para pedir a domicilio.":"No se pudo obtener la ubicación. Intenta de nuevo.","err");mostrarFee();updCheckout();r(null)},{enableHighAccuracy:true,timeout:15000,maximumAge:0})})}
function updCheckout(){
document.querySelectorAll("#dsv button").forEach(b=>b.classList.toggle("on",b.dataset.sv==servicio));
document.querySelectorAll("#dpg button").forEach(b=>{b.classList.toggle("on",b.dataset.pg==pago)});
document.querySelectorAll("#dbcos button").forEach(b=>b.classList.toggle("on",b.dataset.bc==banco));
$("#dloc").classList.toggle("on",servicio=="domicilio");
$("#dpgc").style.display=pago=="efectivo"?"":"none";
$("#dbco").style.display=pago=="transferencia"?"":"none";
const mn=$("#lmin");
if(servicio=="domicilio"&&cart.length&&tot()<PEDIDO_MINIMO){mn.textContent="El pedido mínimo para delivery es "+f(PEDIDO_MINIMO)+" (llevas "+f(tot())+").";mn.className="ls err";mn.style.display=""}
else{mn.textContent="";mn.style.display="none"}
const pc=$("#pgc"),cv=$("#pgcv");
if(pago=="efectivo"&&pc.value){const v=+pc.value,tp=totalPagar();
if(v>=tp){cv.textContent="Tu cambio: "+f(v-tp);cv.className="ls ok"}
else{cv.textContent="Con eso no cubres el total ("+f(tp)+").";cv.className="ls err"}}
else if(cv)cv.textContent="";
const lr=$("#lrec"),lt=$("#ltot"),rc=recargoTarjeta();
if(lr){if(rc>0){lr.textContent="Recargo tarjeta (7% sobre la comida): "+f(rc)+" · el delivery lleva el Verifone para cobrar con tarjeta.";lr.style.display=""}else{lr.textContent="";lr.style.display="none"}}
if(lt){if(rc>0){lt.textContent="Total a pagar: "+f(totalPagar());lt.style.display=""}else{lt.textContent="";lt.style.display="none"}}
}
document.querySelectorAll("#dsv button").forEach(b=>b.onclick=()=>{servicio=b.dataset.sv;updCheckout()});
document.querySelectorAll("#dpg button").forEach(b=>b.onclick=()=>{if(b.disabled)return;pago=b.dataset.pg;updCheckout()});
document.querySelectorAll("#dbcos button").forEach(b=>b.onclick=()=>{banco=b.dataset.bc;updCheckout()});
$("#pgc").addEventListener("input",updCheckout);
$("#lbtn").onclick=()=>{gps=null;distM=null;feeEst=null;feeExacta=false;getLoc()};
updCheckout();
function armarMensaje(items,datos){let m="Hola Riko Burgers 👋, quiero hacer este pedido:\n\n";
items.forEach(e=>{m+=`• ${e.q} × ${e.n} – ${f(e.q*e.u)}\n`+(e.o?`   ${e.o}\n`:"")+(e.gratis?`   ${e.oferta||"Oferta del día"} · GRATIS\n`:"")});
m+=`\nTotal de la comida: ${f(datos.totalComida)}`;
if(datos.recargo)m+=`\nRecargo tarjeta (7% sobre la comida): ${f(datos.recargo)}\nTotal a pagar: ${f(datos.totalComida+(datos.feeEst||0)+datos.recargo)}`;
if(datos.nombre)m+=`\nNombre: ${datos.nombre}`;
m+=`\nServicio: ${datos.servicio=="domicilio"?"A domicilio":datos.servicio=="recogida"?"Para llevar":"En el local"}`;
if(datos.pago=="efectivo")m+=`\nPago: Efectivo (paga con ${f(datos.pagaCon)})`;
else if(datos.pago=="transferencia")m+=`\nPago: Transferencia (${datos.banco})`;
else m+=`\nPago: Tarjeta${datos.servicio=="domicilio"?" (a domicilio)":" (en el local)"}`;
if(datos.servicio=="domicilio"&&datos.feeEst!=null)m+=`\n${datos.feeExacta?"Delivery":"Delivery estimado"}: ${f(datos.feeEst)}`;
if(datos.servicio=="domicilio"&&datos.gps)m+=`\n📍 Ubicación: https://www.google.com/maps?q=${datos.gps.la},${datos.gps.lo}`;
if(datos.servicio=="domicilio"&&datos.referencia)m+=`\nReferencia: ${datos.referencia}`;
return m}
$("#send").onclick=async()=>{
sincronizarOferta();
if(!cart.length)return;
if(servicio=="domicilio"&&tot()<PEDIDO_MINIMO){toast("El pedido mínimo para delivery es "+f(PEDIDO_MINIMO));return}
if(servicio=="domicilio"){if(!gps)await getLoc();if(!gps){toast("Toca “Enviar mi ubicación” para el delivery");return}
if(distM!=null&&distM>DISTANCIA_MAX_M){toast("No hacemos delivery hasta ahí");return}}
if(pago=="efectivo"){const v=+($("#pgc").value||0);if(!v){toast("¿Con cuánto pagas?");$("#pgc").focus();return}
if(v<totalPagar()){toast("Con eso no cubres el total ("+f(totalPagar())+")");return}}
if(pago=="transferencia"&&!banco){toast("Elige el banco");return}
const m=armarMensaje(cart,{totalComida:tot(),recargo:recargoTarjeta(),nombre:$("#nm").value.trim(),servicio,pago,pagaCon:+($("#pgc").value||0),banco,feeEst,feeExacta,gps,referencia:$("#lref").value.trim()});
go("https://wa.me/"+WAN+"?text="+encodeURIComponent(m))};
addEventListener("popstate",()=>{show("home");scrollTo({top:window._y||0,behavior:"instant"})});$("#q").oninput=list;restaurarCarrito();list();bar();

/* HORARIO: [texto, abre (min desde 00:00), cierra]. Domingo=0 ... Sábado=6. Edita aquí si cambian las horas. */
let HR=[["6:00 PM - 12:00 AM",1080,1440],["6:00 PM - 11:00 PM",1080,1380],["6:00 PM - 11:00 PM",1080,1380],["Cerrado",0,0],["6:00 PM - 11:00 PM",1080,1380],["6:00 PM - 12:00 AM",1080,1440],["6:00 PM - 12:00 AM",1080,1440]],TZ="America/Santo_Domingo",WAN="18498823220",MAP="https://maps.app.goo.gl/MxFfnn74w3R4chGm8",LINKS={ig:"https://www.instagram.com/rikoburgerslv/"},DIAS=["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
function now(){const p=new Intl.DateTimeFormat("en-US",{timeZone:TZ,weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()),g=t=>p.find(x=>x.type==t).value;return{d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(g("weekday")),m:(+g("hour")%24)*60+ +g("minute")}}
function isOpen(){const t=now(),h=HR[t.d],q=HR[(t.d+6)%7],L=x=>x[4]!=null?x[4]:x[2];return(t.m>=h[1]&&t.m<h[2])||(h[3]!=null&&t.m>=h[3]&&t.m<h[4])||t.m<L(q)-1440}
function abHTML(){const o=isOpen();return `<span class="ab${o?"":" off"}"><i></i>${o?"Abierto":"Cerrado"}</span>`}
function setAb(){const e=$("#ab");if(!e)return;const o=isOpen();e.className="ab"+(o?"":" off");e.innerHTML="<i></i>"+(o?"Abierto":"Cerrado")}
function go(u){window.open(u,"_blank")||(location.href=u)}
function back_(){if(history.state&&history.state.p)history.back();else{show("home");scrollTo({top:window._y||0,behavior:"instant"})}}
function shut(el){if(!el.classList.contains("on")||el.classList.contains("out"))return;if(el.id=="md")applyTheme();el.classList.add("out");setTimeout(()=>el.classList.remove("on","out","pv"),200)}
function bmp(el){el.classList.remove("bump");void el.offsetWidth;el.classList.add("bump")}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
addEventListener("keydown",e=>{if(e.key=="Escape"){shut($("#md"));shut($("#sh"));cerrarRuleta()}});
function toast(t){const e=$("#tt");e.textContent=t;e.classList.add("on");clearTimeout(window._t);window._t=setTimeout(()=>e.classList.remove("on"),2200)}
function modal(t,h){applyTheme();$("#md").classList.remove("pv");$("#mdt").textContent=t;$("#mdb").innerHTML=h;$("#md").classList.add("on")}
const SOC=`<div class="ic"><button data-act="wa" aria-label="WhatsApp"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3.3 17.3 1.7 22.3 6.9 20.9A10.4 10.4 0 1 0 3.3 17.3Z"/><path d="M8 6.5h1.3l1.2 2.7-.8 1c.8 1.6 1.9 2.6 3.3 3.2l1-.9 2.8 1.3c.1 1.4-.9 2.5-2.5 2.6-4.1-.3-7.4-3.3-7.6-7.2-.1-1.5.7-2.6 1.3-2.7Z"/></svg></button><button data-act="ig"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/></svg></button><button data-act="map" aria-label="Ubicación"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg></button><button data-act="share" style="border:0;background:none"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 11l8-4M8 13l8 4"/></svg></button></div>`;
document.addEventListener("click",e=>{const t=e.target;if(t.id=="md"||t.id=="mdx")return shut($("#md"));
const g=t.closest("[data-go]");if(g){shut($("#md"));if($("#q").value){$("#q").value="";$("#qw").classList.remove("on");list()}const el=document.getElementById(g.dataset.go);el&&el.scrollIntoView();return}
const b=t.closest("[data-act]");if(!b)return;const a=b.dataset.act;
if(a=="wa")go("https://wa.me/"+WAN+"?text="+encodeURIComponent("Hola Riko Burgers 👋"));
else if(a=="map")go(MAP);
else if(a=="ig")LINKS[a]?go(LINKS[a]):toast("Enlace no disponible por ahora");
else if(a=="srch"){const w=$("#qw"),on=w.classList.toggle("on");if(on)$("#q").focus();else if($("#q").value){$("#q").value="";list()}}
else if(a=="cats")modal("Categorías",C.map((c,i)=>`<button class="cat" data-go="c${i}">${c[0]}</button>`).join(""));
else if(a=="share"){const u=location.href;navigator.share?navigator.share({title:"Riko Burgers",url:u}).catch(()=>{}):(navigator.clipboard&&navigator.clipboard.writeText(u),toast("Enlace copiado"))}
else if(a=="ru")abrirRuleta();
else if(a=="inf"){const h=now().d;modal("Información",`${abHTML()}<div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px"><b style="font-size:20px">${esc(NAME)}</b><img src="${IM.logo}" width="40" height="40" style="border-radius:8px;object-fit:cover"></div>${SOC}<hr><h4>Tipos de servicio</h4><div class="sv"><b>A domicilio</b></div><div class="sv"><b>Para llevar</b></div><div class="sv"><b>En el local</b></div><h4>Métodos de pago</h4><div class="sv"><b>Efectivo</b></div><div class="sv"><b>Transferencia</b></div><div class="sv"><b>Tarjeta</b> (a domicilio con 7% de recargo sobre la comida)</div><div class="sv"><b>Tiempo estimado: 15 a 35 minutos aproximadamente</b></div><h4>Horarios de atención</h4>${DIAS.map((d,i)=>`<div class="dy${i==h?" hoy":""}"><span>${d}</span><span>${HR[i][0]}</span></div>`).join("")}`)}
});

/* ===== ADMIN ===== */
const PW="",MODS={none:[],prot:[PROTM]},IMc={},SAVED={"t":1796218711280,"C":[["HAMBURGUESA DE TEMPORADA","Riko Burgers",[["LA NOCHEBUENA",600.0,"la_nochebuena","",[],true]]],["Pa Picar","Riko Burgers",[["Papas fritas",100.0,"papas_fritas","Papas fritas.",[],true],["Papas sazonadas",150.0,"papas_sazonadas","Papas sazonadas.",[],true],["Aros de cebolla",150.0,"aros_de_cebolla","6 unidades",[],true],["Palitos de mozzarella",200.0,"palitos_de_mozzarella","5 unidades",[],true],["Nuggets de pollo",200.0,"nuggets_de_pollo","6 unidades",[],true],["Muslitos de cangrejo",200.0,"muslitos_de_cangrejo","4 unidades",[],true],["Papas fritas con queso fundido",150.0,"papas_fritas_con_queso_fundido","",[],true],["Papas fritas con queso fundido y crispy bacon",200.0,"papas_fritas_con_queso_fundido_y_crispy_bacon","",[],true],["Nuggets con papas fritas",300.0,"nuggets_con_papas_fritas","",[],true]]],["Más Riko","Riko Burgers",[["Papas supremas de res",350.0,"papas_supremas","",[],true],["Papas supremas de pollo",350.0,"papas_supremas","",[],true],["Papas supremas de pollo y tocino",350.0,"papas_supremas","",[],true],["Papas supremas de Angus",500.0,"papas_supremas","",[],true],["Papas supremas mixta",500.0,"papas_supremas","",[],true],["Canasticas de plátano de pollo",350.0,"canasticas_de_platano_5_unidades","5 unidades",[],true],["Canasticas de plátano de pollo y tocino",350.0,"canasticas_de_platano_5_unidades","5 unidades",[],true],["Canasticas de plátano de pulled pork",350.0,"canasticas_de_platano_5_unidades","5 unidades",[],true],["Burrito de pollo",350.0,"burritos","Cortado en dos",[],true],["Burrito de pollo y tocino",350.0,"burritos","Cortado en dos",[],true],["Burrito de pulled pork",350.0,"burritos","Cortado en dos",[],true],["Tacos de pollo",350.0,"tacos","3 unidades",[],true],["Tacos de pollo y tocino",350.0,"tacos","3 unidades",[],true],["Tacos de pulled pork",350.0,"tacos","3 unidades",[],true],["Quesadilla de pollo",350.0,"quesadillas","Cortada en tres",[],true],["Quesadilla de pollo y tocino",350.0,"quesadillas","Cortada en tres",[],true],["Quesadilla de pulled pork",350.0,"quesadillas","Cortada en tres",[],true],["Cajita para niños",250.0,"cajita_para_ninos","Mini hamburguesa, papas francesas, palitos de mozzarella y nuggets",[],true]]],["Chimi Lovers","Riko Burgers",[["Chimi Riko",250.0,"chimi_riko","Carne de res, coleslaw, mayo, honey mustard y queso fundido. Incluye papas fritas.",[],true],["Mister Chicken",350.0,"mister_chicken","Pechuga de pollo, coleslaw, mayo, aros de cebolla, honey mustard y queso fundido",[],true],["Pulled Pork Chimi",350.0,"pulled_pork_chimi","Pulled pork, coleslaw, cebolla caramelizada, queso fundido, honey BBQ y salsa Riko",[],true],["El Tímido",450.0,"el_timido","Pulled pork, carne de res, coleslaw, queso fundido, cebolla caramelizada, honey BBQ y salsa Riko",[],true],["Chimi Supremo",550.0,"chimi_supremo","Coleslaw, salsa Riko, doble carne Angus, queso frito, bacon y salsa Philly",[],true]]],["Chimi Hots","Riko Burgers",[["Don Perro",550.0,"don_perro","Coleslaw, salsa Riko, carne de res, salchicha BBQ, olioli de ajo y cilantro, dip dorado (dip de maíz y mozzarella), tajiín",[],true],["Perro Jr",550.0,"perro_jr","Coleslaw, salsa Riko, carne de res, salchicha BBQ, mozzarella, dip de piña, bacon y cebolla caramelizada",[],true]]],["Hamburguesas Clásicas","Riko Burgers",[["Cheeseburger",250.0,"cheeseburger","Carne de res, queso americano y salsa Riko",[],true],["Cheeseburger doble",400.0,"cheeseburger","Carne de res, queso americano y salsa Riko",[],true],["Cheeseburger triple",550.0,"cheeseburger","Carne de res, queso americano y salsa Riko",[],true],["Bacon Cheeseburger",300.0,"bacon_cheeseburger","Carne de res, queso americano, bacon y salsa Riko",[],true],["Bacon Cheeseburger doble",450.0,"bacon_cheeseburger","Carne de res, queso americano, bacon y salsa Riko",[],true],["Bacon Cheeseburger triple",600.0,"bacon_cheeseburger","Carne de res, queso americano, bacon y salsa Riko",[],true]]],["Hamburguesas de Pollo","Riko Burgers",[["BBQ Chicken Crisp",350.0,"bbq_chicken_crisp","Pechuga crispy, queso americano, bacon, aros de cebolla, salsa Riko y honey BBQ",[],true],["Chicken Little",350.0,"chicken_little","Pechuga a la plancha, mozzarella, coleslaw, mayo, honey mustard y salsa Riko",[],true]]],["Especialidad de la Casa","Riko Burgers",[["Baby Back Burger",700.0,"baby_back_burger","Carne de res, aros de cebolla, coleslaw, salsa Riko, honey BBQ y topping de costilla baby back",[],true],["La Italiana",550.0,"la_italiana","Doble carne de res, mozzarella, pastrami, salami Genoa, peperoni, salsas pesto y carbonara",[],true],["Base X Bolas",500.0,"base_x_bolas","Salsa Riko, carne de res, mozzarella, queso frito, plátano maduro frito, crema agria, bacon, decorada con queso fundido y crispy bacon. Acompañada de papas fritas.",[],true],["Angus Burger",500.0,"angus_burger","Doble carne Angus certificada, doble mozzarella, coleslaw, cebolla caramelizada, salsa Riko y aderezo de chinola",[],true],["Big Riko",500.0,"big_riko","Doble carne de res, doble queso americano, bacon, cebolla caramelizada, salsa Riko y honey BBQ",[],true],["Trevi",500.0,"trevi","Carne de res, queso americano, pulled pork, salsa Riko, honey BBQ, topping de queso fundido y crispy bacon. Acompañada de papas fritas.",[],true],["Mundialista",500.0,"mundialista","Carne de res, mozzarella crispy, bacon, aros de cebolla, salsa Riko y miel picante casera. Viene con palitos de mozzarella.",[],true],["La Resbalosa",450.0,"la_resbalosa","Doble carne de res, mozzarella, sumergida en salsa Philly y crispy bacon",[],true],["Riko Burger",400.0,"riko_burger","Carne de res, mozzarella, plátano maduro, huevo, cebolla caramelizada, queso fundido y salsa Riko",[],true],["México Lindo",350.0,"mexico_lindo","Carne de res, queso americano, coleslaw, ají picante en hojuelas, cebolla caramelizada, honey mustard y salsa Philly",[],true]]],["Cervezas","Riko Burgers",[["The One",150.0,"the_one","Cerveza fría.",[],true],["Presidente",150.0,"presidente","Cerveza fría.",[],true],["5,0",175.0,"5_0","Cerveza fría.",[],true],["Michelob",175.0,"michelob","Cerveza fría.",[],true],["Coors Original",175.0,"coors_original","Cerveza fría.",[],true],["Miller",175.0,"miller","Cerveza fría.",[],true],["Corona",175.0,"corona","Cerveza fría.",[],true],["Modelo Rubia",175.0,"modelo_rubia","Cerveza fría.",[],true],["Modelo Negra",200.0,"modelo_negra","Cerveza fría.",[],true],["Stella Artois",200.0,"stella_artois","Cerveza fría.",[],true],["Heineken",200.0,"heineken","Cerveza fría.",[],true],["Smirnoff",200.0,"smirnoff","Smirnoff. Sabores: Original, Manzana, Blue, Raspberry.",[],true],["Blue Moon",200.0,"blue_moon","Cerveza fría.",[],true],["9,0",250.0,"9_0","Cerveza fría.",[],true]]],["Bebidas","Riko Burgers",[["Agua",25.0,"agua","Agua. Solo para delivery.",[],true],["Coca-Cola 13 oz",50.0,"coca_cola_13_oz","Coca Cola 13 oz. Solo para delivery.",[],true],["Coca-Cola 2 L",200.0,"coca_cola_2_lt","Coca Cola 2 litros. Solo para delivery.",[],true],["Jugo de Limón",125.0,"jugo_de_limon","",[],true],["Jugo de Cereza",125.0,"jugo_de_cereza","",[],false],["Jugo de Chinola",125.0,"jugo_de_chinola","",[],true],["Jugo de Fresa",125.0,"jugo_de_fresa","",[],false]]],["EXTRAS","Riko Burgers",[["Bacon",50.0,"bacon","",[],true],["Cebolla caramelizada",40.0,"cebolla_caramelizada","",[],true],["Plátano maduro",30.0,"platano_maduro","",[],true],["Huevo",20.0,"huevo","",[],true],["Carne",125.0,"carne","",[],true],["Queso americano",30.0,"queso_americano","",[],true],["Mozzarella",30.0,"mozzarella","",[],true],["Queso fundido",50.0,"queso_fundido","",[],true],["Queso de freír",100.0,"queso_de_freir","",[],true],["Salsa Riko",40.0,"salsa_riko","",[],true],["Salsa Philly",40.0,"salsa_philly","",[],true],["Olioli",40.0,"olioli","",[],true],["Honey BBQ",40.0,"honey_bbq","",[],true],["Honey Mustard",40.0,"honey_mustard","",[],true],["Aderezo de chinola",40.0,"aderezo_de_chinola","",[],true],["Miel picante",50.0,"miel_picante","",[],true]]]],"REC":["Riko Burger","Big Riko","Chimi Riko","Papas supremas de pollo y tocino","BBQ Chicken Crisp"],"HR":[["6:00 PM - 11:50 PM",1080,1430],["6:00 PM - 10:50 PM",1080,1370],["6:00 PM - 10:50 PM",1080,1370],["Cerrado",0,0],["6:00 PM - 10:50 PM",1080,1370],["6:00 PM - 11:50 PM",1080,1430],["6:00 PM - 11:50 PM",1080,1430]],"WAN":"18498823220","MAP":"https://maps.app.goo.gl/psEa8hJeWSWwrzQY7","IG":"https://www.instagram.com/rikoburgerslv/","NAME":"RIKO BURGERS","BANNER":"MÁS RIKO\nIMPOSIBLE","SUB":"Hamburguesas · Chimis · Chimi Hots · Pa Picar","TH":{"primary":"#EB9903","p2":"#BC7A02","bg":"#161616","text":"#FFFFFF","bnt":"#000000","onp":"#000000"},"IM":{}};/*SVEND*/
IM.ph="data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="#eee"/><text x="100" y="118" font-size="60" text-anchor="middle">🍔</text></svg>');
let NAME="Riko Burgers",BANNER="MÁS RIKO\nIMPOSIBLE",SUB="Hamburguesas · Chimis · Chimi Hots · Pa Picar",pend=null;
/* ===== PALETA DE COLORES ===== */
const DEF_TH={primary:"#EB9903",p2:"#BC7A02",bg:"#161616",text:"#FFFFFF",bnt:"#000000",onp:"#000000"};
const PRESETS=[["Original Rey Burguer","#F2B01E","#C98F0B","#0D0D0D","#FFFFFF","#000000"],["Rojo oscuro","#E0141C","#B00F16","#0D0D0D","#FFFFFF","#FFFFFF"],["Claro amarillo","#FFC100","#FFB300","#FFFFFF","#000000","#000000"],["Oscuro naranja","#E27D2D","#CF6A1B","#161212","#F5F1EE","#161212"],["Verde","#2BB673","#1A8F57","#FFFFFF","#10201A","#FFFFFF"],["Azul","#1E88E5","#1565C0","#FFFFFF","#0D1B2A","#FFFFFF"],["Morado","#8E44AD","#6C3483","#FFFFFF","#1E1226","#FFFFFF"],["Oscuro rojo","#FF5252","#D32F2F","#15161A","#F2F2F2","#FFFFFF"]];
let TH=Object.assign({},DEF_TH);
const hx=h=>{h=String(h||"").replace("#","");return/^[0-9a-f]{6}$/i.test(h)?h.toUpperCase():null},rgb=h=>[0,2,4].map(i=>parseInt((hx(h)||"000000").substr(i,2),16)),toHex=a=>"#"+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,"0")).join("").toUpperCase(),mixc=(a,b,t)=>{const x=rgb(a),y=rgb(b);return toHex(x.map((v,i)=>v+(y[i]-v)*t))},lum=h=>{const c=rgb(h).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]},autoOnp=p=>lum(p)>.22?"#000000":"#FFFFFF";
function applyTheme(t){t=t||TH;const g=(k,d)=>hx(t[k])?"#"+hx(t[k]):d,p=g("primary",DEF_TH.primary),p2=g("p2",DEF_TH.p2),bg=g("bg",DEF_TH.bg),tx=g("text",DEF_TH.text),bnt=g("bnt",DEF_TH.bnt),onp=t.onp&&t.onp!="auto"&&hx(t.onp)?"#"+hx(t.onp):autoOnp(p),sf=lum(bg)<.4?mixc(bg,"#FFFFFF",.07):"#FFFFFF",s=document.documentElement.style,set=(k,v)=>s.setProperty(k,v);
set("--primary",p);set("--p2",p2);set("--p12",p+"1F");set("--p32",p+"52");set("--p60",p+"99");set("--pd",mixc(p,"#000000",.22));set("--bg",bg);set("--sf",sf);
set("--f",tx);set("--f80",tx+"CC");set("--f50",tx+"80");set("--f24",tx+"3D");set("--f12",tx+"1F");set("--f8",tx+"14");set("--f4",tx+"0A");set("--bnt",bnt);set("--onp",onp);
const m=document.querySelector('meta[name="theme-color"]');m&&m.setAttribute("content",p)}
function editTheme(){const T=Object.assign({},TH),F=[["primary","Color principal (botones y acentos)"],["p2","Banner: segundo color del degradado"],["bg","Fondo de la página"],["text","Color del texto"],["bnt","Texto del banner"],["onp","Texto sobre el color principal"]];
modal("🎨 Paleta de colores",`<p style="margin:0 0 8px;font-size:13px;color:var(--f80)">Elige una paleta o ajusta cada color. Se ve en vivo en la página.</p><div class="tp">${PRESETS.map((p,i)=>`<button class="pst" data-ps="${i}"><span class="sw"><i style="background:${p[1]}"></i><i style="background:${p[2]}"></i><i style="background:${p[3]}"></i><i style="background:${p[4]}"></i></span>${p[0]}</button>`).join("")}</div>
${F.map(([k,l])=>`<div class="cr2"><label>${l}</label><input type="color" data-ck="${k}"><input class="af" data-ch="${k}" maxlength="7"></div>`).join("")}
<label class="chk"><input type="checkbox" id="tha"> Texto sobre el color principal: automático</label>
<button class="wab" id="ths" style="background:#FFC400;margin-top:4px">Guardar colores</button><div class="ar"><button id="thr">Volver a los colores originales</button></div>`);
$("#md").classList.add("pv");
const Q=s=>document.querySelector(s),rf=()=>{F.forEach(([k])=>{const v=k=="onp"&&T.onp=="auto"?autoOnp(T.primary):T[k];Q(`[data-ck="${k}"]`).value=v.toLowerCase();Q(`[data-ch="${k}"]`).value=v.toUpperCase()});Q("#tha").checked=T.onp=="auto";applyTheme(T)};
document.querySelectorAll("[data-ck]").forEach(i=>i.oninput=()=>{T[i.dataset.ck]=i.value.toUpperCase();rf()});
document.querySelectorAll("[data-ch]").forEach(i=>i.oninput=()=>{if(/^#?[0-9a-f]{6}$/i.test(i.value)){T[i.dataset.ch]="#"+hx(i.value);rf()}});
document.querySelectorAll("[data-ps]").forEach(b=>b.onclick=()=>{const p=PRESETS[+b.dataset.ps];T.primary=p[1];T.p2=p[2];T.bg=p[3];T.text=p[4];T.bnt=p[5];T.onp="auto";rf()});
Q("#tha").onchange=e=>{T.onp=e.target.checked?"auto":autoOnp(T.primary);rf()};
Q("#thr").onclick=()=>{Object.assign(T,DEF_TH);rf()};
Q("#ths").onclick=async()=>{TH=Object.assign({},T);try{await guardarNegocio();shut($("#md"));save();syncDB();toast("Colores guardados ✓")}catch(e){errGuardar(e)}};
rf()}
const pad=n=>String(n).padStart(2,"0"),tm=m=>pad(Math.floor(m%1440/60))+":"+pad(m%60),mm=v=>{if(!v)return 0;const a=v.split(":");return +a[0]*60+ +a[1]},fmt=m=>{const h=Math.floor(m/60),i=m%60;return(h%12||12)+":"+pad(i)+" "+(h<12?"AM":"PM")};
function DATA(){const u=new Set(["logo"]);C.forEach(c=>c[2].forEach(p=>u.add(p[2])));const im={};for(const k in IMc)if(u.has(k))im[k]=IMc[k];return{t:Date.now(),C,REC,HR,WAN,MAP,IG:LINKS.ig,NAME,BANNER,SUB,TH,IM:im}}
function applyData(d){if(!d)return;C.splice(0,C.length,...d.C);REC.splice(0,REC.length,...d.REC);HR.splice(0,HR.length,...d.HR);if(d.HRD)HRD.splice(0,HRD.length,...d.HRD);WAN=d.WAN;MAP=d.MAP;LINKS.ig=d.IG;NAME=d.NAME;BANNER=d.BANNER;SUB=d.SUB;Object.assign(IM,d.IM);Object.assign(IMc,d.IM);if(d.TH)TH=Object.assign({},DEF_TH,d.TH);
if(d.RULETA!==undefined){RULETA_DB=d.RULETA;TIENE_RULETA=d.RULETA!==null}
if(d.THEME){TH=Object.assign({},DEF_TH,d.THEME);TIENE_TEMA=true}else TIENE_TEMA=false
if(d.BANNER_TXT)BANNER=d.BANNER_TXT;
if(d.SUB_TXT)SUB=d.SUB_TXT;
if(d.DESC!==undefined)DESC=d.DESC;
if(d.PEDIDO_MINIMO!=null)PEDIDO_MINIMO=d.PEDIDO_MINIMO}
function applyUI(){applyTheme();$("#sn").textContent=NAME;$("#bm").innerHTML=esc(BANNER).replace(/\n/g,"<br>");$("#ssub").textContent=SUB;$("#lg").src=IM.logo;document.querySelectorAll("#mdb img[data-logo]").forEach(i=>i.src=IM.logo);setAb()}
function redraw(){const y=scrollY;list();scrollTo(0,y)}
/* ===== ALMACENAMIENTO PERSISTENTE: IndexedDB (principal, gran capacidad) + localStorage (respaldo) ===== */
const IDBN="rikoburgers_menu_db",IDBS="kv";
function idb(){return new Promise((res,rej)=>{try{const r=indexedDB.open(IDBN,1);r.onupgradeneeded=()=>r.result.createObjectStore(IDBS);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);r.onblocked=()=>rej(new Error("blocked"))}catch(e){rej(e)}})}
function idbGet(){return idb().then(db=>new Promise((res,rej)=>{const q=db.transaction(IDBS).objectStore(IDBS).get("data");q.onsuccess=()=>{db.close();res(q.result||null)};q.onerror=()=>{db.close();rej(q.error)}}))}
function idbPut(js){return idb().then(db=>new Promise((res,rej)=>{const t=db.transaction(IDBS,"readwrite");t.objectStore(IDBS).put(js,"data");t.oncomplete=()=>{db.close();res()};t.onerror=t.onabort=()=>{db.close();rej(t.error)}}))}
function idbDel(){return idb().then(db=>new Promise(res=>{const t=db.transaction(IDBS,"readwrite");t.objectStore(IDBS).delete("data");t.oncomplete=t.onerror=t.onabort=()=>{db.close();res()}}))}
let _sv=Promise.resolve();
/* Caché local (IndexedDB + localStorage): arranque rápido y respaldo sin conexión */
function persist(d){d=d||DATA();const js=JSON.stringify(d);
try{localStorage.setItem("rikoburgers_menu",js)}catch(e){try{localStorage.setItem("rikoburgers_menu",JSON.stringify(Object.assign({},d,{IM:{},slim:1})))}catch(e2){}}
_sv=_sv.then(()=>idbPut(js)).catch(()=>{})}
/* ===== BASE DEL NEGOCIO (Supabase): el menú se lee EN VIVO de aquí =====
   Pega la llave PÚBLICA (anon) del proyecto del negocio en DB_ANON_KEY:
   Supabase → Project Settings → API → "anon public".
   Esa llave SOLO puede leer el menú (las políticas RLS solo abren SELECT).
   NUNCA pegues aquí la llave "service_role": esa llave lo puede borrar todo. */
const DB_URL="https://rgqsiogdccmtqswbuvch.supabase.co";
const DB_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJncXNpb2dkY2NtdHFzd2J1dmNoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU2NDYwNDIsImV4cCI6MjExMTIyMjA0Mn0.7z-XtzOawfZuyTxL_ejmdPdEIWs74G77_mrRBIbd4ak";
/* Orden y nombres de las categorías tal como se ven en la página actual. */
const CAT_ORDEN=["HAMBURGUESA DE TEMPORADA","Pa Picar","Más Riko","Chimi Lovers","Chimi Hots","Hamburguesas Clásicas","Hamburguesas de Pollo","Especialidad de la Casa","Cervezas","Bebidas","EXTRAS"];
const CAT_NOMBRE={"clasicas":"Hamburguesas Clásicas","pollo":"Hamburguesas de Pollo","especialidad_de_la_casa":"Especialidad de la Casa"};
/* Foto de cada variante: en la base cada variante es un producto aparte y usa la foto del producto original. */
const IMG_PADRE=[["papas supremas","papas_supremas"],["canasticas de plátano","canasticas_de_platano_5_unidades"],["burrito","burritos"],["tacos","tacos"],["quesadilla","quesadillas"],["cheeseburger doble","cheeseburger"],["cheeseburger triple","cheeseburger"],["bacon cheeseburger doble","bacon_cheeseburger"],["bacon cheeseburger triple","bacon_cheeseburger"]];
/* Descripción y foto que ya tenía el menú, para los productos que en la base no traen descripción.
   Solo se usa cuando la base no tiene descripción: en cuanto la llenen en la base, manda la de la base. */
const FALLBACK={"papas_fritas":{"img":"papas_fritas","desc":"Papas fritas."},"papas_sazonadas":{"img":"papas_sazonadas","desc":"Papas sazonadas."},"aros_de_cebolla":{"img":"aros_de_cebolla","desc":"6 unidades."},"palitos_de_mozzarella":{"img":"palitos_de_mozzarella","desc":"5 unidades."},"nuggets_de_pollo":{"img":"nuggets_de_pollo","desc":"6 unidades."},"muslitos_de_cangrejo":{"img":"muslitos_de_cangrejo","desc":"4 unidades."},"papas_supremas":{"img":"papas_supremas","desc":"Papas fritas cargadas. Elige tu tipo."},"canasticas_de_platano_5_unidades":{"img":"canasticas_de_platano_5_unidades","desc":"5 canasticas de plátano. No disponible para delivery. Elige tu relleno."},"burritos":{"img":"burritos","desc":"Burrito cortado en dos. Elige tu relleno."},"tacos":{"img":"tacos","desc":"3 unidades. Elige tu relleno."},"quesadillas":{"img":"quesadillas","desc":"Quesadilla cortada en tres. Elige tu relleno."},"cajita_para_ninos":{"img":"cajita_para_ninos","desc":"Mini hamburguesa, papas francesas, palitos de mozzarella y nuggets."},"chimi_riko":{"img":"chimi_riko","desc":"Carne de res, coleslaw, mayo, honey mustard y queso fundido."},"mister_chicken":{"img":"mister_chicken","desc":"Pechuga de pollo, coleslaw, mayo, aros de cebolla, honey mustard y queso fundido."},"pulled_pork_chimi":{"img":"pulled_pork_chimi","desc":"Pulled pork, coleslaw, cebolla caramelizada, queso fundido, honey BBQ y salsa Riko."},"el_timido":{"img":"el_timido","desc":"Pulled pork, carne de res, coleslaw, queso fundido, cebolla caramelizada, honey BBQ y salsa Riko."},"chimi_supremo":{"img":"chimi_supremo","desc":"Coleslaw, salsa Riko, doble carne Angus, queso frito, bacon y salsa Philly."},"don_perro":{"img":"don_perro","desc":"Lo mejor de dos mundos. Coleslaw, salsa Riko, carne de res, salchicha BBQ, olioli de ajo y cilantro, dip dorado (dip de maíz y mozzarella) y tajín."},"perro_jr":{"img":"perro_jr","desc":"Lo mejor de dos mundos. Coleslaw, salsa Riko, carne de res, salchicha BBQ, mozzarella, dip de piña, bacon y cebolla caramelizada."},"cheeseburger":{"img":"cheeseburger","desc":"Carne de res, queso americano y salsa Riko. Elige sencilla, doble o triple."},"bacon_cheeseburger":{"img":"bacon_cheeseburger","desc":"Carne de res, queso americano, bacon y salsa Riko. Elige sencilla, doble o triple."},"bbq_chicken_crisp":{"img":"bbq_chicken_crisp","desc":"Pechuga crispy, queso americano, bacon, aros de cebolla, salsa Riko y honey BBQ."},"chicken_little":{"img":"chicken_little","desc":"Pechuga a la plancha, mozzarella, coleslaw, mayo, honey mustard y salsa Riko."},"baby_back_burger":{"img":"baby_back_burger","desc":"Carne de res, queso americano, aros de cebolla, coleslaw, salsa Riko, honey BBQ y topping de costilla baby back."},"la_italiana":{"img":"la_italiana","desc":"Doble carne de res, mozzarella, pastrami, salami Genoa, peperoni y salsas pesto y carbonara."},"base_x_bolas":{"img":"base_x_bolas","desc":"Salsa Riko, carne de res, mozzarella, queso frito, plátano maduro, crema agria, bacon, decorada con queso fundido y crispy bacon."},"angus_burger":{"img":"angus_burger","desc":"Doble carne Angus certificada, doble mozzarella, coleslaw, cebolla caramelizada, salsa Riko y aderezo de chinola."},"big_riko":{"img":"big_riko","desc":"Doble carne de res, doble queso americano, bacon, cebolla caramelizada, salsa Riko y honey BBQ."},"trevi":{"img":"trevi","desc":"Carne de res, queso americano, pulled pork, salsa Riko, honey BBQ, topping de queso fundido y crispy bacon."},"mundialista":{"img":"mundialista","desc":"Carne de res, mozzarella crispy, bacon, aros de cebolla, salsa Riko y miel picante casera."},"la_resbalosa":{"img":"la_resbalosa","desc":"Doble carne de res, mozzarella, sumergida en salsa Philly y crispy bacon."},"riko_burger":{"img":"riko_burger","desc":"Carne de res, mozzarella, plátano maduro, huevo, cebolla caramelizada, queso fundido y salsa Riko."},"mexico_lindo":{"img":"mexico_lindo","desc":"Carne de res, queso americano, coleslaw, ají picante en hojuelas, cebolla caramelizada, honey mustard y salsa Philly."},"the_one":{"img":"the_one","desc":"Cerveza fría."},"presidente":{"img":"presidente","desc":"Cerveza fría."},"5_0":{"img":"5_0","desc":"Cerveza fría."},"michelob":{"img":"michelob","desc":"Cerveza fría."},"coors_original":{"img":"coors_original","desc":"Cerveza fría."},"miller":{"img":"miller","desc":"Cerveza fría."},"corona":{"img":"corona","desc":"Cerveza fría."},"modelo_rubia":{"img":"modelo_rubia","desc":"Cerveza fría."},"modelo_negra":{"img":"modelo_negra","desc":"Cerveza fría."},"stella_artois":{"img":"stella_artois","desc":"Cerveza fría."},"heineken":{"img":"heineken","desc":"Cerveza fría."},"smirnoff":{"img":"smirnoff","desc":"Bebida fría."},"blue_moon":{"img":"blue_moon","desc":"Cerveza fría."},"9_0":{"img":"9_0","desc":"Cerveza fría."},"agua":{"img":"agua","desc":"Agua. Solo para delivery."},"coca_cola_13_oz":{"img":"coca_cola_13_oz","desc":"Coca Cola 13 oz. Solo para delivery."},"coca_cola_2_lt":{"img":"coca_cola_2_lt","desc":"Coca Cola 2 litros. Solo para delivery."},"jugos_naturales":{"img":"jugos_naturales","desc":"Jugos naturales. Solo para delivery."}};
function dbq(tabla,params){return fetch(DB_URL+"/rest/v1/"+tabla+"?"+params,{headers:{apikey:DB_ANON_KEY,Authorization:"Bearer "+DB_ANON_KEY}}).then(r=>{if(!r.ok)throw new Error(tabla+" HTTP "+r.status);return r.json()})}
let TARIFAS_DB=[];
async function fetchProds(){try{const r=await dbq("productos","select=id,categoria_id,nombre,descripcion,precio,disponible,activo,orden&activo=eq.true&order=categoria_id.asc,id.asc");TIENE_ORDEN=true;return r}catch(e){return dbq("productos","select=id,categoria_id,nombre,descripcion,precio,disponible,activo&activo=eq.true&order=categoria_id.asc,id.asc")}}
async function fetchDB(){
if(DB_ANON_KEY.indexOf("PEGA_AQUI")===0)throw new Error("Falta la llave pública (anon) de Supabase en js/app.js");
const [prods,cats,neg,hor,tarifas]=await Promise.all([
fetchProds(),
dbq("categorias","select=id,nombre,orden&order=orden.asc"),
dbq("info_negocio_publica","select=*"),
dbq("horarios","select=id,dia_semana,tipo,abre,cierra,cerrado&order=dia_semana.asc,tipo.asc"),
dbq("tarifas_delivery","select=id,desde_m,hasta_m,precio,tiempo_min&order=desde_m.asc")]);
if(tarifas&&tarifas.length){TARIFAS=tarifas.map(t=>[t.desde_m,t.hasta_m,+t.precio]);TARIFAS_DB=tarifas.map(t=>({id:t.id,desde:t.desde_m,hasta:t.hasta_m,precio:+t.precio,tiempo:t.tiempo_min}))}
return mapDB(prods,cats,neg[0]||{},hor)}
/* Nombres que en la base se escriben distinto que en el menú viejo (misma foto y descripción). */
const NOM_ALIAS={"coca_cola_2_l":"coca_cola_2_lt"};
function imgDe(nombre){const n=NOM_ALIAS[KS(nombre)]||KS(nombre),fb=FALLBACK[n];if(fb&&fb.img)return fb.img;
for(const [pre,img] of IMG_PADRE)if(n.indexOf(KS(pre))===0)return img;
return IM[n]?n:""}
function descDe(nombre,descDB){if(descDB)return descDB;const fb=FALLBACK[NOM_ALIAS[KS(nombre)]||KS(nombre)];return fb?fb.desc:""}
function mapDB(prods,cats,neg,hor){
const catNombre={},catId={},catOrd={};cats.forEach(c=>{const n=CAT_NOMBRE[KS(c.nombre)]||c.nombre;catNombre[c.id]=n;catId[n]=c.id;catOrd[n]=c.orden});
const grupos={};
prods.forEach(p=>{const cn=catNombre[p.categoria_id];if(!cn)return;
(grupos[cn]=grupos[cn]||[]).push([p.nombre,+p.precio,imgDe(p.nombre),descDe(p.nombre,p.descripcion),[],p.disponible!==false,p.id,p.orden==null?null:+p.orden])});
Object.keys(grupos).forEach(n=>grupos[n].sort((a,b)=>((a[7]==null?1e9:a[7])-(b[7]==null?1e9:b[7]))||(a[6]-b[6])));
const C2=Object.keys(grupos).sort((a,b)=>{const oa=catOrd[a],ob=catOrd[b];if(oa!=null&&ob!=null)return oa-ob;const ia=CAT_ORDEN.indexOf(a),ib=CAT_ORDEN.indexOf(b);return (ia<0?99:ia)-(ib<0?99:ib)}).map(n=>[n,"Riko Burgers",grupos[n],catId[n],catOrd[n]==null?null:+catOrd[n]]);
const hrDe=(dia,tipo)=>hor.find(x=>x.dia_semana===dia&&x.tipo===tipo);
const hrs=tipo=>DIAS.map((_,i)=>{const dia=i===0?7:i,h=hrDe(dia,tipo);
if(!h||h.cerrado)return["Cerrado",0,0,h?h.id:null];const o=mm(h.abre),c=mm(h.cierra);return[fmt(o)+" - "+fmt(c),o,c,h.id]});
const rec=(neg.platos_recomendados||[]).filter(n=>prods.some(p=>p.nombre===n));
return{t:Date.now(),C:C2,REC:rec.length?rec:REC,HR:hrs("local"),HRD:hrs("delivery"),WAN:neg.whatsapp_negocio||WAN,MAP:neg.link_maps||MAP,IG:neg.instagram||LINKS.ig,NAME:neg.nombre||NAME,BANNER,SUB,TH:Object.assign({},TH),IM:{},
RULETA:('ruleta_platos' in neg)?((neg.ruleta_platos&&neg.ruleta_platos.length)?neg.ruleta_platos:null):null,THEME:('tema' in neg)?neg.tema:null,BANNER_TXT:('banner_texto' in neg)?neg.banner_texto:null,SUB_TXT:('subtitulo' in neg)?neg.subtitulo:null,DESC:neg.descripcion||"",PEDIDO_MINIMO:(neg.pedido_minimo==null?null:+neg.pedido_minimo)}}
function applyDB(d){applyData(d);persist(d);applyUI();redraw()}
async function syncDB(){try{const d=await fetchDB();applyDB(d)}catch(e){/* sin conexión o sin llave: queda el menú guardado */}}
function save(){persist();applyUI();redraw();bar()}
function admTools(ci){return adm?`<span class="at"><button data-ac="up" data-ci="${ci}">▲</button><button data-ac="dn" data-ci="${ci}">▼</button><button data-ac="ed" data-ci="${ci}">✎ Editar categoría</button><button data-ac="add" data-ci="${ci}">+ Producto</button></span>`:""}
/* ADMIN-UI: barra de admin (Ajustes, Colores, Ruleta, Tarifas, + Categoría, Salir). */
function admUI(){document.body.classList.toggle("adm",adm);$("#admbar").innerHTML=adm?'<b>🔧 Modo administrador</b><button data-ad="cfg">⚙ Ajustes</button><button data-ad="theme">🎨 Colores</button><button data-ad="ru">🎡 Ruleta</button><button data-ad="tar">🚚 Tarifas</button><button data-ad="cat">+ Categoría</button><button class="g" data-ad="out">Salir</button>':"";$("#alink").style.display=adm?"none":"";redraw()}
function readImg(file,max,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);cb(c.toDataURL("image/jpeg",.82))};im.src=r.result};r.readAsDataURL(file)}
/* ADMIN-LOGIN: entrada del admin solo con contraseña (Supabase Auth). El correo es fijo: rikoburgers@menu.com. */
function login(){if(adm){admUI();return}
modal("Acceso administrador",'<label class="al">Contraseña</label><input class="af" id="apw" type="password" placeholder="Contraseña" autocomplete="current-password"><button class="wab" id="alg" style="background:#FFC400;margin-top:0">Entrar</button><p style="font-size:12px;color:var(--f80);margin:10px 0 0">El usuario se crea en Supabase (Authentication → Users) con el correo rikoburgers@menu.com. Sin esa cuenta no se puede entrar.</p>');setTimeout(()=>{const i=$("#apw");i&&i.focus()},60);
const ok_=async()=>{const em="rikoburgers@menu.com",pw=$("#apw").value;if(!pw){toast("Escribe la contraseña");return}
if(!SB){toast("Sin conexión con la base de datos");return}
const btn=$("#alg");btn.disabled=true;btn.textContent="Entrando…";
try{const r=await SB.auth.signInWithPassword({email:em,password:pw});
if(r.error)throw r.error;
await sesionAdmin();adm=true;shut($("#md"));admUI();syncDB();toast("Modo admin activado ✓")}
catch(e){const i=$("#apw");i.classList.add("shake");setTimeout(()=>i.classList.remove("shake"),400);i.value="";toast(/invalid login credentials/i.test(e.message||"")?"Contraseña incorrecta":"Error: "+(e.message||e))}
btn.disabled=false;btn.textContent="Entrar"};
$("#alg").onclick=ok_;$("#apw").onkeydown=e=>{if(e.key=="Enter")ok_()}}
function modKey(p){if(!p[4].length)return"none";const j=JSON.stringify(p[4]);return Object.keys(MODS).find(k=>JSON.stringify(MODS[k])==j)||"keep"}
function editProd(ci,pi){const nw=pi<0,p=nw?["",0,"","",[]]:C[ci][2][pi];pend=null;
modal(nw?"Nuevo producto":"Editar producto",`<div style="text-align:center"><img id="epi" src="${PIMG(p)}" style="width:120px;height:120px;border-radius:14px;object-fit:cover;cursor:pointer" title="Toca para cambiar la foto"><input id="epf" type="file" accept="image/*" hidden></div>
<label class="al">Nombre</label><input class="af" id="epn" value="${esc(p[0])}">
<label class="al">Precio (RD$) · 0 = "Consultar precio"</label><input class="af" id="epp" type="number" min="0" step="1" inputmode="decimal" value="${p[1]}">
<label class="al">Descripción</label><textarea class="af" id="epd" rows="3">${esc(p[3])}</textarea>
<label class="al">Categoría</label><select class="af" id="epc">${C.map((c,i)=>`<option value="${i}"${i==ci?" selected":""}>${esc(c[0])}</option>`).join("")}</select>
<label class="al">Opciones para el cliente</label><select class="af" id="epm"><option value="keep">Mantener las actuales</option><option value="none">Ninguna</option><option value="prot">Proteína (pollo o res)</option></select>
<label class="chk"><input type="checkbox" id="epr"${REC.includes(p[0])?" checked":""}> Mostrar en "Nuestra recomendación"</label>
<label class="chk"><input type="checkbox" id="epag"${p[5]===false?" checked":""}> Agotado (sin stock)</label>${nw?"":'<label class="chk"><input type="checkbox" id="epvi" checked> Visible en el menú</label>'}
<button class="wab" id="eps" style="background:#FFC400;margin-top:0">Guardar</button>${nw?"":'<div class="ar"><button id="epu">▲ Subir</button><button id="epv">▼ Bajar</button><button id="epx" class="danger">🗑 Eliminar</button></div>'}`);
$("#epm").value=nw?"none":modKey(p);
$("#epi").onclick=()=>$("#epf").click();
$("#epf").onchange=e=>{const f=e.target.files[0];f&&readImg(f,700,u=>{pend=u;$("#epi").src=u})};
$("#eps").onclick=async()=>{const n=$("#epn").value.trim();if(!n){toast("Escribe un nombre");return}
const btn=$("#eps");btn.disabled=true;
const np=[n,Math.max(0,+$("#epp").value||0),p[2]||imgDe(n),$("#epd").value.trim(),p[4],!$("#epag").checked,p[6],p[7]];
if(pend){const k="u_"+Date.now();IM[k]=IMc[k]=pend;np[2]=k}
{const v=$("#epm").value;if(v!="keep")np[4]=[...MODS[v]]}
const nc=+$("#epc").value;const visible=nw?true:$("#epvi").checked;
const ri=REC.indexOf(p[0]),want=$("#epr").checked;const recAntes=[...REC];
if(ri>=0){want?REC[ri]=n:REC.splice(ri,1)}else if(want)REC.push(n);
try{
if(!visible){await borrarProductoDB(p);C[ci][2].splice(pi,1);const rr=REC.indexOf(p[0]);if(rr>=0)REC.splice(rr,1)}
else if(nw){np[7]=C[nc][2].length;const id=await guardarProducto(nc,np,true,C[nc][3]);np[6]=id;C[nc][2].push(np)}
else{const antes=C[ci][2][pi];np[6]=antes[6];np[7]=antes[7];C[ci][2][pi]=np;if(nc!=ci){C[ci][2].splice(pi,1);np[7]=C[nc][2].length;C[nc][2].push(np)}await guardarProducto(nc,np,false,C[nc][3])}
if(JSON.stringify(REC)!==JSON.stringify(recAntes))await guardarRec();
shut($("#md"));save();syncDB();toast("Guardado ✓")}catch(e){errGuardar(e)}btn.disabled=false};
if(!nw){const mv=d=>{const a=C[ci][2],j=pi+d;if(j<0||j>=a.length)return;[a[pi],a[j]]=[a[j],a[pi]];shut($("#md"));save();guardarOrdenProductos(ci)};$("#epu").onclick=()=>mv(-1);$("#epv").onclick=()=>mv(1);
$("#epx").onclick=async()=>{if(!confirm("¿Eliminar \""+p[0]+"\"?"))return;try{await borrarProductoDB(p);C[ci][2].splice(pi,1);const r=REC.indexOf(p[0]);if(r>=0){REC.splice(r,1);await guardarRec()}shut($("#md"));save();syncDB();toast("Producto eliminado")}catch(e){errGuardar(e)}}}}
function editCat(ci){const nw=ci<0,c=nw?["","Riko Burgers",[],null,null]:C[ci];modal(nw?"Nueva categoría":"Editar categoría",`<label class="al">Nombre</label><input class="af" id="ecn" value="${esc(c[0])}"><button class="wab" id="ecg" style="background:#FFC400;margin-top:0">Guardar</button>${nw?"":'<div class="ar"><button id="ecx" class="danger">🗑 Eliminar categoría</button></div>'}`);
$("#ecg").onclick=async()=>{const n=$("#ecn").value.trim();if(!n){toast("Escribe un nombre");return}c[0]=n;try{if(nw){c[4]=C.reduce((m,x)=>Math.max(m,x[4]==null?0:x[4]),0)+1;C.push(c);await guardarCategoria(C.length-1,true)}else await guardarCategoria(ci,false);shut($("#md"));save();syncDB();if(nw)setTimeout(()=>{const e=$("#c"+(C.length-1));e&&e.scrollIntoView()},100);toast("Guardado ✓")}catch(e){errGuardar(e)}};
if(!nw)$("#ecx").onclick=async()=>{if(c[2].length){toast("La categoría tiene "+c[2].length+" productos: muévelos o bórralos primero");return}if(!confirm("¿Eliminar la categoría \""+c[0]+"\"?"))return;try{await borrarCategoriaDB(ci);C.splice(ci,1);shut($("#md"));save();syncDB();toast("Categoría eliminada")}catch(e){errGuardar(e)}}}
function editCfg(){const dr=i=>{const h=HR[i],m=h[1]==0&&h[2]==1440?"24":h[1]==h[2]?"x":"h";return`<div class="dyr"><b style="font-size:12px">${DIAS[i].slice(0,3)}</b><select class="af" data-hm="${i}"><option value="24"${m=="24"?" selected":""}>24 horas</option><option value="h"${m=="h"?" selected":""}>Horario</option><option value="x"${m=="x"?" selected":""}>Cerrado</option></select><input class="af" type="time" data-ho="${i}" value="${tm(h[1])}"><input class="af" type="time" data-hc="${i}" value="${tm(h[2])}"></div>`};
const dr2=i=>{const h=HRD[i]||["Cerrado",0,0,null],m=h[1]==0&&h[2]==1440?"24":h[1]==h[2]?"x":"h";return`<div class="dyr"><b style="font-size:12px">${DIAS[i].slice(0,3)}</b><select class="af" data-hm2="${i}"><option value="24"${m=="24"?" selected":""}>24 horas</option><option value="h"${m=="h"?" selected":""}>Horario</option><option value="x"${m=="x"?" selected":""}>Cerrado</option></select><input class="af" type="time" data-ho2="${i}" value="${tm(h[1])}"><input class="af" type="time" data-hc2="${i}" value="${tm(h[2])}"></div>`};
modal("Ajustes",`<label class="al">Nombre del negocio</label><input class="af" id="cfn" value="${esc(NAME)}">
<label class="al">Texto del banner (una línea por renglón)</label><textarea class="af" id="cfb" rows="3">${esc(BANNER)}</textarea>
<label class="al">Subtítulo</label><input class="af" id="cfs" value="${esc(SUB)}">
<label class="al">Descripción</label><textarea class="af" id="cfd" rows="2">${esc(DESC)}</textarea>
<label class="al">Pedido mínimo para delivery (RD$)</label><input class="af" id="cfmin" type="number" min="0" step="1" inputmode="decimal" value="${PEDIDO_MINIMO}">
<label class="al">WhatsApp (con código de país, solo números)</label><input class="af" id="cfw" inputmode="numeric" value="${esc(WAN)}">
<label class="al">Instagram (enlace)</label><input class="af" id="cfi" value="${esc(LINKS.ig||"")}">
<label class="al">Ubicación (enlace de Google Maps)</label><input class="af" id="cfm" value="${esc(MAP)}">
<label class="al">Horarios del local</label>${DIAS.map((d,i)=>dr(i)).join("")}
<label class="al">Horarios de delivery</label>${DIAS.map((d,i)=>dr2(i)).join("")}
<button class="wab" id="cfg" style="background:#FFC400">Guardar ajustes</button>`);
$("#cfg").onclick=async()=>{try{NAME=$("#cfn").value.trim()||NAME;BANNER=$("#cfb").value.trim()||BANNER;SUB=$("#cfs").value.trim();DESC=$("#cfd").value.trim();WAN=$("#cfw").value.replace(/\D/g,"")||WAN;LINKS.ig=$("#cfi").value.trim();MAP=$("#cfm").value.trim()||MAP;
const leer=(suf,arr)=>{for(let i=0;i<7;i++){const m=document.querySelector(`[data-hm${suf}="${i}"]`).value;const id=arr[i]?arr[i][3]:null;if(m=="24")arr[i]=["12:00 AM - 12:00 AM",0,1440,id];else if(m=="x")arr[i]=["Cerrado",0,0,id];else{const o=mm(document.querySelector(`[data-ho${suf}="${i}"]`).value);let c=mm(document.querySelector(`[data-hc${suf}="${i}"]`).value);if(c<=o)c+=1440;arr[i]=[fmt(o)+" - "+fmt(c%1440),o,c,id]}}};
leer("",HR);leer("2",HRD);
const minimo=Math.max(0,+$("#cfmin").value||0);
await guardarNegocio();const errs=await guardarHorarios();if(minimo!==PEDIDO_MINIMO){await guardarMinimo(minimo);PEDIDO_MINIMO=minimo}shut($("#md"));save();syncDB();toast(errs.length?"Ajustes guardados, pero estos horarios no: "+errs.join(", "):"Ajustes guardados ✓")}catch(e){errGuardar(e)}}}
function editRec(){modal("Nuestra recomendación",'<p style="margin:0 0 8px;font-size:13px;color:var(--f80)">Marca los productos que quieres mostrar.</p>'+C.map((c,ci)=>`<h4 style="margin:14px 0 4px">${esc(c[0])}</h4>`+c[2].map((p,pi)=>`<label class="chk"><input type="checkbox" data-rk="${ci}.${pi}"${REC.includes(p[0])?" checked":""}> ${esc(p[0])}</label>`).join("")).join("")+'<button class="wab" id="rcs" style="background:#FFC400">Guardar</button>');
$("#rcs").onclick=async()=>{const on=new Set();document.querySelectorAll("[data-rk]").forEach(i=>{if(i.checked){const k=i.dataset.rk.split(".");on.add(C[k[0]][2][k[1]][0])}});const nr=REC.filter(n=>on.has(n));on.forEach(n=>{if(!nr.includes(n))nr.push(n)});REC.splice(0,REC.length,...nr);try{await guardarRec();shut($("#md"));save();syncDB();toast("Recomendaciones actualizadas ✓")}catch(e){errGuardar(e)}}}
async function exportHTML(){try{const js=JSON.stringify(DATA()).replace(/<\//g,"<\\/");const orig=await(await fetch("js/app.js",{cache:"no-store"})).text();const out=orig.replace(/const PW=[\s\S]*?SAVED=[\s\S]*?;\/\*SVEND\*\//,m=>m.replace(/SAVED=[\s\S]*;\/\*SVEND\*\//,()=>"SAVED="+js+";/*SVEND*/"));const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([out],{type:"text/javascript"}));a.download="app.js";document.body.appendChild(a);a.click();a.remove();toast("Descargado app.js: reemplaza js/app.js en tu repositorio")}catch(e){toast("Para exportar, abre el sitio publicado (no el archivo local)")}}
document.addEventListener("click",e=>{if(!adm)return;if(performance.now()-(window._ld||0)<500){e.stopImmediatePropagation();e.preventDefault();return}const r=e.target.closest("[data-p]");if(r){e.stopImmediatePropagation();e.preventDefault();const k=r.dataset.p.split(".");editProd(+k[0],+k[1])}},true);
document.addEventListener("click",e=>{const b=e.target.closest("[data-ac],[data-ad]");if(!b)return;
if(b.dataset.ac){const ci=+b.dataset.ci,a=b.dataset.ac;if(a=="ed")editCat(ci);else if(a=="add")editProd(ci,-1);else{const j=ci+(a=="up"?-1:1);if(j<0||j>=C.length)return;[C[ci],C[j]]=[C[j],C[ci]];save();guardarOrdenCategorias()}}
else{const a=b.dataset.ad;if(a=="cfg")editCfg();else if(a=="theme")editTheme();else if(a=="cat")editCat(-1);else if(a=="ru")editRuleta();else if(a=="tar")editTarifas();else if(a=="exp")exportHTML();else if(a=="rec")editRec();else if(a=="out"){adm=false;ADMIN_TOKEN=null;if(SB)SB.auth.signOut().catch(()=>{});try{sessionStorage.removeItem("rikoburgers_adm")}catch(x){}admUI()}}});
(()=>{let t,el,cl,ox=0,oy=0,sx=0,sy=0,lx=0,ly=0,act=false,tgt=null,raf,pid=null;
const grp=e=>e.closest(".rc")?"rec":"c"+e.dataset.p.split(".")[0],SEL=".row[data-p],.rc[data-p]";
function hit(){if(!cl)return;const e=document.elementFromPoint(lx,ly),r=e&&e.closest(SEL);tgt&&tgt.classList.remove("dtg");tgt=r&&r!==el&&grp(r)==grp(el)?r:null;tgt&&tgt.classList.add("dtg")}
function begin(){act=true;const r=el.getBoundingClientRect();ox=sx-r.left;oy=sy-r.top;cl=el.cloneNode(true);cl.classList.add("dgc");cl.classList.remove("rv");cl.style.width=r.width+"px";document.body.appendChild(cl);el.classList.add("dgo");navigator.vibrate&&navigator.vibrate(15);mv();const loop=()=>{if(!act)return;if(ly<110)scrollBy(0,-12);else if(ly>innerHeight-110)scrollBy(0,12);const rs=el.closest(".rs");if(rs){const b=rs.getBoundingClientRect();if(lx<b.left+50)rs.scrollLeft-=8;else if(lx>b.right-50)rs.scrollLeft+=8}hit();raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)}
function mv(){cl.style.left=(lx-ox)+"px";cl.style.top=(ly-oy)+"px";hit()}
function clean(){clearTimeout(t);cancelAnimationFrame(raf);cl&&cl.remove();el&&el.classList.remove("dgo");tgt&&tgt.classList.remove("dtg");act=false;cl=el=tgt=null}
document.addEventListener("pointerdown",e=>{if(!adm||(e.pointerType=="mouse"&&e.button))return;const r=e.target.closest(SEL);if(!r)return;clean();el=r;sx=lx=e.clientX;sy=ly=e.clientY;t=setTimeout(()=>{if(el&&!act)begin()},e.pointerType=="mouse"?180:350)});
document.addEventListener("pointermove",e=>{if(!el)return;lx=e.clientX;ly=e.clientY;if(act)return mv();const d=Math.hypot(lx-sx,ly-sy);if(d>8){if(e.pointerType=="mouse")begin();else clean()}});
const fin=ok=>{if(!el)return;if(act){window._ld=performance.now();if(ok&&tgt){const a=el.dataset.p.split("."),b=tgt.dataset.p.split(".");
if(grp(el)=="rec"){const i=REC.indexOf(C[a[0]][2][a[1]][0]),j=REC.indexOf(C[b[0]][2][b[1]][0]);if(i>=0&&j>=0&&i!=j)REC.splice(j,0,...REC.splice(i,1))}
else{const ar=C[a[0]][2],i=+a[1],j=+b[1];ar.splice(j,0,...ar.splice(i,1))}clean();save();guardarOrdenTodo();toast("Posición actualizada ✓");return}}clean()};
document.addEventListener("pointerup",()=>fin(true));document.addEventListener("pointercancel",()=>{if(!act)clean()});
document.addEventListener("touchmove",e=>{if(act)e.preventDefault()},{passive:false});
document.addEventListener("contextmenu",e=>{if(adm&&e.target.closest(SEL))e.preventDefault()});
document.addEventListener("dragstart",e=>{if(adm)e.preventDefault()})})();
/* ADMIN-ESCRITURA: el Admin escribe en la base con su JWT (Supabase Auth).
   La llave anon solo lee. Sin el SQL escritura_admin_menu.sql, guardar
   falla y se avisa con errGuardar(). */
let SB=null;try{if(window.supabase)SB=window.supabase.createClient(DB_URL,DB_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true,storageKey:"sb-rikoburgers-auth"}})}catch(e){}
let ADMIN_TOKEN=null,HRD=[],RULETA_DB=null,TIENE_RULETA=false,TIENE_TEMA=false,TIENE_ORDEN=false,DESC="",REC_GUARDADO=null;
async function sesionAdmin(){try{if(!SB)return null;const s=await SB.auth.getSession();ADMIN_TOKEN=s&&s.data&&s.data.session?s.data.session.access_token:null;return ADMIN_TOKEN}catch(e){return null}}
if(SB)SB.auth.onAuthStateChange((ev,s)=>{ADMIN_TOKEN=s?s.access_token:null;if(ev==="SIGNED_OUT"){adm=false;ADMIN_TOKEN=null;admUI()}});
function dbw(tabla,metodo,cuerpo,filtro){
const h={apikey:DB_ANON_KEY,Authorization:"Bearer "+(ADMIN_TOKEN||DB_ANON_KEY),"Content-Type":"application/json",Prefer:"return=representation"};
const init={method:metodo,headers:h};
if(cuerpo!==undefined&&cuerpo!==null)init.body=JSON.stringify(cuerpo);
return fetch(DB_URL+"/rest/v1/"+tabla+(filtro?"?"+filtro:""),init).then(async r=>{
if(!r.ok){let t="";try{t=await r.text()}catch(e){}throw new Error(tabla+" "+r.status+" "+t.slice(0,200))}
try{return await r.json()}catch(e){return null}})}
function errGuardar(e){console.error(e);toast("No se pudo guardar: revisa que el usuario admin exista y que el SQL de escritura esté pegado en Supabase")}
/* Cuerpos de las peticiones (puros: se prueban sin red). */
function cuerpoProducto(p,catId){const c={nombre:p[0],precio:+p[1]||0,descripcion:p[3]||null,categoria_id:catId,disponible:p[5]!==false,activo:true};if(TIENE_ORDEN)c.orden=(p[7]==null?null:+p[7]);return c}
function cuerpoCategoria(c){return{nombre:c[0],orden:(c[4]==null?null:+c[4])}}
function cuerpoNegocio(){const c={nombre:NAME,whatsapp_negocio:WAN,instagram:LINKS.ig||null,link_maps:MAP,descripcion:DESC||null,platos_recomendados:REC};if(TIENE_TEMA)c.tema=TH;if(BANNER)c.banner_texto=BANNER;if(SUB)c.subtitulo=SUB;if(TIENE_RULETA&&RULETA_DB)c.ruleta_platos=RULETA_DB;return c}
function cuerpoHorario(h){const cerrado=h[0]==="Cerrado";return{abre:cerrado?null:tm(h[1])+":00",cierra:cerrado?null:(h[2]===1440?"23:59:59":tm(h[2]%1440)+":00"),cerrado}}
function cuerpoTarifa(t){return{precio:+t.precio,tiempo_min:(t.tiempo==null?null:+t.tiempo)}}
/* Escritores (cada uno escribe solo lo que cambió). */
async function guardarNegocio(){const r=await dbw("negocio","PATCH",cuerpoNegocio(),"id=eq.true");REC_GUARDADO=[...REC];return r}
async function guardarRec(){const r=await dbw("negocio","PATCH",{platos_recomendados:REC},"id=eq.true");REC_GUARDADO=[...REC];return r}
async function guardarMinimo(v){return dbw("configuracion","PATCH",{valor:v},"clave=eq.pedido_minimo_delivery")}
async function guardarProducto(ci,p,nuevo,catId){
const cuerpo=cuerpoProducto(p,catId);
if(nuevo){const r=await dbw("productos","POST",cuerpo);const fila=Array.isArray(r)?r[0]:r;return fila?fila.id:null}
if(p[6]==null)throw new Error("sin id");
await dbw("productos","PATCH",cuerpo,"id=eq."+p[6]);return p[6]}
async function borrarProductoDB(p){if(p[6]==null)return;await dbw("productos","PATCH",{activo:false},"id=eq."+p[6])}
async function guardarCategoria(ci,nuevo){
const c=C[ci],cuerpo=cuerpoCategoria(c);
if(nuevo){const r=await dbw("categorias","POST",cuerpo);const fila=Array.isArray(r)?r[0]:r;if(fila){c[3]=fila.id}return}
if(c[3]==null)throw new Error("sin id");
await dbw("categorias","PATCH",cuerpo,"id=eq."+c[3])}
async function borrarCategoriaDB(ci){const c=C[ci];if(c[3]==null)return;await dbw("categorias","DELETE",null,"id=eq."+c[3])}
async function guardarOrdenProductos(ci){
if(!TIENE_ORDEN)return;const arr=C[ci][2];
for(let i=0;i<arr.length;i++){const p=arr[i];if(p[7]!==i&&p[6]!=null){try{await dbw("productos","PATCH",{orden:i},"id=eq."+p[6]);p[7]=i}catch(e){errGuardar(e);return}}}}
async function guardarOrdenCategorias(){
for(let i=0;i<C.length;i++){const c=C[i];if(c[4]!==i&&c[3]!=null){try{await dbw("categorias","PATCH",{orden:i},"id=eq."+c[3]);c[4]=i}catch(e){errGuardar(e);return}}}}
async function guardarOrdenTodo(){for(let ci=0;ci<C.length;ci++)await guardarOrdenProductos(ci);if(JSON.stringify(REC)!==JSON.stringify(REC_GUARDADO)){try{await guardarRec()}catch(e){errGuardar(e)}}}
async function guardarHorarios(){
const errs=[];
for(let i=0;i<7;i++)for(const par of [[HR,"local"],[HRD,"delivery"]]){
const h=par[0][i];if(!h||h[3]==null){errs.push(DIAS[i]+" "+par[1]);continue}
try{await dbw("horarios","PATCH",cuerpoHorario(h),"id=eq."+h[3])}catch(e){errs.push(DIAS[i]+" "+par[1])}}
return errs}
async function guardarTarifas(){
const errs=[];
for(const t of TARIFAS_DB){try{await dbw("tarifas_delivery","PATCH",cuerpoTarifa(t),"id=eq."+t.id)}catch(e){errs.push(t.desde+"–"+t.hasta+" m")}}
return errs}
function editRuleta(){
const porId={};C.forEach((c,ci)=>c[2].forEach((p,pi)=>{if(p[6]!=null)porId[p[6]]={ci,pi,p}}));
const actual=(RULETA_DB||[]).map(id=>porId[id]).filter(Boolean);
const enRueda=new Set(actual.map(r=>r.ci+"."+r.pi));
const resto=[];C.forEach((c,ci)=>{if(RUEDA_SIN.includes(c[0]))return;c[2].forEach((p,pi)=>{if(p[5]!==false&&!enRueda.has(ci+"."+pi))resto.push({ci,pi,p})})});
const lista=actual.concat(resto);
modal("🎡 Ruleta de la suerte",`<p style="margin:0 0 8px;font-size:13px;color:var(--f80)">Marca hasta 15 platos, en el orden en que salen en la ruleta. Los primeros de la lista son los que están ahora.</p>${TIENE_RULETA?"":'<p style="font-size:13px;color:#c62828">Para guardar la ruleta hay que pegar primero el SQL de escritura en Supabase.</p>'}<div style="max-height:55vh;overflow:auto">`+lista.map((r,i)=>`<label class="chk"><input type="checkbox" data-ruk="${r.ci}.${r.pi}"${i<actual.length?" checked":""}> ${esc(r.p[0])} <span style="color:var(--f50)">(${esc(C[r.ci][0])})</span></label>`).join("")+`</div><button class="wab" id="rus" style="background:#FFC400"${TIENE_RULETA?"":" disabled"}>Guardar ruleta</button>`);
document.querySelectorAll("[data-ruk]").forEach(ch=>ch.onchange=()=>{const n=document.querySelectorAll("[data-ruk]:checked").length;if(n>15){ch.checked=false;toast("La ruleta lleva 15 platos como máximo")}});
const btn=$("#rus");if(btn)btn.onclick=async()=>{const ids=[];document.querySelectorAll("[data-ruk]:checked").forEach(ch=>{const k=ch.dataset.ruk.split(".");const p=C[+k[0]][2][+k[1]];if(p[6]!=null)ids.push(p[6])});if(!ids.length){toast("Marca al menos un plato");return}try{await dbw("negocio","PATCH",{ruleta_platos:ids},"id=eq.true");RULETA_DB=ids;shut($("#md"));save();syncDB();toast("Ruleta guardada ✓")}catch(e){errGuardar(e)}}}
function editTarifas(){
if(!TARIFAS_DB.length){toast("Las tarifas aún no se cargaron: entra de nuevo al menú");return}
modal("🚚 Tarifas de delivery",`<p style="margin:0 0 8px;font-size:13px;color:var(--f80)">Precio y tiempo de cada tramo de distancia.</p>`+TARIFAS_DB.map((t,i)=>`<div class="cr2"><label>${t.desde}–${t.hasta} m</label><input class="af" type="number" min="0" data-tp="${i}" value="${t.precio}"><input class="af" type="number" min="0" data-tt="${i}" value="${t.tiempo==null?"":t.tiempo}"></div>`).join("")+`<button class="wab" id="tas" style="background:#FFC400">Guardar tarifas</button>`);
$("#tas").onclick=async()=>{let cambio=false;TARIFAS_DB.forEach((t,i)=>{const p=+document.querySelector(`[data-tp="${i}"]`).value||0;const v=document.querySelector(`[data-tt="${i}"]`).value;const ti=v===""?null:+v;if(p!==t.precio||ti!==t.tiempo){t.precio=p;t.tiempo=ti;cambio=true}});if(!cambio){shut($("#md"));return}try{const errs=await guardarTarifas();shut($("#md"));save();syncDB();toast(errs.length?"Algunas tarifas no se guardaron: "+errs.join(", "):"Tarifas guardadas ✓")}catch(e){errGuardar(e)}}}
/* ===== RULETA DE LA SUERTE ===== */
const RUEDA_NOMBRES=["Riko Burger","Big Riko","Chimi Riko","Papas supremas de pollo y tocino","BBQ Chicken Crisp","Cheeseburger","Bacon Cheeseburger","Mister Chicken","Don Perro","Chimi Supremo","Baby Back Burger","La Italiana","Angus Burger","Papas fritas","Cajita para niños"];
const RUEDA_CORTOS={"Riko Burger":"Riko Burger","Big Riko":"Big Riko","Chimi Riko":"Chimi Riko","Papas supremas de pollo y tocino":"Papas supremas","BBQ Chicken Crisp":"BBQ Chicken","Cheeseburger":"Cheeseburger","Bacon Cheeseburger":"Bacon Cheese","Mister Chicken":"Mister Chicken","Don Perro":"Don Perro","Chimi Supremo":"Chimi Supremo","Baby Back Burger":"Baby Back","La Italiana":"La Italiana","Angus Burger":"Angus Burger","Papas fritas":"Papas fritas","Cajita para niños":"Cajita Niños"};
const RUEDA_SIN=["Cervezas","Bebidas"];
function mod360(x){return((x%360)+360)%360}
function ruGiro(indice,rotActual){const objetivo=mod360(-12-indice*24);const delta=mod360(objetivo-rotActual);return rotActual+5*360+delta}
function ruSegmento(rot){return Math.floor(mod360(-rot)/24)}
function corto(n){return RUEDA_CORTOS[n]||(n.length>14?n.slice(0,13).trim()+"…":n)}
function buscarPlato(nombre){const k=KS(nombre);for(let ci=0;ci<C.length;ci++){if(RUEDA_SIN.includes(C[ci][0]))continue;for(let pi=0;pi<C[ci][2].length;pi++){if(KS(C[ci][2][pi][0])===k&&C[ci][2][pi][5]!==false)return{ci,pi,p:C[ci][2][pi]}}}return null}
function platosRuleta(){const out=[],usados=new Set();
const porId={};C.forEach((c,ci)=>c[2].forEach((p,pi)=>{if(p[6]!=null)porId[p[6]]={ci,pi,p}}));
(RULETA_DB||[]).forEach(id=>{const r=porId[id];if(r&&!usados.has(r.ci+"."+r.pi)&&r.p[5]!==false&&!RUEDA_SIN.includes(C[r.ci][0])){out.push(r);usados.add(r.ci+"."+r.pi)}});
RUEDA_NOMBRES.forEach(n=>{if(out.length>=15)return;const r=buscarPlato(n);if(r&&!usados.has(r.ci+"."+r.pi)){out.push(r);usados.add(r.ci+"."+r.pi)}});
if(out.length<15){for(let ci=0;ci<C.length&&out.length<15;ci++){if(RUEDA_SIN.includes(C[ci][0]))continue;for(let pi=0;pi<C[ci][2].length&&out.length<15;pi++){const k=ci+"."+pi;if(!usados.has(k)&&C[ci][2][pi][5]!==false){out.push({ci,pi,p:C[ci][2][pi]});usados.add(k)}}}}
return out.slice(0,15)}
function dibujaRuleta(seg){const cv=$("#rucv");if(!cv)return;const x=cv.getContext("2d"),W=cv.width,cx=W/2,cy=W/2,R=W/2-8;const col1=(getComputedStyle(document.documentElement).getPropertyValue("--primary")||"#EB9903").trim();x.clearRect(0,0,W,W);const n=seg.length;for(let i=0;i<n;i++){const a0=-Math.PI/2+i*2*Math.PI/n,a1=a0+2*Math.PI/n;x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,R,a0,a1);x.closePath();x.fillStyle=i%2?"#ffffff":col1;x.fill();x.strokeStyle="rgba(0,0,0,.18)";x.lineWidth=1;x.stroke();const am=(a0+a1)/2;x.save();x.translate(cx,cy);x.rotate(am);x.fillStyle="#111111";x.font="700 21px Poppins,Arial,sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText(corto(seg[i].p[0]),R*0.62,0);x.restore()}
x.beginPath();x.arc(cx,cy,26,0,2*Math.PI);x.fillStyle="#161616";x.fill();x.lineWidth=4;x.strokeStyle=col1;x.stroke();
x.beginPath();x.arc(cx,cy,R,0,2*Math.PI);x.lineWidth=6;x.strokeStyle=col1;x.stroke()}
/* Sonido: Web Audio API, sin archivos. El contexto se crea con el toque de "Jugar". */
let AC=null;
function audio(){try{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state=="suspended")AC.resume();return AC}catch(e){return null}}
function blip(fr,dur,vol,tipo){const ac=audio();if(!ac)return;try{const o=ac.createOscillator(),g=ac.createGain();o.type=tipo||"square";o.frequency.value=fr;const t=ac.currentTime;g.gain.setValueAtTime(vol||0.1,t);g.gain.exponentialRampToValueAtTime(0.001,t+(dur||0.04));o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+(dur||0.05))}catch(e){}}
function tic(){blip(1500,0.035,0.08,"square")}
function premio(){const ac=audio();if(!ac)return;[523.25,659.25,783.99,1046.5].forEach((fr,i)=>{try{const o=ac.createOscillator(),g=ac.createGain();o.type="triangle";o.frequency.value=fr;const t=ac.currentTime+i*0.12;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.18,t+0.02);g.gain.exponentialRampToValueAtTime(0.001,t+0.4);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+0.45)}catch(e){}})}
let ruGirando=false,ruRot=0,ruActual=[],ruGanador=-1,ruRaf=0,ruFin=0;
/* RULETA-VISTA: la ruleta solo se muestra sola la primera vez. */
const RULETA_VISTA_KEY="rikoburgers_ruleta_vista";
function marcarRuletaVista(){try{localStorage.setItem(RULETA_VISTA_KEY,"1")}catch(e){}}
function ruletaVista(){try{return localStorage.getItem(RULETA_VISTA_KEY)==="1"}catch(e){return false}}
function mostrarRuletaAuto(){if(!ruletaVista())abrirRuleta()}
function abrirRuleta(){marcarRuletaVista();const seg=platosRuleta();ruActual=seg;ruGanador=-1;ruGirando=false;dibujaRuleta(seg);const cv=$("#rucv");cv.style.transition="none";cv.style.transform="rotate(0deg)";ruRot=0;$("#rures").style.display="none";const jb=$("#rujugar");if(jb)jb.disabled=false;$("#ru").classList.add("on")}
function mostrarResultado(){const g=ruActual[ruGanador];if(!g)return;const p=g.p;$("#ruri").src=PIMG(p);$("#rurn").textContent=p[0];$("#rurp").textContent=p[1]?f(p[1]):"Consultar precio";$("#ruver").dataset.k=g.ci+"."+g.pi;$("#rures").style.display="block";const jb=$("#rujugar");if(jb)jb.disabled=false}
function girarRuleta(){if(ruGirando)return;const seg=platosRuleta();if(seg.length<2)return;ruActual=seg;ruGirando=true;const jb=$("#rujugar");if(jb)jb.disabled=true;$("#rures").style.display="none";audio();const idx=Math.floor(Math.random()*seg.length);ruGanador=idx;const nueva=ruGiro(idx,ruRot);const cv=$("#rucv");const dur=4500;const t0=performance.now();cv.style.transition="none";cv.style.transform="rotate("+ruRot+"deg)";void cv.offsetWidth;cv.style.transition="transform "+dur+"ms cubic-bezier(.12,.8,.08,1)";cv.style.transform="rotate("+nueva+"deg)";let ultimo=Math.floor(mod360(-ruRot)/24);const paso=()=>{if(!ruGirando)return;const m=/matrix\(([^)]+)\)/.exec(getComputedStyle(cv).transform);let ang=ruRot;if(m){const v=m[1].split(",").map(Number);if(v.length>=2)ang=Math.atan2(v[1],v[0])*180/Math.PI}const cur=Math.floor(mod360(-ang)/24);if(cur!==ultimo){ultimo=cur;tic()}if(performance.now()-t0<dur+200)ruRaf=requestAnimationFrame(paso)};ruRaf=requestAnimationFrame(paso);const terminar=()=>{if(!ruGirando)return;ruGirando=false;cancelAnimationFrame(ruRaf);ruRot=nueva;premio();mostrarResultado()};cv.addEventListener("transitionend",terminar,{once:true});ruFin=setTimeout(terminar,dur+800)}
function cerrarRuleta(){const ru=$("#ru");if(!ru.classList.contains("on"))return;const c=$("#ruc"),b=$("#rbtn");cancelAnimationFrame(ruRaf);clearTimeout(ruFin);ruGirando=false;const r=c.getBoundingClientRect();let dx=0,dy=0;if(b){const br=b.getBoundingClientRect();dx=(br.left+br.width/2)-(r.left+r.width/2);dy=(br.top+br.height/2)-(r.top+r.height/2)}c.style.transition="transform .45s cubic-bezier(.5,0,.8,.4),opacity .45s";c.style.transform="translate("+dx+"px,"+dy+"px) scale(.05)";c.style.opacity="0";setTimeout(()=>{ru.classList.remove("on");c.style.transition="";c.style.transform="";c.style.opacity="";const jb=$("#rujugar");if(jb)jb.disabled=false;if(b){b.classList.remove("pulso");void b.offsetWidth;b.classList.add("pulso");setTimeout(()=>b.classList.remove("pulso"),950)}},450)}
$("#rujugar").onclick=girarRuleta;
$("#rucerrar").onclick=cerrarRuleta;
$("#ruver").onclick=()=>{const k=$("#ruver").dataset.k;$("#ru").classList.remove("on");if(k)open_(k)};
$("#alink").onclick=login;
(async()=>{try{
let LS=null,ID=null;try{LS=JSON.parse(localStorage.getItem("rikoburgers_menu"))}catch(e){}
try{const r=await Promise.race([idbGet(),new Promise((_,rj)=>setTimeout(rj,2500))]);ID=r?JSON.parse(r):null}catch(e){}
LOCALT=Math.max(LS&&LS.t||0,ID&&ID.t||0);
const cand=[SAVED,LS,ID].filter(Boolean).sort((a,b)=>(b.t-a.t)||((a.slim?1:0)-(b.slim?1:0)));
const pick=cand[0];
if(pick){applyData(pick);
cand.slice(1).forEach(x=>{if(x.IM)for(const k in x.IM)if(!(k in IMc)){IM[k]=IMc[k]=x.IM[k]}})}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}
}catch(e){}
applyUI();admUI();
if(window.supabase)sesionAdmin().then(t=>{if(t){adm=true;admUI();syncDB()}});
setAb();setInterval(setAb,30000);
syncDB();
setTimeout(mostrarRuletaAuto,700);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)syncDB()})})();

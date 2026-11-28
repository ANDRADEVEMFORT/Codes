var R=[400,640,880,1200,1440,1680,1920,2160,2400,2640,2880,3200],S=[40,172,304,410,542,674,806,938,1070,1202,1334,1510],U=[10,16,22,30,36,42,48,54,60,66,72,80];
var P=[["Placa NFC de balcão",55,17.02,37.98,32.98],["Brinde automotivo",50,23.6,26.4,23.07],["Placa profissional",45,13.78,31.23,26.23],["Logotipo de balcão",75,22.15,52.85,46.18],["Chaveiro (kit 3)",30,8.64,21.36,18.03],["Suporte gamer",40,15.6,24.4,21.07],["Cachepô pequeno",35,16.32,18.68,16.01],["Articulado decorativo",35,13.12,21.88,19.21],["Kit didático simples",50,17.77,32.23,27.23],["Caixa eletrônica",35,10.4,24.6,19.6]];
function m(v){return "R$ "+v.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})}
function k(v){return "R$ "+v.toLocaleString("pt-BR")}
document.querySelector("#tp tbody").innerHTML=P.map(function(p){return "<tr><td>"+p[0]+"</td>"+p.slice(1).map(function(v){return '<td class="n">'+m(v)+"</td>"}).join("")+"</tr>"}).join("");
document.querySelector("#tm tbody").innerHTML=R.map(function(r,i){return "<tr><td>Mês "+(i+1)+'</td><td class="n">'+U[i]+'</td><td class="n">'+k(r)+'</td><td class="n">'+k(S[i])+"</td></tr>"}).join("");
document.getElementById("bars").innerHTML=R.map(function(r,i){return '<div class="col" title="Mês '+(i+1)+': '+k(r)+' / '+k(S[i])+'"><div class="r" style="height:'+(r/3200*100)+'%"></div><div class="s" style="height:'+(S[i]/3200*100)+'%"></div></div>'}).join("");
document.getElementById("lab").innerHTML=R.map(function(r,i){return "<span>"+(i+1)+"</span>"}).join("");
function show(){var h=(location.hash||"#inicio").slice(1),e=document.getElementById(h);var id=e&&e.classList.contains("view")?h:"inicio";
document.querySelectorAll(".view").forEach(function(v){v.hidden=v.id!==id});
document.querySelectorAll("#nav a").forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+id)});document.body.dataset.v=id;var on=document.querySelector("#nav a.on"),nv=document.getElementById("nav");if(on)nv.scrollTo({left:on.offsetLeft-nv.offsetLeft-(nv.clientWidth-on.clientWidth)/2,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});window.scrollTo(0,0)}
window.addEventListener("hashchange",show);show();

var C=[["Material"],
["kg","Filamento (R$/kg)",40,250,5,100,"","Preço que você paga por quilo de filamento. Material = (peso da peça + suportes e purga) × R$/kg ÷ 1.000."],
["g","Peso da peça (g)",1,500,1,135,"","Peso mostrado no fatiador, em gramas. Entra no custo do material junto com suportes e purga. Para valores acima do controle, digite no campo."],
["sup","Suportes e purga (g)",0,150,1,15,"","Gramas extras gastas com suportes e com a purga da troca de cores. Some só o que o fatiador não incluiu no peso da peça."],
["fl","Taxa de falhas (%)",0,40,1,10,"Material, energia e manutenção são divididos por (1 − taxa).","Parte das impressões que se perde. Para entregar peças boas, material, energia e manutenção são divididos por (1 − taxa): com 10%, ÷ 0,90 (+11,1%). Componentes e trabalho não entram."],
["cx","Componentes extras (R$ por peça)",0,30,0.5,0,"","Valor dos componentes extras (NFC, ímãs, argolas etc.) usados em cada peça, sem detalhar item por item. É multiplicado pela quantidade de peças e fica fora da reserva de falhas, pois entra depois da impressão."],["Máquina"],
["h","Tempo de impressão (h)",0.2,12,0.1,4,"","Tempo total de impressão em horas, como no fatiador. Multiplica energia, manutenção, fixos e depreciação, que são cobrados por hora de máquina."],
["en","Energia (R$/h)",0,1,0.01,0.15,"","Energia = horas de impressão × R$/h (plano: R$ 0,15/h), mais a reserva para falhas."],
["man","Manutenção da máquina (R$/h)",0,2,0.05,0.5,"","Reserva para desgaste e peças (bico, correia, lubrificação). Manutenção = horas × R$/h (plano: R$ 0,50/h), mais a reserva para falhas. É reserva, não gasto imediato."],
["vm","Valor da máquina (R$)",500,15000,100,4000,"","Valor de reposição da impressora (plano: R$ 4.000, hipótese). Base da depreciação automática."],
["vu","Vida útil (meses)",6,120,6,48," ","Tempo que você espera usar a máquina (plano: 48 meses). Depreciação por mês = valor ÷ vida útil; por hora = depreciação mensal ÷ horas de máquina por mês."],

["Trabalho e estrutura"],
["min","Seu tempo ativo (min)",0,60,1,10,"","Seu tempo de mão na massa: preparar, tirar da mesa, acabar e conferir. Trabalho = minutos ÷ 60 × valor da hora. Não sai do bolso, mas conta no lucro econômico."],
["vh","Valor da sua hora (R$/h)",0,60,1,20,"","Quanto vale uma hora do seu trabalho (plano: R$ 20/h). Usado no custo do seu tempo."],
["emb","Embalagem e insumos (R$)",0,20,0.5,3,"","Caixa, saco, etiqueta e outros insumos de embalagem."],
["fix","Custos fixos (R$/mês)",0,600,10,250,"Rateados por hora de máquina.","Despesas do mês que existem vendendo ou não (plano: R$ 180 a R$ 250). Rateio = fixos ÷ horas de máquina por mês × horas de impressão da peça."],
["hm","Horas de máquina por mês",20,250,10,120,"","Horas que você espera imprimir por mês (plano: 75 h a 200 h). Quanto maior, menor o rateio de fixos e depreciação por hora."],
["Venda"],
["nk","Quantidade de peças",1,100,1,1,"","Peças iguais do pedido. Com mais de 1, o cálculo é feito por lote e mostra também o preço por peça."],
["dk","Desconto para o cliente (%)",0,40,1,0,"","Desconto dado sobre o preço sugerido do lote. O lucro mostrado já considera o desconto."],
["fr","Frete / entrega (R$)",0,100,1,0,"","Frete do pedido. Por padrão é cobrado à parte do cliente, sem margem. Marcando absorver, o custo entra no preço e não é cobrado à parte."],
["tx","Taxas sobre a venda (%)",0,15,0.5,3,"","Parte do preço que vai para taxas (maquininha, marketplace). Taxa = preço × %. Por isso a fórmula é preço = custo ÷ (1 − taxa − margem)."],
["mg","Margem de lucro desejada (%)",0,60,1,30,"","Quanto do preço deve sobrar como lucro econômico, depois de todos os custos, inclusive depreciação e seu trabalho. É margem sobre a venda, não acréscimo sobre o custo."],
["pr","Preço manual do pedido, sem frete (R$)",5,500,1,50,"","Preço que você quer cobrar pelo pedido. Os resultados mostram o lucro nesse preço."]];
var Q=[["Placa NFC",60,15,2.5],["Brinde automotivo",135,15,4],["Placa profissional",65,15,2.5],["Logotipo de balcão",100,30,4],["Chaveiro (1 un.)",10,2,0.4],["Suporte gamer",85,10,3],["Cachepô pequeno",95,5,3.5],["Articulado",65,10,2.8],["Kit didático",80,20,3.5],["Caixa eletrônica",50,5,2]];
var ctl=document.getElementById("ctl"),pre=document.getElementById("pre");
function q(id){return document.getElementById(id)}
function setv(key,val){q("n_"+key).value=val;q("s_"+key).value=val}
ctl.innerHTML=C.map(function(c){

if(c.length==1)return "<h3>"+c[0]+"</h3>";
return '<div class="sl" id="r_'+c[0]+'"><label><span data-tip="'+c[7]+'" tabindex="0">'+c[1]+'</span><input type="number" id="n_'+c[0]+'" min="0" step="any" value="'+c[5]+'"></label><input type="range" id="s_'+c[0]+'" min="'+c[2]+'" max="'+c[3]+'" step="'+c[4]+'" value="'+c[5]+'" aria-label="'+c[1]+'">'+(c[6]?'<small class="mu" id="h_'+c[0]+'">'+c[6]+'</small>':'')+'</div>'}).join("");
function ck(k,id,t,c){q("r_"+k).insertAdjacentHTML("afterend",'<div class="sl" id="r_'+id+'"><label class="mu" style="justify-content:flex-start"><input type="checkbox" id="'+id+'"'+(c?' checked':'')+'> '+t+'</label></div>')}
ck("nk","tt","Peso, tempo e trabalho são do lote inteiro");ck("dk","ek","Uma embalagem para o pedido todo",1);ck("fr","fa","Absorver o frete (não cobrar do cliente)");ck("mg","mm","Definir o preço manualmente");
pre.innerHTML=Q.map(function(p,i){return '<button data-i="'+i+'">'+p[0]+"</button>"}).join("");
pre.children[1].classList.add("on");
pre.onclick=function(e){var b=e.target.closest("button");if(!b)return;var p=Q[b.dataset.i];["g","sup","h"].forEach(function(key,j){setv(key,p[j+1])});q("tt").checked=false;[].forEach.call(pre.children,function(x){x.classList.toggle("on",x===b)});calc()};
ctl.oninput=function(e){var id=e.target.id,a=id.slice(0,2);if(a=="s_")q("n_"+id.slice(2)).value=e.target.value;else if(a=="n_")q("s_"+id.slice(2)).value=e.target.value;calc()};
ctl.onchange=function(){calc()};
q("out").onclick=function(e){var r=e.target.closest("tr[data-m]");if(!r)return;setv("mg",r.dataset.m);q("mm").checked=false;calc()};
function calc(){
var v={};C.forEach(function(c){if(c.length>2)v[c[0]]=parseFloat(q("n_"+c[0]).value)||0});
var n=Math.max(1,Math.round(v.nk)),L=n>1,mm=q("mm").checked,sh=q("ek").checked,tt=L&&q("tt").checked,fa=q("fa").checked,f=L&&!tt?n:1;
["tt","dk","ek"].forEach(function(id){q("r_"+id).hidden=!L});
q("r_pr").hidden=!mm;["s_mg","n_mg","s_dk","n_dk"].forEach(function(id){q(id).disabled=mm});
var hm=Math.max(v.hm,1),dm=v.vm/Math.max(v.vu,1),dh=dm/hm,p=Math.min(v.fl,60)/100,t=v.tx/100,dk=L&&!mm?v.dk:0;
q("h_vu").textContent="Depreciação automática: "+m(dm)+"/mês · "+m(dh)+"/h de máquina";
var H=v.h*f,mat=(v.g+v.sup)*f*v.kg/1000,en=H*v.en,mn=H*v.man,fal=(mat+en+mn)*p/(1-p),cx=v.cx*n;

var emb=sh?v.emb:v.emb*n,fix=v.fix/hm*H,dep=dh*H,trab=v.min*f/60*v.vh;
var I=[["Material",mat,"#ff2a3d","Gramas totais (peso + suportes e purga) × R$/kg ÷ 1.000, sem a reserva de falhas."],["Energia",en,"#d9d9dd","Horas de impressão × R$/h de energia."],["Manutenção (reserva)",mn,"#9a9aa3","Horas de impressão × R$/h de reserva de manutenção."],["Reserva para falhas",fal,"#ff8a65","(Material + energia + manutenção) × taxa ÷ (1 − taxa): cobre as impressões perdidas para entregar peças boas."],["Embalagem e insumos",emb,"#ff7a85","Valor de embalagem por pedido ou por peça, conforme a opção marcada."],["Componentes extras",cx,"#ffd0d4","Soma de valor unitário × quantidade por peça, vezes o número de peças. Fica fora da reserva de falhas."],["Custos fixos (rateio)",fix,"#4a4a52","Fixos mensais ÷ horas de máquina por mês × horas de impressão."]];
if(fa)I.push(["Frete absorvido",v.fr,"#7a1a22","Frete pago por você e embutido no preço, sem cobrar à parte do cliente."]);
var cash=I.reduce(function(a,x){return a+x[1]},0),NC=[["Depreciação (automática)",dep,"#6d6d76","Valor da máquina ÷ vida útil ÷ horas por mês × horas de impressão. Não sai do caixa."],["Seu trabalho",trab,"#c4182a","Minutos ativos ÷ 60 × valor da sua hora. Só vira dinheiro se você se pagar."]];
var base=cash+dep+trab,den=Math.max(1-t-v.mg/100,0.05),sug=base/den,price=mm?v.pr:sug*(1-dk/100),tax=price*t,total=price+(fa?0:v.fr);
var sobra=price-cash-tax,lucro=price-base-tax,pc=price>0?lucro/price*100:0,custo=base+tax,mx=Math.max(price,custo,1);
var TX=["Taxas sobre a venda",tax,"#ffb3ba","Preço × taxa %."],all=I.concat([TX],NC),w=function(x){return Math.max(x,0)/mx*100};
var row=function(x){return '<div class="bk"><span><i style="background:'+x[2]+'"></i>'+x[0]+'</span><span>'+m(x[1])+' <small>'+(price>0?(x[1]/price*100).toFixed(0):0)+'%</small></span></div>'};
var msg=sobra<0?"A sobra de caixa é negativa: o preço não cobre o que sai do bolso.":lucro<0?"Abaixo do custo: o pedido dá prejuízo econômico neste preço.":pc<15?"Margem econômica baixa: confira se o preço cobre depreciação e trabalho.":"";
var sub=!fa&&v.fr>0?m(price)+" do pedido + "+m(v.fr)+" de frete":fa&&v.fr>0?"frete absorvido no preço":"valor do pedido, sem frete";
var MT=[0,10,20,30,40,50].map(function(g){var P=base/Math.max(1-t-g/100,0.05);return '<tr data-m="'+g+'"'+(!mm&&g==v.mg?' class="on"':'')+'><td>'+g+'%</td><td class="n">'+m(P)+'</td>'+(L?'<td class="n">'+m(P/n)+'</td>':'')+'<td class="n">'+m(P*(1-t)-base)+'</td></tr>'}).join("");
q("out").innerHTML='<p class="k">Cobrar do cliente · '+(L?"lote de "+n+" peças":"peça única")+(mm?" · preço manual":"")+'</p><div class="big">'+m(total)+'</div><p class="mu" style="margin:4px 0 0">'+sub+(L?" · "+m(price/n)+" por peça":"")+'</p>'+
'<div class="st"><div><b>'+m(sobra)+'</b><span data-tip="Receita menos o que sai do bolso: material, reserva para falhas, energia, reserva de manutenção, embalagem, componentes, frete (se absorvido), taxas e fixos rateados. Não desconta depreciação nem seu trabalho." tabindex="0">sobra de caixa</span></div><div><b>'+m(lucro)+'</b><span data-tip="Receita menos todos os custos, inclusive depreciação e seu trabalho. É o ganho real do pedido." tabindex="0">lucro econômico ('+pc.toFixed(1).replace(".",",")+'%)</span></div><div><b>'+m(custo)+'</b><span data-tip="Todos os custos do pedido mais as taxas, sem contar frete repassado ao cliente." tabindex="0">custo total</span></div></div>'+
(msg?'<p style="color:var(--ac);font-size:14px">'+msg+'</p>':'')+(mm?'<p class="mu">Pela margem de '+v.mg+'%, o preço seria '+m(sug)+'.</p>':'')+
'<div class="seg">'+all.map(function(x){return '<div style="width:'+w(x[1])+'%;background:'+x[2]+'" title="'+x[0]+'"></div>'}).join("")+'<div style="width:'+w(lucro)+'%;background:#f4f4f5" title="Lucro econômico"></div></div>'+
'<p class="cap">Sai do bolso</p>'+I.concat([TX]).map(row).join("")+'<p class="cap">Não sai do bolso</p>'+NC.map(row).join("")+row(["Lucro econômico",lucro,"#f4f4f5","Receita menos todos os custos."])+
'<p class="cap">Preços sugeridos por margem (clique para usar)</p><div class="wrap mt"><table><tr><th>Margem</th><th class="n">Pedido</th>'+(L?'<th class="n">Por peça</th>':'')+'<th class="n">Lucro</th></tr>'+MT+'</table></div>'+
'<p class="mu">A sobra de caixa não desconta depreciação nem seu trabalho; o lucro econômico desconta tudo.</p>';
q("fb").innerHTML='<span>Cobrar do cliente</span><b>'+m(total)+'</b><span>caixa '+m(sobra)+'</span>'}
calc();

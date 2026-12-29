const el=id=>document.getElementById(id);
let records=[];
function render(){
  const query=el('search').value.trim().toLowerCase();
  el('total').textContent=records.length;
  el('pending').textContent=records.filter(r=>r.status==='Nova').length;
  el('checked').textContent=records.filter(r=>['Conferida','Correta','Incorreta'].includes(r.status)).length;
  el('rows').replaceChildren();
  for(const r of records.filter(r=>(r.number+' '+r.status).toLowerCase().includes(query))){
    const tr=document.createElement('tr');
    for(const value of [r.number,r.status]){const td=document.createElement('td');td.textContent=value;tr.append(td)}
    el('rows').append(tr);
  }
}
el('search').oninput=render;
fetch('./data.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{
  records=Array.isArray(data.records)?data.records.filter(r=>/^\d+$/.test(String(r.number))&&['Nova','Já existente','Conferida','Correta','Incorreta'].includes(r.status)):[];
  el('updated').textContent=data.updated?'Atualizado em '+new Date(data.updated).toLocaleString('pt-BR'):'Aguardando primeira publicação.';
  render();
}).catch(()=>{el('updated').textContent='Não foi possível carregar os dados publicados.'});

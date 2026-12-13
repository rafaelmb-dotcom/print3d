/* Ligação com o banco na nuvem (Supabase).
   A chave abaixo é a chave publicável do projeto: ela só identifica o banco.
   Toda leitura e gravação exige, além dela, o código de acesso digitado na tela. */
var P3D = {
  url: 'https://yidtfcidbcsrakjbworl.supabase.co',
  chave: 'sb_publishable_AZecTSOWzvhRUkZvJfOPfg_lNdb7jR3'
};

function p3dRpc(nome, corpo, retorno) {
  var x = new XMLHttpRequest();
  x.open('POST', P3D.url + '/rest/v1/rpc/' + nome, true);
  x.setRequestHeader('apikey', P3D.chave);
  x.setRequestHeader('Content-Type', 'application/json');
  x.timeout = 30000;
  x.onload = function () {
    var r = null;
    try { r = JSON.parse(x.responseText); } catch (e) {}
    if (x.status >= 200 && x.status < 300) { retorno(r); }
    else { retorno({ erro: (r && r.message) || ('falha ' + x.status) }); }
  };
  x.onerror = function () { retorno(null); };
  x.ontimeout = function () { retorno(null); };
  x.send(JSON.stringify(corpo));
}

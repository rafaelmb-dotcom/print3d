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
  x.timeout = 60000;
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

/* Transforma o áudio guardado (texto "data:audio/...;base64,...") em um endereço que o aparelho consegue tocar. */
function p3dAudioUrl(dados) {
  var v = String(dados || '').indexOf(','), tipo, bin, n, bytes, i, U = window.URL || window.webkitURL;
  if (v < 0) { return ''; }
  tipo = dados.substring(5, v).split(';')[0] || 'audio/mp4';
  try {
    bin = atob(dados.substring(v + 1)); n = bin.length; bytes = new Uint8Array(n);
    for (i = 0; i < n; i++) { bytes[i] = bin.charCodeAt(i); }
    return U.createObjectURL(new Blob([bytes], { type: tipo }));
  } catch (e) { return ''; }
}

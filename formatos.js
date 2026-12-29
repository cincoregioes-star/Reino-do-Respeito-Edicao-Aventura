/* Formatos de tabuleiro: casas com 0 são bloqueios fixos (não quebram; as peças passam por elas).
   Fases 1 a 5 ficam como estavam. Nunca bloqueia uma casa que já tem obstáculo. */
(function (root) {
  const S = {
    pilares:   ['11111111','11111111','11011011','11111111','11111111','11011011','11111111','11111111'],
    cruz:      ['11111111','11111111','11100111','11000011','11000011','11100111','11111111','11111111'],
    losango:   ['11111111','11111111','11101111','11010111','11101011','11110111','11111111','11111111'],
    fendas:    ['11111111','11111111','11111111','10011001','11111111','11111111','11111111','11111111'],
    ampulheta: ['11111111','11111111','01111110','00111100','00111100','01111110','11111111','11111111'],
    corredor:  ['11111111','11101111','11101111','11111111','11111111','11110111','11110111','11111111'],
    xis:       ['11111111','10111101','11011011','11111111','11111111','11011011','10111101','11111111'],
    cantinhos: ['00111100','01111110','11111111','11100111','11100111','11111111','01111110','00111100'],
    degraus:   ['11111111','11111111','01111111','10111111','11111101','11111110','11111111','11111111'],
    janelas:   ['11111111','10011001','10011001','11111111','11111111','11111111','11111111','11111111'],
    muralha:   ['11111111','11111111','11111111','11111111','00111100','11111111','11111111','11111111'],
    torres:    ['11100111','11100111','11111111','11111111','10111101','10111101','11111111','11111111'],
    ilhas:     ['11111111','11111111','11111111','01100110','01100110','11111111','11111111','11111111'],
    coracao:   ['10011001','11111111','11111111','11111111','11111111','01111110','00111100','00011000'],
    flecha:    ['00011000','00111100','01111110','11111111','11111111','11100111','11100111','11100111'],
    zigzag:    ['11111111','00111111','11111111','11111100','11111111','00111111','11111111','11111111']
  };
  /* [desenho, jogadas a mais] por índice da fase (0 = fase 1), calibrado por simulação */
  const TAB = {"5":["ampulheta",2],"6":["pilares",9],"9":["degraus",0],"10":["zigzag",0],"11":["fendas",2],"12":["ilhas",4],"14":["muralha",0],"15":["coracao",2],"16":["corredor",6],"17":["cantinhos",9],"18":["janelas",0],"19":["torres",2],"21":["flecha",0],"22":["ampulheta",9],"23":["zigzag",2],"24":["degraus",0],"26":["xis",9],"27":["coracao",2],"28":["muralha",4],"29":["ilhas",9],"31":["janelas",9],"34":["losango",6],"35":["torres",6],"37":["coracao",0],"39":["janelas",2],"40":["pilares",2],"41":["torres",0],"42":["muralha",0],"43":["pilares",9],"44":["fendas",2],"46":["zigzag",0],"47":["ilhas",6],"48":["flecha",6],"49":["corredor",9],"50":["cruz",9],"51":["degraus",2],"52":["janelas",0],"53":["flecha",4],"55":["corredor",9],"56":["janelas",0],"57":["zigzag",2],"58":["xis",9],"59":["coracao",0],"60":["cantinhos",2],"61":["flecha",0],"62":["zigzag",2],"63":["coracao",0],"67":["zigzag",0],"68":["pilares",6],"69":["janelas",0],"70":["xis",6],"72":["losango",0],"73":["fendas",0],"75":["janelas",0],"76":["cruz",0],"77":["ampulheta",4],"78":["janelas",0],"79":["muralha",4],"80":["cantinhos",4],"81":["corredor",0],"82":["janelas",0],"83":["pilares",0],"86":["janelas",2],"87":["ampulheta",2],"88":["corredor",2],"89":["flecha",6],"90":["cantinhos",2],"91":["fendas",6],"92":["ilhas",9],"95":["fendas",0],"96":["xis",0],"97":["degraus",0],"98":["janelas",6],"100":["losango",2],"101":["coracao",0],"102":["degraus",0],"107":["muralha",0],"108":["janelas",0],"109":["corredor",2],"110":["torres",0],"111":["cantinhos",0],"112":["flecha",2],"115":["corredor",0],"116":["cruz",0],"117":["degraus",0],"118":["pilares",2],"119":["janelas",6],"120":["fendas",4],"121":["ampulheta",0],"122":["torres",4],"123":["janelas",0],"126":["corredor",0],"127":["muralha",4],"128":["pilares",4],"129":["janelas",6],"130":["fendas",2],"132":["ilhas",0],"133":["fendas",9],"135":["corredor",0],"136":["janelas",6],"137":["ampulheta",2],"138":["corredor",0],"139":["flecha",9],"140":["ilhas",0],"141":["muralha",2],"142":["coracao",0],"146":["pilares",9],"147":["zigzag",0],"148":["corredor",9],"149":["xis",9],"151":["pilares",9],"152":["janelas",2],"153":["corredor",0],"156":["pilares",0],"157":["muralha",0],"158":["corredor",9],"159":["flecha",9],"160":["cantinhos",6],"161":["xis",6],"162":["janelas",0],"163":["muralha",9],"166":["corredor",9],"167":["ampulheta",0],"168":["janelas",0],"169":["flecha",4],"172":["coracao",0],"175":["torres",0],"176":["cruz",0],"177":["zigzag",0],"178":["pilares",0],"179":["coracao",6],"180":["cantinhos",0],"181":["muralha",0],"186":["janelas",2],"187":["degraus",0],"188":["pilares",9],"189":["flecha",0],"190":["fendas",6],"192":["degraus",4],"193":["fendas",4],"195":["janelas",0],"196":["losango",0],"197":["degraus",0],"198":["janelas",0],"199":["coracao",2]};
  function aplicar(FASES) {
    FASES.forEach((f, i) => {
      const t = TAB[i];
      if (t) { f.mask = S[t[0]]; f.formato = t[0]; f.moves += t[1]; }
    });
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { S, aplicar }; else root.RRFormatos = { S, aplicar };
})(typeof window !== 'undefined' ? window : globalThis);

// Contas puras (testadas em separado)
// yA/yB: posição na foto de duas marcas do bastão (cm conhecidos); yTopo: topo das folhas
function alturaCm(yA, cmA, yB, cmB, yTopo){
  if (![yA,cmA,yB,cmB,yTopo].every(Number.isFinite)) return null;
  if (Math.abs(yA-yB) < 10 || cmA === cmB) return null;       // marcas perto demais
  if ((yA-yB)*(cmB-cmA) <= 0) return null;                    // marca maior tem de estar mais alta
  const h = cmA + (yA-yTopo) * (cmB-cmA) / (yA-yB);
  return (h < 0 || h > 400) ? null : h;
}
function resumo(pontos){
  const n = pontos.length; if (!n) return {n:0, media:0, min:0, max:0};
  return {n, media: pontos.reduce((a,b)=>a+b,0)/n, min: Math.min(...pontos), max: Math.max(...pontos)};
}
// compara a média com as alturas de entrada e saída
function situacao(media, ent, sai){
  if (![media,ent,sai].every(Number.isFinite) || ent <= sai) return null;
  if (media > ent*1.15) return {cor:'#8a5a00', texto:'⚠️ Passou do ponto de entrada'};
  if (media >= ent) return {cor:'#1f6b2a', texto:'✅ No ponto: pode entrar com o gado'};
  if (media <= sai) return {cor:'#8b1e1e', texto:'🔴 Na saída: tirar o gado e descansar'};
  return {cor:'#6b5d12', texto:'🟡 Entre a saída e a entrada: piquete vazio, esperar; com gado, ainda pode ficar'};
}

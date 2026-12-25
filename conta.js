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

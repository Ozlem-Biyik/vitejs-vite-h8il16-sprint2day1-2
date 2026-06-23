function getBelowTheAverage(degerlendirmeler) {
  let toplamPuan = 0;
  for (let i = 0; i < degerlendirmeler.length; i++) {
    toplamPuan += degerlendirmeler[i].puan;
  }
  const ortalamaPuan = toplamPuan / degerlendirmeler.length;
  const ortalamadanDüsükPuanlar = [];
  for (let i = 0; i < degerlendirmeler.length; i++) {
    if (degerlendirmeler[i].puan < ortalamaPuan) {
      ortalamadanDüsükPuanlar.push(degerlendirmeler[i].isim);
    }
  }
  return ortalamadanDüsükPuanlar;
}

/* Bu satırdan sonraki satırları silmeyin! */
module.exports = getBelowTheAverage;

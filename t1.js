class User {
  constructor(ad, soyad, dogumTarixi) {
    this.ad = ad;
    this.soyad = soyad;
    this.dogumTarixi = dogumTarixi;
  }

  yasHesablayan() {
    let cariIl = new Date().getFullYear();
    let yas = cariIl - this.dogumTarixi;
    console.log(yas);
  }

  static check() {
    console.log('men User clasinin funksiyasiyam');
  }
}
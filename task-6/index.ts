interface Sozlama {
  til: string;
  tungiRejim: boolean;
  shrift?: number;
}

let s1: Sozlama = {
  til: "uz",
  tungiRejim: true,
  shrift: 16
};

let s2: Sozlama = {
  til: "ru",
  tungiRejim: false
};

console.log(s1);
console.log(s2);

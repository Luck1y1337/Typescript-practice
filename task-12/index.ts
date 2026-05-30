interface Konfig {
  readonly kalit: string;
  qiymat: number;
}

let myKonfig: Konfig = {
  kalit: "12345",
  qiymat: 10
};

myKonfig.qiymat = 20;

console.log(myKonfig);

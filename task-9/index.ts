type A = {
  p: number;
};

type B = {
  q: string;
};

type C = A & B;

let c1: C = {
  p: 10,
  q: "salom"
};

console.log(c1);

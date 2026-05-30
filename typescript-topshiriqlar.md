# TypeScript Topshiriqlar To'plami

Quyida 12 ta topshiriq berilgan. Mavzular: **type annotation**, **union & literal type**, **interface**, **type vs interface**, **intersection**, **discriminated union**, **tuple** va **readonly**. (Class va generic type mavzulari kiritilmagan.)

---

## 1. Type Annotation

Quyidagi o'zgaruvchilarga **aniq type** bering:

- `a` — `number`
- `b` — `string`
- `c` — `boolean`
- `d` — `number[]`
- `e` — `string` yoki `number` (union type)

Har biriga mos qiymat bering va `console.log` orqali chiqaring.

---

## 2. Funksiya type'lari

Funksiya yozing: `qoshish(x: number, y: number): number` — ikki sonni qo'shib qaytarsin.

- Parametr va qaytaruvchi qiymat type'larini aniq belgilang.
- Funksiyani kamida 2 marta chaqirib sinab ko'ring.

---

## 3. Literal Type

`type Yonalish = "yuqori" | "past" | "chap" | "ong"` yarating.

Funksiya yozing: parametr sifatida `Yonalish` qabul qilsin va shu qiymatni qaytarsin.
Noto'g'ri qiymat berib ko'ring va TypeScript xato berishini kuzating.

---

## 4. Union Type

Funksiya yozing: `chiqar(qiymat: string | number): string`

- Agar `qiymat` `string` bo'lsa — uni katta harflarga o'tkazib qaytarsin.
- Agar `number` bo'lsa — uni 2 ga ko'paytirib, `string` ko'rinishida qaytarsin.

(`typeof` orqali type'ni toraytiring.)

---

## 5. Interface

`interface Foydalanuvchi` yarating:

```
- id: number
- ism: string
- faol: boolean
```

Shu interface asosida 2 ta obyekt yarating va ularni `console.log` qiling.

---

## 6. Ixtiyoriy (optional) xususiyat

`interface Sozlama` yarating:

```
- til: string
- tungiRejim: boolean
- shrift?: number   // ixtiyoriy
```

Bittasi `shrift` bilan, bittasi `shrift`siz — 2 ta obyekt yarating.

---

## 7. Interface'ni kengaytirish (extends)

`interface Asos` yarating: `id`, `nom`.

So'ng `interface Kengaytma extends Asos` qiling va unga `tavsif` (`string`) qo'shing.

`Kengaytma` type'idagi bitta obyekt yarating.

---

## 8. Type vs Interface

Bir xil tuzilmani **ham `type`, ham `interface`** bilan yozing:

```
- x: number
- y: number
```

`type Nuqta1 = { ... }` va `interface Nuqta2 { ... }` qiling.
Ikkalasidan ham bittadan obyekt yarating va farqini izohda yozing.

---

## 9. Intersection Type

Ikki type tuzing:

- `type A = { p: number }`
- `type B = { q: string }`

`type C = A & B` qiling va `C` type'idagi bitta obyekt yarating (`p` va `q` ikkalasi ham bo'lsin).

---

## 10. Discriminated Union ⭐

Quyidagi type'ni tuzing:

```ts
type Natija =
  | { holat: "ok"; qiymat: number }
  | { holat: "xato"; xabar: string };
```

Funksiya yozing: `holat`ga qarab `ok` bo'lsa `qiymat`ni, `xato` bo'lsa `xabar`ni qaytarsin.
(`switch` yoki `if` bilan — TypeScript type'ni qanday toraytirishini kuzating.)

---

## 11. Tuple Type

`type Juftlik = [string, number]` yarating.

Shu type'dagi 2 ta o'zgaruvchi yarating (masalan `["yosh", 25]`) va elementlarini `console.log` qiling.
Noto'g'ri tartibda qiymat berib ko'ring va TypeScript xato berishini kuzating.

---

## 12. readonly xususiyat ⭐

`interface Konfig` yarating:

```
- readonly kalit: string
- qiymat: number
```

Shu type'dagi obyekt yarating. So'ng `kalit`ni o'zgartirib ko'ring —
`readonly` tufayli TypeScript xato berishini kuzating. `qiymat`ni esa o'zgartirsa bo'ladi.

---

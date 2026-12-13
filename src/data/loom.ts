export type LoomProduct = {
  id: string;
  name: string;
  meta: string;
  price: number;
  image: string;
};

export const loomProducts: LoomProduct[] = [
  {
    id: "lot-01",
    name: "Lot 01",
    meta: "Kain songket, arsip",
    price: 1850000,
    image: "/motif/real/real-04.jpg",
  },
  {
    id: "lot-02",
    name: "Lot 02",
    meta: "Kain songket, arsip",
    price: 2400000,
    image: "/motif/real/real-02.jpg",
  },
  {
    id: "lot-03",
    name: "Lot 03",
    meta: "Kain songket, arsip",
    price: 1250000,
    image: "/motif/real/real-06.jpg",
  },
  {
    id: "lot-04",
    name: "Lot 04",
    meta: "Kain songket, arsip",
    price: 2100000,
    image: "/motif/real/real-01.jpg",
  },
  {
    id: "lot-05",
    name: "Lot 05",
    meta: "Kain songket, arsip",
    price: 980000,
    image: "/motif/real/real-05.jpg",
  },
  {
    id: "lot-06",
    name: "Lot 06",
    meta: "Kain songket, arsip",
    price: 1650000,
    image: "/motif/real/real-03.jpg",
  },
];

export const HUBS = [
  { _id: "hcm", name: "Ho Chi Minh" },
  { _id: "dn",  name: "Da Nang" },
  { _id: "hn",  name: "Hanoi" },
];
export const hubName = (id) => HUBS.find(h=>h._id===id)?.name || id;

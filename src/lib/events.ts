export type DemoEvent = {
  id: string;
  title: string;
  dateLabel: string;
  time: string;
  place: string;
  summary: string;
  price: string;
};

export const defaultEvents: DemoEvent[] = [
  {
    id: "cyanotype",
    title: "Cyanotype Workshop",
    dateLabel: "16 January 2027",
    time: "10:00 – 13:00",
    place: "Community Hall",
    summary:
      "Make a photograph without a camera. Family-friendly workshop celebrating Lowestoft light and shoreline shapes.",
    price: "£12 / £8 concessions",
  },
  {
    id: "hmd",
    title: "Holocaust Memorial Day",
    dateLabel: "27 January 2027",
    time: "18:30",
    place: "Council Chamber",
    summary:
      "A civic gathering of remembrance. All are welcome. Further speakers to be announced.",
    price: "Free",
  },
  {
    id: "maritime",
    title: "Maritime Stories Evening",
    dateLabel: "12 February 2027",
    time: "19:00 – 21:00",
    place: "Community Hall",
    summary:
      "Local historians and volunteers share collection highlights linked to the Modes archive.",
    price: "£6",
  },
  {
    id: "cowork",
    title: "Open Co-working Morning",
    dateLabel: "Every Thursday",
    time: "09:00 – 12:00",
    place: "Co-working desks",
    summary:
      "Drop-in desks with tea and wifi. Differential rates for community groups and students.",
    price: "From £8 / half day",
  },
];

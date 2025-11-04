export interface DatabankCard {
  // title of the card if there is any
  title: string | null;

  // the main text content of the card
  text: string;

  // tells the order in which the cards should be shown to the user
  number: number;

  id: number;

  topic?: string;

  createdAt?: Date;

  updatedAt?: Date;
}

export interface Databank {
  // Array of databank cards received from the DB
  cards: DatabankCard[];

  // Timestampd (as a string) when the databank cards were fetched from the DB
  fetchedAt: string;
}

export interface BookPage {
  id: number;
  chapter?: string;
  content: string;
  image?: string;
}

export const BOOK_PAGES: BookPage[] = [
  {
    id: 1,
    chapter: 'Chapter 1: The Beginning',
    content: 'Once upon a time, in a land far away...',
    image: 'https://picsum.photos/seed/page1/400/300'
  },
  {
    id: 2,
    content: 'The story continues with unexpected twists and turns.',
    image: 'https://picsum.photos/seed/page2/400/300'
  },
  {
    id: 3,
    chapter: 'Chapter 2: The Adventure',
    content: 'Our hero sets out on a journey filled with mystery.',
    image: 'https://picsum.photos/seed/page3/400/300'
  },
  {
    id: 4,
    content: 'Challenges arise, but courage prevails.',
    image: 'https://picsum.photos/seed/page4/400/300'
  },
  {
    id: 5,
    chapter: 'Chapter 3: The Discovery',
    content: 'A hidden truth is revealed, changing everything.',
    image: 'https://picsum.photos/seed/page5/400/300'
  }
];
/**
 * Kate's books: covers, short descriptions, and praise.
 *
 * Quotations are kept short (a phrase or a sentence) and always credited and
 * linked to their source, so each one is a brief quotation rather than a copy
 * of the review. Add new praise to the top of a book's list.
 */

export interface Praise {
  /** The quoted words only; *asterisks* set italics. */
  quote: string
  name: string
  /** The reviewer's institution, as given in the review. */
  affiliation?: string
  /** Where it appeared, or the person's credential. *Asterisks* set italics. */
  source: string
  url?: string
}

export interface Book {
  title: string
  publisher: string
  isbn: string
  series?: string
  year: number
  url: string
  cover: { src: string; width: number; height: number }
  description: string
  /** Awards and shortlists, shown above the description. */
  honors?: string[]
  praise: Praise[]
  /** Reviews we know exist but haven't quoted yet. */
  alsoReviewedIn?: { source: string; url?: string }[]
}

export const books: Book[] = [
  {
    title: 'Speculation and the Darwinian Method in British Romance Fiction, 1859–1914',
    publisher: 'Ohio University Press',
    isbn: '9780821425961',
    series: 'Series in Victorian Studies',
    year: 2025,
    url: 'https://www.ohioswallow.com/9780821425961/speculation-and-the-darwinian-method-in-british-romance-fiction-1859-1914/',
    cover: { src: '/books/speculation-and-the-darwinian-method.jpg', width: 800, height: 1267 },
    description:
      'This study explores how British romance fictions published between 1859 and 1914 absorbed distinctly Darwinian attitudes toward the epistemology of science—one that accorded with scientific speculation. Following the 1859 publication of *On the Origin of Species*, in which Charles Darwin acknowledged arriving at his thesis by allowing himself “to speculate on the subject” of species transmutation, many romance fiction writers embraced, criticized, and promoted acts of speculating characterized as scientific. The romance fictions discussed in this book recurred to Darwin’s speculative methodology more than to rigorous Baconian empiricism because it permitted them to draw pointedly imaginative conclusions in reasonable ways.',
    honors: ['Shortlisted for the British Science Fiction Association Award, Best Non-Fiction (Long)'],
    praise: [
      {
        quote: 'An important contribution to the study of literature and science. … Highly recommended.',
        name: 'R. D. Morrison',
        affiliation: 'Morehead State University, emeritus',
        source: '*Choice*',
        url: 'https://www.choice360.org/choice-pick/editors-picks-for-december-2025/',
      },
      {
        quote:
          'A clear and compelling case for why speculation was a crucial part of nineteenth-century evolutionary science.',
        name: 'Neil Hultgren',
        affiliation: 'California State University, Long Beach',
        source: 'author of *Melodramatic Imperial Writing*',
        url: 'https://www.ohioswallow.com/9780821425961/speculation-and-the-darwinian-method-in-british-romance-fiction-1859-1914/',
      },
      {
        quote:
          'Holterhoff makes a valuable contribution to our understanding of Darwin’s influence on the development of science fiction.',
        name: 'James Hamby',
        affiliation: 'Middle Tennessee State University',
        source: '*Science Fiction Studies*',
        url: 'https://doi.org/10.1525/sfs.2026.53.3.621',
      },
      {
        quote: 'Her specific concentration on Darwin’s scientific method of speculation … gives her analysis a fresh angle.',
        name: 'Rose O’Malley',
        affiliation: 'Stevens Institute of Technology',
        source: '*Studies in the Novel*',
        url: 'https://doi.org/10.1353/sdn.2026.a997200',
      },
      {
        quote: 'An ultimately satisfying study, one that returns us to Darwin’s *Origin* and many a romance with renewed zest.',
        name: 'Gareth A. Reeves',
        source: '*Ancillary Review of Books*',
        url: 'https://ancillaryreviewofbooks.org/2025/10/31/unscientific-flights-of-fancy/',
      },
      {
        quote:
          'Holterhoff succeeds in this expansive work of interdisciplinary literary-historical enquiry, which draws upon a wealth of material and which is meticulously historicised.',
        name: 'Johanna Harrison-Oram',
        affiliation: 'Royal Holloway, University of London',
        source: '*BAVS Newsletter*',
        url: 'https://www.ohioswallow.com/9780821425961/speculation-and-the-darwinian-method-in-british-romance-fiction-1859-1914/',
      },
    ],
  },
  {
    title: 'Illustration in Fin-de-Siècle Transatlantic Romance Fiction',
    publisher: 'Routledge',
    isbn: '9780367862091',
    series: 'British Art: Histories and Interpretations since 1700',
    year: 2022,
    url: 'https://www.routledge.com/Illustration-in-Fin-de-Siecle-Transatlantic-Romance-Fiction/Holterhoff/p/book/9780367862091',
    cover: { src: '/books/illustration-in-fin-de-siecle-romance.jpg', width: 886, height: 1267 },
    description:
      'Most readers first met the romances of H. Rider Haggard, Rudyard Kipling, Robert Louis Stevenson, H. G. Wells, and James De Mille with pictures attached. This book reads those illustrations, from first magazine serials to later editions, as part of how the stories made their impossible worlds believable.',
    praise: [
      {
        quote:
          'This interdisciplinary account helps to illuminate a relatively underlit corner of Victorian studies. Holterhoff’s nuanced readings of individual illustrations are rooted in a deep understanding of the novels and their cultural moment.',
        name: 'Nicholas Daly',
        affiliation: 'University College Dublin',
        source: '*Victorian Studies*',
        url: 'https://doi.org/10.2979/vic.00090',
      },
      {
        quote:
          'An important step forward in the study of illustration’s role in print production that broadens the field. … Holterhoff’s scholarship is solid, and she is an able writer.',
        name: 'Robert Jenkins',
        source: '*Australasian Journal of Victorian Studies*',
        url: 'https://openjournals.library.sydney.edu.au/AJVS/article/view/17824',
      },
      {
        quote:
          'Holterhoff makes an important contribution to illustration studies. … Her generously illustrated book … delights in its tantalizing readings of plates.',
        name: 'Catherine J. Golden',
        affiliation: 'Skidmore College',
        source: '*Victorian Periodicals Review*',
        url: 'https://doi.org/10.1353/vpr.2022.0034',
      },
    ],
  },
]

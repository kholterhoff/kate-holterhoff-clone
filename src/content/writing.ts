/**
 * Single source of truth for Kate's published work.
 * Both /writing (filterable by category) and /cv (grouped by CV section) read from this list.
 *
 * Text fields support *asterisks* for italics.
 */

import type { LogoId } from '@/content/logos'

export type WritingCategory = 'books' | 'technology' | 'scholarship'

export type CvSection =
  | 'books'
  | 'articles'
  | 'chapters'
  | 'special-issues'
  | 'edited'
  | 'reviews'
  | 'public-writing'

export interface WritingEntry {
  title: string
  url?: string
  /** Journal, collection, or outlet. */
  venue?: string
  /** Remaining citation detail (volume, pages, editors, publisher, date). */
  details?: string
  year: number
  category: WritingCategory
  cv?: CvSection
  /** How the title is set: books in italics, articles in quotes, reviews as written. */
  format?: 'italic' | 'quoted' | 'plain'
  featured?: boolean
  /** Header image for live feed posts. */
  image?: string
  /** Cover of the book or journal it appeared in, saved in public/covers/ at 200px wide. */
  cover?: string
  /** Logo of the outlet, from logos.ts, when there's no cover. */
  logo?: LogoId
  /** Others who edited it with Kate, e.g. a special issue. */
  coEditors?: string
}

export const writingCategories: { id: WritingCategory; label: string }[] = [
  { id: 'books', label: 'Books' },
  { id: 'technology', label: 'Tech Writing' },
  { id: 'scholarship', label: 'Academic Publications' },
]

export const cvSections: { id: CvSection; label: string }[] = [
  { id: 'books', label: 'Books' },
  { id: 'articles', label: 'Journal Articles' },
  { id: 'chapters', label: 'Book Chapters' },
  { id: 'special-issues', label: 'Special Issues Edited' },
  { id: 'edited', label: 'Editions' },
  { id: 'reviews', label: 'Book Reviews' },
  { id: 'public-writing', label: 'Public Writing' },
]

export const writing: WritingEntry[] = [
  // Books
  {
    title: 'Speculation and the Darwinian Method in British Romance Fiction, 1859–1914',
    url: 'https://www.ohioswallow.com/9780821425961/speculation-and-the-darwinian-method-in-british-romance-fiction-1859-1914/',
    details: 'Series in Victorian Studies. Athens: Ohio University Press, 2025.',
    year: 2025,
    category: 'books',
    cv: 'books',
    featured: true,
  },
  {
    title: 'Illustration in Fin-de-Siècle Transatlantic Romance Fiction',
    url: 'https://www.routledge.com/Illustration-in-Fin-de-Siecle-Transatlantic-Romance-Fiction/Holterhoff/p/book/9780367862091',
    details: 'British Art: Histories and Interpretations since 1700. New York: Routledge, 2022.',
    year: 2022,
    category: 'books',
    cv: 'books',
    featured: true,
  },

  // Journal articles
  {
    title: 'Adventure Literature',
    logo: 'oxfordBibliographies',
    url: 'https://www.oxfordbibliographies.com/display/document/obo-9780199799558/obo-9780199799558-0194.xml',
    venue: 'In *Oxford Bibliographies in Victorian Literature*',
    details: 'edited by Lisa Rodensky. New York: Oxford University Press, 2023.',
    year: 2023,
    category: 'scholarship',
    cv: 'articles',
  },
  {
    title: "Illustrating White Cannibals in *Harper's Weekly*: Adventure Fiction and Pictorial Journalism",
    cover: '/covers/american-periodicals.jpg',
    url: 'https://muse.jhu.edu/article/819751/summary',
    venue: '*American Periodicals: A Journal of History & Criticism*',
    details: '31, no. 2 (2021): 134–154.',
    year: 2021,
    category: 'scholarship',
    cv: 'articles',
  },
  {
    title: 'Audio Guides for Digital Archives',
    logo: 'josotl',
    url: 'https://scholarworks.iu.edu/journals/index.php/josotl/article/view/32982',
    venue: '*Journal of the Scholarship of Teaching and Learning*',
    details: '21, no. 2 (2021): 144–146.',
    year: 2021,
    category: 'scholarship',
    cv: 'articles',
  },
  {
    title: 'Late-Nineteenth-Century Adventure Fiction and the Anthropocene',
    cover: '/covers/configurations.jpg',
    url: 'https://muse.jhu.edu/article/731585/summary',
    venue: '*Configurations*',
    details: '27, no. 3 (2019): 271–300.',
    year: 2019,
    category: 'scholarship',
    cv: 'articles',
  },
  {
    title: 'Social Justice and Victorian Digital Humanities',
    logo: 'jvc',
    url: 'https://academic.oup.com/jvc/article/24/3/354/5557724',
    venue: 'Digital Forum, *Journal of Victorian Culture*',
    details: '24, no. 3 (July 2019): 354–360.',
    year: 2019,
    category: 'scholarship',
    cv: 'articles',
  },
  {
    title: 'From Disclaimer to Critique: Race and the Digital Image Archivist',
    logo: 'dhq',
    url: 'https://dhq.digitalhumanities.org/vol/11/3/000324/000324.html',
    venue: '*Digital Humanities Quarterly*',
    details: '11, no. 3 (2017).',
    year: 2017,
    category: 'scholarship',
    cv: 'articles',
  },
  {
    title:
      'Egyptology and Darwinian Evolution in Conan Doyle and H. Rider Haggard: The Scientific Imagination',
    logo: 'eltPress',
    url: 'https://muse.jhu.edu/article/657904',
    venue: '*English Literature in Transition, 1880–1920*',
    details: '60, no. 3 (June 2017): 314–340.',
    year: 2017,
    category: 'scholarship',
    cv: 'articles',
  },
  {
    title: 'Liberal Evolutionism and the Satirical Ape',
    logo: 'jvc',
    url: 'https://academic.oup.com/jvc/article-abstract/21/2/205/4095167',
    venue: '*Journal of Victorian Culture*',
    details: '21, no. 2 (2016): 1–21.',
    year: 2016,
    category: 'scholarship',
    cv: 'articles',
  },
  {
    title: "The History and Reception of Charles Darwin's Hypothesis of Pangenesis",
    cover: '/covers/journal-of-the-history-of-biology.jpg',
    url: 'https://link.springer.com/article/10.1007/s10739-014-9377-0',
    venue: '*Journal of the History of Biology*',
    details: '47, no. 4 (2014): 661–695.',
    year: 2014,
    category: 'scholarship',
    cv: 'articles',
  },
  {
    title: "Beauty as a Terministic Screen in Charles Darwin's *The Descent of Man*",
    logo: 'victorianNetwork',
    url: 'https://www.victoriannetwork.org/index.php/vn/article/view/13',
    venue: '*Victorian Network*',
    details: '2, no. 1 (Summer 2010): 49–69.',
    year: 2010,
    category: 'scholarship',
    cv: 'articles',
  },

  // Book chapters
  {
    title: 'Romance Fiction, Folk Tales, and Poetry: Amy Sawyer and the Arts and Crafts Movement',
    cover: '/covers/nineteenth-century-women-illustrators.jpg',
    url: 'https://www.manchesterhive.com/display/9781526161703/9781526161703.00020.xml',
    venue: 'In *Nineteenth-Century Women Illustrators and Cartoonists*',
    details: 'edited by Joanna Devereux, 195–208. Manchester: Manchester University Press, 2023.',
    year: 2023,
    category: 'scholarship',
    cv: 'chapters',
  },
  {
    title: "‘An absurd parody of the Professor’: Illustrating Professor Challenger",
    cover: '/covers/reexamining-arthur-conan-doyle.jpg',
    url: 'https://books.google.com/books/about/Re_examining_Arthur_Conan_Doyle.html?id=5StCEAAAQBAJ',
    venue: 'In *Re-examining Arthur Conan Doyle*',
    details: 'edited by Nils Clausson, 116–140. Newcastle upon Tyne: Cambridge Scholars, 2021.',
    year: 2021,
    category: 'scholarship',
    cv: 'chapters',
  },
  {
    title: 'Picturing Africa: Illustration in the Allan Quatermain Adventure Fictions of H. Rider Haggard',
    cover: '/covers/imperial-middlebrow.jpg',
    url: 'https://brill.com/view/book/edcoll/9789004426566/BP000003.xml',
    venue: 'In *Imperial Middlebrow: Cross-colonial Encounters and Expressions of Power in Middlebrow Literature and Culture, 1890–1940*',
    details: 'edited by Christoph Ehland and Jana Gohrisch, 44–71. Leiden: Brill, 2020.',
    year: 2020,
    category: 'scholarship',
    cv: 'chapters',
  },
  {
    title: 'Science',
    cover: '/covers/companion-to-victorian-popular-fiction.jpg',
    url: 'https://mcfarlandbooks.com/product/companion-to-victorian-popular-fiction/',
    venue: 'In *Companion to Victorian Popular Fiction*',
    details: 'edited by Kevin A. Morrison, 207–209. Jefferson: McFarland, 2018.',
    year: 2018,
    category: 'scholarship',
    cv: 'chapters',
  },
  {
    title: "Liminality and Power in Bram Stoker's *Jewel of Seven Stars*",
    cover: '/covers/from-wollstonecraft-to-stoker.jpg',
    url: 'https://books.google.com/books/about/From_Wollstonecraft_to_Stoker.html?id=FLvJsajyk_8C',
    venue: 'In *Critical Essays on Victorian Gothic and Sensation Fiction from Wollstonecraft to Stoker*',
    details: 'edited by Marilyn Brock, 132–143. Jefferson: McFarland, 2009.',
    year: 2009,
    category: 'scholarship',
    cv: 'chapters',
  },

  // Special issues
  {
    title: 'Illustration and Gender',
    logo: 'ncgs',
    url: 'https://www.ncgsjournal.com/issue112/issue112.html',
    venue: 'Special issue, *Nineteenth-Century Gender Studies*',
    coEditors: 'Nicole Lobdell',
    details: '11, no. 2 (Summer 2015).',
    year: 2015,
    category: 'scholarship',
    cv: 'special-issues',
  },

  // Editions
  {
    title: '*The Autobiography of Christopher Kirkland*, by Eliza Lynn Linton',
    cover: '/covers/autobiography-of-christopher-kirkland.jpg',
    url: 'https://books.google.com/books/about/The_Autobiography_of_Christopher_Kirklan.html?id=L-J-vYI-KjsC',
    details: 'Edited by Deborah Meem and Kate Holterhoff. Brighton, UK: Victorian Secrets, 2011. First published 1885.',
    year: 2011,
    category: 'scholarship',
    cv: 'edited',
    format: 'plain',
  },
  {
    title: '*Sowing the Wind*, by Eliza Lynn Linton',
    cover: '/covers/sowing-the-wind.jpg',
    url: 'https://www.goodreads.com/book/show/24616432-sowing-the-wind',
    details: 'Edited by Deborah Meem and Kate Holterhoff. Brighton, UK: Victorian Secrets, 2014. First published 1867.',
    year: 2014,
    category: 'scholarship',
    cv: 'edited',
    format: 'plain',
  },

  // Book reviews
  {
    title:
      'Review of *Catastrophic Thinking: Extinction and the Value of Diversity from Darwin to the Anthropocene*, by David Sepkoski',
    url: 'https://www.journals.uchicago.edu/doi/10.1086/717027',
    cover: '/covers/isis.jpg',
    details: '*Isis* 112, no. 4 (December 2021): 848–849.',
    year: 2021,
    category: 'scholarship',
    cv: 'reviews',
    format: 'plain',
  },
  {
    title: 'Review of *Reductive Reading: A Syntax of Victorian Moralizing*, by Sarah Allison',
    logo: 'v21',
    url: 'http://v21collective.org/collations-book-forum-on-sarah-allisons-reductive-reading-a-syntax-of-victorian-moralizing/',
    details: 'Collations: Book Forum, *V21*, June 17, 2019.',
    year: 2019,
    category: 'scholarship',
    cv: 'reviews',
    format: 'plain',
  },
  {
    title: 'Review of *Haunting Modernity and the Gothic Presence in British Modernist Literature*, by Daniel Darvay',
    logo: 'eltPress',
    url: 'https://muse.jhu.edu/article/710491',
    details:
      '*English Literature in Transition, 1880–1920* 62, no. 1 (2019): 118–122.',
    year: 2019,
    category: 'scholarship',
    cv: 'reviews',
    format: 'plain',
  },
  {
    title: "Review of *Evolution and Imagination in Victorian Children's Literature*, by Jessica Straley",
    cover: '/covers/victorian-review.jpg',
    url: 'https://muse.jhu.edu/article/711537',
    details: '*Victorian Review* 43, no. 2 (2018): 311–314.',
    year: 2018,
    category: 'scholarship',
    cv: 'reviews',
    format: 'plain',
  },
  {
    title: 'What Mary Shelley Can Teach STEM Readers',
    cover: '/covers/science-fiction-studies.jpg',
    url: 'https://www.jstor.org/stable/10.5621/sciefictstud.45.2.0341',
    details:
      'Review of *Frankenstein; or, The Modern Prometheus: Annotated for Scientists, Engineers, and Creators of All Kinds*, by Mary Shelley. *Science Fiction Studies* 45, no. 2 (2018): 341–344.',
    year: 2018,
    category: 'scholarship',
    cv: 'reviews',
    format: 'quoted',
  },
  {
    title: 'Review of *Before Einstein: The Fourth Dimension in Fin de Siècle Literature and Culture*, by Elizabeth L. Throesch',
    logo: 'eltPress',
    url: 'https://muse.jhu.edu/article/690561',
    details:
      '*English Literature in Transition, 1880–1920* 61, no. 3 (2018): 396–399.',
    year: 2018,
    category: 'scholarship',
    cv: 'reviews',
    format: 'plain',
  },
  {
    title:
      'Review of *The Ploy of Instinct: Victorian Sciences of Nature and Sexuality in Liberal Governance*, by Kathleen Frederickson',
    url: 'https://www.cambridge.org/core/journals/journal-of-british-studies/article/kathleen-frederickson-the-ploy-of-instinct-victorian-sciences-of-nature-and-sexuality-in-liberal-governance-forms-of-living-new-york-fordham-university-press-2014-pp-236-10500-cloth/14C2ABB3EE4D5B5EE3C45AD76E9981C4',
    details: '*Journal of British Studies* 56, no. 2 (2017): 424–425.',
    cover: '/covers/journal-of-british-studies.jpg',
    year: 2017,
    category: 'scholarship',
    cv: 'reviews',
    format: 'plain',
  },
  {
    title: 'Review of *Education in Nineteenth-Century British Literature: Exclusion as Innovation*, by Sheila Cordner',
    url: 'https://sites.bu.edu/impact/previous-issues/impact-winter-2017/education-in-nineteenth-century-british-literature-exclusion-as-innovation/',
    details: '*Impact* 6, no. 1 (Winter 2017).',
    year: 2017,
    category: 'scholarship',
    cv: 'reviews',
    format: 'plain',
  },

  // Public writing
  {
    title: 'Add Background Colors to SVGs Using the “rect” Element',
    logo: 'cssTricks',
    url: 'https://css-tricks.com/add-background-colors-to-svgs-using-the-rect-element/',
    venue: '*CSS-Tricks*',
    details: 'February 20, 2020.',
    year: 2020,
    category: 'technology',
    cv: 'public-writing',
  },
  {
    title: '‘With feelings which I cannot describe’: How Illustrators of Fin-de-Siècle Romance Fiction Depicted Wonders Surpassing Human Description',
    logo: 'romanticIllustrationNetwork',
    url: 'https://romanticillustrationnetwork.com/2022/04/01/with-feelings-which-i-cannot-describe-how-illustrators-of-fin-de-siecle-romance-fiction-depicted-wonders-surpassing-human-description%EF%BF%BC%EF%BF%BC/',
    venue: '*Romantic Illustration Network*',
    details: 'April 1, 2022.',
    year: 2022,
    category: 'scholarship',
    cv: 'public-writing',
  },
  {
    title: 'How I Learned to Stop Worrying and Love Engineering Documentation',
    logo: 'nebo',
    url: 'https://www.neboagency.com/blog/how-i-learned-to-stop-worrying-and-love-engineering-documentation/',
    venue: '*Nebo Blog*',
    details: 'June 21, 2019.',
    year: 2019,
    category: 'technology',
    cv: 'public-writing',
  },
  {
    title: 'From Academic to Developer: Why Career Changes Are No Longer Off Limits',
    logo: 'nebo',
    url: 'https://www.neboagency.com/blog/from-academic-to-developer-why-career-changes-are-no-longer-off-limits/',
    venue: '*Nebo Blog*',
    details: 'January 25, 2019.',
    year: 2019,
    category: 'scholarship',
    cv: 'public-writing',
  },
  {
    title: 'Genius.com as an Alternative Social Media',
    logo: 'chronicle',
    url: 'https://www.chronicle.com/blogs/profhacker/genius-alternative-social-media',
    venue: '*ProfHacker* (blog), *Chronicle of Higher Education*',
    details: 'August 30, 2018.',
    year: 2018,
    category: 'scholarship',
    cv: 'public-writing',
  },
  {
    title: "Visualizing the Bicycle and the New Woman in *The Lady's Realm*",
    logo: 'medium',
    url: 'https://medium.com/@kateholterhoff/visualizing-the-bicycle-and-the-new-woman-in-the-ladys-realm-b1c7cf91048',
    venue: '*Medium*',
    details: 'May 31, 2018.',
    year: 2018,
    category: 'scholarship',
    cv: 'public-writing',
  },
  {
    title: 'Visual Haggard: The Illustration Archive',
    cover: '/covers/haggard-journal-126.jpg',
    venue: '*The Haggard Journal*',
    details: '126 (July 2018): 4–6.',
    year: 2018,
    category: 'scholarship',
    cv: 'public-writing',
  },
  {
    title: 'Using Digital Archives to Teach Data Set Creation and Visualization Design',
    logo: 'chronicle',
    url: 'https://www.chronicle.com/blogs/profhacker/digital-archives-data-set-creation',
    venue: '*ProfHacker* (blog), *Chronicle of Higher Education*',
    details: 'September 29, 2017.',
    year: 2017,
    category: 'scholarship',
    cv: 'public-writing',
  },
  {
    title: 'Report II: Poetry and Melancholia Conference',
    logo: 'sshm',
    venue: '*Society for the Social History of Medicine Gazette*',
    details: '55 (December 2014): 6.',
    year: 2014,
    category: 'scholarship',
    cv: 'public-writing',
  },
  {
    title: 'Ethics and the Digital Archive: The Case for Visualizing H. Rider Haggard',
    logo: 'jvc',
    url: 'https://jvc.oup.com/2013/10/21/ethics-and-the-digital-archive-the-case-for-visualizing-h-rider-haggard/',
    venue: 'Neo-Victorian Studies & Digital Humanities Week, edited by Lisa Hager. *Journal of Victorian Culture Online*',
    details: 'October 21, 2013.',
    year: 2013,
    category: 'scholarship',
    cv: 'public-writing',
  },
]

export function entriesForCv(section: CvSection): WritingEntry[] {
  return writing.filter((entry) => entry.cv === section).sort((a, b) => b.year - a.year)
}

export const featuredBooks = writing.filter((entry) => entry.featured)

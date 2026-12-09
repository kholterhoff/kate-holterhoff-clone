export const researchAreas = [
  'Nineteenth-century literature',
  'Periodical studies',
  'History of science: evolution',
  'Visual culture',
  'Digital humanities',
  'Adventure fiction',
]

export const appointments = [
  { role: 'Affiliated Researcher, Georgia Institute of Technology', years: '2019–present' },
  { role: 'Technical Editor, COVE', years: '2018–2022' },
  { role: 'Marion L. Brittain Postdoctoral Fellow, Georgia Institute of Technology', years: '2016–2018' },
  { role: 'Full-time Instructor, University of Massachusetts Dartmouth', years: '2016' },
  { role: 'Instructor, Saint Anselm College', years: '2012–2015' },
]

export const education = [
  { degree: 'Ph.D. in Literary and Cultural Studies, Carnegie Mellon University', years: '2016' },
  { degree: 'M.A. in English and Comparative Literature, University of Cincinnati', years: '2009' },
  { degree: 'B.A. in English, University of Cincinnati, *magna cum laude*', years: '2007' },
  {
    degree:
      'B.F.A. in Fine Art, University of Cincinnati, College of Design, Architecture, Art, and Planning, *magna cum laude*',
    years: '2006',
  },
]

export interface Course {
  code: string
  title: string
  url?: string
  years: string
}

export const courses: { institution: string; courses: Course[] }[] = [
  {
    institution: 'Georgia Institute of Technology',
    courses: [
      {
        code: 'CS 3311 / LMC 3432',
        title: 'Junior Design: Project Design and Technical Communication Strategies',
        url: 'https://docs.google.com/document/d/1Y8hcGB7fK9Kq7NcljnrApaXI1SAhwvvNm78yIy06D3I/edit?usp=sharing',
        years: '2018',
      },
      { code: 'ENGL 1102', title: 'Victorian Digital Humanities', years: '2018' },
      { code: 'ENGL 1102', title: 'Victorians in Cyberspace', years: '2017' },
      {
        code: 'ENGL 1102',
        title: 'Visual Culture, Digital Archives and H. Rider Haggard',
        url: 'https://1102vcdahrh.wordpress.com/',
        years: '2017',
      },
      {
        code: 'ENGL 1102',
        title: 'The Literature of New Media',
        url: 'https://1102theliteratureofnewmedia.weebly.com/',
        years: '2016',
      },
    ],
  },
  {
    institution: 'University of Massachusetts Dartmouth',
    courses: [
      {
        code: 'ENL 684',
        title: 'Literary Studies and Theory',
        url: 'https://literarystudiesandtheoryspring2016.wordpress.com/',
        years: '2016',
      },
      { code: 'ENL 200', title: 'Studies in Literature: Victorian Romance and Realism', years: '2016' },
      { code: 'ENL 200', title: 'Studies in Literature: *Fin de Siècle* Adventure Fiction', years: '2016' },
    ],
  },
  {
    institution: 'Saint Anselm College',
    courses: [
      { code: 'EN 105', title: 'Freshman English', years: '2014–2015' },
      { code: 'HU 101, 102, 201, 202', title: 'Portraits of Human Greatness', years: '2012–2014' },
    ],
  },
  {
    institution: 'New Hampshire Institute of Art',
    courses: [
      { code: 'AHT 399', title: 'Art and Identity', years: '2015' },
      { code: 'AHT 201', title: 'Survey of Art History', years: '2015' },
    ],
  },
  {
    institution: 'Carnegie Mellon University',
    courses: [
      { code: 'ENG 213', title: 'Victorian Women Writers', years: '2012' },
      { code: 'ENG 213', title: 'Victorian Detectives', years: '2011' },
      { code: 'ENG 101', title: 'Interpretation and Argument: Achieving a Public Art', years: '2010–2011' },
    ],
  },
  {
    institution: 'University of Cincinnati',
    courses: [
      { code: 'ENGL 102H', title: 'Honors English Composition', years: '2009' },
      { code: 'ENGL 101, 102', title: 'English Composition', years: '2007–2008' },
    ],
  },
]

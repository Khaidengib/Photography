/* ===========================================================================
   KHAIDEN GIBSON PHOTOGRAPHY: THIS IS THE ONLY FILE YOU NEED TO EDIT
   ---------------------------------------------------------------------------
   CHANGE TEXT      Edit anything between quote marks ' ' or " " below.
                    Keep the quote marks, commas and brackets exactly as they are.
   ADD A PHOTO      1. Upload the photo into the same place as the other photos, e.g. sunrise.jpg
                       (JPG, about 2500 pixels on the long side, under 5 MB)
                    2. Add its name without .jpg, e.g. 'sunrise', to the photos
                       list of a collection below. Optional: add alt text at the bottom.
   REMOVE A PHOTO   Delete its name from the photos list.
   REORDER          Move names around inside a photos list.
   COVER            'cover' is the photo shown for that collection on the gallery page.
   NEW COLLECTION   Copy one whole { ... } block, paste it after the last one,
                    give it a slug of lowercase letters only (no spaces),
                    make sure there is a comma between blocks, then change its words.
   =========================================================================== */
const SITE = {
  name: 'Khaiden Gibson',
  instagram: 'kgibphoto',          // without the @
  email: 'khaidengib@outlook.com', // shown on the contact page; the form opens an email to this address
  phone: '',                       // optional, shown on the contact page
  location: '',                    // optional, e.g. 'Based in Atlanta'

  openingPhoto: 'clouds',            // the full-screen photo on the first page
  enterText: 'Enter',

  imageFolder: '',                 // where the photos live: '' = main folder, 'img/' = an img folder

  about: {
    photo: 'fog',
    paragraphs: [
      "I am Khaiden Gibson, a seventeen-year-old photographer.",
      "I have been taking pictures for five years, and my work has been recognized with awards. I am drawn to the moment a picture looks back at you. Each photograph starts with a feeling, then I look for the face, object or place that can hold it, and I leave room for strangeness: a frame that will not hang straight, a heart left like an offering, a window glowing in an empty building.",
      "I sort my pictures into four collections. Watchers are the people who stare back. Offerings are objects treated like relics. Illusions are things that are not quite what they seem. Crossings are the places in between, usually after dark.",
      "Away from the camera I am a thrower on the varsity track team, an actor, and a trombonist. I am also deeply interested in economics."
    ],
    facts: [
      ['School', "St. Mark's School of Texas, Class of 2028"],
      ['Photography', 'Five years, award-winning'],
      ['Athletics', 'Varsity track, thrower'],
      ['Also', 'Acting, trombone, economics']
    ]
  },

  contact: {
    photo: 'mist',
    intro: 'Portraits, commissions, collaborations and prints.',
    topics: ['Portrait session', 'Commission', 'Collaboration', 'Print inquiry', 'Something else'],
    formEndpoint: 'https://api.web3forms.com/submit',   // leave '' to use the visitor's email app instead
    formKey: ''                                        // paste your Web3Forms access key between the quotes
  },

  categories: [
    { slug: 'watchers',  name: 'Watchers',  line: 'They saw you first.',
      photos: ['eyes', 'clouds', 'stare', 'flattop', 'hands', 'closet', 'robe'], cover: 'eyes' },
    { slug: 'offerings', name: 'Offerings', line: 'Things left on the altar.',
      photos: ['lamp', 'heart', 'compact', 'dried', 'helmet'], cover: 'lamp' },
    { slug: 'illusions', name: 'Illusions', line: 'Look twice.',
      photos: ['frame', 'drip', 'hearts', 'swabs'], cover: 'frame' },
    { slug: 'crossings', name: 'Crossings', line: 'Somewhere between here and there.',
      photos: ['gate', 'truck', 'mist', 'spot', 'tree', 'fog'], cover: 'gate' }
  ],

  alts: {
    spot: "A roadside building with a red neon sign at dusk",
    tree: "A leaning pine beside a white building",
    gate: "A Chinatown gate on a rainy street",
    hearts: "Three heart-shaped glasses",
    fog: "A boardwalk disappearing into fog",
    compact: "A makeup palette against black",
    closet: "A man seated in a small papered room",
    dried: "A bouquet of dried flowers",
    heart: "An anatomical heart with flowers",
    clouds: "A figure against glowing red clouds",
    frame: "A picture frame balanced on a stool",
    helmet: "Flowers in a helmet",
    flattop: "A black and white studio portrait",
    hands: "A face surrounded by hands",
    robe: "A man in a white robe in a painted parlor",
    eyes: "Eyes above a wrapped scarf",
    swabs: "Black and white cotton swabs in an arc",
    truck: "A red truck on a rainy night",
    drip: "A dripping black shape on white",
    stare: "A silhouetted figure staring out from a paint-splattered purple room",
    mist: "A lit doorway beneath dark trees at night",
    lamp: "A framed painting above a candle and an Imari lamp"
  }
};

// SINGLE SOURCE OF TRUTH
export const WEDDING_DATA = {
  couple: {
    groom: "Hrithik",
    bride: "Manisha",
    initials: "H ♥ M",
    hashtag: "#HRITHIKandMANISHA",
  },

  // Background music (starts when the invitation is opened). Replace the file or path to use your own song;
  // set src to "" to turn music off. `chime` = soft bell sound when the card opens.
  music: { src: "/audio/wedding-theme.mp3", volume: 0.5, chime: true },

  // Opening screen: the full-screen invitation card. `names` = where the couple's
  // names sit on the card (x/y in %, size as a fraction of the card width).
  intro: {
    cardImage: "/images/invitation-card.jpg",
    names: { x: 84.1, y: 50.4, size: 0.05 },
  },

  // Main-page background image (shown after the card opens)
  hero: {
    background: "/images/garden.webp",
  },

  weddingCard: {
    // Optional Ganesh photo (e.g. "/images/ganesh.png"); the mantra always shows
    ganesh: { image: "", mantra: "॥ श्री गणेशाय नमः ॥" },

    shloka: [
      "वक्रतुण्ड महाकाय, सूर्यकोटि समप्रभः ।",
      "निर्विघ्नं कुरु मे देव, सर्व कार्येषु सर्वदा ॥",
    ],

    grandparents: [
      "Late Smt. Birmi Devi &",
      "Late Sh. Nathu Singh",
    ],

    message:
      "Solicit your gracious presence on the auspicious occasion of the wedding ceremony of their beloved Grand Son.",

    groom: {
      name: "Hrithik",
      parents: "(Son of Mrs. Brijesh & Mr. Balveer Singh)",
    },

    bride: {
      name: "Manisha",
      parents: "(Daughter of Mrs. Mukesh & Mr. Dinesh Bhati)",
    },

    scannedImage: "/images/card-invitation.png",
  },

  events: [
    {
      id: "wedding",
      title: "Wedding Ceremony",

      // Primary event timing from your original data
      startISO: "2026-12-11T18:00:00+05:30",
      endISO: "2026-12-11T16:00:00+05:30",

      venueName: "Krisha Garden",

      address:
        "Plot A1, opp. Unitech Verve, near GNIDA Office, Sector Pi1, Parsvnath Privilege, Pi I & II, Greater Noida, Uttar Pradesh 201310",

      dressCode: "Traditional Wedding Attire",

      mapsUrl:
        "https://maps.app.goo.gl/76XAYStkHTrXd37cA",
    },

    {
      id: "reception",
      title: "Reception",

      startISO: "2026-12-15T19:00:00+05:30",

      // Confirm the reception end time
      endISO: "",

      venueName: "Ravaya",

      address:
        "Sector R-4, Plot No-2, near Gnida Metro Station, Purvanchal Silver City - 2, Pi I & II, Greater Noida, Uttar Pradesh 201310",

      dressCode: "",

      mapsUrl:
        "https://maps.app.goo.gl/bhrp95huMub8hY1bA",
    },
  ],

  venue: {
    name: "Krisha Garden",

    address:
      "Plot A1, opp. Unitech Verve, near GNIDA Office, Sector Pi1, Parsvnath Privilege, Pi I & II, Greater Noida, Uttar Pradesh 201310",

    mapsUrl:
      "https://maps.app.goo.gl/76XAYStkHTrXd37cA",
  },

  venues: [
    {
      eventTitle: "Wedding Ceremony",
      date: "Friday, 11 December 2026",
      time: "6:00 PM",

      name: "Krisha Garden",

      address:
        "Plot A1, opp. Unitech Verve, near GNIDA Office, Sector Pi1, Parsvnath Privilege, Pi I & II, Greater Noida, Uttar Pradesh 201310",

      mapsUrl:
        "https://maps.app.goo.gl/76XAYStkHTrXd37cA",
    },

    {
      eventTitle: "Reception",
      date: "Tuesday, 15 December 2026",
      time: "Dinner: 07:00 PM Onwards",

      name: "Ravaya",

      address:
        "Sector R-4, Plot No-2, near Gnida Metro Station, Purvanchal Silver City - 2, Pi I & II, Greater Noida, Uttar Pradesh 201310",

      mapsUrl:
        "https://maps.app.goo.gl/bhrp95huMub8hY1bA",
    },
  ],

  blessing: {
    quote:
      "May your intentions be one, may your hearts beat as one.",

    translation:
      "Two families, one thread of gold — and a lifetime of happiness made luminous together.",
  },

  rsvp: {
    contacts: [
      {
        name: "Balraj Bhadana",
        phone: "92100 02180",
        tel: "tel:+919210002180",
        whatsapp: "https://wa.me/919210002180",
      },
      {
        name: "Balveer Bhadana",
        phone: "99990 11297",
        tel: "tel:+919999011297",
        whatsapp: "https://wa.me/919999011297",
      },
      {
        name: "Subhash Bhadana",
        phone: "99997 22181",
        tel: "tel:+919999722181",
        whatsapp: "https://wa.me/919999722181",
      },
      

      
    ],
  },

  gallery: [
    "/images/gallery-1.jpg",
    "/images/gallery-2.jpg",
    "/images/gallery-3.jpg",
    "/images/gallery-4.jpg",
    "/images/gallery-5.jpg",
    "/images/gallery-6.jpg",
  ],

  familyWishes:
    "With love & warm wishes from both the families",
};

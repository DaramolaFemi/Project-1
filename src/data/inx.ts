// Public studio information for the INX outreach concept.
// Confirm address, complete roster, hours, and policies with the studio before launch.
export const inxStudio = {
  name: 'INX Tattoo Studio',
  location: 'Lincoln, UK',
  address: '137 High Street, Lincoln, LN5 7PJ, United Kingdom',
  instagram: 'https://www.instagram.com/inxtattoostudio/',
  services: ['Tattoos', 'Piercings', 'Speciality coffee'],
  residentArtistCount: 9,
  walkInsAvailable: true,
  openingHours: 'Monday–Saturday, 9 am–5 pm',
  artists: [
    { name: 'Matt Egan', role: 'Owner and tattoo artist', bookingUrl: 'https://www.getink.app/artists/mattegantattoo' },
    { name: 'Naomi Pigott', role: 'Tattoo artist', bookingUrl: 'https://www.getink.app/artists/naomi.inx' },
    { name: 'Todd', role: 'Tattoo artist', bookingUrl: 'https://www.getink.app/artists/todds_ink' },
    { name: 'Miki Peach', role: 'Tattoo artist', bookingUrl: 'https://www.getink.app/artists/mikipeachtattoo' },
  ],
} as const;

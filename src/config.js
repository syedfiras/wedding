// Edit the invitation details here.
export const wedding = {
  groom: 'Syed Mohammad Salih',
  groomGuardian: 's/o Syed Farooque Peerzade',
  bride: 'Ruqaiya Sahrish',
  brideGuardian: 'd/o Syed Vaseem Peerzade',
  firstNames: ['Salih', 'Ruqaiya'],
  shortNames: 'Salih & Ruqaiya',
  monogram: 'S & R',
  date: '29 December 2026',
  weekday: 'Tuesday',
  isoDate: '2026-12-29',
  month: 'December',
  venue: 'Khushal Hall',
  venueUrdu: 'خوشحال ہال',
  time: '[5:00 PM]',
  dua: 'بَارَكَ اللهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
  closing: 'إن شاء الله',
  metadata: {
    title: 'Salih & Ruqaiya: Save the Date',
    preview: 'media/preview.png', // Replace with your absolute, hosted preview URL.
  },
  copy: {
    masthead: 'Save the Date', opening: ['We are getting', 'nikkahfied'],
    wishes: { lead: 'Please', heading: 'Leave Your Wishes', dedication: ['For the newly', 'wed couple'] },
    thankYou: {
      arabic: 'جَزَاكُمُ اللَّهُ خَيْرًا',
      heading: 'Thank You',
      message: ['For celebrating our', 'special day with us']
    },
    label: 'Save this moment with us', ceremony: ['Wedding', 'Ceremony'],
    save: ['SAVE', 'Our', 'DATE'], weekdays: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
    scroll: '',
    openInvitation: 'Scroll to open', openError: 'The invitation could not load. Reconnect and scroll to try again.',
    nav: 'Invitation scenes',
    scene: 'Scene', next: 'Next scene'
  },
  // Each media slot accepts { type: 'image' | 'video', src: 'media/my-file.ext' }.
  // Files in public/media/ are copied into the build. Use short, seekable MP4s.
  scenes: [
    { title: 'We are getting nikkahfied', start: 0, media: null },
    { title: 'Blessing', start: .10, media: null },
    { title: 'Wedding Ceremony', start: .22, media: null },
    { title: 'Save Our Date', start: .34, media: null },
    { title: 'Date card', start: .46, media: null },
    { title: 'Calendar', start: .56, media: null },
    { title: 'Monogram', start: .64, media: null },
    { title: 'Invitation', start: .72, media: null },
    { title: 'Leave Your Wishes', start: .82, media: null },
    { title: 'Thank You', start: .89, media: null },
    { title: 'Closing', start: .96, media: null }
  ]
};

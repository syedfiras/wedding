// Edit the invitation here. Until a ceremony time is confirmed the countdown
// ends at local midnight, and the calendar download reserves the entire day.
export const wedding = {
  groom: 'Syed Mohammad Salih',
  bride: 'Ruqaiya Sahrish',
  firstNames: ['Salih', 'Ruqaiya'],
  shortNames: 'Salih & Ruqaiya',
  monogram: 'S & R',
  date: '29 December 2026',
  weekday: 'Tuesday',
  isoDate: '2026-12-29',
  countdownTarget: '2026-12-29T00:00:00+05:30', // Asia/Kolkata
  month: 'December',
  venue: 'Khushal Hall',
  venueUrdu: 'خوشحال ہال',
  time: '[TIME]',
  address: '[ADDRESS]',
  hostFamily: '[HOST FAMILY]',
  dua: 'بَارَكَ اللهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
  closing: 'إن شاء الله',
  // Replace this demo audio path with your track in public/media/.
  music: 'media/wedding-music.wav',
  metadata: {
    title: 'Salih & Ruqaiya: Save the Date',
    preview: 'media/preview.png', // Replace with your absolute, hosted preview URL.
  },
  copy: {
    masthead: 'Save the Date', opening: ['The countdown', 'begins'],
    label: 'Save this moment with us', ceremony: ['Wedding', 'Ceremony'],
    save: ['SAVE', 'Our', 'DATE'], weekdays: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
    clock: ['Days', 'Hours', 'Minutes', 'Seconds'],
    scroll: 'Scroll to unfold', replay: 'Back to the beginning',
    musicOff: 'Music off', musicOn: 'Music on', musicMissing: 'Music is unavailable',
    musicHint: 'Toggle music', nav: 'Invitation scenes', calendar: 'Add to calendar',
    share: 'Share', copied: 'Link copied', copyLink: 'Copy invitation link',
    close: 'Close', scene: 'Scene', next: 'Next scene'
  },
  // Each media slot accepts { type: 'image' | 'video', src: 'media/my-file.ext' }.
  // Files in public/media/ are copied into the build. Use short, seekable MP4s.
  scenes: [
    { title: 'The countdown begins', start: 0, media: null },
    { title: 'Blessing', start: .10, media: null },
    { title: 'Wedding Ceremony', start: .22, media: null },
    { title: 'Save Our Date', start: .34, media: null },
    { title: 'Date card', start: .46, media: null },
    { title: 'Calendar', start: .56, media: null },
    { title: 'Monogram', start: .64, media: null },
    { title: 'Invitation', start: .72, media: null },
    { title: 'Closing', start: .90, media: null }
  ]
};

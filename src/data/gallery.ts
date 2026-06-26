/* 16 gallery photos (filename + optional caption), in display order.
   Transcribed verbatim from the Gallery logic class. */

export interface GalleryImage {
  file: string;
  caption: string;
}

export const GALLERY: GalleryImage[] = [
  { file: 'pbroast2', caption: 'On the spit' },
  { file: 'brekky-roll', caption: 'The famous Brekky Roll' },
  { file: 'pbmarketstall', caption: 'Our market stall' },
  { file: 'lerishes', caption: 'Homemade relishes' },
  { file: 'pbroast3', caption: 'Low & slow' },
  { file: 'lamb-roll', caption: 'Lamb roll' },
  { file: 'market1complr_09', caption: '' },
  { file: 'pbclassic', caption: 'The classic spread' },
  { file: 'vietroll', caption: 'Spit-roast roll' },
  { file: 'market1complr_03', caption: '' },
  { file: 'pbbrekky', caption: 'Brekky service' },
  { file: 'market1complr_12', caption: '' },
  { file: 'market1complr_28', caption: '' },
  { file: 'market1complr_29', caption: '' },
  { file: 'market1complr_06', caption: '' },
  { file: 'market1complr_31', caption: '' },
];

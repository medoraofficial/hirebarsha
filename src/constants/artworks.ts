import krishnaChild from '@/assets/artwork-krishna-child.jpeg';
import krishnaPortrait from '@/assets/artwork-krishna-portrait.jpeg';
import rose from '@/assets/artwork-rose.jpeg';
import ganesha from '@/assets/artwork-ganesha.jpeg';
import hands from '@/assets/artwork-hands.jpeg';
export interface Artwork { id: string; title: string; image: string; description: string; }
export const ARTWORKS: Artwork[] = [
 {id:'little-krishna',title:'Little Krishna',image:krishnaChild,description:'Graphite shading with colorful details brings a flute, peacock feather and floral garland into focus.'},
 {id:'krishna-portrait',title:'Krishna — A Study in Expression',image:krishnaPortrait,description:'A close-up portrait exploring the eyes, soft shading and a vivid red tilak.'},
 {id:'rose',title:'A Rose in Hand',image:rose,description:'A graphite study of a hand holding a rose, with attention to texture, form and shadow.'},
 {id:'little-ganesha',title:'Little Ganesha',image:ganesha,description:'A small Ganesha resting in a hand, with delicate shading and bright accents.'},
 {id:'together',title:'Together',image:hands,description:'Two hands held together, rendered through soft lines and carefully observed contours.'},
];

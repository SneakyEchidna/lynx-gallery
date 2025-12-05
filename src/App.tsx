import Gallery from './Components/Gallery';
import {furnituresPictures} from './Pictures/furnitures/furnituresPictures'

export function App() {
  return <Gallery pictureData={furnituresPictures} />;
}

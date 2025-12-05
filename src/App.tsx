import LikeImageCard from './Components/LikeImageCard'
import {furnituresPictures} from './Pictures/furnitures/furnituresPictures'

export function App() {
  const MyFirstPicture = furnituresPictures[0];

  return (
    <view>
      <view className="gallery-wrapper single-card">
        <LikeImageCard picture={MyFirstPicture} />
      </view>
    </view>
  )
}

import { Link } from "react-router-dom";
import PhotoComments from "./PhotoComments";

const PhotoContent = ({data}: {data: string}) => {
    const {photo, comments} = data;
  return (
    <div>
      <div>
        <img src={photo.src} alt={photo.title} />
      </div>
      <div>
        <p>
            <Link to={`/perfil/${photo.author}`}>@{photo.author}</Link>
            <span>{photo.acessos}</span>
        </p>
      </div>
      <h1>
        <Link to={`/foto/${photo.id}`}>{photo.title}</Link>
      </h1>
      <ul>
        <li>{photo.peso} kg</li>
        <li>{photo.idade} {photo.idade >= 1 ? 'anos' : 'ano'}</li>
      </ul>
      <PhotoComments id={photo.id} comments={comments} />
    </div>
  )
}

export default PhotoContent

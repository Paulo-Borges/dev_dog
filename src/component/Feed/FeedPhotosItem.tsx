
export interface photopost {
  src: string;
  title: string;
  acessos: string;
  photo: photopost;
}


const FeedPhotosItem = ({photo, setModalPhoto}: {photo: photopost}) => {
  function handleClick() {
    setModalPhoto(photo)
  }

  return (
    <div className="flex">
      <li onClick={handleClick}>
        <img src={photo.src} alt={photo.title} />
        <span>{photo.acessos}</span>
      </li>
    </div>
  )
}

export default FeedPhotosItem

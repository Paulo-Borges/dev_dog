import useFetch from "../../Hooks/useFetch"; 
import { useEffect } from "react";
import { PHOTO_GET } from "../../../src/api";
import Error from "../Helper/Error";
import Loading from "../Helper/Loading";
import PhotoContent from "../Photo/PhotoContent";


interface FeedModalProps {
  photo: photoPos;
  setModalPhoto: (photo: photoPos | null) => void;
}

export interface photoPos {
  id: string;
  photo: photoPos;
  src: string;
}

const FeedModal = ({photo,setModalPhoto}: FeedModalProps) => {
    const {data, error, loading, request} = useFetch<photoPos>();


    useEffect(() => {
      const {url, options} = PHOTO_GET(photo.id);
      request(url, options)


    },[photo, request]);



    function handleOutsideClick(e: React.MouseEvent<HTMLDivElement>) {
      if(e.target === e.currentTarget) setModalPhoto(null)
    }


  return (
    <div onClick={handleOutsideClick}>
      {error && <Error error={error}/>}
      {loading && <Loading />}
      {data && <PhotoContent data={data} />}
    </div>
  )
}

export default FeedModal;



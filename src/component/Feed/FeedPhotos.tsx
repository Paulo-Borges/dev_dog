import { useEffect } from "react";
import useFetch from "../../Hooks/useFetch"
import FeedPhotosItem from "./FeedPhotosItem"
import { PHOTOS_GET } from "../../api";
import Error from "../Helper/Error";
import Loading from "../Helper/Loading";

export interface photoPos {
  id: string;
  photo: string;
}


const FeedPhotos = ({setModalPhoto}) => {
  const {data, loading, error, request } = useFetch<photoPos[]>();

  useEffect(() => {
    async function fetchPhotos() {
      const {url, options} = PHOTOS_GET({page:1, total:6, user: 0});

      const {response, json} = await request(url, options);

      console.log(response, json);

    }
    fetchPhotos();
  }, [request]);

  if(error) return <Error error={error}/>
  if(loading) return <Loading />
  if (!data) return null
  return (
      <ul className="flex p-4">
        {data.map((photo: photoPos) => (<FeedPhotosItem key={photo.id} photo={photo} setModalPhoto={setModalPhoto} />))}

      </ul>
    

  );

}

export default FeedPhotos
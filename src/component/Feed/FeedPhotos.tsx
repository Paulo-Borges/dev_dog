import { useEffect } from "react";
import useFetch from "../../Hooks/useFetch"
import FeedPhotosItem from "./FeedPhotosItem"
import { PHOTOS_GET } from "../../api";
import Error from "../Helper/Error";

const FeedPhotos = () => {
  const {data, loading, error, request } = useFetch();

  useEffect(() => {
    async function fetchPhotos() {
      const {url, options} = PHOTOS_GET({page:1, total:6, user: 0});

      const {response, json} = await request(url, options);

      console.log(json);

    }
    fetchPhotos();
  }, [request]);

  if(error) return <Error error={erro}/>
  if(loading) return <Loading />

  return (
    <div>
      <FeedPhotosItem />
    </div>
  )
}

export default FeedPhotos
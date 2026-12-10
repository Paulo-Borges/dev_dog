import React, { useState } from "react";
import FeedModal from "./FeedModal";
import FeedPhotos from "./FeedPhotos";

const Feed: React.FC = () => {
  const [modalPhoto, setModalPhoto] = useState(null);

  return (
   <section className="flex">
    {modalPhoto && <FeedModal photo={modalPhoto} setModalPhoto={setModalPhoto}/>}
    <FeedPhotos setModalPhoto={setModalPhoto} />
   </section>
  )
};

export default Feed;

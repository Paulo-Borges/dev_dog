import { useContext } from "react"
import PhotoCommentsForm from "./PhotoCommentsForm";
import { UserContext } from "../../UserContext";

const PhotoComments = (props) => {

  const context = useContext(UserContext);

  return (
    <div>
      {context?.login && <PhotoCommentsForm id={props.id} />}
    </div>
  );
}

export default PhotoComments



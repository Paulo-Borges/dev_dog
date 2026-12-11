import { useContext, useState } from "react"
import PhotoCommentsForm from "./PhotoCommentsForm";
import { UserContext } from "../../UserContext";


interface Comment {
  comment_ID: string;
  comment_author: string;
  comment_content: string;
}
interface PhotoCommentsProps {
  id: number;
  props: string;
  comments: Comment[];
}

const PhotoComments = (props: PhotoCommentsProps) => {
  const [comments, setComments] = useState<Comment[]>(() => props.comments);
  const context = useContext(UserContext);

  return (

    <div>
      <ul>
        {comments.map((comment) => (
          <li key={comment.comment_ID}>
            <b>{comment.comment_author}: </b>
            <span>{comment.comment_content}</span>
          </li>
        ))}
      </ul>
      {context?.login && <PhotoCommentsForm id={props.id} />}
    </div>
  );
}

export default PhotoComments



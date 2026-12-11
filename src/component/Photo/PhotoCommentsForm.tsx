import { useState } from "react";
import check from '../../Assets/check.svg'
import useFetch from "../../Hooks/useFetch";
import { COMMENT_POST } from "../../api";


interface PhotoCommentsProps {
  id: number;
  comments: Comment[];
}

const PhotoCommentsForm = ({id}: PhotoCommentsProps) => {
  const [comment, setComment] = useState('');
  const {request, error} = useFetch();

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();

    // obs tem que defenir na Api
    const {url, options} = COMMENT_POST(id, {comment});
    await request(url, options)

  }


  return (
    <form onSubmit={handleSubmit}>
      <textarea id="comment" name="comment" placeholder="Comente..." value={comment} onChange={({target}) => setComment(target.value)} />
        <button>
          <img src={check} />
        </button>
    </form>
  )
}

export default PhotoCommentsForm

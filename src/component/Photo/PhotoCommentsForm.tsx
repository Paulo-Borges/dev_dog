import { useState } from "react";
import check from '../../Assets/check.svg'

const PhotoCommentsForm = ({id}) => {
  const [comment, setComment] = useState('');

  return (
    <form>
      <textarea id="comment" name="comment" value={comment} onChange={({target}) => setComment(target.value)} />
        <button>
          <img src={check} />
        </button>
    </form>
  )
}

export default PhotoCommentsForm

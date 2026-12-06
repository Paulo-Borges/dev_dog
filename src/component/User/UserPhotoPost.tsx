import React, { useEffect, useState } from "react";
import useForm from "../../Hooks/useForm";
import useFetch from "../../Hooks/useFetch";
import { PHOTO_POST } from "../../api";
import { useNavigate } from "react-router-dom";

interface ImgState {
  raw?: File;
  preview?: string; // Corrigido de 'any' para 'string'
}

const UserPhotoPost: React.FC = () => {
  const nome = useForm('username');
  const peso = useForm('number');
  const idade = useForm('number');
  const [img, setImg] = useState<ImgState>({});

  const {data, error, loading, request} = useFetch();
  const navigate = useNavigate();


  useEffect(() => {
    if(data) navigate('/conta')
  },[data, navigate])

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData();

    if (img.raw) {
      formData.append('img', img.raw);
    }
    formData.append('nome', nome.value);
    formData.append('peso', peso.value);
    formData.append('idade', idade.value);
   
      const token = window.localStorage.getItem('token');
      const {url, options} = PHOTO_POST(formData, token || '');
      request(url, options);
  }

 function handleImgChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files[0]) {
      setImg({
        preview: URL.createObjectURL(e.target.files[0]),
        raw: e.target.files[0],
      });
    }
  }


  return (
    <section>
    <form onSubmit={handleSubmit}>

      <label>
        Nome:
      <input type='text' name='nome' id='nome' value={nome.value} 
            onChange={nome.onChange} 
            onBlur={nome.onBlur}/>
        {nome.error && <p>{nome.error}</p>}
      </label>
      
       <label>
        Peso:
      <input type='number' name='peso' id='peso' value={peso.value} 
            onChange={peso.onChange} 
            onBlur={peso.onBlur}/>
        {peso.error && <p>{peso.error}</p>}
        </label>

      <label>
        Idade:
      <input type='number' name='idade' id='idade' value={idade.value} 
            onChange={idade.onChange} 
            onBlur={idade.onBlur} />
            {idade.error && <p>{idade.error}</p>}
      </label>

      <label>
        Img:
      <input type='file' name='img' id='img' onChange={handleImgChange} />
      </label>

      <button disabled={loading}>
          {loading ? 'Enviando...' : 'Enviar'}
        </button>
        {error && <p>{error}</p>}

    </form>
    <div>
      {img.preview && <div
      style={{ backgroundImage: `url('${img.preview}')`}}
      ></div>}
    </div>
    </section>
  );
};

export default UserPhotoPost;

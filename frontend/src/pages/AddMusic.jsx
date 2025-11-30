import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const AddMusic = () => {

  const navigate = useNavigate();
  const [data, setData] = useState({albumName:"", artist: "", releaseYear:0, genre:"", coverImage: ""});

  const handleSubmit = async(e) => {
    e.preventDefault();

    if(data.albumName === "" || data.artist === "" || data.releaseYear === 0 || data.genre === "" || data.coverImage === ""){
      alert("Insert data to all fields");
    }
    else{

      try {
        const result = await axios.post("http://localhost:3000/api/musicAlbums", data);
        if(result.data.success){
          navigate("/");
        }
      } catch (error) {
        console.log(error);
      }

    }

  }

  return (
    <>
      <div
        class="container bg-warning col-6 mx-auto my-4 p-4 rounded"
      >

        <h3 className='text-center'>Add Music</h3>

        <form onSubmit={handleSubmit}>
            <div class="mb-3">
              <label for="" class="form-label">Album Name</label>
              <input
                type="text"
                class="form-control"
                name=""
                id=""
                aria-describedby="helpId"
                placeholder=""
                onChange={(e)=>setData({...data, albumName: e.target.value})}
              />
            </div>
            <div class="mb-3">
              <label for="" class="form-label">Artist</label>
              <input
                type="text"
                class="form-control"
                name=""
                id=""
                aria-describedby="helpId"
                placeholder=""
                onChange={(e)=>setData({...data, artist: e.target.value})}
              />
            </div>
            <div class="mb-3">
              <label for="" class="form-label">Release Year</label>
              <input
                type="number"
                class="form-control"
                name=""
                id=""
                aria-describedby="helpId"
                placeholder=""
                onChange={(e)=>setData({...data, releaseYear: Number(e.target.value)})}
              />
            </div>
            <div class="mb-3">
              <label for="" class="form-label">Genre</label>
              <input
                type="text"
                class="form-control"
                name=""
                id=""
                aria-describedby="helpId"
                placeholder=""
                onChange={(e)=>setData({...data, genre: e.target.value})}
              />
            </div>
            <div
                class="row justify-content-center align-items-center g-2 mb-3"
            >
                <div class="col-2 rounded">
                    <img
                        src={data.coverImage}
                        class="img-fluid rounded-top"
                        alt=""
                        height={80}
                        width={80}
                    />
                    
                </div>
                <div class="col-10">
                        <label for="" class="form-label">Cover Image</label>
                        <input
                            type="text"
                            class="form-control"
                            name=""
                            id=""
                            aria-describedby="helpId"
                            placeholder=""
                            onChange={(e)=>setData({...data, coverImage: e.target.value})}
                        />
                </div>
            </div>

            <button
              type="submit"
              class="btn btn-primary"
            >
              Submit
            </button>
            
            
        </form>
      </div>
      
    </>
  )
}

export default AddMusic

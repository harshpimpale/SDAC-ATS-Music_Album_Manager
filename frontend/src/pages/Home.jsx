import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

const Home = () => {

    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [filteredData, setFilter] = useState([]);
    const [search, setSearch] = useState("");

    const fetchData = async() => {
        try {
            const data = await axios.get("http://localhost:3000/api/musicAlbums");
            setData(data.data.data);
            setFilter(data.data.data);
            console.log(data.data.data);
            
        } catch (error) {
            console.log(error);
        }
    }

    const handleFilter = () => {
        console.log("Search"+search);
        
        if(search === ""){
            setFilter(data);
        }
        else{
            setFilter(data.filter((val) => val.genre === search));
        }
    }

    const handleDelete = async(id) => {
        try {
            const res = await axios.delete("http://localhost:3000/api/musicAlbums/"+id);
            console.log("After Delete "+res);
            if(res.data.success == true){
                setData(data.filter((val) => val._id !== id));
                setFilter(data.filter((val) => val._id !== id));
            }
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(()=>{
        fetchData();
    }, []);



  return (
    <>
        <div
            className="container mx-auto my-5 col-8 p-3 bg-success rounded"
        >
            <h3 className="text-center my-3 text-white">ALL Music Allbums</h3>

            
            <form className="d-flex my-5 col-4 gap-3" onSubmit={(e)=>e.preventDefault()}>
                <input
                    className="form-control col-8"
                    type="text"
                    placeholder="Search"
                    onChange={(e)=>setSearch(e.target.value)}
                />
                <button
                    className="btn btn-warning "
                    type="submit"
                    onClick={()=>handleFilter()}
                >
                    Filter
                </button>
            </form>

            <div
                className="table-responsive my-2 stripped table-bordered"
            >
                <table
                    className="table"
                >
                    <thead className='table-primary'>
                        <tr>
                            <th scope="col">Sr. No.</th>
                            <th scope="col">Image</th>
                            <th scope="col">Album Name</th>
                            <th scope="col">Artist Name</th>
                            <th scope="col">Release Year</th>
                            <th scope="col">Genre</th>
                            <th scope="col">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredData && filteredData.map((music, index) => 
                            <tr className="" key={music._id}>
                                <td>{index + 1}</td>
                                <td>
                                    <div
                                        className="container h-100 w-100"
                                    >
                                        <img
                                        height={40}
                                        width={40}
                                        src={music.coverImage}
                                        className="img-fluid rounded-top"
                                        alt=""
                                    />
                                    </div>
                                    
                                    
                                </td>
                                <td>{music.albumName}</td>
                                <td>{music.artist}</td>
                                <td>{music.releaseYear}</td>
                                <td>{music.genre}</td>
                                <td>
                                    <div
                                        class="container-fluid d-flex gap-2"
                                    >
                                                                            <button
                                        type="button"
                                        className="btn btn-warning"
                                        onClick={()=> navigate("/edit/"+music._id)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-danger"
                                        onClick={()=> handleDelete(music._id)}
                                    >
                                        Delete
                                    </button>
                                    </div>
                                </td>
                            </tr>
                        )}

                    </tbody>
                </table>
            </div>
            
        </div>
        
    </>
  )
}

export default Home;

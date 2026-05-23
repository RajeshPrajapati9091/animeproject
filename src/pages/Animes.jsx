import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';


let api = import.meta.env.VITE_GET_URL
function Animes() {


   let[animes,setAnimes]=useState([]);
   let[Topanimes,setTopanimes]= useState([]);

   async function FetchAnimes() {
    fetch(`${api}/anime`).then((Response)=>{
        return Response.json();
    }).then((data)=>{
        console.log(data);
        setAnimes(data["data"]);
    });
    
   }



    async function FetchTopAnimes() {
    fetch(`${api}/top/anime`).then((Response)=>{
        return Response.json();
    }).then((data)=>{
        console.log(data);
        setTopanimes(data["data"]);
    });
    
   }




   useEffect(()=>{
    FetchAnimes();
    FetchTopAnimes();
   },[])

  return (
    <div>
       <div className="page-content">
  {/* Anime Listing Area Start */}
  <section className="trending p-40">
    <div className="container-fluid">
      <div className="row">
        <div className="col-xxl-3">
          <div className="row">
            <div className="col-xxl-12 col-xl-4">
             
            </div>
            <div className="col-xxl-12 col-xl-8">
              <div className="top-anime mb-12">
                <h2 className="h-30 bold color-white mb-12">Top Rated Anime</h2>
                <p className="sec sm mb-24">
                  Based on your filter
                </p>
                <div className="row">

                    {animes.map((value,index)=>{
                        return(
                            <>
                            <div className="col-xxl-12 col-md-6" key={value.mal_id}>
                    <Link to={`/AnimeDetails/${value.mal_id}`} className="anime-card mb-12">
                      <img src={value?.images?.webp?.large_image_url} width="70px"  alt />
                      <div className="text-block">
                        <div className="sm-title">
                          <h6 className="color-white">The Daily Life of the Immortal King</h6>
                          <p className="color-medium-gray sm sec">Season 3</p>
                        </div>
                        <ul className="tag unstyled">
                          <li>{value.genres[0].name}</li>
                          <li>{value.year}</li>
                          <li>{value.duration}</li>
                          <li className="icon"><i className="fas fa-star" /></li>
                          <li>{value.score}</li>
                        </ul>
                      </div>
                    </Link>
                  </div>
                            </>
                        )

                    })}
                  
                  
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xxl-9">
          <p className="sm-title mb-40">25 items</p>
          <div className="row">

            {Topanimes.map((value,index)=>{
                return(
                    <>
                     <div className="col-md-4 col-sm-6 mb-40" key={value.mal_id}>
              <div className="card st-2 m-0">
                <div className="img-block mb-20">
                  <img src={value.images.webp.large_image_url} alt />
                  <Link to={`/AnimeDetails/${value.mal_id}`} className="cus-btn light">
                    Stream Now
                    <i className="far fa-play" />
                  </Link>
                </div>
                <div className="content">
                  <h4 className="h-24 color-white bold">{value.title_english}</h4>
                  <ul className="tag unstyled">
                    <li>{value.genres[0].name}</li>
                    <li>{value.year}</li>
                    <li>{value.duration}</li>
                    <li className="icon"><i className="fas fa-star" /></li>
                    <li>{value.score}</li>
                  </ul>
                </div>
              </div>     
            </div>
                    </>
                )
            })}


           
           
           
          </div>
         
        </div>
      </div>
    </div>
  </section>
  {/* Anime Listing Area end */}
</div>
{/* Main Content End */}

    </div>
  )
}

export default Animes

/* import React, { useEffect } from 'react';
import './Player.css';
import back_arrow_icon from "../../../assets/back_arrow_icon.png";
import { useNavigate, useParams } from 'react-router-dom';

const Player = () => {
  const {id} = useParams();
  const navigate = useNavigate();
const [apiData, setApiData] = useState({
  name: "",
  key: "",
  published_at: "",
  typeof: "",
})
 const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzZGQyN2ZlM2NmNjUzYzQ4NWEwYmFkMWJjMmE5MDFhYiIsIm5iZiI6MTc1MjU2NTU0Ny41MDIsInN1YiI6IjY4NzYwNzJiNDc1Zjg1ZDQ4YTljYWZhYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.gXJEd0r9VfHxPiCFs88gHaq6THlwgNWa-g9eqrt2qEE'
  }
};


useEffect(()=>{
fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));
},[])
  return (
    <div className='player'>
      <img src={back_arrow_icon} alt="Back arrow" onClick={()=>{navigate(-2)}} ></img>
      <iframe
        width="90%"
        height="90%"
        src={`https://www.youtube.com/embed/${apiData.key}`}
        title="trailer"
        frameBorder="0"
        allowFullScreen
      ></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  );
};

export default Player; */





import React, { useEffect, useState } from 'react';
import './Player.css';
import back_arrow_icon from "../../../assets/back_arrow_icon.png";
import { useNavigate, useParams } from 'react-router-dom';

const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [apiData, setApiData] = useState({});

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization:
        'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzZGQyN2ZlM2NmNjUzYzQ4NWEwYmFkMWJjMmE5MDFhYiIsIm5iZiI6MTc1MjU2NTU0Ny41MDIsInN1YiI6IjY4NzYwNzJiNDc1Zjg1ZDQ4YTljYWZhYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.gXJEd0r9VfHxPiCFs88gHaq6THlwgNWa-g9eqrt2qEE',
    },
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then((res) => res.json())
      .then((res) => {
        const trailer = res.results.find(
          (video) => video.type === 'Trailer' && video.site === 'YouTube'
        );
        setApiData(trailer || {});
      })
      .catch((err) => console.error(err));
  }, [id]);

  return (
    <div className="player">
      <img src={back_arrow_icon} alt="Back arrow" onClick={() => navigate(-1)} />
      {apiData.key ? (
        <iframe
          width="90%"
          height="500px"
          src={`https://www.youtube.com/embed/${apiData.key}?autoplay=1&mute=1`}
          title="Movie Trailer"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
        ></iframe>
      ) : (
        <p>Trailer not available.</p>
      )}
      <div className="player-info">
        <p>{apiData?.published_at ? apiData.published_at.slice(0, 10) : ''}</p>
        <p>{apiData?.name}</p>
        <p>{apiData?.type}</p>
      </div>
    </div>
  );
};

export default Player;

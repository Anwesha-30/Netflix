import React, { useRef, useEffect,useState } from 'react';
import './TitleCards.css';
import cards_data from '../../assets/cards/Cards_data';
import { Link } from 'react-router-dom'
const TitleCards = ({ title,category }) => {
  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef();





  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzZGQyN2ZlM2NmNjUzYzQ4NWEwYmFkMWJjMmE5MDFhYiIsIm5iZiI6MTc1MjU2NTU0Ny41MDIsInN1YiI6IjY4NzYwNzJiNDc1Zjg1ZDQ4YTljYWZhYSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.gXJEd0r9VfHxPiCFs88gHaq6THlwgNWa-g9eqrt2qEE'
  }
};



  useEffect(() => {

    fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results) )
  .catch(err => console.error(err));


  const handleWheel = (event) =>{
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  }
    if (!cardsRef.current) return;
    const ref = cardsRef.current;
    ref.addEventListener('wheel', handleWheel);
    return () => {
      ref.removeEventListener('wheel', handleWheel);
    };
  }, [category]);

  
  return (
    <div className="title-cards">
      <h2>{title ? title : 'Popular on Netflix'}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index) => {
          return <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={'https://image.tmdb.org/t/p/w500'+card.backdrop_path} alt={card.name} />
            <p>{card.original_title}</p>
          </Link>
})}
      </div>
    </div>
  );
};

export default TitleCards;
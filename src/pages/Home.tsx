import { useEffect, useState } from "react";
import type { Recipe, RecipesResponse } from "../types/RecipesResponse";
import { useFetch } from "../hooks/useFetch";
import { LikeButton } from "../components/LikeButton";
import '../App.css';
import { Link } from 'react-router-dom';
import { useUserContext } from "../hooks/useUserContext";
//import { useUserContext } from '../hooks/useUserContext';

export const Home = () => {
  const [recipes, setRecipes] = useState<undefined|Recipe[]>([]);
  const [chaine, setChaine] = useState<string>("");
  const [viewRecipes, setViewRecipes] = useState<undefined|Recipe[]>([]);
  const [isFavorits, setIsFavorits] = useState<boolean>(true);
  const [, forceUpdate] = useState(0);
  const {data, error, isLoading} = useFetch<RecipesResponse>('https://tasty.p.rapidapi.com/recipes/list', '21', 'under_30_minutes');

  useEffect(() => {
  if (data?.results) {
    setRecipes(data.results);
    }
  }, [data]);

  useEffect(()=>{
    if(!chaine){
      setViewRecipes(recipes ?? [])
    }else{
      const value = chaine.trim().toLowerCase();
      const filteredRecipes = recipes?.filter(recipe =>recipe.keywords?.toLowerCase().includes(value)
  );
  setViewRecipes(filteredRecipes ?? []);
  }
  },[chaine, recipes])

  const {verifyUser} = useUserContext();
  const desclimite = (text: string, maxLength = 150): string => {
  if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + "...";
  };

  const like = (id: number): boolean=>{
    const favs = sessionStorage.getItem("fav");
    let parsedFavs: Recipe[] = [];
    try {
      const parsed = favs ? JSON.parse(favs) : [];
      if (Array.isArray(parsed)) {
        parsedFavs = parsed;
      }
    } catch (e) {
      console.error("Erreur lors du parsing des favoris :", e);
      parsedFavs = [];
    }
    const isFav = parsedFavs.some(favor => favor.id === id)
    return isFav
  }


  if (isLoading){
    return (
      <div className="loader"></div>
    )
  }

  if (error){
    return(
      <>
        <div>
          Oups... It seems your dish is overcooked<br />
          {error}
        </div>
      </>
    )
  }
  return (
    <>
      <nav>
        <button onClick={()=>{
          setIsFavorits(!isFavorits); 
          if(!isFavorits){
            setViewRecipes(recipes)
          }else{
            const favs = sessionStorage.getItem("fav");
            let parsedFavs: Recipe[] = [];
            try {
              const parsed = favs ? JSON.parse(favs) : [];
              parsedFavs = Array.isArray(parsed) ? parsed : [];
            } catch {
              parsedFavs = [];
            }
            setViewRecipes(parsedFavs)
          }}}>Favorites</button>
        <button onClick={()=>{verifyUser("", "");}}>Logout</button>
        <input type="text" id="search" className="inputSearch" onChange={()=>{const input = document.getElementById("search") as HTMLInputElement; setChaine(input.value);}}/>
      </nav>
      <div className='cardLayout'>
        {viewRecipes?.map((recipe)=>(
          <>
            <div className='card'id={recipe.id.toString()}>
              <p className='titleCard'>{recipe.name}</p>
              {desclimite(recipe.description)} <br /><br />
              <Link to={`/recipe/${recipe.id}`} className="buttonstyle">More Information</Link>

              <LikeButton                
                initialLiked={like(recipe.id)}
                onToggle={(liked) => {
                  const favs = sessionStorage.getItem("fav");
                  let parsedFavs: Recipe[] = [];
                  try {
                    const parsed = favs ? JSON.parse(favs) : [];
                    parsedFavs = Array.isArray(parsed) ? parsed : [];
                  } catch {
                    parsedFavs = [];
                  }

                  if (liked) {
                    if (!parsedFavs.some(f => f.id === recipe.id)) {
                      parsedFavs.push(recipe);
                    }
                  } else {
                    parsedFavs = parsedFavs.filter(f => f.id !== recipe.id);
                  }
                  sessionStorage.setItem("fav", JSON.stringify(parsedFavs))
                  forceUpdate(n=>n+1);
                  //console.log("Like:", liked);
                }}
              />
            </div>
          </>
        ))}
      </div>
    </>
  )
}
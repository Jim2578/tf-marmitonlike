import { useEffect, useState } from 'react'
//import { User } from './types/User'
import './App.css'
import { useFetch } from './hooks/useFetch';
import type { Recipe, RecipesResponse } from './types/RecipesResponse';
import { LikeButton } from './components/LikeButton';

function App() {
  //const [user, setUser] = useState<User>();
  const [recipes, setRecipes] = useState<undefined|Recipe[]>([]);
  //const [ingredients, setIngredients] = useState<undefined|Ingredient[]>();
  const {data, error, isLoading} = useFetch<RecipesResponse>('https://tasty.p.rapidapi.com/recipes/list', '12', 'under_30_minutes');


  useEffect(() => {
    if (data?.results) {
      setRecipes(data.results);
    }
  }, [data]);


 const desclimite = (text: string, maxLength = 150): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
  };


  if (isLoading){
    return (
      <div className="loader"></div>
    )
  }

  if (error){
    return(
      <>
        <div>
          Oups... Il semblerais que le plat est trop cuit <br />
          {error}
        </div>
      </>
    )
  }
  //console.log(JSON.stringify(data))
  return (
    <>
      <nav>
        <button>Favorites</button>
        <button>Logout</button>
      </nav>
      <div className='cardLayout'>
        {recipes?.map((recipe)=>(
          <>
            <div className='card'id={recipe.id.toString()}>
              <p className='titleCard'>{recipe.name}</p>
              {desclimite(recipe.description)} <br /><br />
              
              <button className='buttonstyle'>More Information</button>
              <LikeButton
                initialLiked={false}
                onToggle={(liked) => {
                  console.log("Like:", liked);
                }}
              />
            </div>
          </>
        ))}
      </div>
    </>
  )
}

export default App

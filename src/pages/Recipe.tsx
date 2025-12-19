import { useEffect, useState } from "react";
import { Link, useParams } from "react-router"
import type { Recipe, RecipesResponse } from "../types/RecipesResponse";
import { useFetch } from "../hooks/useFetch";
import '../App.css';

export const Recipe = () => {
    const [recipes, setRecipes] = useState<undefined|Recipe[]>([]);
    const {data, error, isLoading} = useFetch<RecipesResponse>('https://tasty.p.rapidapi.com/recipes/list', '21', 'under_30_minutes');
    const {recipeId} = useParams()
    useEffect(() => {
        if (data?.results) {
            setRecipes(data.results);
            }
    }, [data]);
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

    const oneRecipe = recipes?.find(recipe => recipe.id === Number(recipeId))
    const instructions = oneRecipe?.instructions
    console.log(oneRecipe)
    return (
        <>
            <Link to="/recipes">All Recipes</Link>
            <div>
                <img className="image" src={oneRecipe?.thumbnail_url} alt="" />
                <p className="titleCard">{oneRecipe?.name}</p>
                <div>
                    {oneRecipe?.description} <br />
                </div><br />
                <div>
                    {instructions?.map((instruction)=>
                    <>
                        - {instruction.display_text}<br />
                    </>
                    )}
                </div>
                <div>
                    <p>
                        <div className="tagLayout">
                        {oneRecipe?.tags.map((tag)=>
                        <>
                            <div className="tag">{tag.display_name}</div>
                        </>
                        )}
                        </div>
                    </p>
                </div>
            </div>
        </>
    )
}
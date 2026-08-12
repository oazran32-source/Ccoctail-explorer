import { useState, useEffect } from "react";
import type { CategoriesResponse, Category, Cocktail, CocktailsResponse, CocktailDetails, CocktailDetailsResponse, HistoryItem } from "../Types/Index";


const BASE_URL = "https://www.thecocktaildb.com/api/json/v1/1";

export default function HomePage() {
    const [isLoading, setIsloading] = useState<boolean>(true);
    const [categories, setCategories] = useState<Category[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string>("")
    const [coctails, setCoctails] = useState<Cocktail[]>([])
    const [coctailDetails, setCoctailDetails]= useState<CocktailDetails | null>(null)

    async function getCategories() {
        try {
            const response = await fetch(`${BASE_URL}/list.php?c=list`);
            const data: CategoriesResponse = await response.json();
            setCategories(data.drinks)
        } catch (error) {
            console.log('Error fetching data from server')
        } finally {
            setIsloading(false)
        }
    }
    useEffect(() => {
        getCategories()
    }, []);

    async function getCoctailByCategory() {
        setIsloading(true)
        try {
            const response = await fetch(`${BASE_URL}/filter.php?c=${encodeURIComponent(selectedCategory)}`);
            const data: CocktailsResponse = await response.json();
            
            setCoctails(data.drinks)
        } catch (error) {
            console.log('Eroor fetching coctails')
        } finally {
            setIsloading(false)
        }
    }

    useEffect(() => {


        if (selectedCategory === "") {
            return;
        }

        getCoctailByCategory()
    }, [selectedCategory])

    async function getCocktailDetails(drinkId:string){
        setIsloading(true)
        try{
            const response= await fetch(`${BASE_URL}/lookup.php?i=${drinkId}`);
            const data:CocktailDetailsResponse= await response.json();
            setCoctailDetails(data.drinks[0])
        }catch(error){
            console.log("Eroor fetching data");
        }finally{
            setIsloading(false)
        }
    }

    function saveToHistory(category:string){
        const savedHistory= localStorage.getItem("cocktailHistory");
        const history: HistoryItem[]= savedHistory ? JSON.parse(savedHistory) :[]; 
        
        const newHistoryItem: HistoryItem= {
            date: new Date().toLocaleString(),
            category: category
        } 
        const updatedHistory= [...history, newHistoryItem]

        localStorage.setItem(
            "cocktailHistory",
            JSON.stringify(updatedHistory)
          );
    }






    return (
        <div>
          <h1>Cocktail Home</h1>
      
          {isLoading && <p>Loading...</p>}
      
          <select
            value={selectedCategory}
            onChange={(e) => {
                const newCategory = e.target.value;
              
                setSelectedCategory(newCategory);
                setCoctailDetails(null);
              
                if (newCategory !== "") {
                  saveToHistory(newCategory);
                }
              }}
          >
            <option value="">Select Category</option>
      
            {categories.map((category) => {
              return (
                <option
                  key={category.strCategory}
                  value={category.strCategory}
                >
                  {category.strCategory}
                </option>
              );
            })}
          </select>
      
          <div>
            {coctails.slice(0, 10).map((coctail) => {
              const isOpen =
                coctailDetails?.idDrink === coctail.idDrink;
      
              return (
                <div key={coctail.idDrink}>
                  <img
                    src={coctail.strDrinkThumb}
                    alt={coctail.strDrink}
                    width="250"
                  />
      
                  <p>{coctail.strDrink}</p>
                  <p>ID: {coctail.idDrink}</p>
      
                  <button
                    type="button"
                    onClick={() => {
                      if (isOpen) {
                        setCoctailDetails(null);
                      } else {
                        getCocktailDetails(coctail.idDrink);
                      }
                    }}
                  >
                    {isOpen ? "Close Details" : "More Details"}
                  </button>
      
                  {isOpen && coctailDetails && (
                    <div>
                      <h2>{coctailDetails.strDrink}</h2>
                      <p>
                        Category: {coctailDetails.strCategory}
                      </p>
      
                      <p>
                        Glass: {coctailDetails.strGlass}
                      </p>
      
                      <p>
                        Instructions: {coctailDetails.strInstructions}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      );
    }
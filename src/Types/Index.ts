export interface Category{
    strCategory:string
}

export interface CategoriesResponse{
    drinks: Category[]
}

export interface Cocktail {
    idDrink: string;
    strDrink: string;
    strDrinkThumb: string;
  }
  
  export interface CocktailsResponse {
    drinks: Cocktail[];
  }

  export interface CocktailDetails {
    idDrink: string;
    strDrink: string;
    strCategory: string;
    strGlass: string;
    strInstructions: string;
    strDrinkThumb: string;
  }
  
  export interface CocktailDetailsResponse {
    drinks: CocktailDetails[];
  }

  export interface HistoryItem {
    date: string;
    category: string;
  }

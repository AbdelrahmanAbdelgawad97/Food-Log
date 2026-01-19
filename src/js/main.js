/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */
import {AreaMeals , MealCards , MealDetails , SearchMeal} from "./mealsRecip.js"
import {Product , ProductBarcode} from "./proScanner.js"

///////////////////////////////////////////////////////////////////////////// MealsRecip

let getAllCountriesAndMeals = new AreaMeals();
await getAllCountriesAndMeals.setCountriesData();
await getAllCountriesAndMeals.setMealsData();


const countrySelectorButtons = Array.from(document.querySelectorAll("#countries button"));
const mealsSelectorButtons = Array.from(document.querySelectorAll("#categories-grid > div"));



clickOnMealsAndCountries(countrySelectorButtons,"data-set");
clickOnMealsAndCountries(mealsSelectorButtons,"data-category");
let mealAllDetails;

function clickOnMealsAndCountries(arr,data)
{
    arr.forEach(ele => 
        ele.addEventListener("click",async function(){
            
            if(data === "data-category")
            {
                let mealCards= new MealCards(ele.getAttribute(data));
                await mealCards.setMealCardData();
                id();

            } else if(data === "data-set") {

                arr.forEach(l => {
                  l.classList.add("text-gray-700", "bg-gray-100");
                  l.classList.remove("bg-emerald-600", "text-white");
                });
                  ele.classList.remove("text-gray-700", "bg-gray-100");
                  ele.classList.add("bg-emerald-600", "text-white");

                let mealCards= new MealCards(ele.getAttribute(data));
                await mealCards.setCountryMealCardData();
                id();

            }
            
        })
    )
    
}

document.getElementById("back-to-meals-btn").addEventListener("click",function(){
  diplayMealDeatails("block","none");
})

function id()
{
  const mealsAllDetails = Array.from(document.querySelectorAll(".recipe-card"));

  mealsAllDetails.forEach(ele => {

    ele.addEventListener("click",function(){

      mealAllDetails = new MealDetails(ele.getAttribute("data-meal-id"));

      diplayMealDeatails("none","block");

      mealAllDetails.setMealData();

    })

  })
}

function diplayMealDeatails(x,y)
{
      document.getElementById("all-recipes-section").style.display=x;
      document.getElementById("meal-categories-section").style.display=x;
      document.getElementById("search-filters-section").style.display=x;
      document.getElementById("meal-details").style.display=y;
}

function url(urlValue)
{
  history.pushState(
    {},
    "",
    `${urlValue}`
  )

}


let navLinks = Array.from(document.querySelectorAll("nav ul li a"));

navLinks.forEach((link,index) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    navLinks.forEach(l => {
      l.classList.add("text-gray-600", "hover:bg-gray-50");
      l.classList.remove("text-emerald-700", "bg-emerald-50");
    });

    link.classList.remove("text-gray-600", "hover:bg-gray-50");
    link.classList.add("text-emerald-700", "bg-emerald-50");

    if(index === 0) {
      url("/meal&recipe/");
      displaySections("block","none","none");
    } 
    else if(index === 1) 
    {
      url("/productScanner/");
      displaySections("none","block","none");
    }  
    else if(index === 2)
    {
      url("/foodlog/");
      displaySections("none","none","block");
    }  
      
  });
});

function displaySections(x,y,z)
{
  document.querySelector("#recips-section").style.display=x;
  document.querySelector("#products-section").style.display=y;
  document.querySelector("#foodlog-section").style.display=z;
}



///////////////////////////////////////////////////////////////////////////// Scanner
let pro = await new Product();
await pro.setData()


///////////////////////////////////////////////////////////////////////  list and grid view


const gridView = document.getElementById("grid-view-btn");
const listView = document.getElementById("list-view-btn");
const recipCntent = document.querySelector("#recipes-grid");

listView.addEventListener("click",function(){
  gridList("grid-cols-4","grid-cols-2");
  gridView.classList.remove("bg-white" ,"rounded-md" ,"shadow-sm")
  listView.classList.add("bg-white" ,"rounded-md" ,"shadow-sm")
})

gridView.addEventListener("click",function(){
  gridList("grid-cols-2","grid-cols-4");
  gridView.classList.add("bg-white" ,"rounded-md" ,"shadow-sm")
  listView.classList.remove("bg-white" ,"rounded-md" ,"shadow-sm")

})

function gridList(x,y)
{
  recipCntent.classList.replace(x,y);
  gridView.classList.add("bg-white" ,"rounded-md" ,"shadow-sm")
}


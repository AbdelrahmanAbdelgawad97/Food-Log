
export class AreaMeals {
    getCountriesURL () 
    {
        return `https://nutriplan-api.vercel.app/api/meals/areas`;
    }

    async gettCountriesData ()
    {
        let respons = await fetch(this.getCountriesURL())
        let data = await respons.json();
        return data.results;
    }

    async setCountriesData ()
    {
        let data = await this.gettCountriesData();
        const countrySelector = document.querySelector("#countries");
        let tempValues = `
            <button data-set="all" class="px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all">
              All Recipes
            </button>
        `
        for(let i=0; i<data.length; i++)
        {
            tempValues += `
            <button data-set="${data[i].name}"
              class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
            >
              ${data[i].name}
            </button>
            
            `
        }
        countrySelector.innerHTML = tempValues;
    }

    getMealsURL()
    {
        return `https://nutriplan-api.vercel.app/api/meals/categories`;
    }

    async gettMealsData ()
    {
        let respons = await fetch(this.getMealsURL())
        let data = await respons.json();
        return data.results;
    }

    async setMealsData ()
    {
        let data = await this.gettMealsData();
        const mealsSelector = document.querySelector("#categories-grid");
        let tempValues = "";
        for(let i=0; i<data.length; i++)
        {
            tempValues += `
            <div
              class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${data[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid fa-drumstick-bite"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${data[i].name}</h3>
                </div>
              </div>
            </div>
            
            `
        }
        mealsSelector.innerHTML = tempValues;
    }
}

export class MealCards {
    constructor(cat)
    {
        this.cat = cat;
    }

    getMealCardsURL() {
      history.pushState(
        { category: this.cat },
        "",
        `/meals?category=${this.cat}`
      );
    
      return `https://nutriplan-api.vercel.app/api/meals/filter?category=${this.cat}&page=1&limit=25`;
    }


    async getMealCardsData()
    {
        let respons = await fetch(this.getMealCardsURL());
        let data = await respons.json();
        return data.results;
    }

    async setMealCardData()
    {

        let data = await this.getMealCardsData();
        const recipCount = document.querySelector("#recipes-count");
        const recipCntent = document.querySelector("#recipes-grid");
        let tempValue = "";
        data.forEach(ele => {
            tempValue += `

                <div
                  class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                  data-meal-id="${ele.id}"
                >
                  <div class="relative h-48 overflow-hidden">
                    <img
                      class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      src="${ele.thumbnail}"
                      alt="Teriyaki ${ele.category} Casserole"
                      loading="lazy"
                    />
                    <div class="absolute bottom-3 left-3 flex gap-2">
                      <span
                        class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                      >
                        ${ele.category}
                      </span>
                      <span
                        class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                      >
                        ${ele.area}
                      </span>
                    </div>
                  </div>
                  <div class="p-4">
                    <h3
                      class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                    >
                      ${ele.name}
                    </h3>
                    <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                      ${ele.instructions[0].slice(0,100)}
                    </p>
                    <div class="flex items-center justify-between text-xs">
                      <span class="font-semibold text-gray-900">
                        <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                        ${ele.category}
                      </span>
                      <span class="font-semibold text-gray-500">
                        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                        ${ele.area}
                      </span>
                    </div>
                  </div>
                </div>
            `;
        });

        recipCount.innerHTML = `Showing ${data.length} recipes`;
        recipCntent.innerHTML = tempValue;
    }

    getCountryMealCardsURL()
    {
        return `https://nutriplan-api.vercel.app/api/meals/filter?area=${this.cat}&page=1&limit=25`;
    }

    async getCountryMealCardsData()
    {
        let respons = await fetch(this.getCountryMealCardsURL());
        let data = await respons.json();
        return data.results;
    }

    async setCountryMealCardData()
    {

        let data = await this.getCountryMealCardsData();
        const recipCount = document.querySelector("#recipes-count");
        const recipCntent = document.querySelector("#recipes-grid");
        let tempValue = "";
        data.forEach(ele => {
            tempValue += `
                <div 
                  class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                  data-meal-id="${ele.id}"
                >
                  <div class="relative h-48 overflow-hidden">
                    <img
                      class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      src="${ele.thumbnail}"
                      alt="Teriyaki ${ele.category} Casserole"
                      loading="lazy"
                    />
                    <div class="absolute bottom-3 left-3 flex gap-2">
                      <span
                        class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                      >
                        ${ele.category}
                      </span>
                      <span
                        class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                      >
                        ${ele.area}
                      </span>
                    </div>
                  </div>
                  <div class="p-4">
                    <h3
                      class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                    >
                      ${ele.name}
                    </h3>
                    <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                      ${ele.instructions[0].slice(0,100)}
                    </p>
                    <div class="flex items-center justify-between text-xs">
                      <span class="font-semibold text-gray-900">
                        <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                        ${ele.category}
                      </span>
                      <span class="font-semibold text-gray-500">
                        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                        ${ele.area}
                      </span>
                    </div>
                  </div>
                </div>
            `;
        });

        recipCount.innerHTML = `Showing ${data.length} recipes`;
        recipCntent.innerHTML = tempValue;
    }
}

export class MealDetails {

  constructor(id)
  {
    this.id=id;
  }

  

  getMealURL()
  {
    history.pushState(
      { mealId: this.id },
      "",
      `/meals?mealdetails=${this.id}`
    );


    return `https://nutriplan-api.vercel.app/api/meals/${this.id}`
  }

  async getMealData()
  {
    let results = await fetch(this.getMealURL());
    let data = await results.json();
    return await data.result;
  }

  async setMealData()
  {
    let data = await this.getMealData();
    let mealDetails = document.getElementById("meal-details");
    document.querySelector(".image img").src = `${data.thumbnail}`;
    document.querySelector(".mealName").innerHTML = `${data.category}`;
    document.querySelector(".countryName").innerHTML = `${data.area}`;
    document.querySelector(".mealDesc").innerHTML = `${data.name}`;

    document.querySelector(".ingradiant").innerHTML = `${data.ingredients.length} item`;
    let allIngradiant = document.querySelector(".all-ingradiant");
    let temp = "";
    data.ingredients.forEach(ele=>{
      temp += `
                  <div
                      class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
                    >
                      <input
                        type="checkbox"
                        class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
                      />
                      <span class="text-gray-700">
                        <span class="font-medium text-gray-900">${ele.measure}</span> ${ele.ingredient}
                      </span>
                    </div>
      `
    })
    allIngradiant.innerHTML=temp;

    temp="";
    let instractions = document.querySelector(".instractions");
    data.instructions.forEach((ele,ind)=>{
      temp += `
                  <div
                      class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      <div
                        class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
                      >
                        ${ind+1}
                      </div>
                      <p class="text-gray-700 leading-relaxed pt-2">
                        ${ele}
                      </p>
                    </div>
      `
    })
    instractions.innerHTML = temp;

    document.querySelector("iframe").src = `${data.youtube}`
  }


}

export class SearchMeal {
    constructor(search) {
        this.search = search;
    }

    getURL()
    {
        return `https://nutriplan-api.vercel.app/api/meals/search?q=${this.search}&page=1&limit=25`
    }

    async getUrlData()
    {
        let result = await fetch(this.getURL());
        let data = await result.json();
        return data.results;
    }

    async setData()
    {
        let data = await this.getUrlData();
        const recipCount = document.querySelector("#recipes-count");
        const recipCntent = document.querySelector("#recipes-grid");
        let tempValue = "";
        data.forEach(ele => {
            tempValue += `

                <div
                  class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                  data-meal-id="${ele.id}"
                >
                  <div class="relative h-48 overflow-hidden">
                    <img
                      class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      src="${ele.thumbnail}"
                      alt="Teriyaki ${ele.category} Casserole"
                      loading="lazy"
                    />
                    <div class="absolute bottom-3 left-3 flex gap-2">
                      <span
                        class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                      >
                        ${ele.category}
                      </span>
                      <span
                        class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                      >
                        ${ele.area}
                      </span>
                    </div>
                  </div>
                  <div class="p-4">
                    <h3
                      class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                    >
                      ${ele.name}
                    </h3>
                    <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                      ${ele.instructions[0].slice(0,100)}
                    </p>
                    <div class="flex items-center justify-between text-xs">
                      <span class="font-semibold text-gray-900">
                        <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                        ${ele.category}
                      </span>
                      <span class="font-semibold text-gray-500">
                        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                        ${ele.area}
                      </span>
                    </div>
                  </div>
                </div>
            `;
        });

        recipCount.innerHTML = `Showing ${data.length} recipes`;
        recipCntent.innerHTML = tempValue;
    }
}



let searchInput = document.getElementById("search-input");
let searchMealClass;

// searchMeal() 
// {
//     searchMealClass = new SearchMeal(searchInput.value);
//     searchMealClass.setData();
// }

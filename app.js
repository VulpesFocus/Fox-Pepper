let ListContainer = document.getElementById("liste");
const modaloverlay = document.getElementById("modal"); 

document.addEventListener("DOMContentLoaded", function()
{
    modaloverlay.style.display = "none"; 
})


document.getElementById("search").addEventListener("keydown", function(event) {
    if (event.key === "Enter")
    {
        event.preventDefault(); 
        LoadData(); 
    }

});

document.getElementById("searchbtn").addEventListener("click", LoadData); 

async function LoadData()
{
    let search = document.getElementById("search").value; 

    if (!search)
    {
        error(); 
    }
    else 
    {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`);
        const data = await response.json();    
        if (data.meals == null)
        {
            error(data.meals); 
        }
        else 
        {
            RezepteAnzeigen(data.meals)
        }
    }
}

function RezepteAnzeigen(rezepte)
{  
    ListContainer.innerHTML = ""; 
    console.log(rezepte); 

    for(let i = 0; i < rezepte.length; i++)
    {

        const Card = document.createElement("div"); 
        Card.className = "card"; 
        ListContainer.appendChild(Card); 

        const img = document.createElement("img");  
        img.src = rezepte[i].strMealThumb; 
        Card.appendChild(img)

        const ContentContainer = document.createElement("div"); 
        ContentContainer.className = "content"; 
        Card.appendChild(ContentContainer); 

        const Title = document.createElement("h1"); 
        Title.textContent = rezepte[i].strMeal; 
        ContentContainer.appendChild(Title); 

        const category = document.createElement("h2"); 
        if (rezepte[i].strArea == null)
        {
            category.textContent = rezepte[i].strCategory;  
        }
        else 
        {
            category.textContent = rezepte[i].strCategory + " - " + rezepte[i].strArea; 
        }
        ContentContainer.appendChild(category); 
        
        const Showbutton = document.createElement("button"); 
        Showbutton.className = "btn";
        Showbutton.textContent = "show more"; 
        ContentContainer.appendChild(Showbutton); 
        
        let search = document.getElementById("search").value = ""; 

        Showbutton.addEventListener("click", function()
        {
            Modal(rezepte[i]); 
        }); 
    }
}

function Modal(daten)
{
    modaloverlay.style.display = "flex"; 

    const modal = document.createElement("div"); 
    modal.className = "modal"; 
    modaloverlay.appendChild(modal); 

    const close = document.createElement("button"); 
    close.className = "close"; 
    modal.appendChild(close); 

    const img = document.createElement("img"); 
    img.className = "modalimg"; 
    img.src = daten.strMealThumb
    modal.appendChild(img); 

    const title = document.createElement("h1"); 
    title.textContent = daten.strMeal; 
    modal.appendChild(title); 

    const line = document.createElement("hr"); 
    modal.append(line); 

    const ingredients = document.createElement("h2"); 
    ingredients.textContent = "Ingredients"; 
    modal.appendChild(ingredients); 

    const list = document.createElement("ol"); 
    modal.appendChild(list); 

    for(let i = 1; i < 20; i++)
    {
        let zutaten = daten["strIngredient" + i]; 
        let menge = daten["strMeasure" + i];

        if (!zutaten)
        {
           continue 
        }
        else 
        {
            const modallist = document.createElement("li"); 
            modallist.innerHTML = menge +  ". " + zutaten; 
            list.appendChild(modallist)
        }
    }

    const Instructions = document.createElement("p"); 
    Instructions.className = "Instructions"; 
    Instructions.innerHTML = daten.strInstructions; 
    modal.appendChild(Instructions); 


    close.addEventListener("click", function()
    {
        modaloverlay.style.display = "none"; 
        modal.remove(); 
    })
}

function error()
{
    ListContainer.innerHTML = ""; 
    const ErrorMSG = document.createElement("h2"); 
    ErrorMSG.className = "error"; 
    ErrorMSG.textContent = "Something went Wrong!"; 
    ListContainer.appendChild(ErrorMSG);
}

(function() {
    // Private variables
    const recipes = [
        {
            name: "Pasta Carbonara",
            time: 30,
            ingredients: ["Pasta", "Eggs", "Bacon", "Cheese"],
            steps: [
                "Boil pasta",
                {
                    step: "Cook bacon",
                    substeps: ["Chop bacon", "Fry until crispy"]
                },
                "Mix eggs and cheese",
                "Combine all"
            ]
        },
        {
            name: "Chicken Stir Fry",
            time: 25,
            ingredients: ["Chicken", "Vegetables", "Soy Sauce"],
            steps: [
                "Cut chicken",
                "Stir fry chicken",
                "Add vegetables",
                {
                    step: "Season",
                    substeps: ["Add soy sauce", "Stir well"]
                }
            ]
        },
        {
            name: "Salad",
            time: 10,
            ingredients: ["Lettuce", "Tomatoes", "Dressing"],
            steps: ["Wash vegetables", "Chop", "Mix with dressing"]
        }
    ];

    let filteredRecipes = [...recipes];

    // Private functions
    function renderRecipes() {
        const container = document.getElementById('recipes');
        container.innerHTML = '';
        filteredRecipes.forEach((recipe, index) => {
            const card = document.createElement('div');
            card.className = 'recipe-card';
            card.innerHTML = `
                <h3>${recipe.name}</h3>
                <p>Time: ${recipe.time} min</p>
                <button class="show-steps" data-index="${index}">Show Steps</button>
                <button class="show-ingredients" data-index="${index}">Show Ingredients</button>
                <div class="steps hidden"></div>
                <div class="ingredients hidden"></div>
            `;
            container.appendChild(card);
        });
    }

    function renderSteps(steps) {
        const stepList = document.createElement('ul');
        steps.forEach(step => {
            const listItem = document.createElement('li');
            if (typeof step === 'string') {
                listItem.textContent = step;
            } else {
                listItem.textContent = step.step;
                listItem.appendChild(renderSteps(step.substeps));
            }
            stepList.appendChild(listItem);
        });
        return stepList;
    }

    function filterRecipes(query) {
        filteredRecipes = recipes.filter(recipe =>
            recipe.name.toLowerCase().includes(query.toLowerCase())
        );
        renderRecipes();
    }

    function sortRecipes(criterion) {
        filteredRecipes.sort((a, b) => {
            if (criterion === 'name') {
                return a.name.localeCompare(b.name);
            } else if (criterion === 'time') {
                return a.time - b.time;
            }
            return 0;
        });
        renderRecipes();
    }

    // Event delegation for buttons
    document.getElementById('recipes').addEventListener('click', function(e) {
        if (e.target.classList.contains('show-steps')) {
            const stepsDiv = e.target.nextElementSibling;
            stepsDiv.classList.toggle('hidden');
            stepsDiv.innerHTML = '';
            stepsDiv.appendChild(renderSteps(filteredRecipes[e.target.dataset.index].steps));
        }
        if (e.target.classList.contains('show-ingredients')) {
            const ingredientsDiv = e.target.nextElementSibling;
            ingredientsDiv.classList.toggle('hidden');
            ingredientsDiv.innerHTML = filteredRecipes[e.target.dataset.index].ingredients.join(', ');
        }
    });

    // Public method
    function init() {
        renderRecipes();
        document.getElementById('search').addEventListener('input', (e) => filterRecipes(e.target.value));
        document.getElementById('sort').addEventListener('change', (e) => sortRecipes(e.target.value));
    }

    // Expose init
    window.RecipeApp = { init };
})();

// Initialize the app
document.addEventListener('DOMContentLoaded', RecipeApp.init);

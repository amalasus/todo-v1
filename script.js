const container = document.getElementById("todo-container");

const categories = ["Today", "Tomorrow", "Later"];
const categoryData = {
  "Today": [],
  "Tomorrow": [],
  "Later": []
};

fetch("https://jsonplaceholder.typicode.com/todos")
  .then(res => res.json())
  .then(data => {
    // Shuffle and pick 15 todos
    const randomTodos = data.sort(() => 0.5 - Math.random()).slice(0, 15);

    // Assign randomly to categories
    randomTodos.forEach(todo => {
      const randomCategory = categories[Math.floor(Math.random() * categories.length)];
      categoryData[randomCategory].push(todo);
    });

    // Render each category
    categories.forEach(cat => {
      const column = document.createElement("div");
      column.className = "col-md-4 mb-4";

      let cardHTML = `
        <div class="card shadow h-100">
          <div class="card-header bg-dark text-white text-center">
            <h5>${cat}</h5>
          </div>
          <ul class="list-group list-group-flush">
      `;

      categoryData[cat].forEach(todo => {
        cardHTML += `<li class="list-group-item ${todo.completed ? 'text-decoration-line-through text-muted' : ''}">
                      ${todo.title}
                    </li>`;
      });

      cardHTML += `</ul></div>`;
      column.innerHTML = cardHTML;
      container.appendChild(column);
    });
  });

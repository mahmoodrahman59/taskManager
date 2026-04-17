const addTodoBtn = document.getElementById("addTodoBtn")
const inputTag = document.getElementById("todoInput")
const todoListUl = document.getElementById("todoList")
const remaining = document.getElementById("remaining-count")
const clearCompletedBtn = document.getElementById("clearCompletedBtn")

let todoText; // This should be populated when the user clicks on Add button
let todos = [];
let todosString = localStorage.getItem("todos")
// If we have todos in the localStorage, we will read it
if (todosString) {
    todos = JSON.parse(todosString);
    remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
}
// current filter: 'all' | 'active' | 'completed'
// Restore filter from localStorage if present
let currentFilter = localStorage.getItem('todoFilter') || 'all';



const populateTodos = () => {
    // Render todos according to currentFilter
    let string = "";
    const visibleTodos = todos.filter(todo => {
        if (currentFilter === 'all') return true;
        if (currentFilter === 'active') return !todo.isCompleted;
        if (currentFilter === 'completed') return todo.isCompleted;
        return true;
    })

    for (const todo of visibleTodos) {
        string += `<li id="${todo.id}" class="todo-item ${todo.isCompleted ? "completed" : ""}">
            <input type="checkbox" class="todo-checkbox" ${todo.isCompleted ? "checked" : ""} >
            <span class="todo-text">${todo.title}</span>
            <button class="delete-btn">\u00d7</button>
        </li>`
    }
    todoListUl.innerHTML = string


    // Add the checkbox logic to populate todos
    const todoCheckboxes = document.querySelectorAll(".todo-checkbox")

    todoCheckboxes.forEach((element) => {
        element.addEventListener("click", (e) => {
            if (e.target.checked) {
                element.parentNode.classList.add("completed")
                console.log(todos)
                // Grab this todo from todos array and update the todos array to set this todo's isCompleted attribute as true
                todos = todos.map(todo => {
                    if (todo.id == element.parentNode.id) {
                        console.log(todo.id, element.parentNode.id)
                        return { ...todo, isCompleted: true }
                    }
                    else {
                        return todo
                    }
                })
                remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
                localStorage.setItem("todos", JSON.stringify(todos))
            }
            else {
                element.parentNode.classList.remove("completed")
                // Grab this todo from todos array and update the todos array to set this todos isCompleted attribute as false
                todos = todos.map(todo => {
                    if (todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: false }
                    }
                    else {
                        return todo
                    }
                })
                remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
                localStorage.setItem("todos", JSON.stringify(todos))
            }
        })
    })



    // Handle the clear completed button click
    // clearCompletedBtn listener is attached once outside to avoid duplicate listeners

    // Handle the delete buttons
    let deleteBtns = document.querySelectorAll(".delete-btn")

    deleteBtns.forEach((element) => {
        element.addEventListener("click", (e) => {
            const confirmation = confirm("Do you want to delete this todo")
            if (confirmation) {
                todos = todos.filter((todo) => {
                    return (todo.id) !== (e.target.parentNode.id)
                })
                remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
                localStorage.setItem("todos", JSON.stringify(todos))
                populateTodos()
            }
        })
    })

}


addTodoBtn.addEventListener("click", () => {
    todoText = inputTag.value
    // check if the length of todo is greater than 3 
    if (todoText.trim().length < 4) {
        alert("You cannot add a todo that small!")
        return
    }
    inputTag.value = ""
    let todo = {
        id: "todo-" + Date.now(),
        title: todoText,
        isCompleted: false
    }
    todos.push(todo)
    remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
    localStorage.setItem("todos", JSON.stringify(todos))
    populateTodos()
})

populateTodos()



// Wire up filter buttons (All / Active / Completed)
const filterButtons = document.querySelectorAll('.filter-container .filter-btn')
filterButtons.forEach(btn => {
    // set active class based on restored currentFilter
    const btnFilter = btn.getAttribute('data-filter')
    if (btnFilter && btnFilter === currentFilter) {
        btn.classList.add('active')
    } else {
        btn.classList.remove('active')
    }

    btn.addEventListener('click', (e) => {
        // remove active class from all filter buttons
        filterButtons.forEach(b => b.classList.remove('active'))
        // add active class to clicked
        e.target.classList.add('active')
        const filter = e.target.getAttribute('data-filter')
        if (filter) {
            currentFilter = filter
            // persist selected filter
            localStorage.setItem('todoFilter', filter)
            populateTodos()
        }
    })
})

// Attach clear completed listener once
clearCompletedBtn.addEventListener("click", () => {
    todos = todos.filter((todo) => todo.isCompleted == false)
    localStorage.setItem("todos", JSON.stringify(todos))
    populateTodos()
})

// Allow pressing Enter in the input to add a todo
inputTag.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addTodoBtn.click()
    }
})




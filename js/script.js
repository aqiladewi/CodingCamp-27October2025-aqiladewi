console.log("Todo App Ready")

let todos = [];

function validateform(todo, date) {
    return !(todo.trim() === '' || date === '');
}

function addTodo() {
    const todoInput = document.getElementById('todo-input');
    const todoDate = document.getElementById('todo-date');

    if (!validateform(todoInput.value, todoDate.value)) {
        alert('Form Invalid, Periksa Kembali Data yang Dimasukkan');
        return;
    }

    todos.push({ task: todoInput.value, dueDate: todoDate.value });
    renderTodos();

    todoInput.value = '';
    todoDate.value = '';
}

function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}

function editTodo(index) {
    const newTask = prompt("Edit Daftar Kegiatan:", todos[index].task);
    const newDate = prompt("Edit Tanggal (YYYY-MM-DD):", todos[index].dueDate);
    if (!newTask || !newDate) return;

    todos[index].task = newTask;
    todos[index].dueDate = newDate;
    renderTodos();
}

document.getElementById("clear-all-btn").addEventListener("click", () => {
    if (confirm("Yakin hapus semua kegiatan?")) {
        todos = [];
        renderTodos();
    }
});

document.getElementById("filter-todos-btn").addEventListener("click", () => {
    const keyword = prompt("Cari kegiatan:");
    if (!keyword) return;
    const filtered = todos.filter(todo =>
        todo.task.toLowerCase().includes(keyword.toLowerCase())
    );
    renderTodos(filtered);
});

document.getElementById("reset-filter-btn").addEventListener("click", () => {
    renderTodos(); // tampilkan data asli dari todos
});

function renderTodos(list = todos) {
     const todoList = document.getElementById('todo-List');
     const emptyInfo = document.getElementById("empty-info");
    // Reset list but keep header table
    todoList.innerHTML = `
        <li class="table-header">
            <span>Kegiatan</span>
            <span>Tanggal</span>
            <span>Aksi</span>
        </li>`;

    // Sembunyikan info kosong jika ada data
    if (list.length > 0) {
        emptyInfo.style.display = "none";
    } else {
        emptyInfo.style.display = "block";
    }

    // Buang baris data lama, tapi pertahankan header & info kosong
    todoList.innerHTML = todoList.children[0].outerHTML + emptyInfo.outerHTML;

    // Render data
    list.forEach((todo, index) => {
        todoList.innerHTML += `
        <li class="todo-item">
            <span>${todo.task}</span>
            <span class="text-center">${todo.dueDate}</span>
            <span class="text-center">
                <button class="mx-1 bg-yellow-400 px-2 rounded" onclick="editTodo(${index})"><i class="bi bi-pencil-square"></i></button>
                <button class="mx-1 bg-red-500 text-white px-2 rounded" onclick="deleteTodo(${index})"><i class="bi bi-trash-fill"></i></button></button>
            </span>
        </li>`;
    });
}

renderTodos();

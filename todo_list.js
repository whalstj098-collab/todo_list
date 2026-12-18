const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const emptyMsg = document.getElementById("empty-msg");
const datePicker = document.getElementById("date-picker");

// 오늘 날짜 기본 설정
const today = new Date().toISOString().split("T")[0];
datePicker.value = today;

// localStorage 불러오기
let todos = JSON.parse(localStorage.getItem("todos")) || {};

// 현재 날짜 todo 가져오기
function getCurrentTodos() {
  const date = datePicker.value;

  if (!todos[date]) {
    todos[date] = [];
  }

  return todos[date];
}

// 화면 렌더링
function render() {
  list.innerHTML = "";

  const currentTodos = getCurrentTodos();

  if (currentTodos.length === 0) {
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";

    currentTodos.forEach((todo, index) => {
      const li = document.createElement("li");

      if (todo.completed) {
        li.className = "completed";
      }

      li.innerHTML = `
              <input
                type="checkbox"
                class="checkbox"
                ${todo.completed ? "checked" : ""}
                onchange="toggleTodo(${index})"
              >

              <span class="todo-text">
                ${todo.text}
              </span>

              <button
                class="delete-btn"
                onclick="deleteTodo(${index})"
              >
                <svg
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  ></path>
                </svg>
              </button>
            `;

      list.appendChild(li);
    });
  }

  // 저장
  localStorage.setItem("todos", JSON.stringify(todos));
}

// 추가
function addTodo() {
  const text = input.value.trim();

  if (text) {
    const currentTodos = getCurrentTodos();

    currentTodos.push({
      text: text,
      completed: false,
    });

    input.value = "";

    render();
  }
}

// 체크 토글
function toggleTodo(index) {
  const currentTodos = getCurrentTodos();

  currentTodos[index].completed = !currentTodos[index].completed;

  render();
}

// 삭제
function deleteTodo(index) {
  const currentTodos = getCurrentTodos();

  currentTodos.splice(index, 1);

  render();
}

// 날짜 변경 시 렌더링
datePicker.addEventListener("change", render);

render();

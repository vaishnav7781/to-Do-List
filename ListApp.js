let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}
function renderTasks() {
  const list = document.getElementById('task-list');
  list.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : '';
    li.innerHTML = `
      <span>${task.text}</span>
      <div class="actions">
        <button onclick="toggleComplete(${index})">✅</button>
        <button onclick="removeTask(${index})">❌</button>
      </div>
    `;
    list.appendChild(li);
  });
}
function addTask() {
  const input = document.getElementById('task-input');
  const text = input.value.trim();
  if (text !== '') {
    tasks.push({ text, completed: false });
    input.value = '';
    saveTasks();
    renderTasks();
  }
}
function removeTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}
renderTasks();
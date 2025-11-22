const form = document.getElementById('taskForm');
const input = document.getElementById('taskInput');
const list = document.getElementById('tasks');

function save(tasks){
  localStorage.setItem('tasks', JSON.stringify(tasks));
}
function load(){
  return JSON.parse(localStorage.getItem('tasks') || '[]');
}
function render(){
  const tasks = load();
  list.innerHTML = '';
  tasks.forEach((t, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<span class="${t.done ? 'task-done' : ''}">${t.text}</span>
      <div>
        <button data-index="${i}" class="toggle">✓</button>
        <button data-index="${i}" class="del">✕</button>
      </div>`;
    list.appendChild(li);
  });
}

form.addEventListener('submit', e=>{
  e.preventDefault();
  const tasks = load();
  tasks.push({text: input.value.trim(), done:false});
  save(tasks);
  input.value = '';
  render();
});
list.addEventListener('click', e=>{
  const idx = e.target.dataset.index;
  if(!idx) return;
  const tasks = load();
  if(e.target.classList.contains('toggle')){
    tasks[idx].done = !tasks[idx].done;
  } else if(e.target.classList.contains('del')){
    tasks.splice(idx,1);
  }
  save(tasks);
  render();
});
document.getElementById('clear').addEventListener('click', ()=>{
  localStorage.removeItem('tasks');
  render();
});
render();

// const plus =document.querySelector('.add');
// const ToDo = document.querySelector('input')
// const listes=document.querySelector('.listes')
// plus.onclick=()=>{
//   const value = ToDo.value;
//     listes.innerHTML += `<p class="">${value}</p>`;
//     ToDo.value='';
// }
document.addEventListener('DOMContentLoaded',()=>{

const taskInput=document.getElementById('task-input')
const addTaskBtn=document.getElementById('add-task-btn')
const taskList=document.getElementById('task-list')
const emptyImage=document.querySelector('.empty-image')
const toDoContainer=document.querySelector('.todos-container')
const progressBar=document.querySelector('#progress')
const progressNumbers=document.querySelector('#numbers')

const toggleEmptyState=()=>{
  emptyImage.style.display=taskList.children.length===0?'block':'none';
  toDoContainer.style.width=taskList.children.length>0?'100%':'50%'

}
const updateProgress=(checkCompletion=true)=>{
  const totalTask=taskList.children.length;
  const completedTask=taskList.querySelectorAll('.checkbox:checked').length;
  progressBar.style.width = totalTask
  ? `${(completedTask / totalTask) * 100}%`
  : '0%';
 progressNumbers.textContent=`${completedTask}/${totalTask}`
 if(checkCompletion &&totalTask >0 && completedTask=== totalTask){
  Confetti ();

 }

}
// const saveTaskToLocalStorage=()=>{
//   const tasks =Array.from(taskList.querySelectorAll('li')).map(li =>({
//     text:li.querySelector('span').textContent,
//     completed: li.querySelector('.checkbox').checked
//   }))
//   localStorage.setItem('tasks',JSON.stringify(tasks));

// }
// const loadTasksFromLocalStorage = () => {
//   const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

//   savedTasks.forEach(({ text, completed }) =>
//     addTask(text, completed, false)
//   );

//   toggleEmptyState();
//   updateProgress();
// };

const addTask =(event,checkCompletion=true)=>{
  event.preventDefault();
  const taskText=taskInput.value.trim();
  if(!taskText)return;

 const li=document.createElement('li')
 li.className=`flex items-center justify-between
bg-[rgba(255,194,209,0.3)]
mb-[10px]
px-[10px] py-[8px]
rounded-[30px]
text-[1.2rem]
text-white
relative
transition-shadow duration-200
hover:shadow-[0_0_10px_rgba(0,0,0,0.1)]`
 li.textContent=taskText;
 li.innerHTML=`
 <input type="checkbox" class="checkbox min-w-5 h-5 border-2
border-[rgba(255,255,255,0.3)] bg-transparent rounded-full appearance-none cursor-pointer transition-all duration-200 checked:bg-[#ff6f91] checked:scale-110 
checked:before:content-['✓']
checked:before:flex
checked:before:items-center
checked:before:justify-center
checked:before:text-white
checked:before:text-[1rem] ">
 <span class="flex-1 ml-2.5 break-words">${taskText}</span>
 <div class="task-btn flex gap-2.5 mr-auto">
 <button class="edit-btn bg-[#ffbf00]"><i class="fa-solid fa-pen "></i></button>
 <button class="delete-btn bg-[#ff6f91] "><i class="fa-solid fa-trash"></i></button>
 </div>`;

  li.querySelector('.delete-btn').addEventListener('click',()=>{
  li.remove();
  toggleEmptyState();
  updateProgress()
  saveTaskToLocalStorage();
})
  const checkbox=li.querySelector('.checkbox')
  const editBtn=li.querySelector('.edit-btn')
  

  // if(completed){
  //   li.classList.add('completed');
  //   editBtn.disabled=true;
  //   editBtn.style.opacity='0.5';
  //   editBtn.style.pointerEvents='none';
  // }

  
  checkbox.addEventListener('change',()=>{
    const isChecked=checkbox.checked;
    li.classList.toggle('completed',isChecked)
    editBtn.disabled=isChecked;
    editBtn.style.opacity=isChecked?'0.5':'1'
    editBtn.style.pointerEvents=isChecked?'none':'auto'
    updateProgress();
    // saveTaskToLocalStorage();
  })

// let editTask = null;
  // editBtn.onclick=()=>{
  // if(!checkbox.checked){
  // taskInput.value=li.querySelector('span').textContent

  // li.remove();
  // toggleEmptyState()
  // updateProgress(false);
  // // saveTaskToLocalStorage();
  // }}
  editBtn.onclick = () => {
  if (checkbox.checked) return;

  const span = li.querySelector('span');

  const isEditing = span.isContentEditable;

  if (!isEditing) {
    // دخول وضع التعديل
    span.contentEditable = "true";
    span.focus();

    // يحط المؤشر آخر النص
    const range = document.createRange();
    range.selectNodeContents(span);
    range.collapse(false);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);

    editBtn.textContent = "Save";
  } else {
    // خروج + حفظ
    span.contentEditable = "false";
    span.textContent = span.textContent.trim();

    editBtn.innerHTML = `<i class="fa-solid fa-pen"></i>`; ; 


    updateProgress(false);
    toggleEmptyState();
    // saveTaskToLocalStorage();
  }
};

  
  
 


 taskList.appendChild(li)
 taskInput.value=''
 toggleEmptyState();
 updateProgress(checkCompletion);
//  saveTaskToLocalStorage();
}
addTaskBtn.addEventListener('click',addTask);
taskInput.keypress=(e)=>{
  if(e.key=='Enter'){
    e.preventDefault();
    addTask(e);
  }}
  
// loadTasksFromLocalStorage();
});





const Confetti =()=>{const count = 200,
  defaults = {
    origin: { y: 0.7 },
  };

function fire(particleRatio, opts) {
  confetti(
    Object.assign({}, defaults, opts, {
      particleCount: Math.floor(count * particleRatio),
    })
  );
}

fire(0.25, {
  spread: 26,
  startVelocity: 55,
});

fire(0.2, {
  spread: 60,
});

fire(0.35, {
  spread: 100,
  decay: 0.91,
  scalar: 0.8,
});

fire(0.1, {
  spread: 120,
  startVelocity: 25,
  decay: 0.92,
  scalar: 1.2,
});

fire(0.1, {
  spread: 120,
  startVelocity: 45,
});

}
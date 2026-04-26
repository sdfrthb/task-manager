let task
let completedTaskCount = 0

const showTask = function() {
  console.log(task ? task : "Задача отсутствует")
}

const setTask = function(newTask) {
  if (newTask) {
    console.log("Не могу добавить задачу, завершите или удалите предыдущую")
  }
  else {
    task = newTask
  }
}

 const completeTask = function() {
  if (task) {
    task = ""
    completedTaskCount +=1
  }
  else {
    console.log("Нет текущей задачи")
  }

 }

 const deleteTask = function() {
  if (task) {
    task = ""
  }
  else {
    console.log("Нет текущей задачи")
  }
 }





document.addEventListener('DOMContentLoaded', () => {
  const taskInput = document.getElementById('taskInput');
  const addTaskButton = document.getElementById('addTask');
  const taskList = document.getElementById('taskList');

  addTaskButton.addEventListener('click', addTask);
  taskInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
          addTask();
      }
  });

  function addTask() {
      const taskText = taskInput.value.trim();
      if (taskText) {
          const li = document.createElement('li');
          li.className = 'task-item';
          
          const span = document.createElement('span');
          span.textContent = taskText;

          const editButton = createButton('Edit', () => editTask(li, span));
          const deleteButton = createButton('Delete', () => deleteTask(li));

          li.appendChild(span);
          li.appendChild(editButton);
          li.appendChild(deleteButton);
          taskList.appendChild(li);

          taskInput.value = '';
      }
  }

  function createButton(text, onClick) {
      const button = document.createElement('button');
      button.textContent = text;
      button.addEventListener('click', onClick);
      return button;
  }

  function editTask(li, span) {
      const input = document.createElement('input');
      input.type = 'text';
      input.value = span.textContent;
      
      const saveButton = createButton('Save', () => {
          span.textContent = input.value;
          li.replaceChild(span, input);
          li.replaceChild(createButton('Edit', () => editTask(li, span)), saveButton);
          // Restore the delete button
          li.replaceChild(createButton('Delete', () => deleteTask(li)), li.lastChild);
      });

      li.replaceChild(input, span);
      li.replaceChild(saveButton, li.children[1]); // Replace edit button
      // Keep delete button
      input.focus();
  }

  function deleteTask(li) {
      taskList.removeChild(li);
  }
});
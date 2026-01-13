<template>
  <div class="container">
    <h1>📝 Gestionnaire de Tâches</h1>
    
    <div class="add-task">
      <input 
        v-model="newTask" 
        @keyup.enter="addTask"
        placeholder="Nouvelle tâche..."
        class="input"
      />
      <button @click="addTask" class="btn-add">Ajouter</button>
    </div>

    <div v-if="pending" class="loading">Chargement...</div>
    
    <div v-else-if="error" class="error">
      Erreur : {{ error.message }}
    </div>

    <div v-else class="tasks">
      <div 
        v-for="task in tasks" 
        :key="task.id" 
        class="task-item"
        :class="{ completed: task.completed }"
      >
        <input 
          type="checkbox" 
          :checked="task.completed"
          @change="toggleTask(task.id, !task.completed)"
        />
        <span>{{ task.title }}</span>
        <button @click="deleteTask(task.id)" class="btn-delete">🗑️</button>
      </div>
    </div>

    <div class="footer">
      <NuxtLink to="/about" class="link">À propos</NuxtLink>
    </div>
  </div>
</template>

<script setup>
const newTask = ref('')

// Récupération des tâches
const { data: tasks, pending, error, refresh } = await useFetch('/api/tasks')

// Ajouter une tâche
const addTask = async () => {
  if (!newTask.value.trim()) return
  
  await $fetch('/api/tasks', {
    method: 'POST',
    body: { title: newTask.value }
  })
  
  newTask.value = ''
  refresh()
}

// Basculer l'état d'une tâche
const toggleTask = async (id, completed) => {
  await $fetch(`/api/tasks/${id}`, {
    method: 'PUT',
    body: { completed }
  })
  refresh()
}

// Supprimer une tâche
const deleteTask = async (id) => {
  await $fetch(`/api/tasks/${id}`, {
    method: 'DELETE'
  })
  refresh()
}
</script>

<style scoped>
.container {
  max-width: 600px;
  margin: 50px auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

h1 {
  text-align: center;
  color: #2c3e50;
}

.add-task {
  display: flex;
  gap: 10px;
  margin: 20px 0;
}

.input {
  flex: 1;
  padding: 10px;
  border: 2px solid #ddd;
  border-radius: 5px;
  font-size: 16px;
}

.btn-add {
  padding: 10px 20px;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
}

.btn-add:hover {
  background-color: #35a372;
}

.loading, .error {
  text-align: center;
  padding: 20px;
  color: #666;
}

.error {
  color: #e74c3c;
}

.tasks {
  margin-top: 20px;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 5px;
  margin-bottom: 10px;
}

.task-item.completed span {
  text-decoration: line-through;
  color: #999;
}

.task-item input[type="checkbox"] {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

.task-item span {
  flex: 1;
}

.btn-delete {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 20px;
}

.btn-delete:hover {
  transform: scale(1.2);
}

.footer {
  margin-top: 30px;
  text-align: center;
}

.link {
  color: #42b883;
  text-decoration: none;
  font-size: 16px;
}

.link:hover {
  text-decoration: underline;
}
</style>
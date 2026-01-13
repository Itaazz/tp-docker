<template>
  <div class="container">
    <h1>À propos</h1>
    
    <div class="content">
      <p>
        <strong>Gestionnaire de Tâches v1.0</strong>
      </p>
      
      <p>
        Application web de gestion de tâches développée avec :
      </p>
      
      <ul>
        <li>🚀 <strong>Nuxt.js 3</strong> - Framework Vue.js</li>
        <li>🐳 <strong>Docker</strong> - Conteneurisation</li>
        <li>🗄️ <strong>MariaDB</strong> - Base de données</li>
      </ul>

      <div class="stats">
        <h3>Statistiques</h3>
        <p v-if="pending">Chargement...</p>
        <p v-else-if="stats">
          Nombre total de tâches : <strong>{{ stats.total }}</strong><br>
          Tâches complétées : <strong>{{ stats.completed }}</strong><br>
          Tâches en cours : <strong>{{ stats.pending }}</strong>
        </p>
      </div>

      <div class="footer">
        <NuxtLink to="/" class="link">← Retour à l'accueil</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
const { data: stats, pending } = await useFetch('/api/tasks/stats')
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
  margin-bottom: 30px;
}

.content {
  background: #f8f9fa;
  padding: 30px;
  border-radius: 10px;
}

.content p {
  line-height: 1.8;
  color: #555;
}

.content ul {
  margin: 20px 0;
  padding-left: 20px;
}

.content li {
  margin: 10px 0;
  font-size: 16px;
}

.stats {
  margin-top: 30px;
  padding: 20px;
  background: white;
  border-radius: 5px;
  border-left: 4px solid #42b883;
}

.stats h3 {
  color: #2c3e50;
  margin-bottom: 15px;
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
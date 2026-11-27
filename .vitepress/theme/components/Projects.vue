<script setup lang="ts">
const projects = [
  {
    title: "Konut Cephe Yenileme",
    location: "Serdivan, Sakarya",
    description:
      "Mevcut konutun dış cephesini malzemeler ve oranlarla yeniden yorumlayan bir yenileme çalışması.",
    image: "/principles/principle-01.webp",
  },
  {
    title: "İç Mekân Yaşam Alanı",
    location: "Sakarya",
    description:
      "Gün ışığı, hacim ve işlevi dengeleyen sade bir iç mekân düzenlemesi.",
    image: "/principles/principle-02.webp",
  },
  {
    title: "Peyzaj ve Avlu",
    location: "Serdivan, Sakarya",
    description:
      "Yapıyla çevreyi bağlayan, sürdürülebilir ve yaşanabilir açık alan tasarımı.",
    image: "/principles/principle-06.webp",
  },
];
</script>

<template>
  <section class="projects" id="projects">
    <h2 class="title">PROJELERİMİZ</h2>
    <p class="lead">
      Seçili çalışmalarımızdan bir kesit. Her proje, yerin ve kullanıcının
      ihtiyaçlarına göre şekillenir.
    </p>
    <div class="project-grid">
      <article
        v-for="project in projects"
        :key="project.title"
        class="project"
      >
        <img :src="project.image" :alt="project.title" loading="lazy" />
        <div class="meta">
          <h3>{{ project.title }}</h3>
          <p class="location">{{ project.location }}</p>
          <p class="description">{{ project.description }}</p>
        </div>
      </article>
    </div>
  </section>
</template>

<style lang="css" scoped>
.projects {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-xl);
  padding: 5rem 2rem;
  background: var(--bg-accent);
}

.title {
  font-size: var(--text-size-xxx-large);
  color: var(--color-primary);
  font-weight: var(--font-weight-regular);
  margin: 0;
  text-align: center;
}

.lead {
  max-width: 40rem;
  text-align: center;
  color: var(--color-primary);
  font-weight: var(--font-weight-light);
  font-size: var(--text-size-large);
  margin: 0;
  line-height: 1.6;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-xl);
  max-width: 1400px;
  width: 100%;
}

.project {
  display: flex;
  flex-direction: column;
  background: var(--bg-primary);
  overflow: hidden;
}

.project img {
  width: 100%;
  height: 280px;
  object-fit: cover;
  display: block;
}

.meta {
  padding: var(--spacing-lg);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.meta h3 {
  margin: 0;
  font-size: var(--text-size-x-large);
  font-weight: var(--font-weight-regular);
  color: var(--color-primary);
}

.location {
  margin: 0;
  font-size: var(--text-size-small);
  color: var(--color-secondary);
  font-weight: var(--font-weight-medium);
}

.description {
  margin: 0;
  font-size: var(--text-size-medium);
  font-weight: var(--font-weight-light);
  color: var(--color-primary);
  line-height: 1.6;
}

@media (max-width: 1100px) {
  .project-grid {
    grid-template-columns: 1fr;
    max-width: 560px;
  }

  .title {
    font-size: var(--text-size-xx-large);
  }

  .lead {
    font-size: var(--text-size-medium);
  }
}
</style>

<script setup lang="ts">
import { scrollToSection } from "../../utils/scrollToSection";

const links = [
  { href: "#services", id: "services", label: "HİZMETLERİMİZ" },
  { href: "#mission-vision", id: "mission-vision", label: "MİSYON & VİZYONUMUZ" },
  { href: "#principles", id: "principles", label: "MİMARİ İLKELERİMİZ" },
  { href: "#projects", id: "projects", label: "PROJELERİMİZ" },
  { href: "#contact", id: "contact", label: "İLETİŞİM" },
];
</script>

<template>
  <div>
    <nav aria-label="Ana menü">
      <a
        v-for="link in links"
        :key="link.id"
        class="link"
        :href="link.href"
        @click="scrollToSection(link.id, $event)"
      >
        {{ link.label }}
      </a>
    </nav>
  </div>
</template>

<style lang="css" scoped>
nav {
  display: flex;
  gap: 2rem;

  .link {
    font-weight: var(--font-weight-light);
    color: var(--color-primary);
    font-size: var(--text-size-large);
    text-decoration: none;
    transition: color 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    padding: 0.5rem 0;
    cursor: pointer;
  }

  .link::after {
    content: "";
    position: absolute;
    width: 0;
    height: 2px;
    bottom: 0;
    left: 0;
    background-color: var(--color-secondary);
    transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .link:hover {
    color: var(--color-secondary);
  }

  .link:hover::after {
    width: 100%;
  }
}
</style>

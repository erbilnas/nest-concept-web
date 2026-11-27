<script setup lang="ts">
import ArchitecturalPrinciples from "./components/ArchitecturalPrinciples.vue";
import ContactUs from "./components/ContactUs.vue";
import Footer from "./components/Footer.vue";
import Header from "./components/header";
import HeroSection from "./components/hero-section";
import Motto from "./components/Motto.vue";
import OurMissionVision from "./components/OurMissionVision.vue";
import Projects from "./components/Projects.vue";
import ScrollToTop from "./components/ScrollToTop.vue";
import Services from "./components/Services.vue";
</script>

<template>
  <div>
    <Header />
    <HeroSection />
    <Motto />
    <Services />
    <OurMissionVision />
    <ArchitecturalPrinciples />
    <Projects />
    <ContactUs />
    <Footer />
    <ScrollToTop />
  </div>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="bg-canvas font-sans text-ink min-block-screen">
    <header class="border-be border-border bg-surface">
      <nav
        class="mx-auto flex items-center justify-between px-6 py-4 max-inline-5xl"
        aria-label="Primary navigation"
      >
        <RouterLink class="font-semibold text-ink" to="/">
          Vue 3 Template
        </RouterLink>
        <div class="flex items-center gap-2">
          <RouterLink
            class="
              rounded-lg px-3 py-2 text-sm font-medium text-muted transition
              hover:bg-canvas hover:text-ink
            "
            to="/"
          >
            Home
          </RouterLink>
          <RouterLink
            class="
              rounded-lg px-3 py-2 text-sm font-medium text-muted transition
              hover:bg-canvas hover:text-ink
            "
            to="/about"
          >
            About
          </RouterLink>
        </div>
      </nav>
    </header>

    <RouterView />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <main class="grid place-items-center bg-canvas px-6 py-16 font-sans text-ink min-block-screen">
    <section
      class="
        rounded-3xl border border-border bg-surface p-8 shadow-card inline-full max-inline-xl
        sm:p-10
      "
      data-testid="starter-card"
    >
      <div class="flex items-center gap-3">
        <span
          class="grid place-items-center rounded-2xl bg-brand text-lg font-semibold text-on-brand block-11 inline-11"
        >
          V
        </span>
        <div>
          <p class="text-sm font-medium text-brand">
            Vue 3 starter
          </p>
          <p class="text-sm text-muted">
            Vite · TypeScript · Tailwind CSS
          </p>
        </div>
      </div>

      <h1
        class="
          mbs-8 text-3xl font-semibold tracking-tight
          sm:text-4xl
        "
      >
        Vue 3 Template
      </h1>
      <p class="mbs-4 leading-7 text-muted">
        A minimal foundation with strict ESLint rules, Vitest, Playwright, and Git hooks ready to use.
      </p>

      <div class="mbs-8 flex flex-wrap gap-2" aria-label="Included tools">
        <span class="rounded-full border border-border bg-canvas px-3 py-1 text-sm text-muted">Vue 3</span>
        <span class="rounded-full border border-border bg-canvas px-3 py-1 text-sm text-muted">Tailwind CSS v4</span>
        <span class="rounded-full border border-border bg-canvas px-3 py-1 text-sm text-muted">Vitest</span>
        <span class="rounded-full border border-border bg-canvas px-3 py-1 text-sm text-muted">Playwright</span>
      </div>

      <button
        type="button"
        class="
          mbs-8 inline-flex items-center justify-center rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold
          text-on-brand transition
          hover:opacity-90
          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand
        "
        @click="count++"
      >
        Count is {{ count }}
      </button>
    </section>
  </main>
</template>

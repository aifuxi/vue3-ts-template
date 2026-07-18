<template>
  <main class="mx-auto px-6 py-16 max-inline-3xl">
    <section
      class="
        rounded-3xl border border-border bg-surface p-8 shadow-card
        sm:p-10
      "
    >
      <p class="text-sm font-medium text-brand">
        Example route
      </p>
      <h1 class="mbs-4 text-3xl font-semibold tracking-tight">
        About this template
      </h1>
      <p class="mbs-4 leading-7 text-muted">
        Vue Router manages page navigation, while Pinia provides typed application state with Vue Devtools support.
      </p>
      <RouterLink
        class="
          mbs-6 inline-flex items-center rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-on-brand transition
          hover:opacity-90
        "
        to="/"
      >
        Back to home
      </RouterLink>
    </section>
  </main>
</template>

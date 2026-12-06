<template>
  <div class="min-h-dvh flex flex-col bg-canvas font-geist text-body antialiased">
    <AppHeader />
    <main class="flex-1 w-full px-5 pt-8 md:px-8 md:pt-14 container mx-auto max-w-6xl">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>

<template>
  <nav class="container pagination" aria-label="Blog pages">
    <div class="prev-wrap">
      <a v-if="page.pagination.hasNext" :href="$siteConfig.basePath + page.pagination.nextLink" rel="prev">Newer posts</a>
    </div>
    <span class="page-count">Page {{ page.pagination.current }} of {{ page.pagination.total }}</span>
    <div class="next-wrap">
      <a v-if="page.pagination.hasPrev" :href="$siteConfig.basePath + page.pagination.prevLink" rel="next">Older posts</a>
    </div>
  </nav>
</template>

<script>
export default {
  props: ['page']
}
</script>

<style scoped>
.pagination {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  gap: .55rem;
  align-items: center;
  padding: .85rem 0;
  margin-top: 1.4rem;
  font-size: .83em;
}
.next-wrap { text-align: right; }
.page-count { color: var(--color-text-primary); text-align: center; }
.pagination a { color: var(--color-link); text-underline-offset: .2em; }
.pagination a:focus-visible { outline: 2px solid var(--color-link); outline-offset: 3px; }
</style>

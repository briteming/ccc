<template>
  <header class="ccc-nav">
    <a :href="$siteConfig.basePath + '/'" class="ccc-logo" aria-label="CCC home"><span aria-hidden="true">CCC</span></a>
    <nav aria-label="Main navigation">
      <a :href="$siteConfig.basePath + '/blog/'">Blog</a>
      <a :href="$siteConfig.basePath + '/feed/atom.xml'">Subscribe</a>
      <SchemeSwitcher />
    </nav>
  </header>
</template>
<script>
import SchemeSwitcher from './SchemeSwitcher.vue'
export default { components: { SchemeSwitcher } }
</script>
<style>
.tach-root {display:flex; flex-direction:column; gap:clamp(1.5rem, 4vw, 3rem); margin:auto; padding:clamp(1rem, 3vw, 2rem) clamp(1.25rem, 5vw, 4rem) 1rem; max-width:70rem;}
.ccc-nav {display:flex;align-items:center;justify-content:space-between;gap:1rem;border-bottom:1px solid var(--color-accent-0);padding-bottom:1rem;}
.ccc-logo { display:grid; place-items:center; width:3.5rem; flex-shrink:0; aspect-ratio:1; background:#19232b; color:#fff !important; text-decoration:none !important; letter-spacing:.065em; font-size:1.05rem; font-weight:760; margin:0; }
.ccc-nav nav { display:flex; flex-flow:row wrap; align-items:center; gap:clamp(.8rem, 2vw, 1.4rem); }
.ccc-nav nav>a { text-decoration:none; color:var(--color-text-primary); }
.ccc-nav nav>a:hover { text-decoration:underline; }
.ccc-nav .scheme-switcher { padding:.2rem; border:none; color:var(--color-text-primary); background:transparent; cursor:pointer; line-height:0; }
.ccc-nav a:focus-visible,.ccc-nav button:focus-visible {outline:2px solid var(--color-link); outline-offset:4px;}
.tach-root .tach-main .page-inner-wrapper,.tach-root .tach-main .tach-layout-header { padding-top:0; }
.tach-root .container.horizon-gap {padding-left:0; padding-right:0;}
.tach-root .tach-main .tach-blog-items {padding-top:.8rem;}
.tach-root .tach-footer { padding-block:1.4rem; }
@media(max-width:720px){.tach-root{display:flex; flex-direction:column; gap:1.5rem; padding-top:1rem;} .ccc-nav{display:flex;align-items:center;justify-content:space-between;gap:1rem;border-bottom:1px solid var(--color-accent-0);padding-bottom:1rem;} .ccc-logo{width:3rem;flex-shrink:0;font-size:.95rem;margin:0;} .ccc-nav nav{flex-flow:row wrap;align-items:center;gap:.8rem;} .ccc-nav nav>a{font-size:.94rem;} .tach-root .tach-footer{padding-block:.7rem;} }
</style>

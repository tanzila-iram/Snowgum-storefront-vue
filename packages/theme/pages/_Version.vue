GIT_OUTPUT=$(git show --summary) echo "<template lang="">
  <div><code>Version detail \n ${GIT_OUTPUT}</code></div></template
>
<script>
export default { name: '_Version' };
</script>
<style lang=""></style>" > ./packages/theme/pages/_Version.vue

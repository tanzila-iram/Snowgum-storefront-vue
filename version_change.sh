GIT_OUTPUT=$(git show --summary | sed 's/<\([^>]*\)>/(\1)/g')
echo "<template lang=''>  <div><pre>Version detail \n ${GIT_OUTPUT}</pre></div></template><script>export default { name: 'LatestVersion' };</script><style lang=''></style>" > ./packages/theme/pages/LatestVersion.vue

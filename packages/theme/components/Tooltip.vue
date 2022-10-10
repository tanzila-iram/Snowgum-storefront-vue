<template>
  <div class="'tooltip'">
    <slot></slot>
    {{ label }}
  </div>
</template>
<script>
export default {
  name: 'Tooltip',
  props: ['label']
};
</script>
<style lang=""></style>

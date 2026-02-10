<template>
  <Search v-if="showSearch" />
  <router-view />
</template>

<script>
import Search from '@/components/Search.vue'

export default {
  components: { Search },
  computed: {
    showSearch() {
      return this.$route.name !== 'Note' && this.$route.name !== 'Empty'
    }
  }
}
</script>

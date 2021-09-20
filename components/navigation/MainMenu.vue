<template>
  <v-list nav done>
    <v-list-item v-for="(item, i) in items" :key="i" :to="item.to" router exact>
      <v-list-item-action>
        <v-icon>{{ item.icon }}</v-icon>
      </v-list-item-action>
      <v-list-item-content>
        <v-list-item-title v-text="item.title" />
      </v-list-item-content>
    </v-list-item>
  </v-list>
</template>

<script>
export default {
  props: {
    menu: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      items: [
        {
          icon: 'mdi-account',
          title: 'Users',
          to: '/users',
        },
        {
          icon: 'mdi-account',
          title: 'News',
          to: '/news',
        },
      ],
    }
  },
}
</script>

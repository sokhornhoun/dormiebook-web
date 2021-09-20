<template>
  <v-app>
    <v-navigation-drawer v-model="drawer" app floating class="elevation-1">
      <template #prepend>
        <div class="pa-2">
          <div class="title font-weight-bold text-uppercase primary--text">
            {{ title }}
          </div>
        </div>
      </template>
      <v-list nav done>
        <v-list-item
          v-for="(item, i) in items"
          :key="i"
          :to="item.to"
          router
          exact
        >
          <v-list-item-action>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-action>
          <v-list-item-content>
            <v-list-item-title v-text="item.title" />
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
    <v-app-bar app>
      <v-card class="flex-grow-1 d-flex">
        <div class="d-flex flex-grow-1 align-center">
          <div class="d-flex flex-grow-1 align-center">
            <div class="drawer" style="width: 96%">
              <v-app-bar-nav-icon
                @click.stop="drawer = !drawer"
              ></v-app-bar-nav-icon>
            </div>
            <toolbar-user />
          </div>
        </div>
      </v-card>
    </v-app-bar>

    <v-main>
      <v-container fluid>
        <nuxt />
      </v-container>
    </v-main>
    <v-footer :fixed="fixed" app>
      <span>DORMIEBOOK&copy; 2021</span>
    </v-footer>
  </v-app>
</template>

<script>
export default {
  data() {
    return {
      drawer: null,
      fixed: false,
      title: 'DORMIEBOOK',
      items: [
        {
          icon: 'mdi-account',
          title: 'Users',
          to: '/users',
        },
        {
          icon: 'mdi-view-grid-outline',
          title: 'News',
          to: '/news',
        },
      ],
    }
  },
}
</script>

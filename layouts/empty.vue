<template>
  <v-app dark>
    <div class="l-bodyInner">
      <div class="l-container--huge">
        <v-main>
          <v-container fluid class="fill-height">
            <v-fade-transition mode="out-in">
              <nuxt />
            </v-fade-transition>
          </v-container>
        </v-main>
      </div>
    </div>
  </v-app>
</template>

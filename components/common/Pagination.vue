<template>
  <div class="common-pagination-acp">
    <b-pagination
      v-model="currentPage"
      size="lg"
      :total-rows="records"
      hide-goto-end-buttons
      prev-text="Prev"
      next-text="Next"
      prev-class="page-link prev-acp"
      next-class="page-link next-acp"
      :per-page="perPage"
      class="pagination justify-content-center"
      @page-click="onClick"
    >
      <template #page="{ page, active }">
        <b-link :class="active ? 'page-link active' : 'page-link'">{{
          page
        }}</b-link>
      </template>
    </b-pagination>
  </div>
</template>

<script>
export default {
  name: 'Pagination',
  props: {
    currentPage: {
      type: Number,
      required: true,
    },
    perPage: {
      type: Number,
      required: false,
      default: 2,
    },
    records: {
      type: Number,
      required: true,
    },
  },
  methods: {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onClick(evt, page) {
      console.log(page, 'dd')
      this.$emit('page-click', page)
    },
  },
}
</script>
<style>
.page-item.disabled .page-link {
  background-color: transparent;
}
.page-item.active .page-link {
  background-color: transparent;
  border-color: transparent;
}
.pagination .page-link.active {
  border-bottom: 2px solid #fe346e;
  color: #fe346e;
}
</style>

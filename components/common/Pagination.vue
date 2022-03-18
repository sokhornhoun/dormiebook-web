<template>
  <div>
    <b-pagination
      v-model="page"
      size="lg"
      :total-rows="records"
      hide-goto-end-buttons
      prev-text="<"
      next-text=">"
      prev-class="c-pager__item c-pager__control -prev mobile-prev"
      next-class="c-pager__item c-pager__control -next"
      :per-page="perPage"
      class="c-pager__item"
      @page-click="onClick"
    >
      <template #page="{ page, active }">
        <b-link :class="active ? 'active' : 'pager__link'">{{ page }}</b-link>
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
      required: false,
      default: 1,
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
  computed: {
    page: {
      get() {
        return this.currentPage
      },
      set(value) {
        this.$emit('input', value)
      },
    },
  },
  methods: {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onClick(evt, page) {
      this.$emit('page-click', page)
    },
  },
}
</script>
<style>
.pagination {
  display: flex;
  justify-content: center;
}
.page-item.disabled .page-link {
  background-color: transparent;
}
.page-item.active .page-link {
  background-color: #ff5454;
  border-color: transparent;
  color: white;
}
.pagination .page-link.active {
  border-bottom: 2px solid #fe346e;
  color: #fe346e;
}
.active {
  color: white;
}
.c-pager .pagination .page-link {
  margin-left: 15px;
  display: flex;
  justify-content: center;
  text-align: center;
  width: 40px;
  border: 1px solid #ccc;
  height: 40px;
  align-items: center;
  border-radius: 8px;
  color: #0e0f0f;
}
.pagination-lg .page-item:first-child .page-link {
  border-top-left-radius: 1rem;
  border-bottom-left-radius: 1rem;
}
.pagination-lg .page-item:last-child .page-link {
  border-top-right-radius: 1rem;
  border-bottom-right-radius: 1rem;
}
</style>

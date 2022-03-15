<template>
  <div class="purchase-modal">
    <b-modal
      v-model="popModal"
      size="lg"
      title="Purchase Point Info"
      button-size="sm"
      no-close-on-backdrop
      ok-title="Pay Now"
      cancel-title="Close"
      @ok="actionOk"
      @close="actionClose"
      @cancel="actionClose"
    >
      <div class="container">
        <form>
          <div class="flex-form">
            <label class="label-text">CURRENCY:</label>
            <span>{{ purchase.paymentCurrency }}</span>
          </div>
          <div class="flex-form">
            <label class="label-text">ADDRESS:</label>
            <span>{{ purchase.wallet }}</span>
          </div>
          <div class="flex-form">
            <label class="label-text">Amount to transfer:</label>
            <span>{{ purchase.paymentAmount }}</span>
          </div>
          <div class="flex-form">
            <label class="label-text">DUE DATE:</label>
            <span>{{
              purchase.createdAt | simpleDateFormat('YYYY/MM/DD hh:mm:ss ')
            }}</span>
          </div>
          <div class="flex-form">
            <label class="label-text">QR CODE:</label>
            <img :src="purchase.qrCodeUrl" :alt="purchase.qrCodeUrl" />
          </div>
        </form>
      </div>
    </b-modal>
  </div>
</template>

<script>
export default {
  name: 'DepositFormInfo',
  props: {
    show: {
      type: Boolean,
      required: false,
    },
    purchase: {
      type: Object,
      required: true,
    },
  },
  computed: {
    popModal: {
      get() {
        return this.show
      },
      set(value) {
        this.$emit('input', value)
      },
    },
  },
  methods: {
    actionOk() {
      this.$emit('actionOk')
    },
    actionClose() {
      this.$emit('actionClose')
    },
  },
}
</script>
<style>
.modal-title {
  font-size: 20px;
}
.flex-form {
  width: 100%;
  display: flex;
}
.label-text {
  width: 25%;
  display: block;
  float: left;
  text-align: right;
  margin-right: 10px;
}
</style>

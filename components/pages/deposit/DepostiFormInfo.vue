<template>
  <div class="purchase-modal">
    <b-modal
      v-model="popModal"
      size="lg"
      title="入金ポイント情報"
      button-size="sm"
      no-close-on-backdrop
      ok-title="今すぐ支払う"
      cancel-title="閉じる"
      @ok="actionOk"
      @close="actionClose"
      @cancel="actionClose"
    >
      <div class="container">
        <form>
          <div class="flex-form">
            <label class="label-text">通貨</label>
            <span>{{ purchase.paymentCurrency }}</span>
          </div>
          <div class="flex-form">
            <label class="label-text">ウォレットアドレス</label>
            <span class="form-wallet">{{ purchase.wallet }}</span>
          </div>
          <div class="flex-form">
            <label class="label-text">金額</label>
            <span>{{ purchase.paymentAmount }}</span>
          </div>
          <div class="flex-form">
            <label class="label-text">期日</label>
            <span>{{
              purchase.createdAt | simpleDateFormat('YYYY/MM/DD HH:mm:ss ')
            }}</span>
          </div>
          <div class="flex-form">
            <label class="label-text">QRコード</label>
            <img :src="purchase.qrCodeUrl" :alt="purchase.qrCodeUrl" />
          </div>
        </form>
        <form
          action="https://www.coinpayments.net/index.php"
          method="post"
          target="_top"
        >
          <input type="hidden" name="cmd" value="_pay_simple" />
          <input type="hidden" name="reset" value="1" />
          <input v-model="getMerchant" type="hidden" name="merchant" />
          <input
            v-model="purchase.paymentCurrency"
            type="hidden"
            name="currency"
          />
          <input
            v-model="purchase.paymentAmount"
            type="hidden"
            name="amountf"
          />
          <input v-model="getItemName" type="hidden" name="item_name" />
          <input v-model="getItemDescription" type="hidden" name="item_desc" />
          <input
            ref="paynow"
            type="image"
            src="https://www.coinpayments.net/images/pub/buynow-grey.png"
            alt="Pay Now"
            style="display: none"
          />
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
    getItemName() {
      return `Buy ${this.purchase.paymentCurrency}`
    },
    getItemDescription() {
      return `Description Buy ${this.purchase.paymentCurrency}`
    },
    getMerchant() {
      return this.$config.merchantId
    },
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
      const pay = this.$refs.paynow
      pay.click()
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
  width: 30%;
  display: block;
  float: left;
  text-align: right;
  margin-right: 10px;
}
.flex-form span{
  width: 60%;
  display: block;
}
</style>

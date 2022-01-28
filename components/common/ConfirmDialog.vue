<template>
  <b-modal v-model="dialog">
    <div>
      <h3 class="font-weight-light">{{ messageDisplay }}</h3>
    </div>
    <div class="float-right pt-4">
      <b-btn variant="outline-danger" @click="Confirm">{{ optionYes }}</b-btn>
    </div>
    <div class="float-right pr-2 pt-4">
      <b-btn
        variant="outline-danger"
        style="padding-left: 10px"
        @click="hideModal"
        >{{ optionNo }}</b-btn
      >
    </div>
  </b-modal>
</template>
<script lang="ts">
import { Vue, VModel, Prop } from 'nuxt-property-decorator'
export default class ConfirmDialog extends Vue {
  @VModel({ type: Boolean, default: false }) dialog!: boolean
  @Prop({
    type: String,
    default: ' このウォレットアドレスを削除しますが、よろしいですか。',
  })
  messageDisplay!: string

  @Prop({ type: String, default: '選択肢確認する' }) confirmOption!: string
  @Prop({ type: String, default: 'はい' }) optionYes!: string
  @Prop({ type: String, default: 'いいえ' }) optionNo!: string

  Confirm() {
    this.$emit('confirmOption', 1)
  }

  hideModal() {
    this.$emit('confirmOption', 0)
  }
}
</script>

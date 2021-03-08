import Vue from 'vue'
import Component from 'vue-class-component'

@Component
export class Dialog extends Vue {
  confirmDialog(options: any) {
    return this.$dialog.confirm({
      ...options,
      title: this.$t('common.confirm'),
      actions: {
        false: this.$t('common.modal.cancel'),
        true: {
          text: this.$t('common.modal.ok'),
          color: 'primary',
        },
      },
    })
  }

  warningDialog(options: any) {
    return this.$dialog.warning({
      ...options,
      title: this.$t('common.warning'),
      actions: {
        false: this.$t('common.modal.cancel'),
        true: {
          text: this.$t('common.modal.ok'),
          color: 'primary',
        },
      },
    })
  }
}

export default {
  property: '$dialog',
  confirm: {
    persistent: true,
    title: 'Confirm',
    actions: {
      false: 'Cancel',
      true: {
        text: 'OK',
        color: 'primary',
      },
    },
  },
  success: {
    persistent: true,
    title: 'Success',
  },
  warning: {
    persistent: true,
    title: 'Warning',
  },
  error: {
    persistent: true,
    title: 'Error',
  },
  prompt: {},
  notify: {
    position: 'top-right',
    timeout: 5000,
  },
}

import { useQuasar } from 'quasar';

export function useNotify() {
  const $q = useQuasar();
  function NotifyResponse(message: string, type?: 'warning' | 'error', timeout: number = 5000) {
    let color = 'green';
    let icon = 'check_circle';

    switch (type) {
      case 'warning':
        color = 'orange';
        icon = 'warning';
        break;
      case 'error':
        color = 'red';
        icon = 'error';
        break;
    }

    $q?.notify({
      message: message,
      color: color,
      position: 'top',
      icon: icon,
      timeout: timeout,
      html: true,
      multiLine: true,
    });
  }

  function NotifyDialog(title: string, text: string, okText?: string, cancelText?: string) {
    return new Promise((resolve) => {
      $q.dialog({
        title: title,
        message: text,
        persistent: true,
        ok: okText ?? 'OK',
        cancel: cancelText ?? 'CANCEL',
      })
        .onOk(() => {
          resolve(true);
        })
        .onCancel(() => {
          resolve(false);
        })
        .onDismiss(() => {
          resolve(false);
        });
    });
  }
  return {
    NotifyDialog,
    NotifyResponse,
  };
}

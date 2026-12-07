window.OneSignalDeferred = window.OneSignalDeferred || [];

window.OneSignalDeferred.push(async function(OneSignal) {
  try {
    await OneSignal.init({
      appId: "09df7195-7960-4047-81e0-65c3cad3a758",
      safari_web_id: "web.onesignal.auto.477dedc8-8bcf-40fd-b64c-238033111672",
      serviceWorkerPath: "/Ron-barber/push/OneSignalSDKWorker.js",
      serviceWorkerParam: {
        scope: "/Ron-barber/push/"
      },
      notifyButton: {
        enable: false
      },
      autoResubscribe: false
    });

    window.ronPushSDK = OneSignal;
    console.log("OneSignal ready");

  } catch (error) {
    window.ronPushError = error.message;
    console.error(error);
  }
});

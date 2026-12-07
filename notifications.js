window.OneSignalDeferred = window.OneSignalDeferred || [];

OneSignalDeferred.push(async function(OneSignal) {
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

  await OneSignal.Slidedown.promptPush();
});

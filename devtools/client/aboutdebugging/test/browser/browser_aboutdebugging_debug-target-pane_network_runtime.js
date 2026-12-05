/* Any copyright is dedicated to the Public Domain.
   http://creativecommons.org/publicdomain/zero/1.0/ */

"use strict";

/* import-globals-from helper-collapsibilities.js */
Services.scriptloader.loadSubScript(
  CHROME_URL_ROOT + "helper-collapsibilities.js",
  this
);

const RUNTIME_HOST = "localhost:6080";
const RUNTIME_APP_NAME = "TestApp";

// Test that the expected supported categories are displayed for network runtimes.
add_task(async function () {
  const mocks = new Mocks();
  await checkTargetPanes({ enableLocalTabs: false }, mocks);

  info(
    "Check that enableLocalTabs has no impact on the categories displayed for remote" +
      " runtimes."
  );
  await checkTargetPanes({ enableLocalTabs: true }, mocks);
});

async function checkTargetPanes({ enableLocalTabs }, mocks) {
  const { document, tab, window } = await openAboutDebugging({
    enableLocalTabs,
  });
  await selectThisFirefoxPage(document, window.AboutDebugging.store);

  mocks.createNetworkRuntime(RUNTIME_HOST, { name: RUNTIME_APP_NAME });
  await connectToRuntime(RUNTIME_HOST, document);
  await selectRuntime(RUNTIME_HOST, RUNTIME_APP_NAME, document);

  const SUPPORTED_TARGET_PANES = [
    "Temporary Extensions",
    "Extensions",
    "Other Workers",
    "Shared Workers",
    "Service Workers",
    "Tabs",
  ];

  for (const { title } of TARGET_PANES) {
    const debugTargetPaneEl = getDebugTargetPane(title, document);
    if (SUPPORTED_TARGET_PANES.includes(title)) {
      ok(debugTargetPaneEl, `Supported target pane [${title}] is displayed`);
    } else {
      ok(!debugTargetPaneEl, `Unsupported target pane [${title}] is hidden`);
    }
  }

  ok(
    !document.querySelector(".qa-temporary-extension-install-button"),
    "Temporary Extensions install button is hidden"
  );

  mocks.removeRuntime(RUNTIME_HOST);
  await waitUntil(() => !findSidebarItemByText(RUNTIME_HOST, document));
  await removeTab(tab);
}

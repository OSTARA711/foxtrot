/* Any copyright is dedicated to the Public Domain.
   http://creativecommons.org/publicdomain/zero/1.0/ */

"use strict";

/* import-globals-from helper-addons.js */
Services.scriptloader.loadSubScript(CHROME_URL_ROOT + "helper-addons.js", this);

const RUNTIME_HOST = "localhost:6080";
const RUNTIME_NAME = "TestNetworkApp";

const ADDON_ID = "test-devtools-webextension@mozilla.org";
const ADDON_NAME = "test-devtools-webextension";

/**
 * Test opening and closing the remote addon toolbox twice.
 */
add_task(async function () {
  const { disconnect } = await connectToNetworkRuntime({
    runtimeHost: RUNTIME_HOST,
    runtimeName: RUNTIME_NAME,
  });
  const { document, tab, window } = await openAboutDebugging();

  // Install the extension locally, then inspect it through the network runtime.
  // debug it.
  await selectThisFirefoxPage(document, window.AboutDebugging.store);
  const xpiData = {
    background() {
      document.body.innerText = "Background Page Body Test Content";
    },
    id: ADDON_ID,
    name: ADDON_NAME,
  };
  const xpiFile = createTemporaryXPI(xpiData);
  await installTemporaryExtension(xpiFile, xpiData.name, document);

  await connectToRuntime(RUNTIME_HOST, document);
  await selectRuntime(RUNTIME_HOST, RUNTIME_NAME, document);

  info("Wait until the addon debug target appears");
  await waitUntil(() => findDebugTargetByText(xpiData.name, document));
  await waitForAboutDebuggingRequests(window.AboutDebugging.store);

  info("Open a toolbox to debug the addon");
  let { devtoolsTab } = await openAboutDevtoolsToolbox(
    document,
    tab,
    window,
    ADDON_NAME
  );
  await closeAboutDevtoolsToolbox(document, devtoolsTab, window);

  info("Wait for some time before trying to re-open the toolbox");
  await wait(2000);

  info("Re-open a toolbox to debug the same addon");
  ({ devtoolsTab } = await openAboutDevtoolsToolbox(
    document,
    tab,
    window,
    ADDON_NAME
  ));

  info("Close the toolbox");
  await closeAboutDevtoolsToolbox(document, devtoolsTab, window);

  info("Wait for the remove button to be available");
  let removeButton;
  await waitUntil(() => {
    const target = findDebugTargetByText(xpiData.name, document);
    removeButton = target.querySelector(
      ".qa-temporary-extension-remove-button"
    );
    return removeButton;
  });

  info("Click on the remove button for the temporary extension");
  removeButton.click();

  info(
    "Wait until the debug target with the updated extension name disappears"
  );
  await waitUntil(() => !findDebugTargetByText(ADDON_NAME, document));

  info("Disconnect");
  await disconnect(document);
  await removeTab(tab);
});

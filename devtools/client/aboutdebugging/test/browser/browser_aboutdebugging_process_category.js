/* Any copyright is dedicated to the Public Domain.
   http://creativecommons.org/publicdomain/zero/1.0/ */

"use strict";

const CATEGORY_NAME = "Processes";
const NETWORK_RUNTIME_HOST = "localhost:6080";
const RUNTIME_APP_NAME = "TestApp";

// Test whether process category exists by the runtime type.
add_task(async function () {
  await pushPref("devtools.aboutdebugging.process-debugging", true);

  const mocks = new Mocks();

  const { document, tab, window } = await openAboutDebugging();
  await selectThisFirefoxPage(document, window.AboutDebugging.store);

  const networkRuntime = mocks.createNetworkRuntime(NETWORK_RUNTIME_HOST, {
    name: RUNTIME_APP_NAME,
  });
  networkRuntime.getMainProcess = () => {
    return {
      getTarget: () => {
        return { actorID: 0 };
      },
    };
  };

  info("Check the process category existence for this firefox");
  ok(
    !getDebugTargetPane(CATEGORY_NAME, document),
    "Process category should not display for this firefox"
  );

  info("Check the process category existence for network runtime");
  await connectToRuntime(NETWORK_RUNTIME_HOST, document);
  await selectRuntime(NETWORK_RUNTIME_HOST, RUNTIME_APP_NAME, document);
  ok(
    getDebugTargetPane(CATEGORY_NAME, document),
    "Process category should display for network runtime"
  );

  await removeTab(tab);
});

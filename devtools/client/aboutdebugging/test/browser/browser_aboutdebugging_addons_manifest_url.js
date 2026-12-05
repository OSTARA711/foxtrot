/* Any copyright is dedicated to the Public Domain.
   http://creativecommons.org/publicdomain/zero/1.0/ */

"use strict";

/* import-globals-from helper-addons.js */
Services.scriptloader.loadSubScript(CHROME_URL_ROOT + "helper-addons.js", this);

// Test that manifest URLs for addon targets show the manifest correctly in a new tab.
// Use a temporary desktop extension with a valid manifest URL.
add_task(async function () {
  const { document, tab, window } = await openAboutDebugging();
  await selectThisFirefoxPage(document, window.AboutDebugging.store);

  const addonName = "Manifest URL Test Extension";
  const addonId = "manifest-url-test@mozilla.org";
  const { extension } = await installTemporaryExtensionFromXPI(
    { id: addonId, name: addonName },
    document
  );
  const addonItem = findDebugTargetByText(addonName, document);

  const manifestUrlElement = addonItem.querySelector(".qa-manifest-url");
  ok(manifestUrlElement, "A link to the manifest is displayed");

  info("Click on the manifest URL and wait for the new tab to open");
  const onTabOpened = once(gBrowser.tabContainer, "TabOpen");
  manifestUrlElement.click();
  const { target } = await onTabOpened;
  await BrowserTestUtils.browserLoaded(target.linkedBrowser);

  info("Retrieve the text content of the new tab");
  const textContent = await SpecialPowers.spawn(
    target.linkedBrowser,
    [],
    function () {
      return content.wrappedJSObject.document.body.textContent;
    }
  );

  const manifestObject = JSON.parse(textContent);
  ok(manifestObject, "The displayed content is a valid JSON object");
  is(
    manifestObject.name,
    addonName,
    "Manifest tab shows the expected content"
  );

  info("Close the manifest.json tab");
  await removeTab(target);

  info("Remove the temporary extension");
  await removeTemporaryExtension(addonName, document);

  await removeTab(tab);
});

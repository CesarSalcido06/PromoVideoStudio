/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);

// Remotion's own bundled chrome-headless-shell crashes on this machine's macOS version
// (GPU process aborts with "icudtl.dat not found in bundle", every single render).
// Google's official Chrome-for-Testing build doesn't have this bug — confirmed working
// end-to-end on 2026-12-29. Do not remove this unless re-tested on a render that fails
// without it.
Config.setChromeMode("chrome-for-testing");

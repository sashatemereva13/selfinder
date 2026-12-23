const fs = require('fs');
const path = require('path');
const {
  withAppDelegate,
  withDangerousMod,
  withInfoPlist,
  withXcodeProject,
  IOSConfig,
} = require('@expo/config-plugins');

// iOS 27 refuses to launch an app built with the iOS 27 SDK (Xcode 27)
// unless it uses the scene-based life cycle — on an iOS 27 phone the app
// died at launch with "UIScene life cycle is required for apps built with
// this SDK" (2026-12-06). Expo SDK 57 already ships the scene delegate
// (`ExpoAppSceneDelegate`, which creates the window, starts React Native
// and forwards links and life-cycle events back to the AppDelegate), but
// SDK 57's native template doesn't use it yet; SDK 58's does. This plugin
// applies SDK 58's template change to the generated ios/ project:
//   1. ios/<App>/SceneDelegate.swift, a subclass of ExpoAppSceneDelegate
//   2. UIApplicationSceneManifest in Info.plist, pointing at it
//   3. AppDelegate conforms to ExpoReactNativeFactoryProvider and no longer
//      creates its own window (the scene delegate does)
// AppDelegate's Linking overrides stay: the scene delegate forwards URLs
// and user activities to them. Remove this plugin when moving to SDK 58,
// whose template does all of this itself.

const SCENE_DELEGATE = `internal import Expo

// Added by plugins/withSceneLifecycle.js — the scene-based life cycle
// iOS 27 requires. ExpoAppSceneDelegate creates the window and starts
// React Native into it.
@objc(SceneDelegate)
class SceneDelegate: ExpoAppSceneDelegate {
}
`;

function withSceneDelegateFile(config) {
  return withDangerousMod(config, [
    'ios',
    (config) => {
      const projectName = IOSConfig.XcodeUtils.getProjectName(config.modRequest.projectRoot);
      const file = path.join(config.modRequest.platformProjectRoot, projectName, 'SceneDelegate.swift');
      fs.writeFileSync(file, SCENE_DELEGATE);
      return config;
    },
  ]);
}

function withSceneDelegateInProject(config) {
  return withXcodeProject(config, (config) => {
    const projectName = IOSConfig.XcodeUtils.getProjectName(config.modRequest.projectRoot);
    const filepath = `${projectName}/SceneDelegate.swift`;
    if (!config.modResults.hasFile(filepath)) {
      IOSConfig.XcodeUtils.addBuildSourceFileToGroup({
        filepath,
        groupName: projectName,
        project: config.modResults,
      });
    }
    return config;
  });
}

function withSceneManifest(config) {
  return withInfoPlist(config, (config) => {
    config.modResults.UIApplicationSceneManifest = {
      UIApplicationSupportsMultipleScenes: false,
      UISceneConfigurations: {
        UIWindowSceneSessionRoleApplication: [
          {
            UISceneConfigurationName: 'Default Configuration',
            UISceneDelegateClassName: '$(PRODUCT_MODULE_NAME).SceneDelegate',
          },
        ],
      },
    };
    return config;
  });
}

function withSceneAppDelegate(config) {
  return withAppDelegate(config, (config) => {
    if (config.modResults.language !== 'swift') {
      throw new Error('withSceneLifecycle expects a Swift AppDelegate');
    }
    let src = config.modResults.contents;
    src = src.replace(
      /class AppDelegate: ExpoAppDelegate \{/,
      'class AppDelegate: ExpoAppDelegate, ExpoReactNativeFactoryProvider {',
    );
    const windowBlock =
      /#if os\(iOS\) \|\| os\(tvOS\)\s*window = UIWindow\(frame: UIScreen\.main\.bounds\)\s*factory\.startReactNative\([\s\S]*?\)\s*#endif\s*/;
    if (windowBlock.test(src)) {
      src = src.replace(
        windowBlock,
        '    // The window is created and React Native is started by SceneDelegate\n    // (plugins/withSceneLifecycle.js — required by the iOS 27 SDK).\n    ',
      );
    } else if (!src.includes('SceneDelegate')) {
      throw new Error('withSceneLifecycle could not find the window set-up in AppDelegate.swift');
    }
    config.modResults.contents = src;
    return config;
  });
}

module.exports = function withSceneLifecycle(config) {
  config = withSceneManifest(config);
  config = withSceneAppDelegate(config);
  config = withSceneDelegateInProject(config);
  config = withSceneDelegateFile(config);
  return config;
};

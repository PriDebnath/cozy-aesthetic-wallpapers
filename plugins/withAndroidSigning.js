const {
  withAppBuildGradle,
} = require("@expo/config-plugins");

const fs = require("fs");
const path = require("path");

function findMatchingBrace(source, openIndex) {
  let depth = 0;

  for (let i = openIndex; i < source.length; i++) {
    if (source[i] === "{") depth++;
    if (source[i] === "}") depth--;

    if (depth === 0) {
      return i;
    }
  }

  return -1;
}

module.exports = function withAndroidSigning(config) {
  return withAppBuildGradle(config, (config) => {
    const root = config.modRequest.projectRoot;

    const propertiesPath = path.join(
      root,
      "signing",
      "keystore.properties"
    );

    const keystorePath = path.join(
      root,
      "signing",
      "daako-partner-release.keystore"
    );

    if (!fs.existsSync(propertiesPath)) {
      throw new Error("DAAKO: keystore.properties not found");
    }

    if (!fs.existsSync(keystorePath)) {
      throw new Error("DAAKO: release keystore not found");
    }

    let gradle = config.modResults.contents;

    // 1. Load signing properties
    if (!gradle.includes("// DAAKO_RELEASE_SIGNING_PROPERTIES")) {
      const propertiesBlock = `
 // DAAKO_RELEASE_SIGNING_PROPERTIES
def daakoKeystoreProperties = new Properties()
def daakoKeystorePropertiesFile = rootProject.file("../signing/keystore.properties")

if (!daakoKeystorePropertiesFile.exists()) {
    throw new GradleException("DAAKO signing properties not found")
}

daakoKeystoreProperties.load(new FileInputStream(daakoKeystorePropertiesFile))
`;

      gradle = gradle.replace(
        "android {",
        `${propertiesBlock}\nandroid {`
      );
    }

    // 2. Add release signing configuration
    if (!gradle.includes("// DAAKO_RELEASE_SIGNING_CONFIG")) {
      const signingConfigBlock = `
    // DAAKO_RELEASE_SIGNING_CONFIG
    signingConfigs {
        release {
            storeFile file(daakoKeystoreProperties['storeFile'])
            storePassword daakoKeystoreProperties['storePassword']
            keyAlias daakoKeystoreProperties['keyAlias']
            keyPassword daakoKeystoreProperties['keyPassword']
        }
    }
`;

      gradle = gradle.replace(
        "buildTypes {",
        `${signingConfigBlock}\n    buildTypes {`
      );
    }

    // 3. Find the release build type
    const buildTypesMatch = /\bbuildTypes\s*\{/.exec(gradle);

    if (!buildTypesMatch) {
      throw new Error("DAAKO: buildTypes block not found");
    }

    const buildTypesOpen = gradle.indexOf(
      "{",
      buildTypesMatch.index
    );

    const buildTypesClose = findMatchingBrace(
      gradle,
      buildTypesOpen
    );

    if (buildTypesClose === -1) {
      throw new Error("DAAKO: Invalid buildTypes block");
    }

    const releaseMatch = /\brelease\s*\{/.exec(
      gradle.slice(buildTypesOpen + 1, buildTypesClose)
    );

    if (!releaseMatch) {
      throw new Error("DAAKO: release block not found");
    }

    const releaseOpen =
      buildTypesOpen + 1 + releaseMatch.index +
      releaseMatch[0].lastIndexOf("{");

    const releaseClose = findMatchingBrace(
      gradle,
      releaseOpen
    );

    if (releaseClose === -1 || releaseClose > buildTypesClose) {
      throw new Error("DAAKO: Invalid release block");
    }

    // 4. Remove ALL existing signing assignments in release
    let releaseBody = gradle.slice(
      releaseOpen + 1,
      releaseClose
    );

    releaseBody = releaseBody.replace(
      /^[ \t]*signingConfig\s+signingConfigs\.\w+[ \t]*\r?\n/gm,
      ""
    );

    // 5. Explicitly use release signing
    releaseBody =
      "\n            signingConfig signingConfigs.release\n" +
      releaseBody;

    gradle =
      gradle.slice(0, releaseOpen + 1) +
      releaseBody +
      gradle.slice(releaseClose);

    config.modResults.contents = gradle;

    return config;
  });
};
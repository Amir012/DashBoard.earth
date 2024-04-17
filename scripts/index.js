const fs = require("fs");
const path = require("path");
const projectDir = __dirname;
const filePath = `${__dirname}/../ios/DashboardEarth.xcodeproj/project.pbxproj`;

const { VERSION } = require("./version.js");
console.log("Project directory:", projectDir);
if (!fs.existsSync(filePath)) {
  console.error(`File not found: ${filePath}`);
  return;
}

const updateVersionNumber = () => {
  return VERSION.version.replace(
    /(\d+).(\d+).(\d+)/,
    (_, major, minor, patch) => {
      const newMinor = parseInt(minor) + 1;
      const newMajor = parseInt(major) + 1;
      const newPatch = parseInt(patch) + 1;
      if (newPatch > 9) {
        const newPatch = 0;
        if (newMinor > 9) {
          const newMinor = 0;
          return `${newMajor}.${newMinor}.${newPatch}`;
        }

        return `${major}.${newMinor}.${newPatch}`;
      }
      return `${major}.${minor}.${newPatch}`;
    }
  );
};

const updateVersionFile = (version) => {
  version.buildNumber = 1;
  const filePath = `${__dirname}/version.js`;
  fs.writeFile(
    filePath,
    `module.exports = { VERSION: ${JSON.stringify(version)} };`,
    (err) => {
      if (err) {
        console.error(err);
        return;
      }
      console.log("Version file updated successfully!");
    }
  );
};

const updatePackageJson = (version) => {
  const filePath = `${__dirname}/../package.json`;
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      console.error(err);
      return;
    }
    const v = VERSION.version.replaceAll(".", "");
    const nv = version.replaceAll(".", "");

    data = data.replaceAll(v, nv);
    const oldVersion = `"version": "${VERSION.version}"`;
    const newVersion = `"version": "${version}"`;

    data = data.replace(oldVersion, newVersion);
    fs.writeFile(filePath, data, (err) => {
      if (err) {
        console.error(err);
        return;
      }
      console.log("Package.json updated successfully!");
    });
  });
};

const updateEASJson = (version) => {
  const filePath = `${__dirname}/../eas.json`;
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      console.error(err);
      return;
    }
    if (!process.env.RELEASE) {
      const appleId = process.env.APPLE_ID;
      const ascAppId = process.env.ASC_APP_ID;
      const appleTeamId = process.env.APPLE_TEAM_ID;

      data = data.replaceAll("$APPLE_ID", appleId);
      data = data.replaceAll("$ASC_APP_ID", ascAppId);
      data = data.replaceAll("$APPLE_TEAM_ID", appleTeamId);
    }

    const v = VERSION.version.replaceAll(".", "");
    const nv = version.replaceAll(".", "");

    data = data.replaceAll(v, nv);

    fs.writeFile(filePath, data, (err) => {
      if (err) {
        console.error(err);
        return;
      }
      console.log("EAS.json updated successfully!");
    });
  });
};

const updateAppConfig = (version) => {
  const filePath = `${__dirname}/../app.config.js`;
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      console.error(err);
      return;
    }
    const v = VERSION.version.replaceAll(".", "");
    const nv = version.replaceAll(".", "");

    data = data.replaceAll(VERSION.version, version);
    data = data.replaceAll(v, nv);

    fs.writeFile(filePath, data, (err) => {
      if (err) {
        console.error(err);
        return;
      }
      console.log("app.config.js updated successfully!");
    });
  });
};

const updateGradleFile = (version) => {
  const filePath = `${__dirname}/../android/app/build.gradle`;
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      console.error(err);
      return;
    }
    const v = VERSION.version.replaceAll(".", "");
    const nv = version.replaceAll(".", "");

    data = data.replaceAll(v, nv);
    data = data.replaceAll(VERSION.version, version);

    fs.writeFile(filePath, data, (err) => {
      if (err) {
        console.error(err);
        return;
      }
      console.log("EAS.json updated successfully!");
    });
  });
};

const increment = parseInt(process.env.INCREMENT) || 0;

fs.readFile(filePath, "utf8", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }

  const version = JSON.parse(JSON.stringify(VERSION));
  const oldVersion = `MARKETING_VERSION = ${version.version}`;
  const newVersion = updateVersionNumber();
  const oldVersionRegex = new RegExp(
    oldVersion.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&"),
    "g"
  );
  version.version = newVersion;

  data = data.replace(oldVersionRegex, `MARKETING_VERSION = ${newVersion}`);

  const oldBuildNumber = `CURRENT_PROJECT_VERSION = ${version.buildNumber}`;
  const oldBuildNumberRegex = new RegExp(
    oldBuildNumber.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&"),
    "g"
  );
  version.buildNumber = increment;
  data = data.replace(
    oldBuildNumberRegex,
    `CURRENT_PROJECT_VERSION = ${version.buildNumber}`
  );
  fs.writeFile(filePath, data, (err) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log("Project file updated successfully!");
  });

  updateGradleFile(version.version);
  updateAppConfig(version.version);
  updateVersionFile(version);
  updateEASJson(version.version);
  updatePackageJson(version.version);
});
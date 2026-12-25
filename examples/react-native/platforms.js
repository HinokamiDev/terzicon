// Copies the ios and android folders of React Native's own template: npm run platforms
const fs = require('node:fs');
const path = require('node:path');

const template = path.dirname(
  require.resolve('@react-native-community/template/template/package.json'),
);
const rename = (text) =>
  text
    .replaceAll('HelloWorld', 'Shop')
    .replaceAll('helloworld', 'shop')
    .replace(/^_(xcode\.env|gitignore)$/, '.$1');

for (const platform of ['ios', 'android']) {
  fs.cpSync(path.join(template, platform), path.join(__dirname, platform), { recursive: true });
  // Names inside folders first, so that the paths above them still exist.
  const entries = fs.readdirSync(path.join(__dirname, platform), { recursive: true });
  for (const entry of entries.sort((a, b) => b.length - a.length)) {
    const file = path.join(__dirname, platform, entry);
    if (fs.statSync(file).isFile() && !/\.(png|jar|webp|keystore)$/.test(file)) {
      fs.writeFileSync(file, rename(fs.readFileSync(file, 'utf8')));
    }
    const name = path.basename(file);
    if (rename(name) !== name) fs.renameSync(file, path.join(path.dirname(file), rename(name)));
  }
}

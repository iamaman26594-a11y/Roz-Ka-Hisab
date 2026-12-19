// Runs in CI after `npx cap add android`. Plain Node, no dependencies.
const fs = require('fs'), path = require('path');
const res = 'android/app/src/main/res';
const manifestPath = 'android/app/src/main/AndroidManifest.xml';

// 1) launcher icons
const sizes = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
for (const d of Object.keys(sizes)) {
  for (const n of ['ic_launcher.png', 'ic_launcher_round.png', 'ic_launcher_foreground.png']) {
    const src = path.join('resources', 'icons', `icon-${sizes[d]}.png`);
    const dst = path.join(res, `mipmap-${d}`, n);
    if (fs.existsSync(src) && fs.existsSync(path.dirname(dst))) fs.copyFileSync(src, dst);
  }
}
// adaptive icon xmls would override the png above -> remove
fs.rmSync(path.join(res, 'mipmap-anydpi-v26'), { recursive: true, force: true });

// 2) splash images -> plain teal
(function walk(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) walk(p);
    else if (f.name === 'splash.png') fs.copyFileSync('resources/splash.png', p);
  }
})(res);

// 3) notification small icon
fs.mkdirSync(path.join(res, 'drawable'), { recursive: true });
fs.copyFileSync('resources/ic_stat_rk.xml', path.join(res, 'drawable', 'ic_stat_rk.xml'));

// 4) permissions for reminders
let m = fs.readFileSync(manifestPath, 'utf8');
const perms = ['android.permission.SCHEDULE_EXACT_ALARM', 'android.permission.POST_NOTIFICATIONS', 'android.permission.RECEIVE_BOOT_COMPLETED'];
for (const p of perms) {
  if (!m.includes(p)) m = m.replace('</manifest>', `    <uses-permission android:name="${p}" />\n</manifest>`);
}
fs.writeFileSync(manifestPath, m);
console.log('Android project patched');

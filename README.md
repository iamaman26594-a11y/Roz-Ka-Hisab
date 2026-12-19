# Roz ka Hisaab – Android APK

Tabs: Dashboard · Add · Accounts · Cards · Statement (CSV/Excel import) · Settings (reminders, backup).
Data sirf phone me rehta hai (localStorage). Backup/restore Settings me hai.

## APK banane ka tareeka (GitHub)
1. github.com par naya repository banao (naam: `roz-ka-hisaab`, Private theek hai).
2. Is folder ki saari files repo me upload karo (zip extract karke "Add file → Upload files"; `.github` folder bhi jaana chahiye).
   Ya terminal se:
   ```
   git init && git add . && git commit -m "first"
   git branch -M main
   git remote add origin https://github.com/<username>/roz-ka-hisaab.git
   git push -u origin main
   ```
3. Repo → **Actions** tab → "Build APK" apne aap chalega (~5-8 min). Na chale to "Run workflow" dabao.
4. Green tick ke baad us run me neeche **Artifacts → roz-ka-hisaab-apk** download karo, zip extract karo → `app-debug.apk`.
5. Phone me APK kholo → "Install unknown apps" allow karo → Install.
6. App kholo → Settings tab → reminder time set karo → notification permission "Allow".

## Purana data lana
Web app (artifact) me "Backup JSON" dabao, file phone me bhejo. APK → Settings → "Backup se restore".

## Code badalna
`www/index.html` hi poora app hai. Badalo, push karo, Actions naya APK bana dega.

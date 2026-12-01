> git fetch origin
---
Descarrega les últimes actualitzacions del repositori remot
al teu repositori local.

---
> git reset --hard origin/main
---
fa que la teva branca local quedi exactament igual que la branca remota main de GitHub, eliminant els canvis locals que no coincideixin amb aquesta versió.

- reset = mou la branca actual a un altre commit.
  
- --hard = actualitza també els fitxers locals i l'àrea de preparació.

- origin/main = última versió coneguda de la branca main remota.
---
![Methodology](https://img.shields.io/badge/methodology-kanban-purple)

> git add .
---
Afegeix tots els fitxers modificats, creats o eliminats del directori actual a l'àrea de preparació (Staging Area), deixant-los a punt per al commit.

- add = prepara els canvis per ser enregistrats.
- . = indica que s'han d'incloure tots els fitxers de la carpeta actual i subcarpetes.

---
> git commit -m "FCCR-8: Maquetació de la interfície amb la paleta de colors"
---
Crea un punt de restauració (commit) a l'historial local amb els canvis preparats, associant-hi un missatge descriptiu i el codi d'incidència de Jira.

- commit = desa oficialment l'estat dels canvis a la branca local.
- -m = permet escriure el missatge del commit directament des de la terminal.
- "FCCR-8: ..." = etiqueta de la tasca Jira i descripció del que s'ha desenvolupat.

---
> git push origin main
---
Envia els commits realitzats a la teva branca local `main` cap al repositori remot de GitHub (`origin`), actualitzant el codi compartit amb l'equip.

- push = puja els canvis locals al servidor remot.
- origin = nom de la connexió remota apuntant a GitHub.
- main = branca principal a la qual s'envien els canvis.
# Relais de notifications

Transmet les notifications d'appel et de message de Ski Pyrénées. Il ne stocke rien et n'a aucun secret.
Le créer dans un compte Cloudflare gratuit :

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/madi64-lab/ski-pyrenees/tree/main/notifs)

Mettre ensuite son adresse (`https://….workers.dev`) dans `RELAIS_NOTIFS`, en haut de `notifs.js`.
